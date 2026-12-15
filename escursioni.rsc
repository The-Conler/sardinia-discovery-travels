:HL["/sardinia-discovery-travels/_next/static/css/index.BKgAeR24.css","style"     ]
2:Tb5a,(function () {
  var html = document.documentElement;
  var FRAME_EASE = "cubic-bezier(0.46, 0.03, 0.515, 0.955)";
  var SMALL = "(max-width: 480px)";

  function clear() {
    html.removeAttribute("data-transitioning");
    html.removeAttribute("data-vt-no-fab");
  }

  function play(target, keyframes, options) {
    options.fill = "both";
    options.pseudoElement = target;
    return html.animate(keyframes, options);
  }

  function framed() {
    play("::view-transition-old(page)", { scale: [1, 0.818] }, { duration: 790, easing: FRAME_EASE });
    play("::view-transition-old(page)", { translate: ["0 0", "0 -100%"] }, { duration: 1010, delay: 316, easing: FRAME_EASE });
    play("::view-transition-new(page)", { translate: ["0 100%", "0 0"] }, { duration: 1010, delay: 316, easing: FRAME_EASE });
    play("::view-transition-new(page)", { scale: [0.818, 1] }, { duration: 790, delay: 1023, easing: FRAME_EASE });
    play("::view-transition-new(wipe)", { opacity: [0, 0] }, { duration: 1813, easing: FRAME_EASE });
  }

  function wipe() {
    play("::view-transition-old(page)", [
      { opacity: 1, offset: 0 },
      { opacity: 1, offset: 0.4999 },
      { opacity: 0, offset: 0.5 },
      { opacity: 0, offset: 1 }
    ], { duration: 1980, easing: "linear" });
    play("::view-transition-new(page)", { opacity: [1, 1] }, { duration: 1980, easing: "linear" });
    play("::view-transition-new(wipe)", [
      { translate: "0 120%", offset: 0, easing: "cubic-bezier(0.55, 0.06, 0.675, 0.19)" },
      { translate: "0 0", offset: 0.5, easing: "cubic-bezier(0.22, 0.61, 0.355, 1)" },
      { translate: "0 -120%", offset: 1 }
    ], { duration: 1980, easing: "linear" });
  }

  // Old document: name the page, wipe and persistent chrome just before capture.
  window.addEventListener("pageswap", function (event) {
    if (event.viewTransition) html.setAttribute("data-transitioning", "out");
  });

  // New document (also fires on first load and bfcache restores).
  window.addEventListener("pagereveal", function (event) {
    var vt = event.viewTransition;
    if (!vt) { clear(); return; }
    html.setAttribute("data-transitioning", "in");
    // A page without the right social bar must not keep the old bar's group,
    // which would otherwise still carry its backdrop-filter.
    if (!document.querySelector(".floating-actions")) html.setAttribute("data-vt-no-fab", "");
    var skip = function () { vt.skipTransition(); };
    window.addEventListener("resize", skip);
    vt.ready.then(function () {
      if (window.matchMedia(SMALL).matches) wipe(); else framed();
    }).catch(function () {});
    vt.finished.catch(function () {}).then(function () {
      window.removeEventListener("resize", skip);
      clear();
    });
  });

  window.addEventListener("pageshow", function (event) {
    if (event.persisted && !html.hasAttribute("data-transitioning")) clear();
  });
})();0:{"__route":"route:/escursioni","__interceptionContext":null,"__layoutIds":["layout:/"],"__rootLayout":"/","__sourcePage":"/sardinia-discovery-travels/escursioni/page","page:/escursioni":"$L1","layout:/":[[[["$","link","css:/_next/static/css/index.BKgAeR24.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.BKgAeR24.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.BKgAeR24.css"}],"$undefined"],["$","html",null,{"lang":"en","suppressHydrationWarning":true,"children":[["$","head",null,{"children":[["$","link",null,{"rel":"expect","href":"#vt-wipe","blocking":"render"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"$2"}}],"$L3","$L4","$L5","$L6","$L7","$L8","$L9","$La","$Lb","$Lc","$Ld","$Le"]}],"$Lf"]}]],"$L10"],"route:/escursioni":"$L11","__layoutFlags":{"layout:/":"s"},"__artifactCompatibility":{"schemaVersion":1,"graphVersion":"app-route-graph:8b42734cd900f244","deploymentVersion":"26b58e80-e2cd-439c-8c40-1395d1c1a8af","appElementsSchemaVersion":1,"rscPayloadSchemaVersion":1,"rootBoundaryId":"/","renderEpoch":null},"__renderObservation":{"schemaVersion":1,"output":{"kind":"app-rsc","mountedSlotsFingerprint":null,"renderEpoch":null,"rootBoundaryId":"/","routeId":"route:/escursioni"},"completeness":"partial","boundaryOutcome":{"kind":"unknown"},"requestApis":[{"kind":"connection","status":"unknown"},{"kind":"cookies","status":"unknown"},{"kind":"draftMode","status":"unknown"},{"kind":"headers","status":"unknown"},{"kind":"params","status":"unknown"},{"kind":"searchParams","status":"unknown"}],"dynamicFetches":[],"cacheTags":["/sardinia-discovery-travels/escursioni","_N_T_/escursioni","_N_T_/escursioni/layout","_N_T_/escursioni/page","_N_T_/layout"],"pathTags":["/sardinia-discovery-travels/escursioni"],"cacheability":"unknown","downgrade":{"target":"freshRender","reasons":[{"code":"CP_DOWNGRADE_CACHEABILITY_UNKNOWN","target":"freshRender"},{"code":"CP_DOWNGRADE_INCOMPLETE_OBSERVATION","completeness":"partial","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"connection","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"cookies","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"draftMode","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"headers","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"params","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"searchParams","target":"freshRender"}],"fallback":{"kind":"breakerFallback","code":"CP_PRIVATE_DYNAMIC_DOWNGRADE","mode":"renderFresh","scope":"affectedOutput","fields":{"reasonCodes":["CP_DOWNGRADE_CACHEABILITY_UNKNOWN","CP_DOWNGRADE_INCOMPLETE_OBSERVATION","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API"],"target":"freshRender"}},"isPublicCacheCandidate":false}}}
13:I["8c0f216c4604",[],"Children",1]
14:I["e756c13ab43d",[],"BasketChrome",1]
15:I["60f387d9e0f4",[],"default",1]
17:I["593f344dc510",[],"GlobalErrorBoundary",1]
18:I["0b874ad30386",[],"default",1]
19:I["593f344dc510",[],"ErrorBoundary",1]
1a:I["15c18cfaeeff",[],"LayoutSegmentProvider",1]
1b:I["8c0f216c4604",[],"Slot",1]
1c:I["593f344dc510",[],"NotFoundBoundary",1]
1d:I["fb8df7f31d30",[],"SiteHeader",1]
1e:I["432822c11498",[],"SiteFooter",1]
:HL["https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Playfair+Display:ital,wght@1,400&display=swap","style"     ]
:HL["https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css","style"     ]
12:T944,(function () {
  var root = document.documentElement;
  function setUnits() {
    root.style.setProperty('--ivw', (window.innerWidth / 100) + 'px');
    root.style.setProperty('--ivh', (window.innerHeight / 100) + 'px');
    root.style.setProperty('--icw', (root.clientWidth / 100) + 'px');
  }
  setUnits();
  window.addEventListener('resize', setUnits);
  document.addEventListener('DOMContentLoaded', setUnits);

  try {
    var probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;left:-9999px;top:0;zoom:0.5;visibility:hidden;pointer-events:none';
    var inner = document.createElement('div');
    inner.style.cssText = 'width:100px;height:1px';
    probe.appendChild(inner);
    root.appendChild(probe);
    var legacy = Math.abs(inner.getBoundingClientRect().width - 100) < 1;
    root.removeChild(probe);
    if (!legacy) return;
    root.setAttribute('data-legacy-zoom', '');
    var parentOf = function (n) { return n.parentElement || (n.getRootNode && n.getRootNode().host) || null; };
    var zoomOf = function (n) { var v = parseFloat(getComputedStyle(n).zoom); return v || 1; };
    // Effective zoom of el (product of the zooms on it and its ancestors).
    var zoomInfo = function (el) {
      var z = 1;
      for (var n = el; n && n.nodeType === 1; n = parentOf(n)) z *= zoomOf(n);
      return Math.abs(z - 1) < 1e-6 ? null : { z: z };
    };
    // Legacy WebKit reports (document position / effective zoom) - scroll, so
    // the screen rect is (reported + scroll) * zoom - scroll.
    var rect = Element.prototype.getBoundingClientRect;
    var fix = function (r, info) {
      var sx = window.scrollX || 0, sy = window.scrollY || 0, z = info.z;
      return new DOMRect((r.x + sx) * z - sx, (r.y + sy) * z - sy, r.width * z, r.height * z);
    };
    Element.prototype.getBoundingClientRect = function () {
      var r = rect.call(this);
      var info = zoomInfo(this);
      return info ? fix(r, info) : r;
    };
    var rects = Element.prototype.getClientRects;
    Element.prototype.getClientRects = function () {
      var list = rects.call(this);
      var info = zoomInfo(this);
      if (!info) return list;
      var out = [];
      for (var i = 0; i < list.length; i++) out.push(fix(list[i], info));
      out.item = function (i) { return out[i] || null; };
      return out;
    };
  } catch (e) {}
})();3:["$","script",null,{"dangerouslySetInnerHTML":{"__html":"$12"}}]
4:["$","link",null,{"rel":"preconnect","href":"https://fonts.googleapis.com"}]
5:["$","link",null,{"rel":"preconnect","href":"https://fonts.gstatic.com","crossOrigin":"anonymous"}]
6:["$","link",null,{"rel":"stylesheet","href":"https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Playfair+Display:ital,wght@1,400&display=swap"}]
7:["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){var d=document.documentElement;var keys={Tab:1,Enter:1,\" \":1,Escape:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,Home:1,End:1};addEventListener(\"keydown\",function(e){if(keys[e.key])d.setAttribute(\"data-focus-source\",\"key\")},true);[\"pointerdown\",\"mousedown\",\"touchstart\"].forEach(function(t){addEventListener(t,function(){d.removeAttribute(\"data-focus-source\")},{capture:true,passive:true})})})();"}}]
8:["$","link",null,{"rel":"preconnect","href":"https://cdn.jsdelivr.net","crossOrigin":"anonymous"}]
9:["$","link",null,{"rel":"stylesheet","href":"https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css"}]
a:["$","script",null,{"defer":true,"src":"https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.js"}]
b:["$","script",null,{"defer":true,"src":"https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"}]
c:["$","script",null,{"defer":true,"src":"https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js"}]
d:["$","script",null,{"defer":true,"src":"https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js"}]
e:["$","script",null,{"defer":true,"src":"https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollSmoother.min.js"}]
16:Td54,
(function sdtBoot() {
// The CDN libraries are deferred: wait until they have all run.
var w = window;
if (!(w.gsap && w.ScrollTrigger && w.ScrollSmoother && w.SplitText && w.AOS)) {
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', sdtBoot, { once: true }); return; }
  sdtBoot.tries = (sdtBoot.tries || 0) + 1;
  if (sdtBoot.tries < 600) requestAnimationFrame(sdtBoot);
  return;
}
// SITE ZOOM: AOS measures elements with offsetTop, which is in unzoomed
// layout pixels inside zoomed content, so its reveal points land far too
// late on zoomed desktops. There, AOS only sets things up (once: true so it
// never hides) and a ScrollTrigger, which measures on screen, toggles
// aos-animate instead. Phones are unchanged.
var siteZoomValue = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--site-zoom')) || 1;
var siteZoomed = siteZoomValue < 1;
if (siteZoomed) {
  document.querySelectorAll('[data-aos]').forEach(function (el) { el.setAttribute('data-aos-once', 'true'); });
}

AOS.init({
  disable: false,
  startEvent: 'DOMContentLoaded',
  initClassName: 'aos-init',
  animatedClassName: 'aos-animate',
  useClassNames: false,
  disableMutationObserver: false,
  debounceDelay: 50,
  throttleDelay: 99,
  offset: 130,
  delay: 0,
  duration: 400,
  easing: 'ease',
  once: false,
  mirror: false,
  anchorPlacement: 'top-bottom'
});

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

var smoothContent = document.getElementById('smooth-content');
var smoother = document.getElementById('smooth-wrapper') && smoothContent
  ? ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.2,
      smoothTouch: 0.1,
      effects: true
    })
  : null;
