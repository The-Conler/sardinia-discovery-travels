// Post-process the static export (dist/client) for GitHub Pages under /sardinia-discovery-travels.
// Usage: node scripts/pages-postprocess.mjs <outDir> [extraDir]
import fs from "node:fs";
import path from "node:path";
const BASE = "/sardinia-discovery-travels";
const [, , out, extra] = process.argv;
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync("dist/client", out, { recursive: true });
fs.rmSync(path.join(out, "_reference"), { recursive: true, force: true });
if (extra && fs.existsSync(extra)) fs.cpSync(extra, out, { recursive: true });
for (const f of ["_headers", "vinext-client-entry-manifest.json", ".assetsignore", ".DS_Store", "menu/SOURCES.txt", "partner-form/SOURCES.txt", "off-road/CREDITS.md", "transfers/situations/credits.md", ".vite/manifest.json"]) fs.rmSync(path.join(out, f), { force: true });
fs.writeFileSync(path.join(out, ".nojekyll"), "");
fs.writeFileSync(path.join(out, "destinations.html"),
  `<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${BASE}/"><link rel="canonical" href="${BASE}/"><a href="${BASE}/">Home</a>`);
const names = [...new Set(fs.readdirSync(out).map((n) => n.replace(/\.(html|rsc)$/, "")).filter((n) => !n.startsWith(".")))];
names.push("destinations", "partner");
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const re = new RegExp(`(["'\`(]|url\\()/(${[...new Set(names)].map(esc).join("|")})(?=[/"'\`?#)\\s.,$]|\\\\)`, "g");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const f of walk(out)) {
  const base = path.basename(f);
  if (base === ".DS_Store" || base === "SOURCES.txt" || base === "CREDITS.md" || base === "credits.md" || base === ".assetsignore" || (base === "manifest.json" && f.includes(`${path.sep}.vite${path.sep}`))) fs.rmSync(f, { force: true });
}
let n = 0;
for (const f of walk(out)) {
  const ext = path.extname(f);
  if (![".html", ".rsc", ".js", ".css", ".json", ".xml", ".txt", ".webmanifest"].includes(ext)) continue;
  let s = fs.readFileSync(f, "utf8");
  const o = s;
  const htmlLengths = ext === ".html" ? rewrittenHtmlFlightLengths(s) : null;
  s = rewritePages(s, ext);
  if (ext === ".html" && htmlLengths) s = applyHtmlFlightLengths(s, htmlLengths);
  if (ext === ".rsc") s = fixFlightTextLengths(s, ext);
  if (s !== o) { fs.writeFileSync(f, s); n++; }
}

