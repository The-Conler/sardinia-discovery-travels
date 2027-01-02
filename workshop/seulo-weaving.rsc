:HL["/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","style"     ]
4:T2334,(function () {
  var html = document.documentElement;
  var FRAME_EASE = "cubic-bezier(0.46, 0.03, 0.515, 0.955)";
  var SMALL = "(max-width: 480px)";
  var PLAIN = "(max-width: 1023px), (hover: none), (pointer: coarse)";

  function plainNav() {
    return window.matchMedia(PLAIN).matches;
  }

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
    if (plainNav()) {
      if (event.viewTransition) event.viewTransition.skipTransition();
      clear();
      return;
    }
    if (event.viewTransition) html.setAttribute("data-transitioning", "out");
  });

  // New document (also fires on first load and bfcache restores).
  window.addEventListener("pagereveal", function (event) {
    var vt = event.viewTransition;
    if (!vt || plainNav()) {
      if (vt) vt.skipTransition();
      clear();
      return;
    }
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
})();0:{"__route":"route:/workshop/seulo-weaving","__interceptionContext":null,"__layoutIds":["layout:/"],"__rootLayout":"/","__sourcePage":"/sardinia-discovery-travels/workshop/[slug]/page","__vinext_streaming_metadata_body:route:/workshop/seulo-weaving":"$L1","__vinext_streaming_metadata_outlet:route:/workshop/seulo-weaving":"$L2","page:/workshop/seulo-weaving":"$L3","layout:/":[[[["$","link","css:/_next/static/css/index.C9d38WGH.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css"}],"$undefined"],["$","html",null,{"lang":"en","data-theme":"dark","suppressHydrationWarning":true,"children":[["$","head",null,{"children":[["$","meta",null,{"name":"viewport","content":"width=device-width, initial-scale=1, viewport-fit=cover"}],["$","meta",null,{"name":"theme-color","content":"#121313"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{localStorage.removeItem(\"sdt-theme\");var r=document.documentElement;r.setAttribute(\"data-theme\",\"dark\");r.style.colorScheme=\"dark\";r.removeAttribute(\"data-boat-theme\");var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute(\"content\",\"#121313\");}catch(e){document.documentElement.setAttribute(\"data-theme\",\"dark\");}})();"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{var q=new URLSearchParams(location.search).get(\"lang\");var p=location.pathname.replace(/^\\/sardinia-discovery-travels(?=\\/|$)/,\"\")||\"/\";var lang=(q===\"it\"||q===\"en\"||q===\"nl\")?q:((p===\"/sardinia-discovery-travels/pacchetti\"||p.indexOf(\"/sardinia-discovery-travels/pacchetti/\")===0||p===\"/sardinia-discovery-travels/termini-partner\"||p===\"/sardinia-discovery-travels/pianifica-il-viaggio\")?\"it\":(localStorage.getItem(\"sdt-site-lang\")||\"en\"));if(lang===\"it\"||lang===\"en\"||lang===\"nl\")document.documentElement.lang=lang;}catch(e){}})();"}}],["$","script",null,{"type":"application/ld+json","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":[\"TravelAgency\",\"LocalBusiness\"],\"name\":\"Sardinia Discovery Travels\",\"legalName\":\"Sardinia Discovery Travels di Claudio Alias\",\"url\":\"https://sardiniadiscoverytravels.com\",\"email\":\"info@sardiniadiscoverytravels.com\",\"telephone\":\"+39 375 847 4768\",\"vatID\":\"IT03012880906\",\"image\":\"https://sardiniadiscoverytravels.com/og-image.jpg\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"Via Giovanni XXIII 2/a\",\"postalCode\":\"07029\",\"addressLocality\":\"Tempio Pausania\",\"addressRegion\":\"SS\",\"addressCountry\":\"IT\"}}"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){function fit(){document.querySelectorAll('meta[name=\"viewport\"]').forEach(function(meta){if(!/viewport-fit\\s*=/.test(meta.content))meta.content+=\", viewport-fit=cover\";});}fit();document.addEventListener(\"DOMContentLoaded\",fit);new MutationObserver(fit).observe(document.documentElement,{childList:true,subtree:true});})();"}}],["$","link",null,{"rel":"expect","href":"#vt-wipe","blocking":"render"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"$4"}}],"$L5","$L6","$L7","$L8","$L9","$La","$Lb","$Lc","$Ld","$Le","$Lf","$L10"]}],"$L11"]}]],"$L12"],"route:/workshop/seulo-weaving":"$L13","__layoutFlags":{"layout:/":"s"},"__artifactCompatibility":{"schemaVersion":1,"graphVersion":"app-route-graph:ab92bb78ede8aa80","deploymentVersion":"11bbc010-7bd7-4d3a-92ab-8c58a6036694","appElementsSchemaVersion":1,"rscPayloadSchemaVersion":1,"rootBoundaryId":"/","renderEpoch":null},"__renderObservation":{"schemaVersion":1,"output":{"kind":"app-rsc","mountedSlotsFingerprint":null,"renderEpoch":null,"rootBoundaryId":"/","routeId":"route:/workshop/seulo-weaving"},"completeness":"partial","boundaryOutcome":{"kind":"unknown"},"requestApis":[{"kind":"connection","status":"unknown"},{"kind":"cookies","status":"unknown"},{"kind":"draftMode","status":"unknown"},{"kind":"headers","status":"unknown"},{"kind":"params","status":"observed"},{"kind":"searchParams","status":"unknown"}],"dynamicFetches":[],"cacheTags":["/sardinia-discovery-travels/workshop/seulo-weaving","_N_T_/layout","_N_T_/workshop/[slug]/layout","_N_T_/workshop/[slug]/page","_N_T_/workshop/layout","_N_T_/workshop/seulo-weaving"],"pathTags":["/sardinia-discovery-travels/workshop/seulo-weaving"],"cacheability":"unknown","downgrade":{"target":"freshRender","reasons":[{"code":"CP_DOWNGRADE_CACHEABILITY_UNKNOWN","target":"freshRender"},{"code":"CP_DOWNGRADE_INCOMPLETE_OBSERVATION","completeness":"partial","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"connection","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"cookies","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"draftMode","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"headers","target":"freshRender"},{"code":"CP_DOWNGRADE_PUBLIC_REQUEST_API","requestApi":"params","target":"publicVariant"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"searchParams","target":"freshRender"}],"fallback":{"kind":"breakerFallback","code":"CP_PRIVATE_DYNAMIC_DOWNGRADE","mode":"renderFresh","scope":"affectedOutput","fields":{"reasonCodes":["CP_DOWNGRADE_CACHEABILITY_UNKNOWN","CP_DOWNGRADE_INCOMPLETE_OBSERVATION","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_PUBLIC_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API"],"target":"freshRender"}},"isPublicCacheCandidate":false}}}
15:I["8c0f216c4604",[],"Children",1]
16:I["e756c13ab43d",[],"BasketChrome",1]
17:I["bb43f2c6ead2",[],"AvailabilityHost",1]
18:I["bc47856a9c62",[],"PlanPopupHost",1]
19:I["44f7f32eedd6",[],"ContactPopupHost",1]
1a:I["fbae1f35412e",[],"PartnerPopupHost",1]
1b:I["2de78b0c6cdc",[],"FloatingActions",1]
1c:I["6306e2d9f6f0",[],"BackToTop",1]
1d:I["60f387d9e0f4",[],"default",1]
1f:I["593f344dc510",[],"GlobalErrorBoundary",1]
20:I["0b874ad30386",[],"default",1]
21:I["593f344dc510",[],"ErrorBoundary",1]
22:I["15c18cfaeeff",[],"LayoutSegmentProvider",1]
23:I["8c0f216c4604",[],"Slot",1]
24:I["593f344dc510",[],"NotFoundBoundary",1]
25:I["fb8df7f31d30",[],"SiteHeader",1]
26:I["432822c11498",[],"SiteFooter",1]
27:I["9276801271d6",[],"AppRouterScrollTarget",1]
28:I["593f344dc510",[],"RedirectBoundary",1]
:HL["https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Playfair+Display:ital,wght@1,400&display=swap","style"     ]
:HL["https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css","style"     ]
14:Tbf3,(function () {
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
})();5:["$","script",null,{"dangerouslySetInnerHTML":{"__html":"$14"}}]
6:["$","link",null,{"rel":"preconnect","href":"https://fonts.googleapis.com"}]
7:["$","link",null,{"rel":"preconnect","href":"https://fonts.gstatic.com","crossOrigin":"anonymous"}]
8:["$","link",null,{"rel":"stylesheet","href":"https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Playfair+Display:ital,wght@1,400&display=swap"}]
9:["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){var d=document.documentElement;var keys={Tab:1,Enter:1,\" \":1,Escape:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,Home:1,End:1};addEventListener(\"keydown\",function(e){if(keys[e.key])d.setAttribute(\"data-focus-source\",\"key\")},true);[\"pointerdown\",\"mousedown\",\"touchstart\"].forEach(function(t){addEventListener(t,function(){d.removeAttribute(\"data-focus-source\")},{capture:true,passive:true})})})();"}}]
a:["$","link",null,{"rel":"preconnect","href":"https://cdn.jsdelivr.net","crossOrigin":"anonymous"}]
b:["$","link",null,{"rel":"stylesheet","href":"https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css"}]
c:["$","script",null,{"defer":true,"src":"https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.js"}]
d:["$","script",null,{"defer":true,"src":"https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"}]
e:["$","script",null,{"defer":true,"src":"https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js"}]
f:["$","script",null,{"defer":true,"src":"https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js"}]
10:["$","script",null,{"defer":true,"src":"https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollSmoother.min.js"}]
1e:T1134,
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
// Mosaic Reveal Scroll uses native sticky. ScrollSmoother transforms
// #smooth-content, which stops the camera from sticking on iOS.
var mosaicPage = Boolean(document.querySelector('[data-mosaic-reveal]'));
var phoneScroll = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
var smoother = !mosaicPage && !phoneScroll && document.getElementById('smooth-wrapper') && smoothContent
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
if (!mosaicPage && !phoneScroll && smoothContent && /AppleWebKit/.test(navigator.userAgent) && !/Chrome|Chromium|CriOS|Edg|Android/.test(navigator.userAgent)) {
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
          11:["$","body",null,{"className":"__variable_geist_013ydlh __variable_geist_mono_0bm7fsx __variable_playfair_display_0y5gggp __variable_caveat_09o25g0 antialiased","children":[["$","$L15",null,{}],["$","$L16",null,{}],["$","$L17",null,{}],["$","$L18",null,{}],["$","$L19",null,{}],["$","$L1a",null,{}],["$","$L1b",null,{}],["$","$L1c",null,{}],["$","div",null,{"className":"vt-backdrop","aria-hidden":"true"}],["$","div",null,{"className":"vt-wipe","id":"vt-wipe","aria-hidden":"true"}],["$","$L1d",null,{"id":"home-about-animations","strategy":"afterInteractive","children":"$1e"}]]}]
12:null
13:[[["$","meta",null,{"charSet":"utf-8"}],null,[["$","meta","0",{"name":"viewport","content":"width=device-width, initial-scale=1"}]]],["$","$L1f",null,{"fallback":"$20","children":["$","$L21",null,{"fallback":"$20","children":["$","$L22",null,{"providerId":"layout:/","segmentMap":{"children":["workshop","seulo-weaving"]},"children":["$","$L23",null,{"id":"layout:/","parallelSlots":"$undefined","children":["$","$L24",null,{"resetKey":"workshop","fallback":[[["$","link","css:/_next/static/css/index.C9d38WGH.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css"}],"$undefined"],[["$","$L25",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}]]}]]}]}],["$","$L26",null,{}]]}]}]]],"children":["$","$L24",null,{"resetKey":"[\"workshop\",\"slug|seulo-weaving|d\"]","fallback":[[["$","link","css:/_next/static/css/index.C9d38WGH.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css"}],"$undefined"],[["$","$L25",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}]]}]]}]}],["$","$L26",null,{}]]}]}]]],"children":["$","$L27",null,{"children":["$","$L28",null,{"children":[["$","$L22",null,{"providerId":"page:/workshop/seulo-weaving","segmentMap":{"children":["__PAGE__"]},"children":["$","$L23",null,{"id":"page:/workshop/seulo-weaving"}]}],"$L29"]}]}]}]}]}]}]}]}],null,"$L2a"]
2b:"$Sreact.suspense"
29:["$","$2b",null,{"fallback":null,"children":["$","$L23",null,{"id":"__vinext_streaming_metadata_outlet:route:/workshop/seulo-weaving"}]}]
2a:["$","div",null,{"hidden":true,"children":["$","$2b",null,{"fallback":null,"children":["$","$L23",null,{"id":"__vinext_streaming_metadata_body:route:/workshop/seulo-weaving"}]}]}]
2c:Tb18,<title>Seulo: traditional Sardinian weaving workshop | Workshop | Sardinia Discovery Travels</title><meta name="description" content="Discover traditional Sardinian weaving in Seulo, in a workshop that has been active for more than 40 years. Learn the history of Sardinian weaving and the pibiones technique, a raised process that gives the cloth its unmistakable three-dimensional quality. After a visit to the workshop, practise on the hand looms with the artisan. The visit ends with a tasting of traditional Sardinian sweets and coffee."><meta property="og:title" content="Seulo: traditional Sardinian weaving workshop | Workshop | Sardinia Discovery Travels"><meta property="og:description" content="Discover traditional Sardinian weaving in Seulo, in a workshop that has been active for more than 40 years. Learn the history of Sardinian weaving and the pibiones technique, a raised process that gives the cloth its unmistakable three-dimensional quality. After a visit to the workshop, practise on the hand looms with the artisan. The visit ends with a tasting of traditional Sardinian sweets and coffee."><meta property="og:url" content="https://sardiniadiscoverytravels.com/workshop/seulo-weaving"><meta property="og:site_name" content="Sardinia Discovery Travels"><meta property="og:type" content="website"><meta property="og:locale" content="en_US"><meta property="og:image" content="https://sardiniadiscoverytravels.com/og-image.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="A motor yacht crossing clear turquoise water off the coast of Sardinia"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Seulo: traditional Sardinian weaving workshop | Workshop | Sardinia Discovery Travels"><meta name="twitter:description" content="Discover traditional Sardinian weaving in Seulo, in a workshop that has been active for more than 40 years. Learn the history of Sardinian weaving and the pibiones technique, a raised process that gives the cloth its unmistakable three-dimensional quality. After a visit to the workshop, practise on the hand looms with the artisan. The visit ends with a tasting of traditional Sardinian sweets and coffee."><meta name="twitter:image" content="https://sardiniadiscoverytravels.com/og-image.jpg"><link rel="shortcut icon" href="/sardinia-discovery-travels/favicon.ico"><link rel="icon" href="/sardinia-discovery-travels/favicon.ico"><link rel="icon" href="/sardinia-discovery-travels/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/sardinia-discovery-travels/apple-touch-icon.png"><link rel="canonical" href="https://sardiniadiscoverytravels.com/workshop/seulo-weaving">1:["$","div",null,{"hidden":true,"dangerouslySetInnerHTML":{"__html":"$2c"}}]
2:null
2d:I["4d50f16dde7b",[],"Detail",1]
3:[["$","$L25",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"children":["$","$L2d",null,{"card":{"group":"workshop","slug":"seulo-weaving","title":{"en":"Seulo: traditional Sardinian weaving workshop","it":"Seulo: laboratorio di tessitura tradizionale sarda"},"badge":{"en":"Workshop","it":"Laboratorio"},"text":{"en":"Discover traditional Sardinian weaving in Seulo, in a workshop that has been active for more than 40 years. Learn the history of Sardinian weaving and the pibiones technique, a raised process that gives the cloth its unmistakable three-dimensional quality. After a visit to the workshop, practise on the hand looms with the artisan. The visit ends with a tasting of traditional Sardinian sweets and coffee.","it":"Scopri la tessitura tradizionale sarda a Seulo, in un laboratorio artigianale attivo da oltre quarant’anni. Scopri la storia della tessitura sarda e la tecnica dei pibiones, un processo in rilievo che conferisce ai tessuti la tridimensionalità. Dopo la visita al laboratorio si passa alla pratica, sui telai a mano, sotto la guida dell’artigiana. Al termine c’è una degustazione di dolci tipici sardi e caffè."},"image":"/sardinia-discovery-travels/workshop/loom.webp","gallery":["/sardinia-discovery-travels/workshop/loom.webp"],"duration":{"en":"1 or 2 hours","it":"1 o 2 ore"},"people":{"en":"Up to 4","it":"Fino a 4"},"place":{"en":"Seulo, Via Libertà 62","it":"Seulo, Via Libertà 62"},"blocks":[{"title":{"en":"The workshop","it":"Il laboratorio"},"lines":[{"en":"A small group, limited to 4 participants.","it":"Gruppo ristretto, limitato a 4 partecipanti."},{"en":"The history of Sardinian weaving, and the pibiones technique, with its raised, three-dimensional cloth.","it":"La storia della tessitura sarda e la tecnica dei pibiones, con la sua tridimensionalità in rilievo."},{"en":"A visit to the workshop, then hands-on weaving on hand looms with the artisan.","it":"Visita del laboratorio, poi pratica sui telai a mano sotto la guida dell’artigiana."},{"en":"A tasting of traditional Sardinian sweets and coffee.","it":"Degustazione di dolci tradizionali sardi e caffè."},{"en":"The workshop is held in Italian. For international visitors, videos explain the stages in English, French and German.","it":"Il laboratorio si svolge in italiano. Per i visitatori internazionali ci sono video delle fasi in inglese, francese e tedesco."},{"en":"It takes place in a traditional three-level Sardinian home. The ground floor is accessible. The upper levels are reached by stairs.","it":"Si svolge in una casa tradizionale sarda su tre livelli. Il piano terra è accessibile. I piani superiori si raggiungono con le scale."},{"en":"Handwoven textiles, baskets, and everyday rural objects.","it":"Tessuti fatti a mano, cesti e oggetti quotidiani della vita rurale."}]},{"title":{"en":"1 hour","it":"1 ora"},"lines":[{"en":"Introduction to Sardinian textile heritage.","it":"Introduzione al patrimonio tessile sardo."},{"en":"A guided demonstration at the loom.","it":"Dimostrazione guidata al telaio."},{"en":"Hands-on weaving practice.","it":"Pratica di tessitura."}]},{"title":{"en":"2 hours","it":"2 ore"},"lines":[{"en":"A cultural introduction to weaving traditions.","it":"Introduzione culturale alle tradizioni della tessitura."},{"en":"Direct work at the loom.","it":"Lavoro diretto al telaio."},{"en":"A deeper look at ancient symbols and the language of the designs.","it":"Un approfondimento sui simboli antichi e sul linguaggio dei disegni."}]},{"title":{"en":"What's included","it":"Cosa è incluso"},"lines":[{"en":"Tasting","it":"Degustazione"},{"en":"Materials and equipment","it":"Materiali e attrezzature"},{"en":"Tour of the workshop","it":"Tour del laboratorio"},{"en":"The workshop itself","it":"Laboratorio"}]},{"title":{"en":"Not suitable for","it":"Non adatta a"},"lines":[{"en":"People with motor difficulties","it":"Persone con difficoltà motorie"},{"en":"Children under 5","it":"Minori di 5 anni"}]},{"title":{"en":"What to bring","it":"Porta con te"},"lines":[{"en":"Clothing suited to the weather","it":"Abbigliamento adeguato al clima"}]},{"title":{"en":"On request","it":"Su richiesta"},"lines":[{"en":"Private groups and curated experiences.","it":"Gruppi privati ed esperienze su misura."}]}]}}]}],"$L2e"]}]}]]
2e:["$","$L26",null,{}]
