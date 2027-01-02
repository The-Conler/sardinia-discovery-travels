:HL["/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","style"     ]
4:T2353,(function () {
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
})();0:{"__route":"route:/pacchetti/sardinia-hiking","__interceptionContext":null,"__layoutIds":["layout:/"],"__rootLayout":"/","__sourcePage":"/sardinia-discovery-travels/pacchetti/[slug]/page","__vinext_streaming_metadata_body:route:/pacchetti/sardinia-hiking":"$L1","__vinext_streaming_metadata_outlet:route:/pacchetti/sardinia-hiking":"$L2","page:/pacchetti/sardinia-hiking":"$L3","layout:/":[[[["$","link","css:/_next/static/css/index.C9d38WGH.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css"}],"$undefined"],["$","html",null,{"lang":"en","data-theme":"dark","suppressHydrationWarning":true,"children":[["$","head",null,{"children":[["$","meta",null,{"name":"viewport","content":"width=device-width, initial-scale=1, viewport-fit=cover"}],["$","meta",null,{"name":"theme-color","content":"#121313"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{localStorage.removeItem(\"sdt-theme\");var r=document.documentElement;r.setAttribute(\"data-theme\",\"dark\");r.style.colorScheme=\"dark\";r.removeAttribute(\"data-boat-theme\");var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute(\"content\",\"#121313\");}catch(e){document.documentElement.setAttribute(\"data-theme\",\"dark\");}})();"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{var q=new URLSearchParams(location.search).get(\"lang\");var p=location.pathname.replace(/^\\/sardinia-discovery-travels(?=\\/|$)/,\"\")||\"/\";var lang=(q===\"it\"||q===\"en\"||q===\"nl\")?q:((p===\"/sardinia-discovery-travels/pacchetti\"||p.indexOf(\"/sardinia-discovery-travels/pacchetti/\")===0||p===\"/sardinia-discovery-travels/termini-partner\"||p===\"/sardinia-discovery-travels/pianifica-il-viaggio\")?\"it\":(localStorage.getItem(\"sdt-site-lang\")||\"en\"));if(lang===\"it\"||lang===\"en\"||lang===\"nl\")document.documentElement.lang=lang;}catch(e){}})();"}}],["$","script",null,{"type":"application/ld+json","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":[\"TravelAgency\",\"LocalBusiness\"],\"name\":\"Sardinia Discovery Travels\",\"legalName\":\"Sardinia Discovery Travels di Claudio Alias\",\"url\":\"https://sardiniadiscoverytravels.com\",\"email\":\"info@sardiniadiscoverytravels.com\",\"telephone\":\"+39 375 847 4768\",\"vatID\":\"IT03012880906\",\"image\":\"https://sardiniadiscoverytravels.com/og-image.jpg\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"Via Giovanni XXIII 2/a\",\"postalCode\":\"07029\",\"addressLocality\":\"Tempio Pausania\",\"addressRegion\":\"SS\",\"addressCountry\":\"IT\"}}"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){function fit(){document.querySelectorAll('meta[name=\"viewport\"]').forEach(function(meta){if(!/viewport-fit\\s*=/.test(meta.content))meta.content+=\", viewport-fit=cover\";});}fit();document.addEventListener(\"DOMContentLoaded\",fit);new MutationObserver(fit).observe(document.documentElement,{childList:true,subtree:true});})();"}}],["$","link",null,{"rel":"expect","href":"#vt-wipe","blocking":"render"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"$4"}}],"$L5","$L6","$L7","$L8","$L9","$La","$Lb","$Lc","$Ld","$Le","$Lf","$L10"]}],"$L11"]}]],"$L12"],"route:/pacchetti/sardinia-hiking":"$L13","__layoutFlags":{"layout:/":"s"},"__artifactCompatibility":{"schemaVersion":1,"graphVersion":"app-route-graph:897403cec0283604","deploymentVersion":"11bbc010-7bd7-4d3a-92ab-8c58a6036694","appElementsSchemaVersion":1,"rscPayloadSchemaVersion":1,"rootBoundaryId":"/","renderEpoch":null},"__renderObservation":{"schemaVersion":1,"output":{"kind":"app-rsc","mountedSlotsFingerprint":null,"renderEpoch":null,"rootBoundaryId":"/","routeId":"route:/pacchetti/sardinia-hiking"},"completeness":"partial","boundaryOutcome":{"kind":"unknown"},"requestApis":[{"kind":"connection","status":"unknown"},{"kind":"cookies","status":"unknown"},{"kind":"draftMode","status":"unknown"},{"kind":"headers","status":"unknown"},{"kind":"params","status":"observed"},{"kind":"searchParams","status":"unknown"}],"dynamicFetches":[],"cacheTags":["/sardinia-discovery-travels/pacchetti/sardinia-hiking","_N_T_/layout","_N_T_/pacchetti/[slug]/layout","_N_T_/pacchetti/[slug]/page","_N_T_/pacchetti/layout","_N_T_/pacchetti/sardinia-hiking"],"pathTags":["/sardinia-discovery-travels/pacchetti/sardinia-hiking"],"cacheability":"unknown","downgrade":{"target":"freshRender","reasons":[{"code":"CP_DOWNGRADE_CACHEABILITY_UNKNOWN","target":"freshRender"},{"code":"CP_DOWNGRADE_INCOMPLETE_OBSERVATION","completeness":"partial","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"connection","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"cookies","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"draftMode","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"headers","target":"freshRender"},{"code":"CP_DOWNGRADE_PUBLIC_REQUEST_API","requestApi":"params","target":"publicVariant"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"searchParams","target":"freshRender"}],"fallback":{"kind":"breakerFallback","code":"CP_PRIVATE_DYNAMIC_DOWNGRADE","mode":"renderFresh","scope":"affectedOutput","fields":{"reasonCodes":["CP_DOWNGRADE_CACHEABILITY_UNKNOWN","CP_DOWNGRADE_INCOMPLETE_OBSERVATION","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_PUBLIC_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API"],"target":"freshRender"}},"isPublicCacheCandidate":false}}}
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
13:[[["$","meta",null,{"charSet":"utf-8"}],null,[["$","meta","0",{"name":"viewport","content":"width=device-width, initial-scale=1"}]]],["$","$L1f",null,{"fallback":"$20","children":["$","$L21",null,{"fallback":"$20","children":["$","$L22",null,{"providerId":"layout:/","segmentMap":{"children":["pacchetti","sardinia-hiking"]},"children":["$","$L23",null,{"id":"layout:/","parallelSlots":"$undefined","children":["$","$L24",null,{"resetKey":"pacchetti","fallback":[[["$","link","css:/_next/static/css/index.C9d38WGH.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css"}],"$undefined"],[["$","$L25",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}]]}]]}]}],["$","$L26",null,{}]]}]}]]],"children":["$","$L24",null,{"resetKey":"[\"pacchetti\",\"slug|sardinia-hiking|d\"]","fallback":[[["$","link","css:/_next/static/css/index.C9d38WGH.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css"}],"$undefined"],[["$","$L25",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}]]}]]}]}],["$","$L26",null,{}]]}]}]]],"children":["$","$L27",null,{"children":["$","$L28",null,{"children":[["$","$L22",null,{"providerId":"page:/pacchetti/sardinia-hiking","segmentMap":{"children":["__PAGE__"]},"children":"$L29"}],"$L2a"]}]}]}]}]}]}]}]}],null,"$L2b"]
2c:"$Sreact.suspense"
29:["$","$L23",null,{"id":"page:/pacchetti/sardinia-hiking"}]
2a:["$","$2c",null,{"fallback":null,"children":["$","$L23",null,{"id":"__vinext_streaming_metadata_outlet:route:/pacchetti/sardinia-hiking"}]}]
2b:["$","div",null,{"hidden":true,"children":["$","$2c",null,{"fallback":null,"children":["$","$L23",null,{"id":"__vinext_streaming_metadata_body:route:/pacchetti/sardinia-hiking"}]}]}]
2d:Tc1b,<title>Sardinia Hiking | Sardinia Discovery Travels</title><meta name="description" content="This tour is designed to show you, in a week, the naturalistic, historical, geological and gastronomic character of Sardinia. We start from the west coast, known for its beaches and for dunes among the highest in Europe, and for its mining history. Moving east, we reach the heart of the island, to discover natural places and ancient historical sites. We arrive on the east coast, where we walk on old coal miners’ paths along a stretch of coast of limestone cliffs and hidden beaches, known for transparent, crystal-clear water."><meta property="og:title" content="Sardinia Hiking | Sardinia Discovery Travels"><meta property="og:description" content="This tour is designed to show you, in a week, the naturalistic, historical, geological and gastronomic character of Sardinia. We start from the west coast, known for its beaches and for dunes among the highest in Europe, and for its mining history. Moving east, we reach the heart of the island, to discover natural places and ancient historical sites. We arrive on the east coast, where we walk on old coal miners’ paths along a stretch of coast of limestone cliffs and hidden beaches, known for transparent, crystal-clear water."><meta property="og:url" content="https://sardiniadiscoverytravels.com/packages/sardinia-hiking"><meta property="og:site_name" content="Sardinia Discovery Travels"><meta property="og:type" content="website"><meta property="og:locale" content="en_US"><meta property="og:image" content="https://sardiniadiscoverytravels.com/og-image.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="A motor yacht crossing clear turquoise water off the coast of Sardinia"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Sardinia Hiking | Sardinia Discovery Travels"><meta name="twitter:description" content="This tour is designed to show you, in a week, the naturalistic, historical, geological and gastronomic character of Sardinia. We start from the west coast, known for its beaches and for dunes among the highest in Europe, and for its mining history. Moving east, we reach the heart of the island, to discover natural places and ancient historical sites. We arrive on the east coast, where we walk on old coal miners’ paths along a stretch of coast of limestone cliffs and hidden beaches, known for transparent, crystal-clear water."><meta name="twitter:image" content="https://sardiniadiscoverytravels.com/og-image.jpg"><link rel="shortcut icon" href="/sardinia-discovery-travels/favicon.ico"><link rel="icon" href="/sardinia-discovery-travels/favicon.ico"><link rel="icon" href="/sardinia-discovery-travels/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/sardinia-discovery-travels/apple-touch-icon.png"><link rel="canonical" href="https://sardiniadiscoverytravels.com/packages/sardinia-hiking">1:["$","div",null,{"hidden":true,"dangerouslySetInnerHTML":{"__html":"$2d"}}]
2:null
:HL["/sardinia-discovery-travels/_next/static/css/pacchetti.BsK8SgR5.css","style"     ]
3:[[["$","link","css:/_next/static/css/pacchetti.BsK8SgR5.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/pacchetti.BsK8SgR5.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/pacchetti.BsK8SgR5.css"}],"$undefined"],"$L2e"]
2f:I["3c891c197c1f",[],"PackageDetail",1]
2e:[["$","$L25",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"children":["$","$L2f",null,{"pkg":{"example":false,"slug":"sardinia-hiking","theme":"natura","zone":null,"days":7,"nights":6,"priceFrom":null,"images":[],"dates":[],"it":{"title":"Trekking in Sardegna","intro":"Un viaggio di una settimana pensato per mostrare il carattere naturalistico, storico, geologico e gastronomico della Sardegna. Si parte dalla costa ovest, nota per le spiagge e per dune tra le più alte d’Europa, e per la sua storia mineraria. Procedendo verso est si raggiunge il cuore dell’isola, per scoprire luoghi naturali e antichi siti storici. Si arriva sulla costa est, dove si cammina su antichi sentieri dei carbonai, lungo un tratto di costa di falesie calcaree e spiagge nascoste, noto per l’acqua trasparente e cristallina.","notes":["Spiagge e dune della costa ovest","L’archeologia mineraria intorno a Piscinas e Montevecchio","Il sito punico-romano di Tharros","Monumenti nuragici (età del Bronzo)","La dolina di Tiscali","La costa rocciosa orientale","Cucina tipica e genuina"],"days":[{"title":"Arrivo e trasferimento a Piscinas","text":"L’incontro con le guide è all’aeroporto di Cagliari (consigliato). Dopo un trasferimento di 1,5 ore si raggiunge la prima sistemazione, un hotel accanto alla spiaggia di Piscinas, a poche decine di metri dal mare: un punto ideale per il mare e una base per le escursioni."},{"title":"Trekking: anello Piscinas–Ingurtosu","text":"Distanza: 10 km. Dislivello: 200 m.\nOpzione: kayak in mare.\nLa prima escursione porta alla scoperta di antiche strutture minerarie circondate da densa vegetazione mediterranea; poi si cammina tra dune che si internano per un miglio e superano i 170 piedi di altezza. Si rientra in tempo per un bagno nelle acque chiare. In alternativa, un’uscita in kayak per vedere questo tratto di costa dal mare.\nPernottamento in un hotel accanto alla spiaggia di Piscinas."},{"title":"Tharros e, a scelta, anello della penisola del Sinis","text":"Trasferimento a Tharros (2 ore di viaggio).\nVisita del sito archeologico.\nEscursione facoltativa: anello della penisola del Sinis. Distanza: 4,5 km. Dislivello: 180 m.\nSi lascia la spiaggia di Piscinas verso nord per visitare uno dei siti storici più importanti della Sardegna: un abitato fenicio-romano dell’VIII secolo a.C., conservato e restaurato con cura.\nPranzo di pesce accanto alla spiaggia e, se si desidera, una breve camminata sul promontorio vicino.\nPernottamento in un hotel a Cabras."},{"title":"Verso Oliena, con sosta a Santa Cristina","text":"Trasferimento verso Oliena passando dal sito nuragico di Santa Cristina (2 ore di viaggio).\nVisita del sito di Santa Cristina.\nUna breve passeggiata alla sorgente di Su Gologone, oppure un breve trasferimento (20 minuti) alla grotta di Ispinigoli.\nPicnic a Santa Cristina.\nSi lascia la costa ovest per l’interno, nell’area meno conosciuta e più genuina dell’isola chiamata Barbagia (dal latino, «terra dei barbari»). Lungo il percorso vale la pena fermarsi al sito archeologico di Santa Cristina, con diversi monumenti dell’età nuragica (1800–500 a.C.), testimonianza di una civiltà unica, piena di fascino e mistero. Una volta in struttura, c’è tempo per una breve passeggiata alla sorgente carsica di Su Gologone, oppure per visitare la grotta di Ispinigoli (20 minuti di viaggio).\nPernottamento nei pressi di Oliena, vicino alla sorgente di Su Gologone."},{"title":"Trekking a Tiscali","text":"Distanza: 7,5 km. Dislivello: 410 m.\nTiscali è una delle mete più amate dagli escursionisti in Sardegna. Dopo un breve trasferimento si raggiunge il rifugio di Sa Oche («la voce» in sardo), punto di partenza del sentiero. Camminando su un tracciato dei carbonai usato fino al XIX secolo, si arriva all’incredibile dolina di Tiscali, un cratere nato dal crollo di una grotta, all’interno del quale si trovano le rovine di un villaggio nuragico.\nPernottamento nei pressi di Oliena, vicino alla sorgente di Su Gologone."},{"title":"Santa Maria Navarrese: kayak oppure trekking da Pedra Longa","text":"Trasferimento a Santa Maria Navarrese (1,45 ore di viaggio).\nKayak verso l’Isolotto d’Ogliastra, oppure trekking Pedra Longa – Santa Maria Navarrese. Distanza: 5,5 km. Dislivello: 110 m.\nPranzo a Santa Maria Navarrese.\nSi cambia area e si entra in Ogliastra, nota per essere una delle 5 Blue Zone del mondo, i luoghi con un’alta percentuale di centenari.\nIn meno di due ore si è di nuovo al mare, nel paese di Santa Maria Navarrese, sulla costa est. Un buon punto per il kayak: si può andare a pagaiare fino all’Isola d’Ogliastra, a un miglio dalla costa. In alternativa, un trekking costiero dalla baia di Pedra Longa a Santa Maria Navarrese.\nMolte occasioni per assaggiare del buon pesce.\nPernottamento in un hotel a Santa Maria Navarrese."},{"title":"Gita in barca, oppure trekking dall’altopiano del Golgo a Cala Mariolu","text":"Gita in barca verso il litorale nord, oppure trekking: altopiano del Golgo – Cala Mariolu, con rientro a Santa Maria Navarrese in barca. Distanza: 6,5 km. Dislivello: 250 m.\nUltima giornata di attività: si può restare in una mini crociera che porta verso il litorale nord, oppure, dopo un breve trasferimento, camminare fino a Cala Mariolu, una delle spiagge più belle della costa est. Si raggiunge con un lungo sentiero, in gran parte in discesa, piuttosto impegnativo, con viste mozzafiato. Il rientro è in barca, per ammirare questo tratto di costa navigando sotto falesie calcaree alte fino a 1500 piedi."}],"included":[],"excluded":[]},"en":{"title":"Sardinia Hiking","intro":"This tour is designed to show you, in a week, the naturalistic, historical, geological and gastronomic character of Sardinia. We start from the west coast, known for its beaches and for dunes among the highest in Europe, and for its mining history. Moving east, we reach the heart of the island, to discover natural places and ancient historical sites. We arrive on the east coast, where we walk on old coal miners’ paths along a stretch of coast of limestone cliffs and hidden beaches, known for transparent, crystal-clear water.","notes":["Beaches and sand dunes on the west coast","The mining archaeology around Piscinas and Montevecchio","The Punic-Roman site of Tharros","Nuragic monuments (Bronze Age)","The Tiscali sinkhole","The rocky east coast","Typical and genuine food"],"days":[{"title":"Arrival and transfer to Piscinas","text":"You meet your guides at Cagliari airport (suggested). After a 1.5-hour drive we reach the first accommodation, a hotel by Piscinas beach, a few dozen metres from the sea: a good place to enjoy the sea and a starting point for the excursions."},{"title":"Hiking: Piscinas–Ingurtosu loop","text":"Distance: 10 km. Total ascent: 200 m.\nOption: sea kayak.\nThe first excursion takes us to discover ancient mining structures surrounded by dense Mediterranean vegetation. We then walk among the dunes that stretch inland for a mile and reach over 170 feet in elevation. We will be back in time for a dip in the clear water. Alternatively, we can take a kayak tour to enjoy this stretch of coast from the water.\nOvernight at the hotel by Piscinas beach."},{"title":"Tharros and, optionally, the Sinis Peninsula loop","text":"Transfer to Tharros (2-hour drive).\nVisit of the archaeological site.\nOptional hike: Sinis Peninsula loop. Distance: 4.5 km. Total ascent: 180 m.\nWe leave the beach of Piscinas and head north to visit one of the most important historical sites in Sardinia: a Phoenician-Roman village dating back to the 8th century BC, carefully preserved and restored.\nA seafood lunch by the beach, and, if we wish, a short hike on the nearby promontory.\nOvernight in a hotel in Cabras."},{"title":"Toward Oliena, via the Santa Cristina nuragic site","text":"Transfer to Oliena via the Santa Cristina nuragic site (2-hour drive).\nVisit of the Santa Cristina site.\nA short walk to the Su Gologone spring, or a short drive (20 min) to the Ispinigoli cave.\nPicnic at Santa Cristina.\nWe leave the west coast for the inland, in the lesser-known and more genuine area of the island called Barbagia (from the Roman “land of the barbarians”). Along the way, a stop at the archaeological site of Santa Cristina, with several monuments from the Nuragic era (1800–500 BC), a unique civilisation full of charm and mystery. Once at the accommodation, there is time for a short walk to the karst spring of Su Gologone, or we can visit the cave of Ispinigoli (a 20-minute drive).\nOvernight near Oliena, by the Su Gologone spring."},{"title":"Hike to Tiscali","text":"Distance: 7.5 km. Total ascent: 410 m.\nTiscali is one of the most popular destinations among hikers in Sardinia. After a short transfer, we reach the refuge of Sa Oche (“the voice” in Sardinian), the starting point of the hike. Walking on a coal miners’ path used until the 19th century, we reach the sinkhole of Tiscali, a crater formed after the collapse of a cave, with the ruins of a Nuragic village inside.\nOvernight near Oliena, by the Su Gologone spring."},{"title":"Santa Maria Navarrese: sea kayak or hike from Pedra Longa","text":"Transfer to Santa Maria Navarrese (1.45-hour drive).\nSea kayak to Isolotto d’Ogliastra, or hike Pedra Longa – Santa Maria Navarrese. Distance: 5.5 km. Total ascent: 110 m.\nLunch in Santa Maria Navarrese.\nWe move to the Ogliastra area, known as one of the five Blue Zones in the world, places with a high percentage of centenarians.\nIn less than two hours we are back at the sea, in the village of Santa Maria Navarrese on the east coast. A good place for sea kayaking: we can paddle to Isola d’Ogliastra, one mile from the coast. Alternatively, a coastal hike from the bay of Pedra Longa to Santa Maria Navarrese.\nThere are many possibilities to taste seafood.\nOvernight in a hotel in Santa Maria Navarrese."},{"title":"Boat ride, or hike from the Golgo Plateau to Cala Mariolu","text":"Boat ride to the north shore, or hike: Golgo Plateau – Cala Mariolu, returning to Santa Maria Navarrese by boat. Distance: 6.5 km. Total ascent: 250 m.\nOur last day of activity: we can relax on a mini cruise to the north shore, or, after a short transfer, hike to Cala Mariolu, one of the finest beaches of the east coast. It is reached by a long path, mainly downhill, quite challenging, with breathtaking views. The return is by boat, so we can admire this stretch of coast, cruising under limestone cliffs up to 1500 ft high."}],"included":[],"excluded":[]}}}]}],"$L30"]}]}]]
30:["$","$L26",null,{}]