function rewritePages(source, ext) {
  let s = source.replace(re, `$1${BASE}/$2`);
  if (ext === ".html" || ext === ".rsc") s = s.replace(/href=(["'])\/\1/g, `href=$1${BASE}/$1`).replace(/"href":"\/"/g, `"href":"${BASE}/"`).replace(/\\"href\\":\\"\/\\"/g, `\\"href\\":\\"${BASE}/\\"`);
  s = s.replace(/href:(["`])\/\1/g, `href:$1${BASE}/$1`);
  // Vite's modulepreload base and srcset candidates (", /path 2x").
  s = s.replace(/=function\(e\)\{return`\/`\+e\}/g, `=function(e){return\`${BASE}/\`+e}`);
  s = s.replace(new RegExp(`(, )/(${[...new Set(names)].map(esc).join("|")})/`, "g"), `$1${BASE}/$2/`);
  // Home-page hashes written as "/#section" otherwise resolve at the domain root and 404 on GitHub Pages.
  s = s.replace(/(["'`])\/#([A-Za-z0-9_-]+)/g, `$1${BASE}/#$2`);
  s = s.replaceAll("The specific message is omitted in production builds", "The specific message is hidden in production builds");
  return s;
}

function htmlPushes(source) {
  return [...source.matchAll(/\.rsc\.push\(("(?:\\.|[^"\\])*")\)/g)].map((match) => JSON.parse(match[1]));
}

function takeUtf8(source, charIndex, byteLength) {
  return Buffer.from(source.slice(charIndex), "utf8").subarray(0, byteLength).toString("utf8");
}

function rewrittenHtmlFlightLengths(source) {
  let pushes;
  try {
    pushes = htmlPushes(source);
  } catch {
    return null;
  }
  if (!pushes.length) return null;
  const joined = pushes.join("");
  const lengths = new Map();
  const header = /(^|\n)([0-9a-f]+):T([0-9a-f]+),/g;
  let match;
  while ((match = header.exec(joined))) {
    const payloadStart = match.index + match[0].length;
    const payload = takeUtf8(joined, payloadStart, Number.parseInt(match[3], 16));
    lengths.set(match[2], Buffer.byteLength(rewritePages(payload, "html"), "utf8").toString(16));
    header.lastIndex = payloadStart + payload.length;
  }
  return lengths;
}

function applyHtmlFlightLengths(source, lengths) {
  return source.replace(/\.rsc\.push\(("(?:\\.|[^"\\])*")\)/g, (full, lenLit) => {
    let header;
    try {
      header = JSON.parse(lenLit);
    } catch {
      return full;
    }
    const match = /^([0-9a-f]+):T([0-9a-f]+),$/.exec(header);
    if (!match || !lengths.has(match[1])) return full;
    return full.replace(lenLit, JSON.stringify(`${match[1]}:T${lengths.get(match[1])},`));
  });
}

// Path prefixes change the byte length of flight text chunks. React reads the
// declared hex length, so a stale length closes the stream on detail pages.
function fixFlightTextLengths(source, ext) {
  return source.replace(/(^|\n)([0-9a-f]+):T([0-9a-f]+),/g, (full, lead, id, hex, offset) => {
    const start = offset + full.length;
    const rest = source.slice(start);
    const next = rest.search(/\n(?:[0-9a-f]+:|:HL)/);
    const text = next === -1 ? rest : rest.slice(0, next);
    return `${lead}${id}:T${Buffer.byteLength(text, "utf8").toString(16)},`;
  });
}
console.log("rewrote", n, "files; prefixes:", names.length);

// Trailing-slash URLs (/off-road/) -> X/index.html copies.
for (const f of walk(out)) {
  if (!f.endsWith(".html") || path.basename(f) === "index.html" || path.basename(f) === "404.html") continue;
  const dir = f.slice(0, -5);
  if (fs.existsSync(path.join(dir, "index.html"))) continue;
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(f, path.join(dir, "index.html"));
}

// The frozen partner page is server HTML, so its language button stays on EN
// until this reads the same choice the rest of the site stores.
const langSync = `<script>(function(){function apply(){try{var q=new URLSearchParams(location.search).get("lang");var lang=(q==="it"||q==="nl"||q==="en")?q:localStorage.getItem("sdt-site-lang");if(lang!=="it"&&lang!=="nl"&&lang!=="en")return;document.documentElement.lang=lang;var short={en:"EN",it:"IT",nl:"NL"}[lang];document.querySelectorAll(".language-button").forEach(function(btn){var span=btn.querySelector("span");if(span)span.textContent=short;});document.querySelectorAll(".language-option").forEach(function(opt){var text=opt.textContent||"";var on=(lang==="en"&&text.indexOf("English")>=0)||(lang==="it"&&text.indexOf("Italian")>=0)||(lang==="nl"&&text.indexOf("Dutch")>=0);opt.classList.toggle("is-selected",on);});}catch(e){}}apply();document.addEventListener("DOMContentLoaded",apply);setTimeout(apply,400);setTimeout(apply,1200);})();</script>`;
for (const file of ["partner.html", "partner/index.html"]) {
  const target = path.join(out, file);
  if (!fs.existsSync(target)) continue;
  let html = fs.readFileSync(target, "utf8");
  if (html.includes("sdt-site-lang")) continue;
  const themeSync = `<script>(function(){try{var t=localStorage.getItem("sdt-theme");if(t!=="dark"&&t!=="light")t="light";document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.setAttribute("data-theme","light");}})();</script>`;
  if (!html.includes("sdt-theme") && html.includes("<head>")) html = html.replace("<head>", `<head>${themeSync}`);
  html = html.includes("</body>") ? html.replace("</body>", `${langSync}</body>`) : html + langSync;
  fs.writeFileSync(target, html);
}
