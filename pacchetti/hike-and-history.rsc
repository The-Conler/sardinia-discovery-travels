:HL["/sardinia-discovery-travels/_next/static/css/index.BBaJd3s8.css","style"     ]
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
})();0:{"__route":"route:/pacchetti/hike-and-history","__interceptionContext":null,"__layoutIds":["layout:/"],"__rootLayout":"/","__sourcePage":"/sardinia-discovery-travels/pacchetti/[slug]/page","page:/pacchetti/hike-and-history":"$L1","layout:/":[[[["$","link","css:/_next/static/css/index.BBaJd3s8.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.BBaJd3s8.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.BBaJd3s8.css"}],"$undefined"],["$","html",null,{"lang":"en","suppressHydrationWarning":true,"children":[["$","head",null,{"children":[["$","link",null,{"rel":"expect","href":"#vt-wipe","blocking":"render"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"$2"}}],"$L3","$L4","$L5","$L6","$L7","$L8","$L9","$La","$Lb","$Lc","$Ld","$Le"]}],"$Lf"]}]],"$L10"],"route:/pacchetti/hike-and-history":"$L11","__layoutFlags":{"layout:/":"s"},"__artifactCompatibility":{"schemaVersion":1,"graphVersion":"app-route-graph:897403cec0283604","deploymentVersion":"53414c0e-6836-4c4e-a813-027021b0d09f","appElementsSchemaVersion":1,"rscPayloadSchemaVersion":1,"rootBoundaryId":"/","renderEpoch":null},"__renderObservation":{"schemaVersion":1,"output":{"kind":"app-rsc","mountedSlotsFingerprint":null,"renderEpoch":null,"rootBoundaryId":"/","routeId":"route:/pacchetti/hike-and-history"},"completeness":"partial","boundaryOutcome":{"kind":"unknown"},"requestApis":[{"kind":"connection","status":"unknown"},{"kind":"cookies","status":"unknown"},{"kind":"draftMode","status":"unknown"},{"kind":"headers","status":"unknown"},{"kind":"params","status":"observed"},{"kind":"searchParams","status":"unknown"}],"dynamicFetches":[],"cacheTags":["/sardinia-discovery-travels/pacchetti/hike-and-history","_N_T_/layout","_N_T_/pacchetti/[slug]/layout","_N_T_/pacchetti/[slug]/page","_N_T_/pacchetti/hike-and-history","_N_T_/pacchetti/layout"],"pathTags":["/sardinia-discovery-travels/pacchetti/hike-and-history"],"cacheability":"unknown","downgrade":{"target":"freshRender","reasons":[{"code":"CP_DOWNGRADE_CACHEABILITY_UNKNOWN","target":"freshRender"},{"code":"CP_DOWNGRADE_INCOMPLETE_OBSERVATION","completeness":"partial","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"connection","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"cookies","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"draftMode","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"headers","target":"freshRender"},{"code":"CP_DOWNGRADE_PUBLIC_REQUEST_API","requestApi":"params","target":"publicVariant"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"searchParams","target":"freshRender"}],"fallback":{"kind":"breakerFallback","code":"CP_PRIVATE_DYNAMIC_DOWNGRADE","mode":"renderFresh","scope":"affectedOutput","fields":{"reasonCodes":["CP_DOWNGRADE_CACHEABILITY_UNKNOWN","CP_DOWNGRADE_INCOMPLETE_OBSERVATION","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_PUBLIC_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API"],"target":"freshRender"}},"isPublicCacheCandidate":false}}}
13:I["8c0f216c4604",[],"Children",1]
14:I["60f387d9e0f4",[],"default",1]
16:I["593f344dc510",[],"GlobalErrorBoundary",1]
17:I["0b874ad30386",[],"default",1]
18:I["593f344dc510",[],"ErrorBoundary",1]
19:I["15c18cfaeeff",[],"LayoutSegmentProvider",1]
1a:I["8c0f216c4604",[],"Slot",1]
1b:I["593f344dc510",[],"NotFoundBoundary",1]
1c:I["fb8df7f31d30",[],"SiteHeader",1]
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
15:Td54,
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
          f:["$","body",null,{"className":"__variable_geist_013ydlh __variable_geist_mono_0bm7fsx __variable_playfair_display_0y5gggp __variable_caveat_09o25g0 antialiased","children":[["$","$L13",null,{}],["$","div",null,{"className":"vt-backdrop","aria-hidden":"true"}],["$","div",null,{"className":"vt-wipe","id":"vt-wipe","aria-hidden":"true"}],["$","$L14",null,{"id":"home-about-animations","strategy":"afterInteractive","children":"$15"}]]}]
