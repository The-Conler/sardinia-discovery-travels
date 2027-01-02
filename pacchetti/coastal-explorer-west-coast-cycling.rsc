:HL["/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","style"     ]
4:T2407,(function () {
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
})();0:{"__route":"route:/pacchetti/coastal-explorer-west-coast-cycling","__interceptionContext":null,"__layoutIds":["layout:/"],"__rootLayout":"/","__sourcePage":"/sardinia-discovery-travels/pacchetti/[slug]/page","__vinext_streaming_metadata_body:route:/pacchetti/coastal-explorer-west-coast-cycling":"$L1","__vinext_streaming_metadata_outlet:route:/pacchetti/coastal-explorer-west-coast-cycling":"$L2","page:/pacchetti/coastal-explorer-west-coast-cycling":"$L3","layout:/":[[[["$","link","css:/_next/static/css/index.C9d38WGH.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css"}],"$undefined"],["$","html",null,{"lang":"en","data-theme":"dark","suppressHydrationWarning":true,"children":[["$","head",null,{"children":[["$","meta",null,{"name":"viewport","content":"width=device-width, initial-scale=1, viewport-fit=cover"}],["$","meta",null,{"name":"theme-color","content":"#121313"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{localStorage.removeItem(\"sdt-theme\");var r=document.documentElement;r.setAttribute(\"data-theme\",\"dark\");r.style.colorScheme=\"dark\";r.removeAttribute(\"data-boat-theme\");var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute(\"content\",\"#121313\");}catch(e){document.documentElement.setAttribute(\"data-theme\",\"dark\");}})();"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{var q=new URLSearchParams(location.search).get(\"lang\");var p=location.pathname.replace(/^\\/sardinia-discovery-travels(?=\\/|$)/,\"\")||\"/\";var lang=(q===\"it\"||q===\"en\"||q===\"nl\")?q:((p===\"/sardinia-discovery-travels/pacchetti\"||p.indexOf(\"/sardinia-discovery-travels/pacchetti/\")===0||p===\"/sardinia-discovery-travels/termini-partner\"||p===\"/sardinia-discovery-travels/pianifica-il-viaggio\")?\"it\":(localStorage.getItem(\"sdt-site-lang\")||\"en\"));if(lang===\"it\"||lang===\"en\"||lang===\"nl\")document.documentElement.lang=lang;}catch(e){}})();"}}],["$","script",null,{"type":"application/ld+json","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":[\"TravelAgency\",\"LocalBusiness\"],\"name\":\"Sardinia Discovery Travels\",\"legalName\":\"Sardinia Discovery Travels di Claudio Alias\",\"url\":\"https://sardiniadiscoverytravels.com\",\"email\":\"info@sardiniadiscoverytravels.com\",\"telephone\":\"+39 375 847 4768\",\"vatID\":\"IT03012880906\",\"image\":\"https://sardiniadiscoverytravels.com/og-image.jpg\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"Via Giovanni XXIII 2/a\",\"postalCode\":\"07029\",\"addressLocality\":\"Tempio Pausania\",\"addressRegion\":\"SS\",\"addressCountry\":\"IT\"}}"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){function fit(){document.querySelectorAll('meta[name=\"viewport\"]').forEach(function(meta){if(!/viewport-fit\\s*=/.test(meta.content))meta.content+=\", viewport-fit=cover\";});}fit();document.addEventListener(\"DOMContentLoaded\",fit);new MutationObserver(fit).observe(document.documentElement,{childList:true,subtree:true});})();"}}],["$","link",null,{"rel":"expect","href":"#vt-wipe","blocking":"render"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"$4"}}],"$L5","$L6","$L7","$L8","$L9","$La","$Lb","$Lc","$Ld","$Le","$Lf","$L10"]}],"$L11"]}]],"$L12"],"route:/pacchetti/coastal-explorer-west-coast-cycling":"$L13","__layoutFlags":{"layout:/":"s"},"__artifactCompatibility":{"schemaVersion":1,"graphVersion":"app-route-graph:897403cec0283604","deploymentVersion":"11bbc010-7bd7-4d3a-92ab-8c58a6036694","appElementsSchemaVersion":1,"rscPayloadSchemaVersion":1,"rootBoundaryId":"/","renderEpoch":null},"__renderObservation":{"schemaVersion":1,"output":{"kind":"app-rsc","mountedSlotsFingerprint":null,"renderEpoch":null,"rootBoundaryId":"/","routeId":"route:/pacchetti/coastal-explorer-west-coast-cycling"},"completeness":"partial","boundaryOutcome":{"kind":"unknown"},"requestApis":[{"kind":"connection","status":"unknown"},{"kind":"cookies","status":"unknown"},{"kind":"draftMode","status":"unknown"},{"kind":"headers","status":"unknown"},{"kind":"params","status":"observed"},{"kind":"searchParams","status":"unknown"}],"dynamicFetches":[],"cacheTags":["/sardinia-discovery-travels/pacchetti/coastal-explorer-west-coast-cycling","_N_T_/layout","_N_T_/pacchetti/[slug]/layout","_N_T_/pacchetti/[slug]/page","_N_T_/pacchetti/coastal-explorer-west-coast-cycling","_N_T_/pacchetti/layout"],"pathTags":["/sardinia-discovery-travels/pacchetti/coastal-explorer-west-coast-cycling"],"cacheability":"unknown","downgrade":{"target":"freshRender","reasons":[{"code":"CP_DOWNGRADE_CACHEABILITY_UNKNOWN","target":"freshRender"},{"code":"CP_DOWNGRADE_INCOMPLETE_OBSERVATION","completeness":"partial","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"connection","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"cookies","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"draftMode","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"headers","target":"freshRender"},{"code":"CP_DOWNGRADE_PUBLIC_REQUEST_API","requestApi":"params","target":"publicVariant"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"searchParams","target":"freshRender"}],"fallback":{"kind":"breakerFallback","code":"CP_PRIVATE_DYNAMIC_DOWNGRADE","mode":"renderFresh","scope":"affectedOutput","fields":{"reasonCodes":["CP_DOWNGRADE_CACHEABILITY_UNKNOWN","CP_DOWNGRADE_INCOMPLETE_OBSERVATION","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_PUBLIC_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API"],"target":"freshRender"}},"isPublicCacheCandidate":false}}}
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
13:[[["$","meta",null,{"charSet":"utf-8"}],null,[["$","meta","0",{"name":"viewport","content":"width=device-width, initial-scale=1"}]]],["$","$L1f",null,{"fallback":"$20","children":["$","$L21",null,{"fallback":"$20","children":["$","$L22",null,{"providerId":"layout:/","segmentMap":{"children":["pacchetti","coastal-explorer-west-coast-cycling"]},"children":["$","$L23",null,{"id":"layout:/","parallelSlots":"$undefined","children":["$","$L24",null,{"resetKey":"pacchetti","fallback":[[["$","link","css:/_next/static/css/index.C9d38WGH.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css"}],"$undefined"],[["$","$L25",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}]]}]]}]}],["$","$L26",null,{}]]}]}]]],"children":["$","$L24",null,{"resetKey":"[\"pacchetti\",\"slug|coastal-explorer-west-coast-cycling|d\"]","fallback":[[["$","link","css:/_next/static/css/index.C9d38WGH.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css"}],"$undefined"],[["$","$L25",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}]]}]]}]}],["$","$L26",null,{}]]}]}]]],"children":["$","$L27",null,{"children":["$","$L28",null,{"children":[["$","$L22",null,{"providerId":"page:/pacchetti/coastal-explorer-west-coast-cycling","segmentMap":{"children":["__PAGE__"]},"children":"$L29"}],"$L2a"]}]}]}]}]}]}]}]}],null,"$L2b"]
2c:"$Sreact.suspense"
29:["$","$L23",null,{"id":"page:/pacchetti/coastal-explorer-west-coast-cycling"}]
2a:["$","$2c",null,{"fallback":null,"children":["$","$L23",null,{"id":"__vinext_streaming_metadata_outlet:route:/pacchetti/coastal-explorer-west-coast-cycling"}]}]
2b:["$","div",null,{"hidden":true,"children":["$","$2c",null,{"fallback":null,"children":["$","$L23",null,{"id":"__vinext_streaming_metadata_body:route:/pacchetti/coastal-explorer-west-coast-cycling"}]}]}]
2d:T9fd,<title>Coastal Explorer: West Coast cycling holiday | Sardinia Discovery Travels</title><meta name="description" content="Nine days from Alghero to Chia, with seven riding days along the west coast. The route follows paved coastal roads for 351 km and 3,756 m of climbing, in a small private group of 6–7 riders. The journey is curated and guided by Sardinia Discovery Travels’ local certified cycling and environmental guides."><meta property="og:title" content="Coastal Explorer: West Coast cycling holiday | Sardinia Discovery Travels"><meta property="og:description" content="Nine days from Alghero to Chia, with seven riding days along the west coast. The route follows paved coastal roads for 351 km and 3,756 m of climbing, in a small private group of 6–7 riders. The journey is curated and guided by Sardinia Discovery Travels’ local certified cycling and environmental guides."><meta property="og:url" content="https://sardiniadiscoverytravels.com/packages/coastal-explorer-west-coast-cycling"><meta property="og:site_name" content="Sardinia Discovery Travels"><meta property="og:type" content="website"><meta property="og:locale" content="en_US"><meta property="og:image" content="https://sardiniadiscoverytravels.com/og-image.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="A motor yacht crossing clear turquoise water off the coast of Sardinia"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Coastal Explorer: West Coast cycling holiday | Sardinia Discovery Travels"><meta name="twitter:description" content="Nine days from Alghero to Chia, with seven riding days along the west coast. The route follows paved coastal roads for 351 km and 3,756 m of climbing, in a small private group of 6–7 riders. The journey is curated and guided by Sardinia Discovery Travels’ local certified cycling and environmental guides."><meta name="twitter:image" content="https://sardiniadiscoverytravels.com/og-image.jpg"><link rel="shortcut icon" href="/sardinia-discovery-travels/favicon.ico"><link rel="icon" href="/sardinia-discovery-travels/favicon.ico"><link rel="icon" href="/sardinia-discovery-travels/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/sardinia-discovery-travels/apple-touch-icon.png"><link rel="canonical" href="https://sardiniadiscoverytravels.com/packages/coastal-explorer-west-coast-cycling">1:["$","div",null,{"hidden":true,"dangerouslySetInnerHTML":{"__html":"$2d"}}]
2:null
:HL["/sardinia-discovery-travels/_next/static/css/pacchetti.BsK8SgR5.css","style"     ]
3:[[["$","link","css:/_next/static/css/pacchetti.BsK8SgR5.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/pacchetti.BsK8SgR5.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/pacchetti.BsK8SgR5.css"}],"$undefined"],"$L2e"]
2f:I["3c891c197c1f",[],"PackageDetail",1]
2e:[["$","$L25",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"children":["$","$L2f",null,{"pkg":{"example":false,"slug":"coastal-explorer-west-coast-cycling","theme":"mare","zone":"ovest","days":9,"nights":8,"priceFrom":null,"images":["/sardinia-discovery-travels/images/packages/coastal-explorer-west-coast-cycling/alghero-bike-day.webp","/sardinia-discovery-travels/images/packages/coastal-explorer-west-coast-cycling/porto-conte-bay.webp","/sardinia-discovery-travels/images/packages/coastal-explorer-west-coast-cycling/alghero-to-bosa.webp","/sardinia-discovery-travels/images/packages/coastal-explorer-west-coast-cycling/dscn4455.webp","/sardinia-discovery-travels/images/packages/coastal-explorer-west-coast-cycling/dscn4570.webp","/sardinia-discovery-travels/images/packages/coastal-explorer-west-coast-cycling/dscn4739.webp","/sardinia-discovery-travels/images/packages/coastal-explorer-west-coast-cycling/portixeddu-panorama.webp","/sardinia-discovery-travels/images/packages/coastal-explorer-west-coast-cycling/dscn5037.webp","/sardinia-discovery-travels/images/packages/coastal-explorer-west-coast-cycling/dscn5044.webp","/sardinia-discovery-travels/images/packages/coastal-explorer-west-coast-cycling/dscn5150.webp","/sardinia-discovery-travels/images/packages/coastal-explorer-west-coast-cycling/dscn5144.webp","/sardinia-discovery-travels/images/packages/coastal-explorer-west-coast-cycling/costa-del-sud.webp","/sardinia-discovery-travels/images/packages/coastal-explorer-west-coast-cycling/bike-day-chia.webp"],"dates":[],"it":{"title":"Coastal Explorer: ciclismo sulla costa ovest","intro":"Nove giorni da Alghero a Chia, con sette tappe in bicicletta lungo la costa ovest. Si pedala su strade costiere asfaltate, per 351 km e 3.756 m di dislivello, in un piccolo gruppo privato di 6–7 ciclisti. Il viaggio è curato e guidato dalle guide ciclistiche e ambientali certificate di Sardinia Discovery Travels.","notes":["9 giorni / 8 notti, 7 giorni in sella","Gruppo privato di 6–7 ciclisti","351 km e 3.756 m di dislivello","Strade costiere asfaltate, adatte a e-bike ibride e trekking"],"days":[{"title":"Giorno 1, Arrivo a Cagliari e trasferimento ad Alghero","text":"Incontro con le guide all’aeroporto di Cagliari Elmas e trasferimento privato ad Alghero. Check-in in un hotel sul mare, regolazione della bicicletta, briefing di sicurezza e passeggiata al tramonto sui bastioni catalani. Degustazione in cantina facoltativa nel tardo pomeriggio, secondo l’orario del volo.\nPernottamento in hotel 4 stelle ad Alghero."},{"title":"Giorno 2, Alghero–Bosa","text":"Distanza: 42 km. Dislivello: 660 m.\nSi pedala sulla SP105, tra falesie vulcaniche e mare, con vista su Capo Caccia, poi si scende nella valle del Temo fino a Bosa. Picnic leggero verso il km 24 a Torre Argentina e Capo Marrargiu, con formaggi sardi, pane carasau e frutta. All’arrivo, pausa sulla spiaggia di Bosa Marina. Degustazione facoltativa di Malvasia di Bosa.\nPernottamento in hotel 3 stelle a Bosa."},{"title":"Giorno 3, Bosa–Putzu Idu","text":"Distanza: 59 km. Dislivello: 580 m.\nSalita dolce nell’entroterra tra gli ulivi della Planargia verso Cuglieri, poi ritorno al mare passando l’arco di calcare di S’Archittu fino alla riva di Putzu Idu. Pausa caffè a Cuglieri e pranzo sul mare a S’Archittu.\nPernottamento in hotel 3 stelle direttamente sulla spiaggia di Putzu Idu, di fronte all’isola di Mal di Ventre."},{"title":"Giorno 4, Putzu Idu–Torre dei Corsari","text":"Distanza: 63 km. Dislivello: 136 m.\nLa tappa più pianeggiante passa le lagune dei fenicotteri, le rovine fenicie di Tharros, le spiagge di quarzo di Is Arutas e la piana di Oristano, fino alle dune della Costa Verde. Caffè a Torre Grande e pranzo di pesce a Marceddì.\nPernottamento in hotel 3 stelle a Torre dei Corsari."},{"title":"Giorno 5, Torre dei Corsari–Fluminimaggiore","text":"Distanza: 45 km. Dislivello: 780 m.\nSi entra nella Costa Verde accanto alle dune di Piscinas, con tempo per la spiaggia. Nel pomeriggio una sterrata di circa 5 km attraversa la valle mineraria di Ingurtosu, poi la strada torna asfaltata fino a un agriturismo di montagna. Pranzo leggero e bagno a Piscinas.\nPernottamento in agriturismo, con cena sarda disponibile in loco."},{"title":"Giorno 6, Fluminimaggiore–Carloforte","text":"Distanza: 50 km. Dislivello: 690 m.\nDiscesa verso Buggerru e strada a picco sul mare, davanti al Pan di Zucchero e alle miniere di Nebida. Traghetto da Portovesme all’isola di San Pietro. Arrivo a Carloforte, tra case sul porto, vicoli e la tradizione del tonno.\nPernottamento in hotel 4 stelle a Carloforte."},{"title":"Giorno 7, Carloforte–Porto Pino","text":"Distanza: 52 km. Dislivello: 360 m.\nTraghetto del mattino da Carloforte a Calasetta, sull’isola di Sant’Antioco. Si segue la costa nord, si attraversa l’istmo e le saline dei fenicotteri, poi la campagna del Sulcis e i vigneti di Carignano fino alle dune e alla pineta di Porto Pino. Degustazione facoltativa di Carignano. Pranzo a Tratalias.\nPernottamento in suite e ville a Porto Pino."},{"title":"Giorno 8, Porto Pino–Chia","text":"Distanza: 40 km. Dislivello: 550 m.\nUltima tappa sulla SP71 della Costa del Sud, tra torri spagnole, cale turchesi e promontori di granito, fino a Tuerredda e Chia. Pranzo in spiaggia a Tuerredda e brindisi all’arrivo a Chia.\nPernottamento in hotel 4 stelle a Chia, vicino alla spiaggia di Su Giudeu."},{"title":"Giorno 9, Trasferimento a Cagliari e partenza","text":"Colazione in hotel, carico delle biciclette e trasferimento privato in van all’aeroporto di Cagliari Elmas, circa 50 minuti, per il volo di ritorno."}],"included":["Due guide ciclistiche certificate, con primo soccorso outdoor, per 9 giorni","Van di supporto privato e carrello per le biciclette, con trasferimento bagagli e assistenza meccanica","Trasferimenti di gruppo da e per l’aeroporto di Cagliari","Biglietti del traghetto tra Portovesme, Carloforte e Calasetta"],"excluded":["Voli","Pernottamenti e pasti, confermati nel preventivo su misura","Noleggio bicicletta, se richiesto, confermato nel preventivo","Degustazioni e attività facoltative"]},"en":{"title":"Coastal Explorer: West Coast cycling holiday","intro":"Nine days from Alghero to Chia, with seven riding days along the west coast. The route follows paved coastal roads for 351 km and 3,756 m of climbing, in a small private group of 6–7 riders. The journey is curated and guided by Sardinia Discovery Travels’ local certified cycling and environmental guides.","notes":["9 days / 8 nights, 7 riding days","Private group of 6–7 riders","351 km and 3,756 m of elevation gain","Paved coastal roads, suited to E-hybrid and trekking bikes"],"days":[{"title":"Day 1 – Arrival in Cagliari and transfer to Alghero","text":"Meet the guides at Cagliari Elmas Airport and take a private transfer to Alghero. Check in at a seaside hotel, then bike fitting, a safety briefing, and a sunset walk on the Catalan ramparts. An optional winery tasting is possible in the late afternoon, depending on the flight.\nOvernight in a 4-star hotel in Alghero."},{"title":"Day 2 – Alghero to Bosa","text":"Distance: 42 km. Elevation gain: 660 m.\nRide the SP105 coastal road between volcanic cliffs and the sea, with views of Capo Caccia, then descend the Temo valley into Bosa. A light picnic around km 24 at Torre Argentina and Capo Marrargiu, with Sardinian cheeses, pane carasau, and fruit. On arrival, time on Bosa Marina beach. Optional Malvasia di Bosa tasting.\nOvernight in a 3-star hotel in Bosa."},{"title":"Day 3 – Bosa to Putzu Idu","text":"Distance: 59 km. Elevation gain: 580 m.\nClimb gently inland through the olive groves of Planargia toward Cuglieri, then return to the sea past the limestone arch of S’Archittu and on to the shore at Putzu Idu. Coffee in Cuglieri and a waterfront lunch in S’Archittu.\nOvernight in a 3-star beachfront hotel at Putzu Idu, facing Mal di Ventre island."},{"title":"Day 4 – Putzu Idu to Torre dei Corsari","text":"Distance: 63 km. Elevation gain: 136 m.\nThe flattest stage passes flamingo lagoons, the Phoenician ruins of Tharros, the quartz beaches of Is Arutas, and the Oristano plain, then reaches the dunes of the Costa Verde. Coffee in Torre Grande and a seafood lunch in Marceddì.\nOvernight in a 3-star hotel in Torre dei Corsari."},{"title":"Day 5 – Torre dei Corsari to Fluminimaggiore","text":"Distance: 45 km. Elevation gain: 780 m.\nRide into the Costa Verde beside the Piscinas dunes, with time on the beach. In the afternoon a dirt road of about 5 km crosses the mining valley of Ingurtosu, then paved roads climb to a mountain farmstead. A light lunch and a swim at Piscinas.\nOvernight at a farm stay, with a Sardinian dinner available on site."},{"title":"Day 6 – Fluminimaggiore to Carloforte","text":"Distance: 50 km. Elevation gain: 690 m.\nDescend toward Buggerru and ride the cliff road past the Pan di Zucchero sea stack and the mines of Nebida. Ferry from Portovesme to San Pietro island, then into Carloforte, with its harbour houses, lanes, and bluefin tuna tradition.\nOvernight in a 4-star hotel in Carloforte."},{"title":"Day 7 – Carloforte to Porto Pino","text":"Distance: 52 km. Elevation gain: 360 m.\nMorning ferry from Carloforte to Calasetta on Sant’Antioco. Follow the north coast, cross the causeway past the flamingo salt flats, then ride the Sulcis countryside and Carignano vineyards to the dunes and pine forest of Porto Pino. Optional Carignano tasting. Lunch in Tratalias.\nOvernight in suites and villas at Porto Pino."},{"title":"Day 8 – Porto Pino to Chia","text":"Distance: 40 km. Elevation gain: 550 m.\nA final stage on the SP71 Costa del Sud, past Spanish watchtowers, turquoise coves, and granite headlands to Tuerredda and Chia. Beach lunch at Tuerredda and a toast on arrival in Chia.\nOvernight in a 4-star hotel in Chia, near Su Giudeu beach."},{"title":"Day 9 – Transfer to Cagliari and departure","text":"Breakfast at the hotel, bike loading, and a private van transfer to Cagliari Elmas Airport, about 50 minutes, for the flight home."}],"included":["Two certified cycling guides, with outdoor first aid, for 9 days","Private support van and bike trailer, with luggage transfers and mechanical help","Group transfers to and from Cagliari airport","Ferry tickets between Portovesme, Carloforte, and Calasetta"],"excluded":["Flights","Accommodation and meals, confirmed in the tailored quote","Bike hire, if requested, confirmed in the quote","Optional tastings and extra activities"]}}}]}],"$L30"]}]}]]
30:["$","$L26",null,{}]