// Safari: keep the moving page on its own GPU layer so it is moved instead of
// repainted (whole zoomed page) on every scroll frame. Pixel-identical there.
// (Guarded: a page without #smooth-content used to throw here in old WebKit.)
if (smoothContent && /AppleWebKit/.test(navigator.userAgent) && !/Chrome|Chromium|CriOS|Edg|Android/.test(navigator.userAgent)) {
  smoothContent.style.willChange = 'transform';
}

if (siteZoomed) {
  document.querySelectorAll('[data-aos]').forEach(function (el) {
    ScrollTrigger.create({
      trigger: el,
      start: 'top bottom-=' + Math.round(130 * siteZoomValue),
      onEnter: function () { el.classList.add('aos-animate'); },
      onLeaveBack: function () { el.classList.remove('aos-animate'); }
    });
  });
}

document.fonts.ready.then(function () {
  initHeadingAnimations();
});

function initHeadingAnimations() {
  var animHeadings = document.querySelectorAll('[data-animate-heading]');
  if (!animHeadings.length) return;
  animHeadings.forEach(function (heading) {
    var split = SplitText.create(heading, { type: 'words, lines' });
    gsap.set(heading, { autoAlpha: 1 });
    gsap.timeline({
      scrollTrigger: {
        trigger: heading,
        start: 'top 90%',
        end: 'bottom 50%',
        toggleActions: 'play none none none'
      }
    }).from(split.lines, {
      yPercent: 100,
      rotate: 4,
      autoAlpha: 0,
      transformOrigin: '0% 50% -50',
      ease: 'power2.inOut',
      duration: 1.3,
      stagger: 0.12,
      onComplete: function () { return gsap.set(split.lines, { clearProps: 'all' }); }
            });
  });
}
})();
          f:["$","body",null,{"className":"__variable_geist_013ydlh __variable_geist_mono_0bm7fsx __variable_playfair_display_0y5gggp __variable_caveat_09o25g0 antialiased","children":[["$","$L13",null,{}],["$","$L14",null,{}],["$","div",null,{"className":"vt-backdrop","aria-hidden":"true"}],["$","div",null,{"className":"vt-wipe","id":"vt-wipe","aria-hidden":"true"}],["$","$L15",null,{"id":"home-about-animations","strategy":"afterInteractive","children":"$16"}]]}]