10:null
11:[[["$","meta",null,{"charSet":"utf-8"}],[["$","title","0",{"children":"Hike and History | Sardinia Discovery Travels"}],["$","meta","1",{"name":"description","content":"Between nature, history and traditions, this tour takes us to discover a more authentic and less known Sardinia. We walk along ancient paths among oaks and Mediterranean vegetation, visiting some of the island’s most iconic and mysterious historical sites. There is also the chance to taste typical, genuine local cuisine, enriched by wines and liqueurs made according to ancient traditions."}],["$","meta","2",{"property":"og:title","content":"Hike and History | Sardinia Discovery Travels"}],["$","meta","3",{"property":"og:description","content":"Between nature, history and traditions, this tour takes us to discover a more authentic and less known Sardinia. We walk along ancient paths among oaks and Mediterranean vegetation, visiting some of the island’s most iconic and mysterious historical sites. There is also the chance to taste typical, genuine local cuisine, enriched by wines and liqueurs made according to ancient traditions."}],["$","meta","4",{"property":"og:url","content":"https://sardiniadiscoverytravels.com/pacchetti/hike-and-history"}],["$","meta","5",{"property":"og:site_name","content":"Sardinia Discovery Travels"}],["$","meta","6",{"property":"og:type","content":"website"}],["$","meta","7",{"property":"og:locale","content":"en_US"}],["$","meta","8",{"property":"og:image","content":"https://sardiniadiscoverytravels.com/og-image.jpg"}],["$","meta","9",{"property":"og:image:width","content":"1200"}],["$","meta","10",{"property":"og:image:height","content":"630"}],["$","meta","11",{"property":"og:image:alt","content":"A motor yacht crossing clear turquoise water off the coast of Sardinia"}],["$","meta","12",{"name":"twitter:card","content":"summary_large_image"}],["$","meta","13",{"name":"twitter:title","content":"Hike and History | Sardinia Discovery Travels"}],["$","meta","14",{"name":"twitter:description","content":"Between nature, history and traditions, this tour takes us to discover a more authentic and less known Sardinia. We walk along ancient paths among oaks and Mediterranean vegetation, visiting some of the island’s most iconic and mysterious historical sites. There is also the chance to taste typical, genuine local cuisine, enriched by wines and liqueurs made according to ancient traditions."}],["$","meta","15",{"name":"twitter:image","content":"https://sardiniadiscoverytravels.com/og-image.jpg"}],["$","link","16",{"rel":"shortcut icon","href":"/sardinia-discovery-travels/favicon.svg"}],["$","link","17",{"rel":"icon","href":"/sardinia-discovery-travels/favicon.svg"}],["$","link","18",{"rel":"canonical","href":"https://sardiniadiscoverytravels.com/pacchetti/hike-and-history"}]],[["$","meta","0",{"name":"viewport","content":"width=device-width, initial-scale=1"}]]],["$","$L16",null,{"fallback":"$17","children":["$","$L18",null,{"fallback":"$17","children":["$","$L19",null,{"providerId":"layout:/","segmentMap":{"children":["pacchetti","hike-and-history"]},"children":["$","$L1a",null,{"id":"layout:/","parallelSlots":"$undefined","children":["$","$L1b",null,{"resetKey":"pacchetti","fallback":[[["$","link","css:/_next/static/css/index.BBaJd3s8.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.BBaJd3s8.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.BBaJd3s8.css"}],"$undefined"],[["$","$L1c",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],"$L1d"]}]}],"$L1e"]}]}]]],"children":"$L1f"}]}]}]}]}],null,null]
20:I["9276801271d6",[],"AppRouterScrollTarget",1]
21:I["593f344dc510",[],"RedirectBoundary",1]
1d:["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"aria-hidden":"true","children":"→"}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"aria-hidden":"true","children":"→"}]}]]}]]}]
1e:["$","footer",null,{"id":"main-footer","className":"site-footer","aria-label":"Footer","children":[["$","div",null,{"className":"site-footer-main","children":[["$","div",null,{"className":"site-footer-left","children":[["$","img",null,{"className":"site-footer-logo","src":"/sardinia-discovery-travels/sardinia-logo.png","alt":"Sardinia Discovery Travels","loading":"lazy","decoding":"async"}],["$","nav",null,{"className":"site-footer-nav","aria-label":"Footer navigation","children":[["$","a",null,{"href":"/sardinia-discovery-travels/","children":"Explore"}],["$","a",null,{"href":"/sardinia-discovery-travels/#experiences","children":"Experiences"}],["$","a",null,{"href":"/sardinia-discovery-travels/destinations/north-sardinia","children":"North Sardinia"}],["$","a",null,{"href":"/sardinia-discovery-travels/pacchetti","children":"Packages"}],["$","a",null,{"href":"/sardinia-discovery-travels/about","children":"About"}],["$","a",null,{"href":"/sardinia-discovery-travels/contact","children":"Contact"}]]}],["$","p",null,{"children":"Tailor-made Sardinia journeys, private discoveries, and island moments shaped around your rhythm."}],["$","div",null,{"className":"site-footer-socials","aria-label":"Social links","children":["$","a",null,{"href":"/sardinia-discovery-travels/#faq","children":"FAQ"}]}]]}],["$","div",null,{"className":"site-footer-links","aria-label":"Footer pages","children":[["$","a",null,{"href":"/sardinia-discovery-travels/off-road","children":"4x4 Off Road"}],["$","a",null,{"href":"/sardinia-discovery-travels/private-transfers","children":"Private Transfers"}],["$","a",null,{"href":"/sardinia-discovery-travels/hotels","children":"Hotels"}]]}]]}],["$","div",null,{"className":"site-footer-business","aria-label":"Business and insurance information","children":[["$","p",null,{"children":"REVO Speciality LiabilityXTravel Agencies N.OX00052607 | Allianz Enterprise RC N.506336849"}],["$","p",null,{"children":"Sardinia Discovery Travels di Claudio Alias | P.IVA 03012880906 | Cod.Fisc LSACLD95H16L093P | Via Giovanni XXIII 2/a, 07029 Tempio Pausania, Sassari | Bacino SUAP Tempio Pausania N. Protocollo 4894"}]]}],["$","div",null,{"className":"site-footer-bottom","children":["$","p",null,{"children":"© 2026 Sardinia Discovery Travels"}]}],["$","img",null,{"className":"site-footer-image","src":"https://images.unsplash.com/photo-1609503888208-3cea9d5877c2?auto=format&fit=crop&w=2560&q=85","alt":"Boat on turquoise water in Sardinia’s La Maddalena archipelago","loading":"lazy","decoding":"async"}]]}]
1f:["$","$L1b",null,{"resetKey":"[\"pacchetti\",\"slug|hike-and-history|d\"]","fallback":[[["$","link","css:/_next/static/css/index.BBaJd3s8.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.BBaJd3s8.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.BBaJd3s8.css"}],"$undefined"],[["$","$L1c",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"aria-hidden":"true","children":"→"}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"aria-hidden":"true","children":"→"}]}]]}]]}]]}]}],["$","footer",null,{"id":"main-footer","className":"site-footer","aria-label":"Footer","children":[["$","div",null,{"className":"site-footer-main","children":[["$","div",null,{"className":"site-footer-left","children":[["$","img",null,{"className":"site-footer-logo","src":"/sardinia-discovery-travels/sardinia-logo.png","alt":"Sardinia Discovery Travels","loading":"lazy","decoding":"async"}],["$","nav",null,{"className":"site-footer-nav","aria-label":"Footer navigation","children":[["$","a",null,{"href":"/sardinia-discovery-travels/","children":"Explore"}],["$","a",null,{"href":"/sardinia-discovery-travels/#experiences","children":"Experiences"}],["$","a",null,{"href":"/sardinia-discovery-travels/destinations/north-sardinia","children":"North Sardinia"}],["$","a",null,{"href":"/sardinia-discovery-travels/pacchetti","children":"Packages"}],["$","a",null,{"href":"/sardinia-discovery-travels/about","children":"About"}],["$","a",null,{"href":"/sardinia-discovery-travels/contact","children":"Contact"}]]}],["$","p",null,{"children":"Tailor-made Sardinia journeys, private discoveries, and island moments shaped around your rhythm."}],["$","div",null,{"className":"site-footer-socials","aria-label":"Social links","children":["$","a",null,{"href":"/sardinia-discovery-travels/#faq","children":"FAQ"}]}]]}],["$","div",null,{"className":"site-footer-links","aria-label":"Footer pages","children":[["$","a",null,{"href":"/sardinia-discovery-travels/off-road","children":"4x4 Off Road"}],["$","a",null,{"href":"/sardinia-discovery-travels/private-transfers","children":"Private Transfers"}],["$","a",null,{"href":"/sardinia-discovery-travels/hotels","children":"Hotels"}]]}]]}],["$","div",null,{"className":"site-footer-business","aria-label":"Business and insurance information","children":[["$","p",null,{"children":"REVO Speciality LiabilityXTravel Agencies N.OX00052607 | Allianz Enterprise RC N.506336849"}],["$","p",null,{"children":"Sardinia Discovery Travels di Claudio Alias | P.IVA 03012880906 | Cod.Fisc LSACLD95H16L093P | Via Giovanni XXIII 2/a, 07029 Tempio Pausania, Sassari | Bacino SUAP Tempio Pausania N. Protocollo 4894"}]]}],["$","div",null,{"className":"site-footer-bottom","children":["$","p",null,{"children":"© 2026 Sardinia Discovery Travels"}]}],["$","img",null,{"className":"site-footer-image","src":"https://images.unsplash.com/photo-1609503888208-3cea9d5877c2?auto=format&fit=crop&w=2560&q=85","alt":"Boat on turquoise water in Sardinia’s La Maddalena archipelago","loading":"lazy","decoding":"async"}]]}]]}]}]]],"children":["$","$L20",null,{"children":["$","$L21",null,{"children":[["$","$L19",null,{"providerId":"page:/pacchetti/hike-and-history","segmentMap":{"children":["__PAGE__"]},"children":["$","$L1a",null,{"id":"page:/pacchetti/hike-and-history"}]}],null]}]}]}]
:HL["/sardinia-discovery-travels/_next/static/css/pacchetti.CzKKZLd0.css","style"     ]
1:[[["$","link","css:/_next/static/css/pacchetti.CzKKZLd0.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/pacchetti.CzKKZLd0.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/pacchetti.CzKKZLd0.css"}],"$undefined"],"$L22"]
23:I["3c891c197c1f",[],"PackageDetail",1]
22:[["$","$L1c",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"children":["$","$L23",null,{"pkg":{"example":false,"slug":"hike-and-history","theme":"cultura","zone":null,"days":7,"nights":6,"priceFrom":null,"images":["/sardinia-discovery-travels/pacchetti/hike-and-history/monte-novo-san-giovanni.jpg","/sardinia-discovery-travels/pacchetti/hike-and-history/su-romanzesu.jpg","/sardinia-discovery-travels/pacchetti/hike-and-history/su-tempiesu.jpg","/sardinia-discovery-travels/pacchetti/hike-and-history/nuraghe-mannu.jpg"],"dates":[],"it":{"title":"Cammini e storia","intro":"Tra natura, storia e tradizioni, questo viaggio porta a scoprire la Sardegna più autentica e meno conosciuta. Si cammina su sentieri antichi, tra querce e vegetazione mediterranea, visitando alcuni dei siti storici più iconici e misteriosi dell’isola. C’è anche l’occasione di assaggiare la cucina tipica e genuina del territorio, arricchita da vini e liquori fatti secondo tradizioni antiche.","days":[{"title":"Arrivo a Olbia e trasferimento a Bitti","text":"Arrivo a Olbia (aeroporto consigliato) e trasferimento a Bitti.\nPernottamento in un hotel a Bitti."},{"title":"Trekking: Bitti – Su Romanzesu","text":"Distanza: 12 km. Dislivello: 90 m.\nTrasferimento di rientro in hotel.\nSi parte a piedi direttamente dalla struttura. Camminando tra foreste di querce e campagne si raggiunge il sito nuragico di Su Romanzesu, una testimonianza ben conservata della civiltà nuragica, che risale all’età del Bronzo (1500 a.C.). Vale decisamente la pena fare una visita guidata del sito. Un pranzo al sacco viene organizzato sul posto, poi il bus riporta in hotel.\nPernottamento a Bitti."},{"title":"Trekking: Bitti – Su Tempiesu","text":"Distanza: 14 km. Dislivello: 245 m.\nTrasferimento a Lollove.\nDi nuovo si parte a piedi dalla struttura, verso un altro monumento spettacolare dell’età nuragica: la fonte sacra di Su Tempiesu. Il percorso è un po’ più impegnativo rispetto al giorno precedente. Una volta arrivati, pranzo al sacco e visita del monumento e del piccolo museo accanto. Il bus porta poi alla sistemazione successiva, nel paese di Lollove. Frazione di Nuoro, Lollove è un piccolo gruppo di case che, con soli 13 abitanti, dà davvero l’impressione che il tempo si sia fermato.\nPernottamento in un agriturismo a Lollove."},{"title":"Trekking: Lollove – cascata Bau Sa Mela – Lollove","text":"Distanza: 9,5 km. Dislivello: 580 m.\nPernottamento e corso di cucina a Lollove.\nLa giornata è dedicata interamente alla natura. Si cammina su un sentiero aspro, tra querce, olivi e imponenti rocce granitiche che rendono il paesaggio duro e selvaggio. La meta è la spettacolare e remota cascata del Rio Sa Mela. Dopo qualche foto e, se si vuole, un tuffo nelle acque fresche del piccolo fiume, si rientra sullo stesso sentiero all’agriturismo, dove aspetta un corso di cucina seguito da una cena tradizionale."},{"title":"Trekking a Monte Novo San Giovanni e trasferimento a Orgosolo","text":"Trasferimento a Funtana Bona.\nTrekking a Monte Novo San Giovanni. Distanza: 8,5 km. Dislivello: 370 m.\nTrasferimento a Orgosolo.\nSi lascia Lollove per Monte Novo San Giovanni (50 minuti di viaggio). L’escursione porta alle pendici meridionali del Supramonte, un imponente altopiano carsico, un tempo noto come dimora di banditi e predoni, oggi meta di escursionisti e mountain biker. La vista dalla cima è assolutamente mozzafiato. Un breve trasferimento di 20 minuti porta alla sistemazione successiva, nel paese di Orgosolo, noto per i murales e anche per il cibo e il vino.\nPernottamento in un agriturismo a Orgosolo."},{"title":"Trasferimento a Cala Gonone e giornata di riposo","text":"Trasferimento a Cala Gonone.\nGiornata di riposo, con una degustazione di vino nel pomeriggio.\nSi va verso la costa, nel paese di Cala Gonone, un villaggio turistico piacevole, per una giornata di meritato riposo: un tuffo nelle acque cristalline, un gelato e della buona cucina di mare. Nel pomeriggio è prevista una degustazione in una cantina locale, nota per la produzione di Cannonau.\nPernottamento in un hotel a Cala Gonone."},{"title":"Kayak al mattino (oppure trekking a Cala Luna)","text":"Distanza: 5,5 km. Dislivello: 220 m.\nDopo un breve trasferimento (5 minuti) si raggiunge la piccola spiaggia di Cala Fuili, da cui si partono in canoe verso la spiaggia di Cala Luna. Si naviga per circa 5 km in acque cristalline, pagaiando tra spiagge nascoste e falesie calcaree.\nIn alternativa, si può raggiungere Cala Luna con un sentiero semicostiero che si snoda tra viste mozzafiato e tratti di vegetazione.\nUna volta a Cala Luna, si può pranzare in spiaggia e rientrare a Cala Gonone in barca."}],"included":[],"excluded":[]},"en":{"title":"Hike and History","intro":"Between nature, history and traditions, this tour takes us to discover a more authentic and less known Sardinia. We walk along ancient paths among oaks and Mediterranean vegetation, visiting some of the island’s most iconic and mysterious historical sites. There is also the chance to taste typical, genuine local cuisine, enriched by wines and liqueurs made according to ancient traditions.","days":[{"title":"Arrival in Olbia and transfer to Bitti","text":"Arrival in Olbia (suggested airport) and transfer to Bitti.\nOvernight in a hotel in Bitti."},{"title":"Hike: Bitti – Su Romanzesu","text":"Distance: 12 km. Elevation: 90 m.\nTransfer back to the hotel.\nToday we start hiking directly from the hotel. Walking through oak forests and rural areas, we reach the Nuragic site of Su Romanzesu, a well-preserved testimony to the Nuragic civilisation, dating back to the Bronze Age (1500 BC). A guided visit of the site is well worth it. A picnic lunch is organised on the spot, then the bus takes us back to the hotel.\nOvernight in Bitti."},{"title":"Hike: Bitti – Su Tempiesu","text":"Distance: 14 km. Elevation: 245 m.\nTransfer to Lollove.\nAgain we start from the hotel, walking to another spectacular Nuragic monument: the holy spring of Su Tempiesu. The hike is a little more demanding than the day before. At the destination we enjoy a picnic lunch and visit the monument and the small museum nearby. The bus then takes us to the next accommodation, in the village of Lollove. A hamlet of Nuoro, Lollove is a small group of houses; with only 13 inhabitants, it really gives the feeling that time has stopped.\nOvernight in an agriturismo in Lollove."},{"title":"Hike: Lollove – Bau Sa Mela waterfall – Lollove","text":"Distance: 9.5 km. Elevation: 580 m.\nOvernight and a cooking class in Lollove.\nToday’s route is entirely given to nature. We walk on a rugged path, among oaks, olive trees and imposing granite rocks that make the landscape harsh and wild. Our destination is the spectacular and remote Rio Sa Mela waterfall. After a few photographs, and perhaps a dip in the cool water of the small river, we return by the same path to the agriturismo, where a cooking class is followed by a traditional dinner."},{"title":"Hike to Monte Novo San Giovanni and transfer to Orgosolo","text":"Transfer to Funtana Bona.\nHike to Monte Novo San Giovanni. Distance: 8.5 km. Elevation: 370 m.\nTransfer to Orgosolo.\nWe leave Lollove for Monte Novo San Giovanni (50-minute drive). The hike takes us to the southern slopes of the Supramonte, an imposing karst plateau, once known as a home to bandits and kidnappers, today a destination for hikers and mountain bikers. The view from the top is absolutely breathtaking. A short transfer of 20 minutes takes us to the next accommodation in Orgosolo, a village known for its murals, and for its food and wine.\nOvernight in an agriturismo in Orgosolo."},{"title":"Transfer to Cala Gonone and a rest day","text":"Transfer to Cala Gonone.\nRest day, with a wine tasting in the afternoon.\nWe move to the coast, to Cala Gonone, a charming tourist village, for a well-deserved rest day: a dip in the crystal-clear water, ice cream, and seafood. In the afternoon there is a wine tasting at a local winery, known for Cannonau.\nOvernight in a hotel in Cala Gonone."},{"title":"Kayak in the morning (or hiking to Cala Luna)","text":"Distance: 5.5 km. Elevation: 220 m.\nAfter a short transfer (5 min) we reach the small beach of Cala Fuili, and launch the canoes for the beach of Cala Luna. We navigate for about 5 km in crystal-clear water, paddling between hidden beaches and limestone cliffs.\nAlternatively, we can reach Cala Luna on a semi-coastal path that winds between breathtaking views and stretches of vegetation.\nOnce at Cala Luna, we can have lunch by the beach, then take the boat back to Cala Gonone."}],"included":[],"excluded":[]}}}]}],"$L24"]}]}]]
24:["$","footer",null,{"id":"main-footer","className":"site-footer","aria-label":"Footer","children":[["$","div",null,{"className":"site-footer-main","children":[["$","div",null,{"className":"site-footer-left","children":[["$","img",null,{"className":"site-footer-logo","src":"/sardinia-discovery-travels/sardinia-logo.png","alt":"Sardinia Discovery Travels","loading":"lazy","decoding":"async"}],["$","nav",null,{"className":"site-footer-nav","aria-label":"Footer navigation","children":[["$","a",null,{"href":"/sardinia-discovery-travels/","children":"Explore"}],["$","a",null,{"href":"/sardinia-discovery-travels/#experiences","children":"Experiences"}],["$","a",null,{"href":"/sardinia-discovery-travels/destinations/north-sardinia","children":"North Sardinia"}],["$","a",null,{"href":"/sardinia-discovery-travels/pacchetti","children":"Packages"}],["$","a",null,{"href":"/sardinia-discovery-travels/about","children":"About"}],["$","a",null,{"href":"/sardinia-discovery-travels/contact","children":"Contact"}]]}],["$","p",null,{"children":"Tailor-made Sardinia journeys, private discoveries, and island moments shaped around your rhythm."}],["$","div",null,{"className":"site-footer-socials","aria-label":"Social links","children":["$","a",null,{"href":"/sardinia-discovery-travels/#faq","children":"FAQ"}]}]]}],["$","div",null,{"className":"site-footer-links","aria-label":"Footer pages","children":[["$","a",null,{"href":"/sardinia-discovery-travels/off-road","children":"4x4 Off Road"}],["$","a",null,{"href":"/sardinia-discovery-travels/private-transfers","children":"Private Transfers"}],["$","a",null,{"href":"/sardinia-discovery-travels/hotels","children":"Hotels"}]]}]]}],["$","div",null,{"className":"site-footer-business","aria-label":"Business and insurance information","children":[["$","p",null,{"children":"REVO Speciality LiabilityXTravel Agencies N.OX00052607 | Allianz Enterprise RC N.506336849"}],["$","p",null,{"children":"Sardinia Discovery Travels di Claudio Alias | P.IVA 03012880906 | Cod.Fisc LSACLD95H16L093P | Via Giovanni XXIII 2/a, 07029 Tempio Pausania, Sassari | Bacino SUAP Tempio Pausania N. Protocollo 4894"}]]}],["$","div",null,{"className":"site-footer-bottom","children":["$","p",null,{"children":"© 2026 Sardinia Discovery Travels"}]}],["$","img",null,{"className":"site-footer-image","src":"https://images.unsplash.com/photo-1609503888208-3cea9d5877c2?auto=format&fit=crop&w=2560&q=85","alt":"Boat on turquoise water in Sardinia’s La Maddalena archipelago","loading":"lazy","decoding":"async"}]]}]
