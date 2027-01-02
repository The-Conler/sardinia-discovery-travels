:HL["/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css","style"     ]
2:T2258,(function () {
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
})();0:{"__route":"route:/termini-partner","__interceptionContext":null,"__layoutIds":["layout:/"],"__rootLayout":"/","__sourcePage":"/sardinia-discovery-travels/termini-partner/page","page:/termini-partner":"$L1","layout:/":[[[["$","link","css:/_next/static/css/index.CxjfxnU5.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css"}],"$undefined"],["$","html",null,{"lang":"en","data-theme":"dark","suppressHydrationWarning":true,"children":[["$","head",null,{"children":[["$","meta",null,{"name":"viewport","content":"width=device-width, initial-scale=1, viewport-fit=cover"}],["$","meta",null,{"name":"theme-color","content":"#121313"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{localStorage.removeItem(\"sdt-theme\");var r=document.documentElement;r.setAttribute(\"data-theme\",\"dark\");r.style.colorScheme=\"dark\";r.removeAttribute(\"data-boat-theme\");var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute(\"content\",\"#121313\");}catch(e){document.documentElement.setAttribute(\"data-theme\",\"dark\");}})();"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{var q=new URLSearchParams(location.search).get(\"lang\");var p=location.pathname.replace(/^\\/sardinia-discovery-travels(?=\\/|$)/,\"\")||\"/\";var lang=(q===\"it\"||q===\"en\"||q===\"nl\")?q:((p===\"/sardinia-discovery-travels/pacchetti\"||p.indexOf(\"/sardinia-discovery-travels/pacchetti/\")===0||p===\"/sardinia-discovery-travels/termini-partner\"||p===\"/sardinia-discovery-travels/pianifica-il-viaggio\")?\"it\":(localStorage.getItem(\"sdt-site-lang\")||\"en\"));if(lang===\"it\"||lang===\"en\"||lang===\"nl\")document.documentElement.lang=lang;}catch(e){}})();"}}],["$","script",null,{"type":"application/ld+json","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":[\"TravelAgency\",\"LocalBusiness\"],\"name\":\"Sardinia Discovery Travels\",\"legalName\":\"Sardinia Discovery Travels di Claudio Alias\",\"url\":\"https://sardiniadiscoverytravels.com\",\"email\":\"info@sardiniadiscoverytravels.com\",\"telephone\":\"+39 375 847 4768\",\"vatID\":\"IT03012880906\",\"image\":\"https://sardiniadiscoverytravels.com/og-image.jpg\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"Via Giovanni XXIII 2/a\",\"postalCode\":\"07029\",\"addressLocality\":\"Tempio Pausania\",\"addressRegion\":\"SS\",\"addressCountry\":\"IT\"}}"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){function fit(){document.querySelectorAll('meta[name=\"viewport\"]').forEach(function(meta){if(!/viewport-fit\\s*=/.test(meta.content))meta.content+=\", viewport-fit=cover\";});}fit();document.addEventListener(\"DOMContentLoaded\",fit);new MutationObserver(fit).observe(document.documentElement,{childList:true,subtree:true});})();"}}],["$","link",null,{"rel":"expect","href":"#vt-wipe","blocking":"render"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"$2"}}],"$L3","$L4","$L5","$L6","$L7","$L8","$L9","$La","$Lb","$Lc","$Ld","$Le"]}],"$Lf"]}]],"$L10"],"route:/termini-partner":"$L11","__layoutFlags":{"layout:/":"s"},"__artifactCompatibility":{"schemaVersion":1,"graphVersion":"app-route-graph:9f0bf6d49bf2a028","deploymentVersion":"d36f4a4b-5281-4845-9129-fbef37eaa318","appElementsSchemaVersion":1,"rscPayloadSchemaVersion":1,"rootBoundaryId":"/","renderEpoch":null},"__renderObservation":{"schemaVersion":1,"output":{"kind":"app-rsc","mountedSlotsFingerprint":null,"renderEpoch":null,"rootBoundaryId":"/","routeId":"route:/termini-partner"},"completeness":"partial","boundaryOutcome":{"kind":"unknown"},"requestApis":[{"kind":"connection","status":"unknown"},{"kind":"cookies","status":"unknown"},{"kind":"draftMode","status":"unknown"},{"kind":"headers","status":"unknown"},{"kind":"params","status":"unknown"},{"kind":"searchParams","status":"unknown"}],"dynamicFetches":[],"cacheTags":["/sardinia-discovery-travels/termini-partner","_N_T_/layout","_N_T_/termini-partner","_N_T_/termini-partner/layout","_N_T_/termini-partner/page"],"pathTags":["/sardinia-discovery-travels/termini-partner"],"cacheability":"unknown","downgrade":{"target":"freshRender","reasons":[{"code":"CP_DOWNGRADE_CACHEABILITY_UNKNOWN","target":"freshRender"},{"code":"CP_DOWNGRADE_INCOMPLETE_OBSERVATION","completeness":"partial","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"connection","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"cookies","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"draftMode","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"headers","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"params","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"searchParams","target":"freshRender"}],"fallback":{"kind":"breakerFallback","code":"CP_PRIVATE_DYNAMIC_DOWNGRADE","mode":"renderFresh","scope":"affectedOutput","fields":{"reasonCodes":["CP_DOWNGRADE_CACHEABILITY_UNKNOWN","CP_DOWNGRADE_INCOMPLETE_OBSERVATION","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API"],"target":"freshRender"}},"isPublicCacheCandidate":false}}}
13:I["8c0f216c4604",[],"Children",1]
14:I["e756c13ab43d",[],"BasketChrome",1]
15:I["bb43f2c6ead2",[],"AvailabilityHost",1]
16:I["bc47856a9c62",[],"PlanPopupHost",1]
17:I["44f7f32eedd6",[],"ContactPopupHost",1]
18:I["fbae1f35412e",[],"PartnerPopupHost",1]
19:I["2de78b0c6cdc",[],"FloatingActions",1]
1a:I["6306e2d9f6f0",[],"BackToTop",1]
1b:I["60f387d9e0f4",[],"default",1]
1d:I["593f344dc510",[],"GlobalErrorBoundary",1]
1e:I["0b874ad30386",[],"default",1]
1f:I["593f344dc510",[],"ErrorBoundary",1]
20:I["15c18cfaeeff",[],"LayoutSegmentProvider",1]
21:I["8c0f216c4604",[],"Slot",1]
22:I["593f344dc510",[],"NotFoundBoundary",1]
23:I["fb8df7f31d30",[],"SiteHeader",1]
24:I["432822c11498",[],"SiteFooter",1]
:HL["https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Playfair+Display:ital,wght@1,400&display=swap","style"     ]
:HL["https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css","style"     ]
12:Tbf3,(function () {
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
1c:T1133,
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
          f:["$","body",null,{"className":"__variable_geist_013ydlh __variable_geist_mono_0bm7fsx __variable_playfair_display_0y5gggp __variable_caveat_09o25g0 antialiased","children":[["$","$L13",null,{}],["$","$L14",null,{}],["$","$L15",null,{}],["$","$L16",null,{}],["$","$L17",null,{}],["$","$L18",null,{}],["$","$L19",null,{}],["$","$L1a",null,{}],["$","div",null,{"className":"vt-backdrop","aria-hidden":"true"}],["$","div",null,{"className":"vt-wipe","id":"vt-wipe","aria-hidden":"true"}],["$","$L1b",null,{"id":"home-about-animations","strategy":"afterInteractive","children":"$1c"}]]}]
10:null
11:[[["$","meta",null,{"charSet":"utf-8"}],[["$","title","0",{"children":"Termini e condizioni per i partner | Sardinia Discovery Travels"}],["$","meta","1",{"name":"description","content":"Termini e condizioni per i partner di Sardinia Discovery Travels."}],["$","meta","2",{"property":"og:title","content":"Termini e condizioni per i partner | Sardinia Discovery Travels"}],["$","meta","3",{"property":"og:description","content":"Termini e condizioni per i partner di Sardinia Discovery Travels."}],["$","meta","4",{"property":"og:url","content":"https://sardiniadiscoverytravels.com/termini-partner"}],["$","meta","5",{"property":"og:site_name","content":"Sardinia Discovery Travels"}],["$","meta","6",{"property":"og:type","content":"website"}],["$","meta","7",{"property":"og:locale","content":"en_US"}],["$","meta","8",{"property":"og:image","content":"https://sardiniadiscoverytravels.com/og-image.jpg"}],["$","meta","9",{"property":"og:image:width","content":"1200"}],["$","meta","10",{"property":"og:image:height","content":"630"}],["$","meta","11",{"property":"og:image:alt","content":"A motor yacht crossing clear turquoise water off the coast of Sardinia"}],["$","meta","12",{"name":"twitter:card","content":"summary_large_image"}],["$","meta","13",{"name":"twitter:title","content":"Termini e condizioni per i partner | Sardinia Discovery Travels"}],["$","meta","14",{"name":"twitter:description","content":"Termini e condizioni per i partner di Sardinia Discovery Travels."}],["$","meta","15",{"name":"twitter:image","content":"https://sardiniadiscoverytravels.com/og-image.jpg"}],["$","link","16",{"rel":"shortcut icon","href":"/sardinia-discovery-travels/favicon.ico"}],["$","link","17",{"rel":"icon","href":"/sardinia-discovery-travels/favicon.ico"}],["$","link","18",{"rel":"icon","href":"/sardinia-discovery-travels/favicon.svg","type":"image/svg+xml"}],["$","link","19",{"rel":"apple-touch-icon","href":"/sardinia-discovery-travels/apple-touch-icon.png"}],["$","link","20",{"rel":"canonical","href":"https://sardiniadiscoverytravels.com/termini-partner"}]],[["$","meta","0",{"name":"viewport","content":"width=device-width, initial-scale=1"}]]],["$","$L1d",null,{"fallback":"$1e","children":["$","$L1f",null,{"fallback":"$1e","children":["$","$L20",null,{"providerId":"layout:/","segmentMap":{"children":["termini-partner"]},"children":["$","$L21",null,{"id":"layout:/","parallelSlots":"$undefined","children":["$","$L22",null,{"resetKey":"termini-partner","fallback":[[["$","link","css:/_next/static/css/index.CxjfxnU5.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css"}],"$undefined"],[["$","$L23",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}]]}]]}]}],["$","$L24",null,{}]]}]}]]],"children":["$","$L22",null,{"resetKey":"[\"termini-partner\"]","fallback":[[["$","link","css:/_next/static/css/index.CxjfxnU5.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css"}],"$undefined"],"$L25"],"children":"$L26"}]}]}]}]}]}],null,null]
27:I["9276801271d6",[],"AppRouterScrollTarget",1]
28:I["593f344dc510",[],"RedirectBoundary",1]
25:[["$","$L23",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}]]}]]}]}],["$","$L24",null,{}]]}]}]]
26:["$","$L27",null,{"children":["$","$L28",null,{"children":[["$","$L20",null,{"providerId":"page:/termini-partner","segmentMap":{"children":["__PAGE__"]},"children":["$","$L21",null,{"id":"page:/termini-partner"}]}],null]}]}]
:HL["/sardinia-discovery-travels/_next/static/css/terms.BQFT-Fzh.css","style"     ]
1:[[["$","link","css:/_next/static/css/terms.BQFT-Fzh.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/terms.BQFT-Fzh.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/terms.BQFT-Fzh.css"}],"$undefined"],[["$","$L23",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"terms terms-page","children":[["$","header",null,{"className":"terms-head","children":["$","h1",null,{"children":"Termini e condizioni per i Partner"}]}],["$","div",null,{"className":"terms-layout","children":[["$","nav",null,{"className":"terms-index","aria-label":"In questa pagina","children":[["$","a",null,{"href":"#oggetto","children":"1. Oggetto"}],["$","a",null,{"href":"#durata","children":"2. Durata"}],["$","a",null,{"href":"#prezzi","children":"3. Prezzi"}],["$","a",null,{"href":"#validita","children":"4. Validità"}],["$","a",null,{"href":"#pagamento","children":"5. Pagamento"}],["$","a",null,{"href":"#cliente","children":"6. Cancellazione cliente"}],["$","a",null,{"href":"#partner","children":"7. Cancellazione partner"}],["$","a",null,{"href":"#meteo","children":"8. Meteo"}],["$","a",null,{"href":"#interruzione","children":"9. Interruzione"}],["$","a",null,{"href":"#requisiti","children":"10. Requisiti"}],["$","a",null,{"href":"#informazioni","children":"11. Informazioni"}],["$","a",null,{"href":"#clienti","children":"12. Clienti"}],["$","a",null,{"href":"#foto","children":"13. Foto"}],["$","a",null,{"href":"#privacy","children":"14. Privacy"}],["$","a",null,{"href":"#chiusura","children":"15. Chiusura"}],["$","a",null,{"href":"#legge","children":"16. Legge"}],["$","a",null,{"href":"#rivalsa","children":"17. Rivalsa"}],["$","a",null,{"href":"#reclami","children":"18. Reclami"}],["$","a",null,{"href":"#riservatezza","children":"19. Riservatezza"}],["$","a",null,{"href":"#obblighi","children":"20. Obblighi"}],["$","a",null,{"href":"#comunicazioni","children":"21. Comunicazioni"}],["$","a",null,{"href":"#modifiche","children":"22. Modifiche"}]]}],["$","article",null,{"className":"terms-doc","children":[["$","p",null,{"className":"terms-sign","children":"Sardinia Discovery Travels"}],["$","h2",null,{"id":"oggetto","children":"1. Oggetto e parti"}],["$","p",null,{"children":"Questo accordo regola la collaborazione tra Sardinia Discovery Travels di Alias Claudio (P.IVA 03012880906, Via Giovanni XXIII 2/a, 07029 Tempio Pausania – SS), di seguito \"Agenzia\", e il fornitore che compila e invia il modulo, di seguito \"Partner\"."}],["$","p",null,{"children":"Il Partner fornisce i servizi e le esperienze descritti nel modulo. L'Agenzia li promuove e li vende ai propri clienti, da soli o all'interno di pacchetti."}],["$","h2",null,{"id":"durata","children":"2. Durata e rinnovo della collaborazione"}],["$","p",null,{"children":"La collaborazione inizia dal momento in cui l'Agenzia accetta il modulo e termina il 31 dicembre dell'anno di riferimento, in linea con la validità dei prezzi."}],["$","p",null,{"children":"Tra 2 e 4 settimane prima della scadenza, l'Agenzia invia al Partner un'email per il rinnovo. La collaborazione si rinnova solo con la conferma scritta del Partner, così il rinnovo resta documentato per iscritto."}],["$","h2",null,{"id":"prezzi","children":"3. Prezzi netti e ricarico dell'Agenzia"}],["$","p",null,{"children":"I prezzi indicati dal Partner nel modulo sono prezzi netti, IVA inclusa se dovuta, cioè l'importo totale che il Partner riceve per ogni servizio."}],["$","p",null,{"children":"L'Agenzia rivende i servizi applicando un proprio ricarico, che stabilisce liberamente ma che in ogni caso non supera mai il 50% del prezzo netto del Partner. Il prezzo finale pagato dal cliente all'Agenzia non modifica l'importo dovuto al Partner."}],["$","h2",null,{"id":"validita","children":"4. Validità dei prezzi"}],["$","p",null,{"children":"I prezzi comunicati dal Partner all'Agenzia valgono per l'intero anno solare di riferimento, dal 1° gennaio al 31 dicembre."}],["$","p",null,{"children":"Una volta inviato il modulo, i prezzi sono confermati e non possono essere modificati per tutto l'anno."}],["$","p",null,{"children":"In caso di emergenza che renda necessaria una modifica, il Partner deve comunicarla all'Agenzia il prima possibile. La richiesta verrà valutata insieme e l'eventuale modifica sarà valida solo dopo l'approvazione scritta dell'Agenzia."}],"$L29","$L2a","$L2b","$L2c","$L2d","$L2e","$L2f","$L30","$L31","$L32","$L33","$L34","$L35","$L36","$L37","$L38","$L39","$L3a","$L3b","$L3c","$L3d","$L3e","$L3f","$L40","$L41","$L42","$L43","$L44","$L45","$L46","$L47","$L48","$L49","$L4a","$L4b","$L4c","$L4d","$L4e","$L4f","$L50","$L51","$L52","$L53","$L54","$L55","$L56","$L57","$L58","$L59","$L5a","$L5b","$L5c","$L5d","$L5e","$L5f","$L60","$L61","$L62","$L63","$L64","$L65","$L66","$L67","$L68"]}]]}]]}],"$L69"]}]}]]]
29:["$","h2",null,{"id":"pagamento","children":"5. Pagamento"}]
2a:["$","p",null,{"children":"I pagamenti tra l'Agenzia e il Partner avvengono esclusivamente tramite bonifico bancario, secondo una delle seguenti modalità. Le tempistiche variano in base alla modalità scelta."}]
2b:["$","h3",null,{"children":"5.1 Caparra più saldo."}]
2c:["$","p",null,{"children":"La caparra, pari al 30% del costo totale, viene versata alla conferma della prenotazione, e il Partner la riceve entro un massimo di 15 giorni. Il saldo viene versato alla scadenza del periodo di cancellazione gratuita previsto per il servizio."}]
2d:["$","p",null,{"children":"Esempi:"}]
2e:["$","ul",null,{"children":[["$","li",null,{"children":"Se la cancellazione gratuita è possibile fino a 7 giorni prima del servizio, il saldo viene versato 7 giorni prima del servizio."}],["$","li",null,{"children":"Se la cancellazione gratuita è possibile fino a 48 ore prima, il saldo viene versato 48 ore prima."}],["$","li",null,{"children":"Se il servizio non prevede cancellazione gratuita, il saldo viene versato insieme alla caparra, alla conferma."}]]}]
2f:["$","h3",null,{"children":"5.2 Pagamento totale anticipato."}]
30:["$","p",null,{"children":"L'intero importo viene versato prima dell'erogazione del servizio, entro 24 ore dall'inizio del servizio."}]
31:["$","h3",null,{"children":"5.3 Pagamento su fattura."}]
32:["$","p",null,{"children":"Il Partner emette fattura e l'Agenzia paga entro 7 o 15 giorni dalla data della fattura, a discrezione del fornitore."}]
33:["$","h2",null,{"id":"cliente","children":"6. Cancellazione da parte del cliente"}]
34:["$","p",null,{"children":"La cancellazione da parte del cliente è gratuita fino a 7 giorni prima del servizio. Sotto i 7 giorni, il Partner ha diritto alla ritenuta totale dell'acconto oppure al 30% del totale versato."}]
35:["$","h2",null,{"id":"partner","children":"7. Cancellazione da parte del Partner"}]
36:["$","p",null,{"children":"Il Partner può annullare un servizio confermato solo per gravi motivi non dipendenti dalla sua volontà (per esempio un lutto, un allagamento o l'inagibilità del locale, un incidente o una malattia grave)."}]
37:["$","p",null,{"children":"In questi casi il Partner avvisa subito l'Agenzia e, a scelta dell'Agenzia:"}]
38:["$","ul",null,{"children":[["$","li",null,{"children":"offre un'alternativa di pari livello (stesso tipo di servizio, qualità e prezzo, anche tramite un altro operatore), senza costi aggiuntivi per l'Agenzia; oppure"}],["$","li",null,{"children":"rimborsa integralmente gli importi già ricevuti, entro 7 giorni successivi alla cancellazione. Se il servizio è a fattura, l'Agenzia non lo paga."}]]}]
39:["$","h2",null,{"id":"meteo","children":"8. Meteo avverso e forza maggiore"}]
3a:["$","p",null,{"children":"Se le condizioni meteo o altre cause di forza maggiore rendono necessario annullare un servizio o un'esperienza, si procede in uno di questi due modi:"}]
3b:["$","ul",null,{"children":[["$","li",null,{"children":"riprogrammazione a una nuova data, quando le condizioni permettono di svolgere l'esperienza in sicurezza;"}],["$","li",null,{"children":"rimborso, se la riprogrammazione non è possibile."}]]}]
3c:["$","p",null,{"children":"In caso di rimborso:"}]
3d:["$","ul",null,{"children":[["$","li",null,{"children":"con caparra più saldo o pagamento totale anticipato, il Partner restituisce all'Agenzia tutti gli importi già ricevuti, entro 7 giorni successivi alla cancellazione;"}],["$","li",null,{"children":"con pagamento su fattura, l'Agenzia non paga il servizio annullato, e se la fattura è già stata emessa il Partner emette una nota di credito."}]]}]
3e:["$","p",null,{"children":"Il fornitore decide se le condizioni meteo permettono di svolgere l'esperienza in sicurezza."}]
3f:["$","p",null,{"children":"Il Partner comunica l'annullamento all'Agenzia il prima possibile, così che l'Agenzia possa avvisare il cliente."}]
40:["$","h2",null,{"id":"interruzione","children":"9. Interruzione durante il servizio"}]
41:["$","p",null,{"children":"Meteo che peggiora durante l'esperienza. Se le condizioni meteo peggiorano mentre il servizio è in corso e il Partner, per motivi di sicurezza, deve interromperlo, il Partner propone la riprogrammazione della parte non svolta oppure restituisce la quota corrispondente alla parte non svolta. Se il servizio è a fattura, l'Agenzia paga solo la parte svolta."}]
42:["$","p",null,{"children":"Guasti tecnici e imprevisti del Partner (per esempio un guasto al motore della barca, un'avaria al veicolo o l'indisponibilità dell'autista o della guida). Non sono considerati forza maggiore. Il Partner deve:"}]
43:["$","ul",null,{"children":[["$","li",null,{"children":"fornire subito, dove possibile, un mezzo o un operatore sostitutivo di pari livello, a proprie spese;"}],["$","li",null,{"children":"se non è possibile, restituire integralmente quanto ricevuto per il servizio non svolto o interrotto (oppure non fatturarlo, se il servizio è a fattura);"}],["$","li",null,{"children":"farsi carico degli eventuali costi aggiuntivi sostenuti dall'Agenzia per assistere il cliente (per esempio un transfer di rientro)."}]]}]
44:["$","p",null,{"children":"In ogni caso il Partner avvisa immediatamente l'Agenzia."}]
45:["$","h2",null,{"id":"requisiti","children":"10. Requisiti del Partner"}]
46:["$","p",null,{"children":"Il Partner dichiara di possedere tutte le licenze, autorizzazioni, abilitazioni e iscrizioni necessarie per svolgere la propria attività, e di avere un'assicurazione di responsabilità civile valida per i servizi offerti. Il Partner si impegna a mantenerle per tutta la durata della collaborazione, a mostrarle all'Agenzia su richiesta e a comunicare subito qualsiasi scadenza, sospensione o modifica."}]
47:["$","p",null,{"children":"Il Partner è responsabile dei servizi che svolge, del proprio personale e dei propri mezzi, e tiene l'Agenzia indenne da danni e richieste dei clienti causati da suoi errori o mancanze."}]
48:["$","h2",null,{"id":"informazioni","children":"11. Correttezza delle informazioni e qualità del servizio"}]
49:["$","p",null,{"children":"Il Partner garantisce che le informazioni inserite nel modulo (servizi, durata, cosa è incluso, prezzi, foto) sono vere e aggiornate, e che il servizio svolto corrisponde a quanto descritto. Il Partner comunica subito all'Agenzia qualsiasi cambiamento."}]
4a:["$","h2",null,{"id":"clienti","children":"12. Clienti dell'Agenzia (divieto di scavalcamento)"}]
4b:["$","p",null,{"children":"I clienti presentati dall'Agenzia restano clienti dell'Agenzia. Durante la collaborazione e per i 12 mesi successivi alla sua fine, il Partner si impegna a:"}]
4c:["$","ul",null,{"children":[["$","li",null,{"children":"non proporre né vendere direttamente ai clienti portati dall'Agenzia, per lo stesso servizio o per servizi futuri, senza passare dall'Agenzia;"}],["$","li",null,{"children":"non offrire a questi clienti prezzi o condizioni migliori di quelli applicati tramite l'Agenzia;"}],["$","li",null,{"children":"non usare i contatti dei clienti ricevuti dall'Agenzia per scopi propri (pubblicità, newsletter, social)."}]]}]
4d:["$","p",null,{"children":"Se è il cliente a contattare direttamente il Partner per un nuovo servizio, il Partner informa l'Agenzia, e la prenotazione passa dall'Agenzia."}]
4e:["$","p",null,{"children":"In caso di violazione, l'Agenzia ha il diritto di chiudere immediatamente la collaborazione."}]
4f:["$","h2",null,{"id":"foto","children":"13. Foto e contenuti"}]
50:["$","p",null,{"children":"Inviando foto, video, testi, loghi e descrizioni tramite il modulo, il Partner autorizza l'Agenzia a utilizzarli gratuitamente per promuovere e vendere i servizi del Partner: sul sito, sui social, nei materiali pubblicitari e sulle piattaforme di vendita dell'Agenzia."}]
51:["$","p",null,{"children":"Il Partner dichiara di essere titolare dei diritti sui contenuti inviati, oppure di avere l'autorizzazione a cederli, e che le persone riconoscibili nelle foto hanno dato il loro consenso."}]
52:["$","p",null,{"children":"L'Agenzia può adattare i contenuti (ritagli, formati, traduzioni) senza alterarne il significato."}]
53:["$","p",null,{"children":"L'autorizzazione resta valida per tutta la durata della collaborazione. Alla sua fine, l'Agenzia smette di usare i contenuti nei nuovi materiali."}]
54:["$","h2",null,{"id":"privacy","children":"14. Privacy"}]
55:["$","p",null,{"children":"L'Agenzia tratta i dati del Partner raccolti con il modulo solo per gestire la collaborazione, nel rispetto del Regolamento UE 2016/679 (GDPR)."}]
56:["$","p",null,{"children":"I dati dei clienti che l'Agenzia comunica al Partner possono essere usati solo per svolgere il servizio prenotato. Il Partner li tratta in modo riservato e sicuro, non li cede a terzi e non li usa per scopi propri."}]
57:["$","p",null,{"children":"Per i dati dei clienti ricevuti dall'Agenzia, il Partner agisce come titolare autonomo del trattamento ed è direttamente responsabile del rispetto del GDPR."}]
58:["$","h2",null,{"id":"chiusura","children":"15. Chiusura anticipata della collaborazione"}]
59:["$","p",null,{"children":"Ciascuna parte può chiudere la collaborazione prima della scadenza con un preavviso scritto di 3 mesi. Le prenotazioni già confermate restano valide e devono essere svolte alle condizioni concordate."}]
5a:["$","p",null,{"children":"L'Agenzia può chiudere la collaborazione immediatamente, senza preavviso, in caso di gravi mancanze del Partner: servizi non svolti, mancanza di licenze o di assicurazione, comportamenti scorretti verso i clienti, o violazione del divieto di scavalcamento."}]
5b:["$","h2",null,{"id":"legge","children":"16. Legge applicabile e foro competente"}]
5c:["$","p",null,{"children":"La collaborazione è regolata dalla legge italiana. Per qualsiasi controversia è competente in via esclusiva il Foro di Tempio Pausania."}]
5d:["$","h2",null,{"id":"rivalsa","children":"17. Diritto di rivalsa dell'Agenzia"}]
5e:["$","p",null,{"children":"Se l'Agenzia deve rimborsare, indennizzare o risarcire un cliente per un inadempimento, un errore o una mancanza del Partner, il Partner restituisce all'Agenzia l'intera somma, comprese le eventuali spese sostenute, entro 7 giorni dalla richiesta scritta, come previsto anche dal Codice del Turismo (D.Lgs. 79/2011)."}]
5f:["$","h2",null,{"id":"reclami","children":"18. Reclami dei clienti"}]
60:["$","p",null,{"children":"Il Partner informa subito l'Agenzia di qualsiasi reclamo o contestazione ricevuta da un cliente dell'Agenzia, collabora fornendo le informazioni necessarie per risolverlo, e non concorda rimborsi o risarcimenti direttamente con il cliente senza l'accordo dell'Agenzia."}]
61:["$","h2",null,{"id":"riservatezza","children":"19. Riservatezza"}]
62:["$","p",null,{"children":"Il Partner mantiene riservate le informazioni ricevute durante la collaborazione (prezzi di vendita, ricarico applicato, dati dei clienti, informazioni commerciali e organizzative dell'Agenzia), anche dopo la fine della collaborazione."}]
63:["$","h2",null,{"id":"obblighi","children":"20. Obblighi fiscali e di sicurezza"}]
64:["$","p",null,{"children":"Il Partner è l'unico responsabile dei propri obblighi fiscali e contributivi, della fatturazione elettronica, della sicurezza e della formazione del proprio personale (D.Lgs. 81/2008) e del rispetto delle norme del proprio settore."}]
65:["$","h2",null,{"id":"comunicazioni","children":"21. Comunicazioni"}]
66:["$","p",null,{"children":["Le comunicazioni ufficiali tra le parti sono valide solo se fatte per iscritto, via email o PEC, agli indirizzi indicati nel modulo dal Partner e a quelli dell'Agenzia (",["$","a",null,{"href":"mailto:info@sardiniadiscoverytravels.com","children":"info@sardiniadiscoverytravels.com"}]," – PEC ",["$","a",null,{"href":"mailto:claudioalias@pec.it","children":"claudioalias@pec.it"}],")."]}]
67:["$","h2",null,{"id":"modifiche","children":"22. Modifiche dei termini"}]
68:["$","p",null,{"children":"L'Agenzia può aggiornare questi termini comunicandolo per iscritto al Partner. Le modifiche valgono dal rinnovo successivo della collaborazione. Le prenotazioni già confermate restano regolate dai termini in vigore al momento della conferma."}]
69:["$","$L24",null,{}]