10:null
11:[[["$","meta",null,{"charSet":"utf-8"}],[["$","title","0",{"children":"Escursioni | Sardinia Discovery Travels"}],["$","meta","1",{"name":"description","content":"Trekking of 4 or 8 hours, in the morning or the afternoon."}],["$","meta","2",{"property":"og:title","content":"Escursioni | Sardinia Discovery Travels"}],["$","meta","3",{"property":"og:description","content":"Trekking of 4 or 8 hours, in the morning or the afternoon."}],["$","meta","4",{"property":"og:url","content":"https://sardiniadiscoverytravels.com/escursioni"}],["$","meta","5",{"property":"og:site_name","content":"Sardinia Discovery Travels"}],["$","meta","6",{"property":"og:type","content":"website"}],["$","meta","7",{"property":"og:locale","content":"en_US"}],["$","meta","8",{"property":"og:image","content":"https://sardiniadiscoverytravels.com/og-image.jpg"}],["$","meta","9",{"property":"og:image:width","content":"1200"}],["$","meta","10",{"property":"og:image:height","content":"630"}],["$","meta","11",{"property":"og:image:alt","content":"A motor yacht crossing clear turquoise water off the coast of Sardinia"}],["$","meta","12",{"name":"twitter:card","content":"summary_large_image"}],["$","meta","13",{"name":"twitter:title","content":"Escursioni | Sardinia Discovery Travels"}],["$","meta","14",{"name":"twitter:description","content":"Trekking of 4 or 8 hours, in the morning or the afternoon."}],["$","meta","15",{"name":"twitter:image","content":"https://sardiniadiscoverytravels.com/og-image.jpg"}],["$","link","16",{"rel":"shortcut icon","href":"/sardinia-discovery-travels/favicon.svg"}],["$","link","17",{"rel":"icon","href":"/sardinia-discovery-travels/favicon.svg"}],["$","link","18",{"rel":"canonical","href":"https://sardiniadiscoverytravels.com/escursioni"}]],[["$","meta","0",{"name":"viewport","content":"width=device-width, initial-scale=1"}]]],["$","$L17",null,{"fallback":"$18","children":["$","$L19",null,{"fallback":"$18","children":["$","$L1a",null,{"providerId":"layout:/","segmentMap":{"children":["escursioni"]},"children":["$","$L1b",null,{"id":"layout:/","parallelSlots":"$undefined","children":["$","$L1c",null,{"resetKey":"escursioni","fallback":[[["$","link","css:/_next/static/css/index.BKgAeR24.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.BKgAeR24.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.BKgAeR24.css"}],"$undefined"],[["$","$L1d",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"aria-hidden":"true","children":"→"}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"aria-hidden":"true","children":"→"}]}]]}]]}]]}]}],["$","$L1e",null,{}]]}]}]]],"children":["$","$L1c",null,{"resetKey":"[\"escursioni\"]","fallback":[[["$","link","css:/_next/static/css/index.BKgAeR24.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.BKgAeR24.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.BKgAeR24.css"}],"$undefined"],[["$","$L1d",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],"$L1f"]}]}],"$L20"]}]}]]],"children":"$L21"}]}]}]}]}]}],null,null]
22:I["9276801271d6",[],"AppRouterScrollTarget",1]
23:I["593f344dc510",[],"RedirectBoundary",1]
1f:["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"aria-hidden":"true","children":"→"}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"aria-hidden":"true","children":"→"}]}]]}]]}]
20:["$","$L1e",null,{}]
21:["$","$L22",null,{"children":["$","$L23",null,{"children":[["$","$L1a",null,{"providerId":"page:/escursioni","segmentMap":{"children":["__PAGE__"]},"children":["$","$L1b",null,{"id":"page:/escursioni"}]}],null]}]}]
24:I["67b5a258252c",[],"EscursioniIntro",1]
25:I["cf284d03ae1f",[],"Catalogue",1]
1:[["$","$L1d",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"children":[["$","$L24",null,{}],["$","$L25",null,{"title":{"en":"Escursioni","it":"Escursioni"},"cards":[{"group":"escursioni","slug":"trekking","title":{"en":"Trekking / Hiking","it":"Trekking / Hiking"},"badge":{"en":"Trekking","it":"Trekking"},"text":{"en":"Trekking of 4 or 8 hours, in the morning or the afternoon. It is private, from 2 people, with up to 4 in the morning and 4 in the afternoon.","it":"Trekking di 4 o 8 ore, al mattino o al pomeriggio. È privato, da 2 persone, con un massimo di 4 al mattino e 4 al pomeriggio."},"image":"/sardinia-discovery-travels/experiences/escursioni.png","duration":{"en":"4h or 8h","it":"4h / 8h"},"people":{"en":"Private: min 2 people; morning: max 4; afternoon: max 4","it":"Privata / Minimo: 2 persone / mattina: max 4 / pomeriggioì: max 4"},"when":{"en":"Morning - afternoon","it":"Mattina - Pomeriggio"},"blocks":[{"title":{"en":"Destinations","it":"Destinazioni"},"lines":[{"en":"North: LIMBARA, PEVERO, MONTE NIEDDU, CAPO TESTA, TAVOLARA","it":"(Nord) LIMBARA / PEVERO / MONTE NIEDDU / CAPO TESTA / TAVOLARA"},{"en":"Centre: CALA LUNA, GORROPU, SA NUGHE DE SU ORA, TISCALI, LANAITHO, GOLOGONE","it":"(Centro) CALA LUNA / GORROPU / SA NUGHE DE SU ORA / TISCALI / LANAITHO / GOLOGONE"},{"en":"South: SELLA DEL DIAVOLO + CALA MOSCA + CALA FIGHERA","it":"(Sud) SELLA DEL DIAVOLO + CALA MOSCA + CALA FIGHERA"},{"en":"SANTA BARBARA WAY (Porto Flavia Mine) - to be defined","it":"CAMMINO SANTA BARBARA (Miniera Porto Flavia) / Da definire"}]},{"title":{"en":"Not included","it":"Non include"},"lines":[{"en":"Transfer","it":"Trasferimento"},{"en":"Lunch","it":"Pranzo"}]}]},{"group":"escursioni","slug":"gorropu","title":{"en":"Gorropu Gorge","it":"Gola di Gorropu"},"badge":{"en":"Excursion","it":"Escursione"},"text":{"en":"One of the deepest canyons in Europe. Carved by the erosive force of the Rio Flumineddu, Gorropu Gorge is Italy’s deepest canyon and one of the most spectacular in Europe. Its towering walls exceed 400 meters in height, enclosing a rugged and breathtaking trail. A must-visit for hikers from all over the world, it is also accessible to less experienced trekkers.","it":"Uno dei canyon più profondi d’Europa. L’azione erosiva del Rio Flumineddu ha dato vita al canyon più profondo d’Italia e tra i più importanti d’Europa. Le pareti della gola superano i 400 m di altezza e racchiudono un percorso selvaggio e affascinante. Meta irrinunciabile per gli escursionisti di tutto il mondo, raggiungibile anche dai meno esperti."},"image":"/sardinia-discovery-travels/escursioni/gorropu-1.jpg","gallery":["/sardinia-discovery-travels/escursioni/gorropu-1.jpg","/sardinia-discovery-travels/escursioni/gorropu-2.jpg","/sardinia-discovery-travels/escursioni/gorropu-3.jpg"],"duration":"$undefined","when":{"en":"8:30–9:00, return 15:00–15:30","it":"8.30–9.00, rientro 15.00–15.30"},"place":{"en":"Dorgali or Cala Gonone","it":"Dorgali o Cala Gonone"},"blocks":[{"title":{"en":"Route","it":"Percorso"},"lines":[{"en":"Departure from your accommodation (Dorgali or Cala Gonone) by off-road vehicle.","it":"Partenza dalla propria struttura (Dorgali o Cala Gonone) con i fuoristrada."},{"en":"Drive through the Oddoene Valley to the Rio Flumineddu ford, then continue for 6 km on a dirt road to reach the trailhead.","it":"Si percorre la valle di Oddoene fino al guado sul Rio Frummeneddu, più 6 km di sterrato per raggiungere l’attacco del sentiero."},{"en":"Trekking descent of about 900 meters to the entrance of the canyon.","it":"Trekking di circa 900 mt di discesa fino all’ingresso del canyon."},{"en":"Along the riverbed, Gorropu Gorge unfolds across three difficulty levels. In the first section you see the narrowest and highest walls, and endemic plants.","it":"Lungo il letto del fiume, la Gola di Gorropu si snoda in 3 diversi livelli di difficoltà. Nella prima parte si ammirano le pareti più alte e più vicine tra loro e la presenza di endemismi."},{"en":"A 45-minute ascent leads back to the off-road vehicles, where (if included in your package) a lunch of traditional cold local products is served.","it":"Al termine della visita, con 45 minuti di risalita si rientra verso i fuoristrada, dove viene servito (se incluso nel pacchetto scelto) il pranzo a base di prodotti freddi tipici della zona."}]},{"title":{"en":"Departure and return","it":"Partenza e rientro"},"lines":["$1:1:props:children:props:children:0:props:children:1:props:cards:1:when"]},{"title":{"en":"What's included","it":"Incluso"},"lines":[{"en":"Expert guide","it":"Guida"},{"en":"Off-road transport to and from the starting point","it":"Trasporto in fuoristrada al luogo di partenza e rientro dall’escursione"},{"en":"Entrance ticket to the site","it":"Biglietto di ingresso al sito"}]},{"title":{"en":"What to bring","it":"Cosa portare"},"lines":[{"en":"Trekking shoes","it":"Scarpe da trekking"},{"en":"Water","it":"Acqua"},{"en":"Appropriate clothing","it":"Abbigliamento adeguato"},{"en":"Packed lunch (if not included in your package)","it":"Pranzo al sacco se non incluso nel pacchetto"},{"en":"Trekking shoes rental available on-site","it":"È possibile noleggiare in struttura le scarpe da trekking"},{"en":"Please inform us of any allergies or intolerances","it":"È necessario segnalare possibili allergie e/o intolleranze"}]}]},{"group":"escursioni","slug":"cala-luna","title":{"en":"Cala Luna","it":"Cala Luna"},"badge":"$1:1:props:children:props:children:0:props:children:1:props:cards:1:badge","text":{"en":"Discover the beach that symbolises eastern Sardinia. Cala Luna is a natural monument of extraordinary charm, with a wild and unspoiled beauty. The cove lies at the mouth of the Rio Illune, a stream that for millennia has carved a long canyon, the Codula Ilune.","it":"Scopri la spiaggia simbolo della Sardegna orientale. Cala Luna è un monumento naturale di straordinario fascino dalla bellezza selvaggia e incontaminata. La cala sorge nella foce del rio Illune, torrente che per millenni ha scavato un lungo canyon, la Codula Ilune."},"image":"/sardinia-discovery-travels/escursioni/cala-luna-1.jpg","gallery":["/sardinia-discovery-travels/escursioni/cala-luna-1.jpg","/sardinia-discovery-travels/escursioni/cala-luna-2.jpg"],"duration":{"en":"1h 30m","it":"1h 30m"},"when":{"en":"8:30–9:00, return 15:00–15:30","it":"8.30–9.00, rientro 15.00–15.30"},"place":"$1:1:props:children:props:children:0:props:children:1:props:cards:1:place","blocks":[{"title":{"en":"Route","it":"Percorso"},"lines":[{"en":"Departure from your accommodation (Dorgali or Cala Gonone) by off-road vehicle.","it":"Partenza dalla propria struttura (Dorgali o Cala Gonone) con i fuoristrada."},{"en":"Drive along the panoramic road to Buchi Arta (with the possibility of visiting the old pinnettos used by the shepherds) to reach the trailhead.","it":"Si percorre la strada panoramica per Buchi Arta (con la possibilità di visitare i vecchi pinnettos dei caprai) raggiungendo l’attacco del sentiero."},{"en":"The trekking begins with a descent along the old charcoal burners’ path, “S’Iscala ‘e s’Arga”, leading to the Codula Ilune, which takes you to the beach. Duration: 1h 30m.","it":"Il trekking parte in discesa percorrendo il vecchio sentiero dei carbonai “S’Iscala ‘e s’Arga”, poi arriva nella Codula Ilune che porta alla spiaggia. Tempo di percorrenza 1h 30m."},{"en":"A 45-minute ascent returns to the off-road vehicles, where (if included in your package) a lunch of traditional cold local products is served, or alternatively a lunch with the shepherd.","it":"Al termine della visita, con 45 minuti di risalita si rientra verso i fuoristrada, dove viene servito (se incluso nel pacchetto scelto) il pranzo a base di prodotti freddi tipici della zona o, in alternativa, il pranzo con il pastore."},{"en":"Possibility of returning by boat, as an extra service.","it":"Possibilità di rientrare in barca, servizio extra."}]},{"title":{"en":"Departure and return","it":"Partenza e rientro"},"lines":["$1:1:props:children:props:children:0:props:children:1:props:cards:2:when"]},{"title":{"en":"What's included","it":"Incluso"},"lines":["$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:2:lines:0","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:2:lines:1"]},{"title":{"en":"What to bring","it":"Cosa portare"},"lines":["$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:0","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:1","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:2","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:3","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:4","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:5"]}]},{"group":"escursioni","slug":"sa-nurre-de-su-hoda","title":{"en":"Sa Nurre de Su Hoda","it":"Sa Nurre de Su Hoda"},"badge":"$1:1:props:children:props:children:0:props:children:1:props:cards:1:badge","text":{"en":"A cave, a beam of light in the darkness. Sa Nurre de Su Hoda is located in the territory of Oliena, at the border with Dorgali, at the foot of Monte Tiscali. For a few weeks each year, a natural phenomenon illuminates the inside of the cave, creating an extraordinary spectacle.","it":"Una grotta, un fascio di luce nel buio. La grotta Sa Nurre de su Hoda si trova nel territorio di Oliena, al confine con il territorio di Dorgali, alle pendici del Monte Tiscali. Per poche settimane all’anno è possibile ammirare un fenomeno naturale che illumina la grotta al suo interno."},"image":"/sardinia-discovery-travels/escursioni/sa-nurre-1.jpg","gallery":["/sardinia-discovery-travels/escursioni/sa-nurre-1.jpg","/sardinia-discovery-travels/escursioni/sa-nurre-2.jpg","/sardinia-discovery-travels/escursioni/sa-nurre-3.jpg"],"duration":"$undefined","when":{"en":"9:00, return 15:00–15:30","it":"9.00, rientro 15.00–15.30"},"place":"$1:1:props:children:props:children:0:props:children:1:props:cards:1:place","blocks":[{"title":{"en":"Route","it":"Percorso"},"lines":[{"en":"Departure from your accommodation (Dorgali or Cala Gonone) by off-road vehicle.","it":"Partenza dalla propria struttura (Dorgali o Cala Gonone) con i fuoristrada."},{"en":"Drive through the Lanaitho Valley with the off-road vehicles.","it":"Si attraversa con i fuoristrada la valle di Lanaitho."},{"en":"Trek 900 meters through the Horojos Canyon to the cave entrance.","it":"Raggiunto l’imbocco del sentiero, si percorrono 900 mt del Canyon di Horojos fino all’accesso della grotta."},{"en":"With caving helmets, enter the cave tunnel and explore the chambers while waiting for the beam of light from the opening above.","it":"Dotati di casco speleologico si accede in sicurezza all’interno di un tunnel. Terminata la visita nei vari rami si attende l’emergere del fascio di luce dal foro soprastante."},{"en":"Because of the sun’s tilt, the phenomenon begins in mid-May and ends in early September. In about 30 minutes the cave goes from complete darkness to being fully lit.","it":"Grazie all’inclinazione del sole, il fenomeno inizia a metà maggio e termina ai primi di settembre. In circa 30 minuti la grotta passa dal buio assoluto a illuminarsi completamente."}]},{"title":{"en":"Departure and return","it":"Partenza e rientro"},"lines":["$1:1:props:children:props:children:0:props:children:1:props:cards:3:when"]},{"title":{"en":"What's included","it":"Incluso"},"lines":["$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:2:lines:0","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:2:lines:1","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:2:lines:2",{"en":"Helmet and headlamp","it":"Casco e luce frontale"}]},{"title":{"en":"What to bring","it":"Cosa portare"},"lines":["$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:0","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:1",{"en":"Appropriate clothing (jacket for the cave visit)","it":"Abbigliamento adeguato (giacca per la visita in grotta)"},"$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:3","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:4","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:5"]}]},{"group":"escursioni","slug":"tiscali","title":{"en":"Tiscali","it":"Tiscali"},"badge":"$1:1:props:children:props:children:0:props:children:1:props:cards:1:badge","text":{"en":"Adventure and history intertwined in the heart of the Supramonte. The Tiscali village is a unique Nuragic settlement in terms of topography and architecture, nestled in a vast sinkhole. According to scholars, it was likely the last stronghold of the Late Nuragic people against the advancing Romans. Monte Tiscali, approximately 500 meters high, separates the Supramonte of Oliena and Dorgali. At the summit of the mountain lies the sinkhole, originally a karst cave. After the collapse of its ceiling, the interior became home to a variety of plants typical of the Mediterranean scrubland.","it":"Avventura e storia si intrecciano nel cuore del Supramonte. Il villaggio di Tiscali è un insediamento nuragico unico per topografia e architettura, incastonato in un’enorme dolina. Secondo gli studiosi fu probabilmente l’ultimo baluardo delle genti tardo-nuragiche contro l’avanzata romana. Il monte Tiscali, alto circa 500 metri, separa il Supramonte di Oliena e di Dorgali. Sulla cresta del monte si trova la dolina, in origine una grotta carsica. Dopo il crollo della volta, il suo interno fu colonizzato da piante della macchia mediterranea."},"image":"/sardinia-discovery-travels/escursioni/tiscali-1.jpg","gallery":["/sardinia-discovery-travels/escursioni/tiscali-1.jpg","/sardinia-discovery-travels/escursioni/tiscali-2.jpg","/sardinia-discovery-travels/escursioni/tiscali-3.jpg","/sardinia-discovery-travels/escursioni/tiscali-4.jpg"],"duration":"$undefined","when":{"en":"8:30–9:00, return 15:00–16:00","it":"8.30–9.00, rientro 15.00–16.00"},"place":"$1:1:props:children:props:children:0:props:children:1:props:cards:1:place","blocks":[{"title":{"en":"Route","it":"Percorso"},"lines":[{"en":"Departure from your accommodation (Dorgali or Cala Gonone) by off-road vehicle.","it":"Partenza dalla propria struttura (Dorgali o Cala Gonone) con i fuoristrada."},{"en":"Drive along the road that crosses the Lanaitho Valley to reach the trailhead.","it":"Si percorre la strada che attraversa la Valle di Lanaitho fino all’attacco del sentiero."},{"en":"The trek follows the steep limestone cliffs of Monte Tiscali and continues along paths once used by the charcoal burners.","it":"Il trekking segue le ripide falesie calcaree del Monte Tiscali e continua sui sentieri tracciati dai carbonai."},{"en":"After the visit, return to the off-road vehicles, where (if included in your package) a lunch of typical cold local products is served.","it":"Al termine della visita si rientra verso i fuoristrada, dove viene servito (se incluso nel pacchetto scelto) il pranzo a base di prodotti freddi tipici della zona."}]},{"title":{"en":"Departure and return","it":"Partenza e rientro"},"lines":["$1:1:props:children:props:children:0:props:children:1:props:cards:4:when"]},{"title":{"en":"What's included","it":"Incluso"},"lines":["$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:2:lines:0","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:2:lines:1","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:2:lines:2"]},{"title":{"en":"What to bring","it":"Cosa portare"},"lines":["$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:0","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:1","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:2","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:3","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:4","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:5"]}]},{"group":"escursioni","slug":"supramonte","title":{"en":"Supramonte, with lunch with the shepherd","it":"Supramonte, e pranzo con pastore"},"badge":"$1:1:props:children:props:children:0:props:children:1:props:cards:1:badge","text":{"en":"The Supramonte is a vast limestone and dolomitic mountain complex formed by carbonate plateaus in central-eastern Sardinia. Its expanse, covering 35,000 hectares, spans Dorgali, Oliena, Orgosolo, Urzulei and Baunei. In both itineraries the landscapes are breathtaking, with sites of historical and natural interest. Lunch with traditional roasts and local products is preceded by a visit to the ancient shepherds’ huts.","it":"Il Supramonte è un vasto complesso montuoso calcareo-dolomitico formato da altopiani carbonatici che occupa la parte centro-orientale della Sardegna. La sua estensione, 35 mila ettari, racchiude i territori di Dorgali, Oliena, Orgosolo, Urzulei e Baunei. In entrambi gli itinerari i paesaggi sono mozzafiato, con svariati siti di interesse storico e naturalistico. Il pranzo, a base di arrosti tipici e prodotti tradizionali del Supramonte, è preceduto dalla visita agli antichi ovili dei caprai."},"image":"/sardinia-discovery-travels/escursioni/supramonte-1.jpg","gallery":["/sardinia-discovery-travels/escursioni/supramonte-1.jpg","/sardinia-discovery-travels/escursioni/supramonte-2.jpg","/sardinia-discovery-travels/escursioni/supramonte-3.jpg"],"duration":"$undefined","when":{"en":"8:30–9:00, return 15:00–16:00","it":"8.30–9.00, rientro 15.00–16.00"},"place":"$1:1:props:children:props:children:0:props:children:1:props:cards:1:place","blocks":[{"title":{"en":"Route","it":"Percorso"},"lines":[{"en":"Departure from your accommodation (Dorgali or Cala Gonone) by off-road vehicle.","it":"Partenza dalla propria struttura (Dorgali o Cala Gonone) con i fuoristrada."},{"en":"Journey through the landscapes of the Supramonte before stopping to visit the ancient shepherd huts.","it":"Si attraversano i paesaggi del Supramonte prima della visita agli antichi ovili dei caprai."},{"en":"Lunch with roasts and traditional local products from the Supramonte.","it":"Pranzo a base di arrosti tipici e prodotti tradizionali del Supramonte."},{"en":"After the meal, continue exploring the surrounding area, learning about the region’s cultural and natural heritage.","it":"Dopo il pranzo si prosegue alla scoperta del territorio circostante, tra siti di interesse storico e naturalistico."}]},{"title":{"en":"Departure and return","it":"Partenza e rientro"},"lines":["$1:1:props:children:props:children:0:props:children:1:props:cards:5:when"]},{"title":{"en":"What's included","it":"Incluso"},"lines":["$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:2:lines:0","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:2:lines:1","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:2:lines:2"]},{"title":{"en":"What to bring","it":"Cosa portare"},"lines":[{"en":"Comfortable shoes","it":"Scarpe comode"},"$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:1","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:2","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:3","$1:1:props:children:props:children:0:props:children:1:props:cards:1:blocks:3:lines:5"]}]}],"showTitle":false}]]}],"$L26"]}]}],"$L27"]
28:I["2de78b0c6cdc",[],"FloatingActions",1]
26:["$","$L1e",null,{}]
27:["$","$L28",null,{}]
