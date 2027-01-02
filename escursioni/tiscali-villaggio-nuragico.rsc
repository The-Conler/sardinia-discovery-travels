:HL["/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","style"     ]
4:T23c3,(function () {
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
})();0:{"__route":"route:/escursioni/tiscali-villaggio-nuragico","__interceptionContext":null,"__layoutIds":["layout:/"],"__rootLayout":"/","__sourcePage":"/sardinia-discovery-travels/escursioni/[slug]/page","__vinext_streaming_metadata_body:route:/escursioni/tiscali-villaggio-nuragico":"$L1","__vinext_streaming_metadata_outlet:route:/escursioni/tiscali-villaggio-nuragico":"$L2","page:/escursioni/tiscali-villaggio-nuragico":"$L3","layout:/":[[[["$","link","css:/_next/static/css/index.C9d38WGH.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css"}],"$undefined"],["$","html",null,{"lang":"en","data-theme":"dark","suppressHydrationWarning":true,"children":[["$","head",null,{"children":[["$","meta",null,{"name":"viewport","content":"width=device-width, initial-scale=1, viewport-fit=cover"}],["$","meta",null,{"name":"theme-color","content":"#121313"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{localStorage.removeItem(\"sdt-theme\");var r=document.documentElement;r.setAttribute(\"data-theme\",\"dark\");r.style.colorScheme=\"dark\";r.removeAttribute(\"data-boat-theme\");var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute(\"content\",\"#121313\");}catch(e){document.documentElement.setAttribute(\"data-theme\",\"dark\");}})();"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{var q=new URLSearchParams(location.search).get(\"lang\");var p=location.pathname.replace(/^\\/sardinia-discovery-travels(?=\\/|$)/,\"\")||\"/\";var lang=(q===\"it\"||q===\"en\"||q===\"nl\")?q:((p===\"/sardinia-discovery-travels/pacchetti\"||p.indexOf(\"/sardinia-discovery-travels/pacchetti/\")===0||p===\"/sardinia-discovery-travels/termini-partner\"||p===\"/sardinia-discovery-travels/pianifica-il-viaggio\")?\"it\":(localStorage.getItem(\"sdt-site-lang\")||\"en\"));if(lang===\"it\"||lang===\"en\"||lang===\"nl\")document.documentElement.lang=lang;}catch(e){}})();"}}],["$","script",null,{"type":"application/ld+json","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":[\"TravelAgency\",\"LocalBusiness\"],\"name\":\"Sardinia Discovery Travels\",\"legalName\":\"Sardinia Discovery Travels di Claudio Alias\",\"url\":\"https://sardiniadiscoverytravels.com\",\"email\":\"info@sardiniadiscoverytravels.com\",\"telephone\":\"+39 375 847 4768\",\"vatID\":\"IT03012880906\",\"image\":\"https://sardiniadiscoverytravels.com/og-image.jpg\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"Via Giovanni XXIII 2/a\",\"postalCode\":\"07029\",\"addressLocality\":\"Tempio Pausania\",\"addressRegion\":\"SS\",\"addressCountry\":\"IT\"}}"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){function fit(){document.querySelectorAll('meta[name=\"viewport\"]').forEach(function(meta){if(!/viewport-fit\\s*=/.test(meta.content))meta.content+=\", viewport-fit=cover\";});}fit();document.addEventListener(\"DOMContentLoaded\",fit);new MutationObserver(fit).observe(document.documentElement,{childList:true,subtree:true});})();"}}],["$","link",null,{"rel":"expect","href":"#vt-wipe","blocking":"render"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"$4"}}],"$L5","$L6","$L7","$L8","$L9","$La","$Lb","$Lc","$Ld","$Le","$Lf","$L10"]}],"$L11"]}]],"$L12"],"route:/escursioni/tiscali-villaggio-nuragico":"$L13","__layoutFlags":{"layout:/":"s"},"__artifactCompatibility":{"schemaVersion":1,"graphVersion":"app-route-graph:dcd76a780ffbacd8","deploymentVersion":"11bbc010-7bd7-4d3a-92ab-8c58a6036694","appElementsSchemaVersion":1,"rscPayloadSchemaVersion":1,"rootBoundaryId":"/","renderEpoch":null},"__renderObservation":{"schemaVersion":1,"output":{"kind":"app-rsc","mountedSlotsFingerprint":null,"renderEpoch":null,"rootBoundaryId":"/","routeId":"route:/escursioni/tiscali-villaggio-nuragico"},"completeness":"partial","boundaryOutcome":{"kind":"unknown"},"requestApis":[{"kind":"connection","status":"unknown"},{"kind":"cookies","status":"unknown"},{"kind":"draftMode","status":"unknown"},{"kind":"headers","status":"unknown"},{"kind":"params","status":"observed"},{"kind":"searchParams","status":"unknown"}],"dynamicFetches":[],"cacheTags":["/sardinia-discovery-travels/escursioni/tiscali-villaggio-nuragico","_N_T_/escursioni/[slug]/layout","_N_T_/escursioni/[slug]/page","_N_T_/escursioni/layout","_N_T_/escursioni/tiscali-villaggio-nuragico","_N_T_/layout"],"pathTags":["/sardinia-discovery-travels/escursioni/tiscali-villaggio-nuragico"],"cacheability":"unknown","downgrade":{"target":"freshRender","reasons":[{"code":"CP_DOWNGRADE_CACHEABILITY_UNKNOWN","target":"freshRender"},{"code":"CP_DOWNGRADE_INCOMPLETE_OBSERVATION","completeness":"partial","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"connection","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"cookies","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"draftMode","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"headers","target":"freshRender"},{"code":"CP_DOWNGRADE_PUBLIC_REQUEST_API","requestApi":"params","target":"publicVariant"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"searchParams","target":"freshRender"}],"fallback":{"kind":"breakerFallback","code":"CP_PRIVATE_DYNAMIC_DOWNGRADE","mode":"renderFresh","scope":"affectedOutput","fields":{"reasonCodes":["CP_DOWNGRADE_CACHEABILITY_UNKNOWN","CP_DOWNGRADE_INCOMPLETE_OBSERVATION","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_PUBLIC_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API"],"target":"freshRender"}},"isPublicCacheCandidate":false}}}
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
13:[[["$","meta",null,{"charSet":"utf-8"}],null,[["$","meta","0",{"name":"viewport","content":"width=device-width, initial-scale=1"}]]],["$","$L1f",null,{"fallback":"$20","children":["$","$L21",null,{"fallback":"$20","children":["$","$L22",null,{"providerId":"layout:/","segmentMap":{"children":["escursioni","tiscali-villaggio-nuragico"]},"children":["$","$L23",null,{"id":"layout:/","parallelSlots":"$undefined","children":["$","$L24",null,{"resetKey":"escursioni","fallback":[[["$","link","css:/_next/static/css/index.C9d38WGH.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css"}],"$undefined"],[["$","$L25",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}]]}]]}]}],["$","$L26",null,{}]]}]}]]],"children":["$","$L24",null,{"resetKey":"[\"escursioni\",\"slug|tiscali-villaggio-nuragico|d\"]","fallback":[[["$","link","css:/_next/static/css/index.C9d38WGH.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.C9d38WGH.css"}],"$undefined"],[["$","$L25",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}]]}]]}]}],["$","$L26",null,{}]]}]}]]],"children":["$","$L27",null,{"children":["$","$L28",null,{"children":[["$","$L22",null,{"providerId":"page:/escursioni/tiscali-villaggio-nuragico","segmentMap":{"children":["__PAGE__"]},"children":"$L29"}],"$L2a"]}]}]}]}]}]}]}]}],null,"$L2b"]
2c:"$Sreact.suspense"
29:["$","$L23",null,{"id":"page:/escursioni/tiscali-villaggio-nuragico"}]
2a:["$","$2c",null,{"fallback":null,"children":["$","$L23",null,{"id":"__vinext_streaming_metadata_outlet:route:/escursioni/tiscali-villaggio-nuragico"}]}]
2b:["$","div",null,{"hidden":true,"children":["$","$2c",null,{"fallback":null,"children":["$","$L23",null,{"id":"__vinext_streaming_metadata_body:route:/escursioni/tiscali-villaggio-nuragico"}]}]}]
2d:Tcce,<title>Tiscali, villaggio nuragico | Escursioni | Sardinia Discovery Travels</title><meta name="description" content="The excursion first reaches the Lanaitho Valley, set between the mountains of the Supramonte of Oliena and Dorgali and the gateway to the innermost areas. It is wild, covered in Mediterranean scrub, holm-oak woods and grazing land. The approach offers views of Lago del Cedrino and the columnar basalts of the Gullei plateau. An hour and a half of walking leads to the doline, and the remains of the archaeological settlement. The return is by an alternative panoramic path, then by off-road vehicle for the optional visit to the karst spring of Su Gologone."><meta property="og:title" content="Tiscali, villaggio nuragico | Escursioni | Sardinia Discovery Travels"><meta property="og:description" content="The excursion first reaches the Lanaitho Valley, set between the mountains of the Supramonte of Oliena and Dorgali and the gateway to the innermost areas. It is wild, covered in Mediterranean scrub, holm-oak woods and grazing land. The approach offers views of Lago del Cedrino and the columnar basalts of the Gullei plateau. An hour and a half of walking leads to the doline, and the remains of the archaeological settlement. The return is by an alternative panoramic path, then by off-road vehicle for the optional visit to the karst spring of Su Gologone."><meta property="og:url" content="https://sardiniadiscoverytravels.com/escursioni/tiscali-villaggio-nuragico"><meta property="og:site_name" content="Sardinia Discovery Travels"><meta property="og:type" content="website"><meta property="og:locale" content="en_US"><meta property="og:image" content="https://sardiniadiscoverytravels.com/og-image.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="A motor yacht crossing clear turquoise water off the coast of Sardinia"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Tiscali, villaggio nuragico | Escursioni | Sardinia Discovery Travels"><meta name="twitter:description" content="The excursion first reaches the Lanaitho Valley, set between the mountains of the Supramonte of Oliena and Dorgali and the gateway to the innermost areas. It is wild, covered in Mediterranean scrub, holm-oak woods and grazing land. The approach offers views of Lago del Cedrino and the columnar basalts of the Gullei plateau. An hour and a half of walking leads to the doline, and the remains of the archaeological settlement. The return is by an alternative panoramic path, then by off-road vehicle for the optional visit to the karst spring of Su Gologone."><meta name="twitter:image" content="https://sardiniadiscoverytravels.com/og-image.jpg"><link rel="shortcut icon" href="/sardinia-discovery-travels/favicon.ico"><link rel="icon" href="/sardinia-discovery-travels/favicon.ico"><link rel="icon" href="/sardinia-discovery-travels/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/sardinia-discovery-travels/apple-touch-icon.png"><link rel="canonical" href="https://sardiniadiscoverytravels.com/escursioni/tiscali-villaggio-nuragico">1:["$","div",null,{"hidden":true,"dangerouslySetInnerHTML":{"__html":"$2d"}}]
2:null
2e:I["4d50f16dde7b",[],"Detail",1]
3:[["$","$L25",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"children":["$","$L2e",null,{"card":{"group":"escursioni","slug":"tiscali-villaggio-nuragico","title":{"en":"Tiscali, villaggio nuragico","it":"Tiscali, villaggio nuragico"},"badge":{"en":"Trekking","it":"Trekking"},"text":{"en":"The excursion first reaches the Lanaitho Valley, set between the mountains of the Supramonte of Oliena and Dorgali and the gateway to the innermost areas. It is wild, covered in Mediterranean scrub, holm-oak woods and grazing land. The approach offers views of Lago del Cedrino and the columnar basalts of the Gullei plateau. An hour and a half of walking leads to the doline, and the remains of the archaeological settlement. The return is by an alternative panoramic path, then by off-road vehicle for the optional visit to the karst spring of Su Gologone.","it":"L’escursione raggiunge inizialmente la vallata di Lanaitho, incastonata tra le montagne del Supramonte di Oliena e Dorgali e porta di accesso alle aree più interne. Si presenta selvaggia e ricoperta dalla macchia mediterranea, da boschi di leccio e da zone di pascolo. La strada di avvicinamento offre panoramiche sul Lago del Cedrino e sui basalti colonnari dell’altopiano di Gullei. Un’ora e mezza di marcia porta all’ingresso della dolina e ai resti dell’insediamento archeologico. Il rientro segue un percorso alternativo e panoramico, poi si prosegue in fuoristrada per la visita facoltativa alla sorgente carsica di Su Gologone."},"image":"/sardinia-discovery-travels/escursioni/tiscali-villaggio.webp","gallery":["/sardinia-discovery-travels/escursioni/tiscali-villaggio.webp"],"duration":{"en":"5 hours","it":"5 ore"},"place":{"en":"Oliena - Dorgali","it":"Oliena - Dorgali"},"blocks":[{"title":{"en":"The trip","it":"L’escursione"},"lines":[{"en":"Trekking. Difficulty: E - Hiking.","it":"Trekking. Difficoltà: E - Escursionistica."},{"en":"Lanaitho Valley, between the Supramonte of Oliena and Dorgali: Mediterranean scrub, holm-oak woods and grazing land.","it":"Vallata di Lanaitho, tra il Supramonte di Oliena e Dorgali: macchia mediterranea, boschi di leccio e zone di pascolo."},{"en":"The approach road looks over Lago del Cedrino and the columnar basalts of the Gullei plateau.","it":"La strada di avvicinamento offre panoramiche sul Lago del Cedrino e sui basalti colonnari dell’altopiano di Gullei."},{"en":"At the foot of the Tiscali ridge, an hour and a half of walking leads to the entrance of the doline.","it":"Alla base del rilievo di Tiscali, un’ora e mezza di marcia porta all’ingresso della dolina."},{"en":"Inside, among lush vegetation, a path beside what remains of the ancient cave leads to the remains of the archaeological settlement.","it":"All’interno, tra la vegetazione lussureggiante, un percorso a ridosso di ciò che rimane dell’antica grotta porta a conoscere i resti dell’insediamento archeologico."},{"en":"The return follows an alternative, very panoramic path down to the valley, then continues by off-road vehicle for the optional visit to the karst spring of Su Gologone.","it":"Il rientro segue un percorso alternativo e molto panoramico fino a valle, poi si prosegue in fuoristrada per la visita facoltativa alla sorgente carsica di Su Gologone."}]},{"title":{"en":"What's included","it":"Cosa è incluso"},"lines":[{"en":"An environmental hiking guide","it":"Accompagnamento di una Guida Ambientale Escursionistica"},{"en":"4x4 off-road vehicle","it":"Fuoristrada 4x4"},{"en":"Fuel","it":"Carburante"},{"en":"Entrance ticket to the archaeological site","it":"Ticket di ingresso al sito archeologico"}]},{"title":{"en":"Not included","it":"Cosa non è incluso"},"lines":[{"en":"Accident insurance, optional, with a supplement to request when booking","it":"Assicurazione infortuni, facoltativa e con supplemento da richiedere all’atto della prenotazione"},{"en":"Food and drinks","it":"Cibi e bevande"}]},{"title":{"en":"What to bring","it":"Attrezzatura e abbigliamento"},"lines":[{"en":"Trekking shoes","it":"Scarpe trekking"},{"en":"Backpack","it":"Zainetto"},{"en":"2 litres of water","it":"Acqua 2L"}]},{"title":{"en":"Not suitable for","it":"Attività non adatta a"},"lines":[{"en":"Children under 6","it":"Bambini minori di 6 anni"},{"en":"Pregnant women","it":"Donne in stato di gravidanza"},{"en":"People with disabilities","it":"Persone con disabilità"}]},{"title":{"en":"On request, with a supplement","it":"Su richiesta, con supplemento"},"lines":[{"en":"Tasting of local zero-kilometre products","it":"Degustazione a base di prodotti locali a km zero"},{"en":"Pet friendly: dogs are admitted, for cleaning and sanitising the car","it":"Pet friendly: i cani sono ammessi, per la pulizia e la sanificazione dell’auto"},{"en":"Off-road pickup, guaranteed with 4 people","it":"Pick-up in fuoristrada, servizio garantito con 4 persone"},{"en":"Shoe rental","it":"Noleggio scarpe"}]},{"title":{"en":"Good to know","it":"Da sapere"},"lines":[{"en":"The guide may cancel or change the excursion according to the weather.","it":"La guida si riserva di annullare e/o modificare l’escursione in base alle condizioni meteorologiche."},{"en":"The environmental hiking guide can adapt the route to your ability: individuals, couples, families, children, older people, people with reduced mobility and disabled people. On request the excursion can be customised or made exclusive.","it":"La Guida Ambientale Escursionistica può adattarsi alle vostre esigenze e scegliere il percorso in base alle vostre capacità: singoli, coppie, famiglie, bambini, anziani, persone con mobilità ridotta e disabili. Su richiesta è possibile personalizzare l’escursione o richiedere l’esclusiva."},{"en":"The excursions are eco-sustainable experiences for individuals and small groups.","it":"Le escursioni sono esperienze eco-sostenibili per individuali e piccoli gruppi."},{"en":"The excursions are led by professionals registered in the relevant regional register. Ask to see the professional card, and be wary of unauthorised guides.","it":"Le escursioni sono guidate da professionisti iscritti al rispettivo Registro Regionale. Si consiglia di diffidare dalle guide non autorizzate e di richiedere visione del tesserino professionale."}]}]}}]}],"$L2f"]}]}]]
2f:["$","$L26",null,{}]
