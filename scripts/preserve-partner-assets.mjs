// partner.html and partner/index.html are frozen. They still point at the hashed
// CSS and JS from the build that first published them. Each Pages publish
// replaces _next/static, so those files 404 and the partner shell renders as
// an unstyled white header. Copy any missing hashed asset back from gh-pages
// history. Do not rewrite the partner HTML.
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const out = process.argv[2];
const repo = process.argv[3] || "/tmp/gh-pages-wt";
if (!out) {
  console.error("usage: node scripts/preserve-partner-assets.mjs <pages-out> [gh-pages-worktree]");
  process.exit(1);
}

function htmlFrom(rev, file) {
  try {
    return execSync(`git -C ${JSON.stringify(repo)} show ${rev}:${file}`, { encoding: "utf8", maxBuffer: 20e6 });
  } catch {
    return "";
  }
}

const html = htmlFrom("HEAD", "partner.html") + htmlFrom("HEAD", "partner/index.html");
const assets = [...new Set([...html.matchAll(/\/sardinia-discovery-travels\/(_next\/static\/[A-Za-z0-9_./-]+\.(?:css|js|woff2))/g)].map((m) => m[1]))];
const commits = execSync(`git -C ${JSON.stringify(repo)} rev-list HEAD`, { encoding: "utf8" }).trim().split("\n").filter(Boolean);

let restored = 0;
for (const asset of assets) {
  const dest = path.join(out, asset);
  if (fs.existsSync(dest)) continue;
  const commit = commits.find((sha) => {
    try {
      execSync(`git -C ${JSON.stringify(repo)} cat-file -e ${sha}:${asset}`, { stdio: "ignore" });
      return true;
    } catch {
      return false;
    }
  });
  if (!commit) {
    console.error("missing from history:", asset);
    continue;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, execSync(`git -C ${JSON.stringify(repo)} show ${commit}:${asset}`));
  restored += 1;
}
console.log("restored", restored, "partner assets");
