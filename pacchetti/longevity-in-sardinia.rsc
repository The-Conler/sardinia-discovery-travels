:HL["/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","style"     ]
4:T2389,(function () {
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
})();0:{"__route":"route:/pacchetti/longevity-in-sardinia","__interceptionContext":null,"__layoutIds":["layout:/"],"__rootLayout":"/","__sourcePage":"/sardinia-discovery-travels/pacchetti/[slug]/page","__vinext_streaming_metadata_body:route:/pacchetti/longevity-in-sardinia":"$L1","__vinext_streaming_metadata_outlet:route:/pacchetti/longevity-in-sardinia":"$L2","page:/pacchetti/longevity-in-sardinia":"$L3","layout:/":[[[["$","link","css:/_next/static/css/index.C9d38WGH.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css"}],"$undefined"],["$","html",null,{"lang":"en","data-theme":"dark","suppressHydrationWarning":true,"children":[["$","head",null,{"children":[["$","meta",null,{"name":"viewport","content":"width=device-width, initial-scale=1, viewport-fit=cover"}],["$","meta",null,{"name":"theme-color","content":"#121313"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{localStorage.removeItem(\"sdt-theme\");var r=document.documentElement;r.setAttribute(\"data-theme\",\"dark\");r.style.colorScheme=\"dark\";r.removeAttribute(\"data-boat-theme\");var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute(\"content\",\"#121313\");}catch(e){document.documentElement.setAttribute(\"data-theme\",\"dark\");}})();"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{var q=new URLSearchParams(location.search).get(\"lang\");var p=location.pathname.replace(/^\\/sardinia-discovery-travels(?=\\/|$)/,\"\")||\"/\";var lang=(q===\"it\"||q===\"en\"||q===\"nl\")?q:((p===\"/sardinia-discovery-travels/pacchetti\"||p.indexOf(\"/sardinia-discovery-travels/pacchetti/\")===0||p===\"/sardinia-discovery-travels/termini-partner\"||p===\"/sardinia-discovery-travels/pianifica-il-viaggio\")?\"it\":(localStorage.getItem(\"sdt-site-lang\")||\"en\"));if(lang===\"it\"||lang===\"en\"||lang===\"nl\")document.documentElement.lang=lang;}catch(e){}})();"}}],["$","script",null,{"type":"application/ld+json","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":[\"TravelAgency\",\"LocalBusiness\"],\"name\":\"Sardinia Discovery Travels\",\"legalName\":\"Sardinia Discovery Travels di Claudio Alias\",\"url\":\"https://sardiniadiscoverytravels.com\",\"email\":\"info@sardiniadiscoverytravels.com\",\"telephone\":\"+39 375 847 4768\",\"vatID\":\"IT03012880906\",\"image\":\"https://sardiniadiscoverytravels.com/og-image.jpg\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"Via Giovanni XXIII 2/a\",\"postalCode\":\"07029\",\"addressLocality\":\"Tempio Pausania\",\"addressRegion\":\"SS\",\"addressCountry\":\"IT\"}}"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){function fit(){document.querySelectorAll('meta[name=\"viewport\"]').forEach(function(meta){if(!/viewport-fit\\s*=/.test(meta.content))meta.content+=\", viewport-fit=cover\";});}fit();document.addEventListener(\"DOMContentLoaded\",fit);new MutationObserver(fit).observe(document.documentElement,{childList:true,subtree:true});})();"}}],["$","link",null,{"rel":"expect","href":"#vt-wipe","blocking":"render"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"$4"}}],"$L5","$L6","$L7","$L8","$L9","$La","$Lb","$Lc","$Ld","$Le","$Lf","$L10"]}],"$L11"]}]],"$L12"],"route:/pacchetti/longevity-in-sardinia":"$L13","__layoutFlags":{"layout:/":"s"},"__artifactCompatibility":{"schemaVersion":1,"graphVersion":"app-route-graph:897403cec0283604","deploymentVersion":"11bbc010-7bd7-4d3a-92ab-8c58a6036694","appElementsSchemaVersion":1,"rscPayloadSchemaVersion":1,"rootBoundaryId":"/","renderEpoch":null},"__renderObservation":{"schemaVersion":1,"output":{"kind":"app-rsc","mountedSlotsFingerprint":null,"renderEpoch":null,"rootBoundaryId":"/","routeId":"route:/pacchetti/longevity-in-sardinia"},"completeness":"partial","boundaryOutcome":{"kind":"unknown"},"requestApis":[{"kind":"connection","status":"unknown"},{"kind":"cookies","status":"unknown"},{"kind":"draftMode","status":"unknown"},{"kind":"headers","status":"unknown"},{"kind":"params","status":"observed"},{"kind":"searchParams","status":"unknown"}],"dynamicFetches":[],"cacheTags":["/sardinia-discovery-travels/pacchetti/longevity-in-sardinia","_N_T_/layout","_N_T_/pacchetti/[slug]/layout","_N_T_/pacchetti/[slug]/page","_N_T_/pacchetti/layout","_N_T_/pacchetti/longevity-in-sardinia"],"pathTags":["/sardinia-discovery-travels/pacchetti/longevity-in-sardinia"],"cacheability":"unknown","downgrade":{"target":"freshRender","reasons":[{"code":"CP_DOWNGRADE_CACHEABILITY_UNKNOWN","target":"freshRender"},{"code":"CP_DOWNGRADE_INCOMPLETE_OBSERVATION","completeness":"partial","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"connection","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"cookies","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"draftMode","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"headers","target":"freshRender"},{"code":"CP_DOWNGRADE_PUBLIC_REQUEST_API","requestApi":"params","target":"publicVariant"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"searchParams","target":"freshRender"}],"fallback":{"kind":"breakerFallback","code":"CP_PRIVATE_DYNAMIC_DOWNGRADE","mode":"renderFresh","scope":"affectedOutput","fields":{"reasonCodes":["CP_DOWNGRADE_CACHEABILITY_UNKNOWN","CP_DOWNGRADE_INCOMPLETE_OBSERVATION","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_PUBLIC_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API"],"target":"freshRender"}},"isPublicCacheCandidate":false}}}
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
13:[[["$","meta",null,{"charSet":"utf-8"}],null,[["$","meta","0",{"name":"viewport","content":"width=device-width, initial-scale=1"}]]],["$","$L1f",null,{"fallback":"$20","children":["$","$L21",null,{"fallback":"$20","children":["$","$L22",null,{"providerId":"layout:/","segmentMap":{"children":["pacchetti","longevity-in-sardinia"]},"children":["$","$L23",null,{"id":"layout:/","parallelSlots":"$undefined","children":["$","$L24",null,{"resetKey":"pacchetti","fallback":[[["$","link","css:/_next/static/css/index.C9d38WGH.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css"}],"$undefined"],[["$","$L25",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}]]}]]}]}],["$","$L26",null,{}]]}]}]]],"children":["$","$L24",null,{"resetKey":"[\"pacchetti\",\"slug|longevity-in-sardinia|d\"]","fallback":[[["$","link","css:/_next/static/css/index.C9d38WGH.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css"}],"$undefined"],[["$","$L25",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}]]}]]}]}],["$","$L26",null,{}]]}]}]]],"children":["$","$L27",null,{"children":["$","$L28",null,{"children":[["$","$L22",null,{"providerId":"page:/pacchetti/longevity-in-sardinia","segmentMap":{"children":["__PAGE__"]},"children":"$L29"}],"$L2a"]}]}]}]}]}]}]}]}],null,"$L2b"]
2c:"$Sreact.suspense"
29:["$","$L23",null,{"id":"page:/pacchetti/longevity-in-sardinia"}]
2a:["$","$2c",null,{"fallback":null,"children":["$","$L23",null,{"id":"__vinext_streaming_metadata_outlet:route:/pacchetti/longevity-in-sardinia"}]}]
2b:["$","div",null,{"hidden":true,"children":["$","$2c",null,{"fallback":null,"children":["$","$L23",null,{"id":"__vinext_streaming_metadata_body:route:/pacchetti/longevity-in-sardinia"}]}]}]
2d:Ta36,<title>Longevity in Sardinia: Blue Zone Experience in Ogliastra | Sardinia Discovery Travels</title><meta name="description" content="Discover the Sardinian Blue Zone in Villagrande Strisaili and Ogliastra. Stay at a peaceful mountain retreat in the Santa Barbara forest with guided walks, herbal workshops, shepherd cheesemaking, handmade pasta, wood-fired bread, and canto a tenore."><meta property="og:title" content="Longevity in Sardinia: Blue Zone Experience in Ogliastra | Sardinia Discovery Travels"><meta property="og:description" content="Discover the Sardinian Blue Zone in Villagrande Strisaili and Ogliastra. Stay at a peaceful mountain retreat in the Santa Barbara forest with guided walks, herbal workshops, shepherd cheesemaking, handmade pasta, wood-fired bread, and canto a tenore."><meta property="og:url" content="https://sardiniadiscoverytravels.com/packages/longevity-in-sardinia"><meta property="og:site_name" content="Sardinia Discovery Travels"><meta property="og:type" content="website"><meta property="og:locale" content="en_US"><meta property="og:image" content="https://the-conler.github.io/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-blue-zone-ancient-olive-oak-grove-walk.webp"><meta property="og:image:width" content="1920"><meta property="og:image:height" content="1281"><meta property="og:image:alt" content="Small group of travelers walking beneath towering ancient trees in a sunlit Sardinian Blue Zone grove"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Longevity in Sardinia: Blue Zone Experience in Ogliastra | Sardinia Discovery Travels"><meta name="twitter:description" content="Discover the Sardinian Blue Zone in Villagrande Strisaili and Ogliastra. Stay at a peaceful mountain retreat in the Santa Barbara forest with guided walks, herbal workshops, shepherd cheesemaking, handmade pasta, wood-fired bread, and canto a tenore."><meta name="twitter:image" content="https://the-conler.github.io/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-blue-zone-ancient-olive-oak-grove-walk.webp"><link rel="shortcut icon" href="/sardinia-discovery-travels/favicon.ico"><link rel="icon" href="/sardinia-discovery-travels/favicon.ico"><link rel="icon" href="/sardinia-discovery-travels/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/sardinia-discovery-travels/apple-touch-icon.png"><link rel="canonical" href="https://sardiniadiscoverytravels.com/packages/longevity-in-sardinia">1:["$","div",null,{"hidden":true,"dangerouslySetInnerHTML":{"__html":"$2d"}}]
2:null
:HL["/sardinia-discovery-travels/_next/static/css/pacchetti.BsK8SgR5.css","style"     ]
3:[[["$","link","css:/_next/static/css/pacchetti.BsK8SgR5.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/pacchetti.BsK8SgR5.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/pacchetti.BsK8SgR5.css"}],"$undefined"],"$L2e"]
2f:I["3c891c197c1f",[],"PackageDetail",1]
2e:[["$","$L25",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"children":["$","$L2f",null,{"pkg":{"example":false,"slug":"longevity-in-sardinia","theme":"natura","zone":"interno","days":7,"nights":6,"priceFrom":null,"images":["/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-mountain-retreat-stone-garden-convivial-dining.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-blue-zone-folk-costume-wine-bread-welcome.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinian-traditional-panada-savory-pie-ogliastra.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-nuragic-village-forest-trail-sign-hiker.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-traditional-stone-shepherd-hut-pinnettu.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-blue-zone-ancient-olive-oak-grove-walk.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-artisan-baking-flatbread-white-wood-oven.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-rural-kitchen-women-cooking-workshop.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinian-rustic-bread-soup-copper-pot-wood-board.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinian-fresh-curd-soup-bowl-traditional-cuisine.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-shepherd-cheesemaking-demonstration-stone-hut.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-mountain-stone-retreat-oaks-blue-sky.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-artisan-cheesemaking-metal-vats-tools.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinian-handmade-culurgiones-tomato-sauce-plate.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinian-bread-baker-woman-portrait-hearth.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-canto-a-tenore-singers-folk-costume-night.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinian-woman-tending-wood-fired-brick-bread-oven.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-shepherd-pressing-fresh-pecorino-cheese-mold.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-shepherd-stirring-milk-cauldron-cheesemaking.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-traditional-circle-dance-ballu-tundu-garden.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinian-artisan-stretching-fine-su-filindeu-pasta.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-travelers-tasting-aged-pecorino-cheese-table.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-artisan-courtyard-ceramics-colorful-terrace.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-rolling-bread-dough-wooden-board-workshop.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-village-courtyard-folk-group-storytelling.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinian-pasta-maker-pulling-handmade-dough-strands.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-folk-group-traditional-dress-village-garden.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-aerial-view-courtyard-folk-dance-celebration.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-artisan-hands-traditional-wooden-loom-weaving.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-evening-dinner-traditional-pastries-wine-host.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-roast-meat-platter-carasau-bread-family-table.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-musician-playing-traditional-launeddas-pipes.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-hand-dusting-flour-artisan-bread-dough-sunlight.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-close-up-hands-stretching-handmade-pasta-threads.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinian-woman-weaving-antique-wooden-handloom-workshop.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-outdoor-pasta-making-workshop-travelers-watching.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-travelers-seated-stone-enclosure-olive-grove-talk.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-aromatic-herbs-garden-sign-sortu-trail.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-traditional-hearth-fire-skewered-roast-cooking.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-serving-traditional-pasta-painted-ceramic-plates.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-host-guest-holding-traditional-spit-roast-archway.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinian-elder-woman-pasta-making-smile-terrace.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-two-generations-baking-bread-wood-oven.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-rustic-wood-stone-dining-room-fireplace.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-artisan-holding-hanging-cured-sardinian-delicacy.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinian-golden-baked-pardulas-ricotta-pastries-close-up.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-hands-on-cooking-lesson-country-kitchen.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-warm-sheep-milk-cauldron-wooden-whisk-dairy.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-rustic-stone-well-wooden-table-forest-retreat.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-bougainvillea-terrace-blue-chairs-mountain-view.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-shepherd-shaping-pecorino-cheese-travelers-pavilion.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinian-fregula-tomato-broth-fresh-herbs-close-up.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-traveler-chopping-ingredients-local-kitchen-workshop.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-travelers-sampling-artisan-sheep-cheese-courtyard.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-ancient-nuraghe-stone-tower-olive-tree.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-travelers-exploring-inside-nuragic-stone-chamber.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-chef-carving-slow-roasted-pork-rustic-kitchen.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-canto-a-tenore-quartet-singing-under-trees-night.webp","/sardinia-discovery-travels/images/packages/longevity-in-sardinia/sardinia-artisan-hands-rolling-semolina-pasta-wooden-table.webp"],"dates":[],"stay":{"en":"4, 5 or 7 days","it":"4, 5 o 7 giorni"},"fare":{"en":"Request tailored quote","it":"Su richiesta"},"place":{"en":"Ogliastra · Villagrande Strisaili","it":"Ogliastra · Villagrande Strisaili"},"options":[{"id":"4","days":4,"nights":3,"name":{"en":"4 days / 3 nights: The essence of Villagrande longevity","it":"4 giorni / 3 notti: L'essenza della longevità di Villagrande"},"en":[{"title":"Day 1: Welcome to the Blue Zone","text":"Arrival and welcome in the Santa Barbara forest, at a peaceful mountain retreat nestled in the Santa Barbara forest. A welcome aperitivo follows, then a project presentation and an introduction to the four pillars of longevity with a researcher. The day closes with a traditional dinner of local produce."},{"title":"Day 2: Forest, herbs and wellness","text":"A morning guided walk in the Santa Barbara forest among ancient oaks, strawberry trees and Mediterranean scrub, with storytelling on natural movement, environment and longevity. A medicinal herbs workshop follows, identifying local aromatic and traditional plants. In the afternoon, an herbal tea and infusion blending workshop, free time in the SPA with optional wellness treatments, and dinner at the retreat."},{"title":"Day 3: Flavours and traditions of longevity","text":"A morning meeting with local farmers and shepherds to learn about agricultural produce and pastoral traditions, then an Ogliastra culurgiones hands-on pasta workshop. In the afternoon, a traditional bread-making workshop preparing pane pistoccu in the historic wood-fired ovens, and a guided tour of artworks by Sardinian artists on site. In the evening, a traditional dinner and a Sardinian music night with canto a tenore and island stories."},{"title":"Day 4: Farewell to Sardinia","text":"Breakfast, a final wellness moment tasting an herbal tea blended during the stay, and the departure transfer."}],"it":[{"title":"Giorno 1: Benvenuti nella Blue Zone","text":"Arrivo e accoglienza nel bosco di Santa Barbara, in una struttura immersa nel bosco di Santa Barbara. Segue un aperitivo di benvenuto, poi la presentazione del progetto e l'introduzione ai quattro pilastri della longevità con un ricercatore. La giornata si chiude con una cena tradizionale a base di prodotti locali."},{"title":"Giorno 2: Bosco, erbe e benessere","text":"Al mattino, camminata guidata nel bosco di Santa Barbara tra querce antiche, corbezzoli e macchia mediterranea, con racconti sul movimento naturale, l'ambiente e la longevità. Segue un laboratorio sulle erbe officinali, per riconoscere piante aromatiche e tradizionali del territorio. Nel pomeriggio, laboratorio di miscelazione di tisane e infusi, tempo libero in SPA con trattamenti benessere facoltativi, e cena in struttura."},{"title":"Giorno 3: Sapori e tradizioni della longevità","text":"Al mattino, incontro con agricoltori e pastori locali per conoscere i prodotti agricoli e le tradizioni pastorali, poi laboratorio pratico di culurgiones ogliastrini. Nel pomeriggio, laboratorio di panificazione per preparare il pane pistoccu nei forni storici a legna, e visita guidata alle opere di artisti sardi in struttura. In serata, cena tradizionale e notte di musica sarda con canto a tenore e racconti dell'isola."},{"title":"Giorno 4: Arrivederci alla Sardegna","text":"Colazione, un ultimo momento di benessere con una tisana miscelata durante il soggiorno, e trasferimento di partenza."}]},{"id":"5","days":5,"nights":4,"name":{"en":"5 days / 4 nights: Longevity between forests, mountains and ancient shepherd trails","it":"5 giorni / 4 notti: La longevità tra boschi, montagne e antiche vie dei pastori"},"en":["$2e:1:props:children:props:children:0:props:children:props:pkg:options:0:en:0","$2e:1:props:children:props:children:0:props:children:props:pkg:options:0:en:1","$2e:1:props:children:props:children:0:props:children:props:pkg:options:0:en:2",{"title":"Day 4: The Gennargentu and ancient shepherd trails","text":"A morning transfer to the Gennargentu, then a guided nature and pastoral hike across trails, pastures, forests and ancient sheepfolds, learning about shepherds' daily life and natural mountain movement, with a scenic stop immersed in nature. In the afternoon, immersion in pastoral tradition with an optional lunch or tasting at a local sheepfold or farm, then return to the retreat for free time and SPA relaxation, and a convivial dinner."},{"title":"Day 5: Farewell to the Blue Zone","text":"Breakfast, departure preparation and the airport transfer."}],"it":["$2e:1:props:children:props:children:0:props:children:props:pkg:options:0:it:0","$2e:1:props:children:props:children:0:props:children:props:pkg:options:0:it:1","$2e:1:props:children:props:children:0:props:children:props:pkg:options:0:it:2",{"title":"Giorno 4: Il Gennargentu e le antiche vie dei pastori","text":"Al mattino, trasferimento sul Gennargentu e camminata guidata tra sentieri, pascoli, boschi e antichi ovili, per conoscere la vita quotidiana dei pastori e il movimento naturale in montagna, con una sosta panoramica immersa nella natura. Nel pomeriggio, immersione nella tradizione pastorale con pranzo o degustazione facoltativi in un ovile o in un'azienda locale, poi rientro in struttura per tempo libero e relax in SPA, e cena conviviale."},{"title":"Giorno 5: Arrivederci alla Blue Zone","text":"Colazione, preparazione alla partenza e trasferimento in aeroporto."}]},{"id":"7","days":7,"nights":6,"name":{"en":"7 days / 6 nights: The time of longevity, living the Blue Zone unhurried","it":"7 giorni / 6 notti: Il tempo della longevità, vivere la Blue Zone senza fretta"},"en":[{"title":"Day 1: The pleasure of arriving","text":"Arrival and welcome in the Santa Barbara forest, at a peaceful mountain retreat nestled in the Santa Barbara forest. Settle in and enjoy the quiet of nature, then a welcome aperitivo and a presentation of the journey. The evening closes with a welcome dinner of local flavours."},{"title":"Day 2: The forest teaches you to slow down","text":"A guided walk in the Santa Barbara forest among ancient oaks and strawberry trees, with a reflection on daily movement, environment and longevity. The afternoon is free for rest, SPA and wellness treatments, followed by dinner at the retreat."},{"title":"Day 3: Herb wisdom and wellness rituals","text":"A workshop to identify medicinal and aromatic herbs, then herbal tea and infusion blending. Unhurried time to enjoy the grounds and the SPA, with an herbal tea tasting and a shared moment."},{"title":"Day 4: Hands, earth and flavours of home","text":"A meeting with local farmers and shepherds, then an Ogliastra culurgiones workshop. In the afternoon, traditional pane pistoccu baking in the historic ovens, and a convivial traditional dinner."},{"title":"Day 5: The Gennargentu and shepherd trails","text":"A guided excursion in the Gennargentu through trails, pastures, forests and ancient sheepfolds, with stories of pastoral life and natural movement. A scenic stop and an optional lunch or tasting at a local sheepfold or farm, then return to the retreat and a relaxing evening."},{"title":"Day 6: The culture of conviviality","text":"An unhurried free morning for rest, nature or SPA wellness. A guided visit to artworks by Sardinian artists on site, then an encounter with island culture, stories, traditional music and, when available, canto a tenore. The day closes with a typical farewell dinner and a convivial evening."},{"title":"Day 7: Taking time home with you","text":"Breakfast and a final quiet moment in nature, then farewell to the Blue Zone and the departure transfer."}],"it":[{"title":"Giorno 1: Il piacere di arrivare","text":"Arrivo e accoglienza nel bosco di Santa Barbara, in una struttura immersa nel bosco di Santa Barbara. Sistemazione e quiete della natura, poi aperitivo di benvenuto e presentazione del viaggio. La sera si chiude con una cena di benvenuto dai sapori locali."},{"title":"Giorno 2: Il bosco insegna a rallentare","text":"Camminata guidata nel bosco di Santa Barbara tra querce antiche e corbezzoli, con una riflessione sul movimento quotidiano, l'ambiente e la longevità. Pomeriggio libero per riposo, SPA e trattamenti benessere, poi cena in struttura."},{"title":"Giorno 3: Sapienza delle erbe e riti di benessere","text":"Laboratorio per riconoscere erbe officinali e aromatiche, poi miscelazione di tisane e infusi. Tempo senza fretta per godere degli spazi e della SPA, con degustazione di tisane e un momento condiviso."},{"title":"Giorno 4: Mani, terra e sapori di casa","text":"Incontro con agricoltori e pastori locali, poi laboratorio di culurgiones ogliastrini. Nel pomeriggio, cottura tradizionale del pane pistoccu nei forni storici, e cena tradizionale conviviale."},{"title":"Giorno 5: Il Gennargentu e le vie dei pastori","text":"Escursione guidata sul Gennargentu tra sentieri, pascoli, boschi e antichi ovili, con racconti di vita pastorale e movimento naturale. Sosta panoramica e pranzo o degustazione facoltativi in un ovile o in un'azienda locale, poi rientro in struttura e serata di riposo."},{"title":"Giorno 6: La cultura della convivialità","text":"Mattina libera, senza fretta, per riposo, natura o benessere in SPA. Visita guidata alle opere di artisti sardi in struttura, poi incontro con la cultura dell'isola, racconti, musica tradizionale e, quando disponibile, canto a tenore. La giornata si chiude con una cena tipica di saluto e una serata conviviale."},{"title":"Giorno 7: Portare il tempo con sé","text":"Colazione e un ultimo momento di quiete nella natura, poi saluto alla Blue Zone e trasferimento di partenza."}]}],"en":{"title":"Longevity in Sardinia: A Journey into the Heart of the Blue Zone","intro":"An immersive stay in Villagrande Strisaili, nestled in the Santa Barbara forest, exploring nature, local herbs, traditional bread and culurgiones, shepherd trails in the Gennargentu, and the unhurried rhythm of Sardinian longevity.","themes":"Nature · Wellness · Traditions · Culture · Gastronomy","overview":"In the heart of Ogliastra, in Villagrande Strisaili, one of the iconic villages of Sardinian longevity, this immersive journey invites you to slow down, reconnect with nature in the Santa Barbara forest, meet local farmers and shepherds, and discover the daily movement, genuine food, conviviality, and human bonds behind the Blue Zone lifestyle.","quote":"We don't simply invite you to discover the secret of longevity. We invite you to get to know a land that has learned to give value to time, to people, and to life.","highlights":["Encounters with longevity experts","Medicinal herbs and herbal tea workshops","Gastronomic and bread-making workshops","Sardinian folk music and culture","Art and cultural visits","SPA, massages and wellness in nature","Meetings with the local community"],"note":"All programs are customizable based on season, group composition, weather conditions and participants' fitness level.","days":"$2e:1:props:children:props:children:0:props:children:props:pkg:options:0:en","included":["Stay at a peaceful mountain retreat nestled in the Santa Barbara forest","The walks, workshops, meetings and dinners named in the chosen program","Welcome aperitivo and the longevity presentation with a researcher"],"excluded":["Flights","Meals not named in the chosen program","Optional SPA treatments and extra activities"]},"it":{"title":"Longevità in Sardegna: un viaggio nel cuore della Blue Zone","intro":"Un soggiorno immersivo a Villagrande Strisaili, nel bosco di Santa Barbara, tra natura, erbe officinali, pane pistoccu, culurgiones, antiche vie dei pastori nel Gennargentu e il ritmo lento della longevità sarda.","themes":"Natura · Benessere · Tradizioni · Cultura · Gastronomia","overview":"Nel cuore dell'Ogliastra, a Villagrande Strisaili, uno dei paesi simbolo della longevità sarda, questo viaggio immersivo invita a rallentare, a ritrovare il contatto con la natura nel bosco di Santa Barbara, a incontrare agricoltori e pastori locali e a scoprire il movimento quotidiano, il cibo genuino, la convivialità e i legami umani dello stile di vita della Blue Zone.","quote":"Non vi invitiamo semplicemente a scoprire il segreto della longevità. Vi invitiamo a conoscere una terra che ha imparato a dare valore al tempo, alle persone e alla vita.","highlights":["Incontri con esperti di longevità","Laboratori di erbe officinali e tisane","Laboratori gastronomici e di panificazione","Musica e cultura popolare sarda","Visite d'arte e di cultura","SPA, massaggi e benessere nella natura","Incontri con la comunità locale"],"note":"Tutti i programmi sono personalizzabili in base alla stagione, alla composizione del gruppo, alle condizioni meteo e al livello di forma dei partecipanti.","days":"$2e:1:props:children:props:children:0:props:children:props:pkg:options:0:it","included":["Soggiorno in una struttura immersa nel bosco di Santa Barbara","Le camminate, i laboratori, gli incontri e le cene indicati nel programma scelto","Aperitivo di benvenuto e presentazione della longevità con un ricercatore"],"excluded":["Voli","Pasti non indicati nel programma scelto","Trattamenti SPA facoltativi e attività extra"]}}}]}],"$L30"]}]}]]
30:["$","$L26",null,{}]
