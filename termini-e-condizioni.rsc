:HL["/sardinia-discovery-travels/_next/static/css/index.BRzK4HYn.css","style"     ]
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
})();0:{"__route":"route:/termini-e-condizioni","__interceptionContext":null,"__layoutIds":["layout:/"],"__rootLayout":"/","__sourcePage":"/sardinia-discovery-travels/termini-e-condizioni/page","page:/termini-e-condizioni":"$L1","layout:/":[[[["$","link","css:/_next/static/css/index.BRzK4HYn.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.BRzK4HYn.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.BRzK4HYn.css"}],"$undefined"],["$","html",null,{"lang":"en","suppressHydrationWarning":true,"children":[["$","head",null,{"children":[["$","meta",null,{"name":"viewport","content":"width=device-width, initial-scale=1, viewport-fit=cover"}],["$","meta",null,{"name":"theme-color","content":"#1f1d1c"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){function fit(){document.querySelectorAll('meta[name=\"viewport\"]').forEach(function(meta){if(!/viewport-fit\\s*=/.test(meta.content))meta.content+=\", viewport-fit=cover\";});}fit();document.addEventListener(\"DOMContentLoaded\",fit);new MutationObserver(fit).observe(document.documentElement,{childList:true,subtree:true});})();"}}],["$","link",null,{"rel":"expect","href":"#vt-wipe","blocking":"render"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"$2"}}],"$L3","$L4","$L5","$L6","$L7","$L8","$L9","$La","$Lb","$Lc","$Ld","$Le"]}],"$Lf"]}]],"$L10"],"route:/termini-e-condizioni":"$L11","__layoutFlags":{"layout:/":"s"},"__artifactCompatibility":{"schemaVersion":1,"graphVersion":"app-route-graph:86dbc8bf5a7adac0","deploymentVersion":"9a834da2-524f-40e7-98bd-d56e9ebce169","appElementsSchemaVersion":1,"rscPayloadSchemaVersion":1,"rootBoundaryId":"/","renderEpoch":null},"__renderObservation":{"schemaVersion":1,"output":{"kind":"app-rsc","mountedSlotsFingerprint":null,"renderEpoch":null,"rootBoundaryId":"/","routeId":"route:/termini-e-condizioni"},"completeness":"partial","boundaryOutcome":{"kind":"unknown"},"requestApis":[{"kind":"connection","status":"unknown"},{"kind":"cookies","status":"unknown"},{"kind":"draftMode","status":"unknown"},{"kind":"headers","status":"unknown"},{"kind":"params","status":"unknown"},{"kind":"searchParams","status":"unknown"}],"dynamicFetches":[],"cacheTags":["/sardinia-discovery-travels/termini-e-condizioni","_N_T_/layout","_N_T_/termini-e-condizioni","_N_T_/termini-e-condizioni/layout","_N_T_/termini-e-condizioni/page"],"pathTags":["/sardinia-discovery-travels/termini-e-condizioni"],"cacheability":"unknown","downgrade":{"target":"freshRender","reasons":[{"code":"CP_DOWNGRADE_CACHEABILITY_UNKNOWN","target":"freshRender"},{"code":"CP_DOWNGRADE_INCOMPLETE_OBSERVATION","completeness":"partial","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"connection","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"cookies","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"draftMode","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"headers","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"params","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"searchParams","target":"freshRender"}],"fallback":{"kind":"breakerFallback","code":"CP_PRIVATE_DYNAMIC_DOWNGRADE","mode":"renderFresh","scope":"affectedOutput","fields":{"reasonCodes":["CP_DOWNGRADE_CACHEABILITY_UNKNOWN","CP_DOWNGRADE_INCOMPLETE_OBSERVATION","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API"],"target":"freshRender"}},"isPublicCacheCandidate":false}}}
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
12:Tbb1,(function () {
  var root = document.documentElement;
  var lastWidth = window.innerWidth;
  function setUnits(forceHeight) {
    var width = window.innerWidth;
    root.style.setProperty('--ivw', (width / 100) + 'px');
    root.style.setProperty('--icw', (root.clientWidth / 100) + 'px');
    var touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    var phone = width < 1024;
    // iOS Safari fires resize when the URL bar collapses. A height-only change
    // must not rewrite --ivh, or every section sized with --vh jumps mid-scroll.
    if (forceHeight || !root.style.getPropertyValue('--ivh') || (!touch && !phone) || width !== lastWidth) {
      root.style.setProperty('--ivh', (window.innerHeight / 100) + 'px');
    }
    lastWidth = width;
  }
  setUnits(true);
  window.addEventListener('resize', function () { setUnits(false); });
  window.addEventListener('orientationchange', function () { setUnits(true); });
  document.addEventListener('DOMContentLoaded', function () { setUnits(false); });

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
16:Td86,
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
ScrollTrigger.config({ ignoreMobileResize: true });

var smoothContent = document.getElementById('smooth-content');
var smoother = document.getElementById('smooth-wrapper') && smoothContent
  ? ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.2,
      smoothTouch: 0,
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
11:[[["$","meta",null,{"charSet":"utf-8"}],[["$","title","0",{"children":"Terms and conditions | Sardinia Discovery Travels"}],["$","meta","1",{"name":"description","content":"Terms and conditions of Sardinia Discovery Travels."}],["$","meta","2",{"property":"og:title","content":"Terms and conditions | Sardinia Discovery Travels"}],["$","meta","3",{"property":"og:description","content":"Terms and conditions of Sardinia Discovery Travels."}],["$","meta","4",{"property":"og:url","content":"https://sardiniadiscoverytravels.com/termini-e-condizioni"}],["$","meta","5",{"property":"og:site_name","content":"Sardinia Discovery Travels"}],["$","meta","6",{"property":"og:type","content":"website"}],["$","meta","7",{"property":"og:locale","content":"en_US"}],["$","meta","8",{"property":"og:image","content":"https://sardiniadiscoverytravels.com/og-image.jpg"}],["$","meta","9",{"property":"og:image:width","content":"1200"}],["$","meta","10",{"property":"og:image:height","content":"630"}],["$","meta","11",{"property":"og:image:alt","content":"A motor yacht crossing clear turquoise water off the coast of Sardinia"}],["$","meta","12",{"name":"twitter:card","content":"summary_large_image"}],["$","meta","13",{"name":"twitter:title","content":"Terms and conditions | Sardinia Discovery Travels"}],["$","meta","14",{"name":"twitter:description","content":"Terms and conditions of Sardinia Discovery Travels."}],["$","meta","15",{"name":"twitter:image","content":"https://sardiniadiscoverytravels.com/og-image.jpg"}],["$","link","16",{"rel":"shortcut icon","href":"/sardinia-discovery-travels/favicon.svg"}],["$","link","17",{"rel":"icon","href":"/sardinia-discovery-travels/favicon.svg"}],["$","link","18",{"rel":"canonical","href":"https://sardiniadiscoverytravels.com/termini-e-condizioni"}]],[["$","meta","0",{"name":"viewport","content":"width=device-width, initial-scale=1"}]]],["$","$L17",null,{"fallback":"$18","children":["$","$L19",null,{"fallback":"$18","children":["$","$L1a",null,{"providerId":"layout:/","segmentMap":{"children":["termini-e-condizioni"]},"children":["$","$L1b",null,{"id":"layout:/","parallelSlots":"$undefined","children":["$","$L1c",null,{"resetKey":"termini-e-condizioni","fallback":[[["$","link","css:/_next/static/css/index.BRzK4HYn.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.BRzK4HYn.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.BRzK4HYn.css"}],"$undefined"],[["$","$L1d",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"aria-hidden":"true","children":"→"}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"aria-hidden":"true","children":"→"}]}]]}]]}]]}]}],["$","$L1e",null,{}]]}]}]]],"children":["$","$L1c",null,{"resetKey":"[\"termini-e-condizioni\"]","fallback":[[["$","link","css:/_next/static/css/index.BRzK4HYn.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.BRzK4HYn.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.BRzK4HYn.css"}],"$undefined"],[["$","$L1d",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],"$L1f"]}]}],"$L20"]}]}]]],"children":"$L21"}]}]}]}]}]}],null,null]
22:I["9276801271d6",[],"AppRouterScrollTarget",1]
23:I["593f344dc510",[],"RedirectBoundary",1]
1f:["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"aria-hidden":"true","children":"→"}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"aria-hidden":"true","children":"→"}]}]]}]]}]
20:["$","$L1e",null,{}]
21:["$","$L22",null,{"children":["$","$L23",null,{"children":[["$","$L1a",null,{"providerId":"page:/termini-e-condizioni","segmentMap":{"children":["__PAGE__"]},"children":["$","$L1b",null,{"id":"page:/termini-e-condizioni"}]}],null]}]}]
:HL["/sardinia-discovery-travels/_next/static/css/terms.aXkr7xh_.css","style"     ]
1:[[["$","link","css:/_next/static/css/terms.aXkr7xh_.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/terms.aXkr7xh_.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/terms.aXkr7xh_.css"}],"$undefined"],[["$","$L1d",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"terms","children":[["$","header",null,{"className":"terms-head","children":["$","h1",null,{"children":"TERMS AND CONDITIONS"}]}],["$","div",null,{"className":"terms-layout","children":[["$","nav",null,{"className":"terms-index","aria-label":"On this page","children":[["$","a",null,{"href":"#key-points","children":"Key points"}],["$","a",null,{"href":"#booking","children":"1. Booking"}],["$","a",null,{"href":"#prices","children":"2. Prices and payment"}],["$","a",null,{"href":"#cancellations","children":"3. Cancellations and refunds"}],["$","a",null,{"href":"#liability","children":"4. Our liability"}],["$","a",null,{"href":"#health","children":"5. Health and safety"}],["$","a",null,{"href":"#weather","children":"6. Weather"}],["$","a",null,{"href":"#minors","children":"7. Minors"}],["$","a",null,{"href":"#transfers","children":"8. Transfers"}],["$","a",null,{"href":"#complaints","children":"9. Complaints"}],["$","a",null,{"href":"#privacy","children":"10. Privacy"}],["$","a",null,{"href":"#law","children":"11. Governing law"}],["$","a",null,{"href":"#changes","children":"12. Changes and acceptance"}]]}],["$","article",null,{"className":"terms-doc","children":[["$","hr",null,{"className":"terms-rule"}],["$","h2",null,{"id":"key-points","children":"Key Points"}],["$","ul",null,{"children":[["$","li",null,{"children":"Prices are in euro (EUR)."}],["$","li",null,{"children":"Card payments include a 3% processing fee. Bank transfers have no fee."}],["$","li",null,{"children":"Cancel in writing, as early as possible."}],["$","li",null,{"children":"Refunds are paid within 7 business days to your original payment method."}],["$","li",null,{"children":"Arrive 15 minutes early."}],["$","li",null,{"children":"Disclose any health conditions before booking."}],["$","li",null,{"children":"Our liability is limited to the price you paid."}],["$","li",null,{"children":"Disputes go to the courts of Tempio Pausania, Italy."}]]}],["$","hr",null,{"className":"terms-rule"}],["$","h2",null,{"id":"booking","children":"1. Booking"}],["$","ul",null,{"children":[["$","li",null,{"children":"A booking is confirmed when you accept these Terms, provide details for all Passengers, pay the deposit or full amount, and receive our written confirmation."}],["$","li",null,{"children":"Book at least 7 days ahead, subject to availability."}],["$","li",null,{"children":"Changes must be requested and confirmed in writing."}]]}],["$","h2",null,{"id":"prices","children":"2. Prices and Payment"}],["$","ul",null,{"children":[["$","li",null,{"children":"Prices are per person unless stated otherwise, and are in EUR."}],["$","li",null,{"children":"A deposit is due at booking. The balance is due 15 days before the service."}],["$","li",null,{"children":"Card payments include a 3% processing fee on the deposit and balance."}],["$","li",null,{"children":"If payment is late, we may cancel the booking and keep the deposit."}]]}],["$","h2",null,{"id":"cancellations","children":"3. Cancellations and Refunds"}],["$","table",null,{"children":[["$","thead",null,{"children":["$","tr",null,{"children":[["$","th",null,{"children":"Notice before service"}],["$","th",null,{"children":"Refund"}]]}]}],["$","tbody",null,{"children":[["$","tr",null,{"children":[["$","td",null,{"children":"More than 14 days"}],["$","td",null,{"children":"Full, minus 3% processing fee"}]]}],["$","tr",null,{"children":[["$","td",null,{"children":"3 to 14 days"}],["$","td",null,{"children":"50%"}]]}],["$","tr",null,{"children":[["$","td",null,{"children":"Less than 3 days or no-show"}],["$","td",null,{"children":"None"}]]}]]}]]}],["$","ul",null,{"children":[["$","li",null,{"children":"Private boat tours: full refund if cancelled more than 7 days before."}],["$","li",null,{"children":"Shared boat tours: full refund more than 48 hours before; 50% between 24 and 48 hours; none under 24 hours."}],["$","li",null,{"children":"We cancel (weather, sea conditions, too few bookings, technical problems, force majeure): you receive a full refund or free rescheduling."}],["$","li",null,{"children":"Refunds are paid within 7 business days to the original payment method."}]]}],"$L24","$L25","$L26","$L27","$L28","$L29","$L2a","$L2b","$L2c","$L2d","$L2e","$L2f","$L30","$L31","$L32","$L33","$L34","$L35","$L36","$L37","$L38","$L39"]}]]}]]}],"$L3a"]}]}],"$L3b"]]
3c:I["2de78b0c6cdc",[],"FloatingActions",1]
24:["$","h2",null,{"id":"liability","children":"4. Our Liability"}]
25:["$","ul",null,{"children":[["$","li",null,{"children":"Our total liability is limited to the price of the service you actually paid."}],["$","li",null,{"children":"We are not liable for indirect losses, such as lost profits, lost enjoyment, or emotional distress."}],["$","li",null,{"children":"We are not responsible for events beyond our control, such as weather, strikes, government restrictions, or pandemics."}],["$","li",null,{"children":"We are liable only for direct damages caused by our gross negligence or willful misconduct."}],["$","li",null,{"children":"Claims must be submitted in writing within 90 days of the service."}],["$","li",null,{"children":"Our civil liability insurance does not cover medical costs, trip cancellation, lost baggage, or evacuation. We strongly recommend personal travel insurance."}]]}]
26:["$","h2",null,{"id":"health","children":"5. Health and Safety"}]
27:["$","ul",null,{"children":[["$","li",null,{"children":"You confirm that you and all Passengers are fit for the booked services."}],["$","li",null,{"children":"Tell us before booking about heart conditions, balance disorders, mobility limits, breathing conditions, allergies, pregnancy, or recent surgery."}],["$","li",null,{"children":"Follow crew and guide instructions at all times, and wear life jackets when directed."}],["$","li",null,{"children":"Prohibited: illegal drugs, excessive alcohol, violent or disruptive behavior, unauthorized swimming or diving, and smoking outside designated areas."}],["$","li",null,{"children":"No pets on boats. Only small hand baggage is allowed on board."}]]}]
28:["$","h2",null,{"id":"weather","children":"6. Weather"}]
29:["$","ul",null,{"children":[["$","li",null,{"children":"The Captain or service provider decides whether conditions are safe."}],["$","li",null,{"children":"Tours may go ahead in cloudy or lightly rainy weather if safety is not affected."}]]}]
2a:["$","h2",null,{"id":"minors","children":"7. Minors"}]
2b:["$","ul",null,{"children":["$","li",null,{"children":"Anyone under 18 must be accompanied by a responsible adult, who is fully responsible for supervision."}]}]
2c:["$","h2",null,{"id":"transfers","children":"8. Transfers"}]
2d:["$","ul",null,{"children":[["$","li",null,{"children":"The driver waits 45 minutes free of charge. Extra charges apply after that."}],["$","li",null,{"children":"Allow at least 2 hours for international flight connections and 1 hour for domestic ones."}],["$","li",null,{"children":"Confirm transfers 48 hours in advance."}]]}]
2e:["$","h2",null,{"id":"complaints","children":"9. Complaints"}]
2f:["$","ul",null,{"children":[["$","li",null,{"children":"Report problems to our staff immediately, during the service if possible."}],["$","li",null,{"children":["Send formal complaints in writing within 10 days after the service, to ",["$","a",null,{"href":"mailto:info@sardiniadiscoverytravels.com","children":"info@sardiniadiscoverytravels.com"}],"or ",["$","a",null,{"href":"mailto:claudioalias@pec.it","children":"claudioalias@pec.it"}],"."]}],["$","li",null,{"children":"We confirm receipt within 5 business days and reply within 30 days."}]]}]
30:["$","h2",null,{"id":"privacy","children":"10. Privacy"}]
31:["$","ul",null,{"children":[["$","li",null,{"children":"We process personal data under the EU General Data Protection Regulation (GDPR) to manage bookings and meet legal obligations."}],["$","li",null,{"children":"Marketing messages are sent only with your consent."}],["$","li",null,{"children":["Privacy requests: ",["$","a",null,{"href":"mailto:info@sardiniadiscoverytravels.com","children":"info@sardiniadiscoverytravels.com"}]," (reply within 30 days)."]}]]}]
32:["$","h2",null,{"id":"law","children":"11. Governing Law and Courts"}]
33:["$","ul",null,{"children":["$","li",null,{"children":"Disputes fall under the jurisdiction of the courts of Tempio Pausania, Sardinia, Italy."}]}]
34:["$","h2",null,{"id":"changes","children":"12. Changes and Acceptance"}]
35:["$","ul",null,{"children":[["$","li",null,{"children":"We may update these Terms. Changes take effect 30 days after publication on our website, and apply only to new bookings."}],["$","li",null,{"children":"By booking, you accept these Terms."}],["$","li",null,{"children":"These Terms are provided in English only."}]]}]
36:["$","hr",null,{"className":"terms-rule"}]
37:["$","p",null,{"className":"terms-sign","children":"Agency Representative: Claudio Alias ______________________"}]
38:["$","p",null,{"className":"terms-sign","children":"Client Signature: ______________________"}]
39:["$","p",null,{"className":"terms-sign","children":"Date: __________"}]
3a:["$","$L1e",null,{}]
3b:["$","$L3c",null,{}]
