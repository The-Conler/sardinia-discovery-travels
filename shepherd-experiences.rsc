:HL["/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css","style"     ]
2:T228a,(function () {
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
})();0:{"__route":"route:/shepherd-experiences","__interceptionContext":null,"__layoutIds":["layout:/"],"__rootLayout":"/","__sourcePage":"/sardinia-discovery-travels/shepherd-experiences/page","page:/shepherd-experiences":"$L1","layout:/":[[[["$","link","css:/_next/static/css/index.CxjfxnU5.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css"}],"$undefined"],["$","html",null,{"lang":"en","data-theme":"dark","suppressHydrationWarning":true,"children":[["$","head",null,{"children":[["$","meta",null,{"name":"viewport","content":"width=device-width, initial-scale=1, viewport-fit=cover"}],["$","meta",null,{"name":"theme-color","content":"#121313"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{localStorage.removeItem(\"sdt-theme\");var r=document.documentElement;r.setAttribute(\"data-theme\",\"dark\");r.style.colorScheme=\"dark\";r.removeAttribute(\"data-boat-theme\");var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute(\"content\",\"#121313\");}catch(e){document.documentElement.setAttribute(\"data-theme\",\"dark\");}})();"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{var q=new URLSearchParams(location.search).get(\"lang\");var p=location.pathname.replace(/^\\/sardinia-discovery-travels(?=\\/|$)/,\"\")||\"/\";var lang=(q===\"it\"||q===\"en\"||q===\"nl\")?q:((p===\"/sardinia-discovery-travels/pacchetti\"||p.indexOf(\"/sardinia-discovery-travels/pacchetti/\")===0||p===\"/sardinia-discovery-travels/termini-partner\"||p===\"/sardinia-discovery-travels/pianifica-il-viaggio\")?\"it\":(localStorage.getItem(\"sdt-site-lang\")||\"en\"));if(lang===\"it\"||lang===\"en\"||lang===\"nl\")document.documentElement.lang=lang;}catch(e){}})();"}}],["$","script",null,{"type":"application/ld+json","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":[\"TravelAgency\",\"LocalBusiness\"],\"name\":\"Sardinia Discovery Travels\",\"legalName\":\"Sardinia Discovery Travels di Claudio Alias\",\"url\":\"https://sardiniadiscoverytravels.com\",\"email\":\"info@sardiniadiscoverytravels.com\",\"telephone\":\"+39 375 847 4768\",\"vatID\":\"IT03012880906\",\"image\":\"https://sardiniadiscoverytravels.com/og-image.jpg\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"Via Giovanni XXIII 2/a\",\"postalCode\":\"07029\",\"addressLocality\":\"Tempio Pausania\",\"addressRegion\":\"SS\",\"addressCountry\":\"IT\"}}"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){function fit(){document.querySelectorAll('meta[name=\"viewport\"]').forEach(function(meta){if(!/viewport-fit\\s*=/.test(meta.content))meta.content+=\", viewport-fit=cover\";});}fit();document.addEventListener(\"DOMContentLoaded\",fit);new MutationObserver(fit).observe(document.documentElement,{childList:true,subtree:true});})();"}}],["$","link",null,{"rel":"expect","href":"#vt-wipe","blocking":"render"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"$2"}}],"$L3","$L4","$L5","$L6","$L7","$L8","$L9","$La","$Lb","$Lc","$Ld","$Le"]}],"$Lf"]}]],"$L10"],"route:/shepherd-experiences":"$L11","__layoutFlags":{"layout:/":"s"},"__artifactCompatibility":{"schemaVersion":1,"graphVersion":"app-route-graph:658d2774c9b23815","deploymentVersion":"78e9f515-102e-4b69-ba66-7381acb471fe","appElementsSchemaVersion":1,"rscPayloadSchemaVersion":1,"rootBoundaryId":"/","renderEpoch":null},"__renderObservation":{"schemaVersion":1,"output":{"kind":"app-rsc","mountedSlotsFingerprint":null,"renderEpoch":null,"rootBoundaryId":"/","routeId":"route:/shepherd-experiences"},"completeness":"partial","boundaryOutcome":{"kind":"unknown"},"requestApis":[{"kind":"connection","status":"unknown"},{"kind":"cookies","status":"unknown"},{"kind":"draftMode","status":"unknown"},{"kind":"headers","status":"unknown"},{"kind":"params","status":"unknown"},{"kind":"searchParams","status":"unknown"}],"dynamicFetches":[],"cacheTags":["/sardinia-discovery-travels/shepherd-experiences","_N_T_/layout","_N_T_/shepherd-experiences","_N_T_/shepherd-experiences/layout","_N_T_/shepherd-experiences/page"],"pathTags":["/sardinia-discovery-travels/shepherd-experiences"],"cacheability":"unknown","downgrade":{"target":"freshRender","reasons":[{"code":"CP_DOWNGRADE_CACHEABILITY_UNKNOWN","target":"freshRender"},{"code":"CP_DOWNGRADE_INCOMPLETE_OBSERVATION","completeness":"partial","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"connection","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"cookies","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"draftMode","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"headers","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"params","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"searchParams","target":"freshRender"}],"fallback":{"kind":"breakerFallback","code":"CP_PRIVATE_DYNAMIC_DOWNGRADE","mode":"renderFresh","scope":"affectedOutput","fields":{"reasonCodes":["CP_DOWNGRADE_CACHEABILITY_UNKNOWN","CP_DOWNGRADE_INCOMPLETE_OBSERVATION","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API"],"target":"freshRender"}},"isPublicCacheCandidate":false}}}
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
11:[[["$","meta",null,{"charSet":"utf-8"}],[["$","title","0",{"children":"Shepherd experiences | Sardinia Discovery Travels"}],["$","meta","1",{"name":"description","content":"Close your eyes and open your mind."}],["$","meta","2",{"property":"og:title","content":"Shepherd experiences | Sardinia Discovery Travels"}],["$","meta","3",{"property":"og:description","content":"Close your eyes and open your mind."}],["$","meta","4",{"property":"og:url","content":"https://sardiniadiscoverytravels.com/shepherd-experiences"}],["$","meta","5",{"property":"og:site_name","content":"Sardinia Discovery Travels"}],["$","meta","6",{"property":"og:type","content":"website"}],["$","meta","7",{"property":"og:locale","content":"en_US"}],["$","meta","8",{"property":"og:image","content":"https://sardiniadiscoverytravels.com/og-image.jpg"}],["$","meta","9",{"property":"og:image:width","content":"1200"}],["$","meta","10",{"property":"og:image:height","content":"630"}],["$","meta","11",{"property":"og:image:alt","content":"A motor yacht crossing clear turquoise water off the coast of Sardinia"}],["$","meta","12",{"name":"twitter:card","content":"summary_large_image"}],["$","meta","13",{"name":"twitter:title","content":"Shepherd experiences | Sardinia Discovery Travels"}],["$","meta","14",{"name":"twitter:description","content":"Close your eyes and open your mind."}],["$","meta","15",{"name":"twitter:image","content":"https://sardiniadiscoverytravels.com/og-image.jpg"}],["$","link","16",{"rel":"shortcut icon","href":"/sardinia-discovery-travels/favicon.ico"}],["$","link","17",{"rel":"icon","href":"/sardinia-discovery-travels/favicon.ico"}],["$","link","18",{"rel":"icon","href":"/sardinia-discovery-travels/favicon.svg","type":"image/svg+xml"}],["$","link","19",{"rel":"apple-touch-icon","href":"/sardinia-discovery-travels/apple-touch-icon.png"}],["$","link","20",{"rel":"canonical","href":"https://sardiniadiscoverytravels.com/shepherd-experiences"}]],[["$","meta","0",{"name":"viewport","content":"width=device-width, initial-scale=1"}]]],["$","$L1d",null,{"fallback":"$1e","children":["$","$L1f",null,{"fallback":"$1e","children":["$","$L20",null,{"providerId":"layout:/","segmentMap":{"children":["shepherd-experiences"]},"children":["$","$L21",null,{"id":"layout:/","parallelSlots":"$undefined","children":["$","$L22",null,{"resetKey":"shepherd-experiences","fallback":[[["$","link","css:/_next/static/css/index.CxjfxnU5.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css"}],"$undefined"],[["$","$L23",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}]]}]]}]}],["$","$L24",null,{}]]}]}]]],"children":["$","$L22",null,{"resetKey":"[\"shepherd-experiences\"]","fallback":[[["$","link","css:/_next/static/css/index.CxjfxnU5.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css"}],"$undefined"],"$L25"],"children":"$L26"}]}]}]}]}]}],null,null]
27:I["9276801271d6",[],"AppRouterScrollTarget",1]
28:I["593f344dc510",[],"RedirectBoundary",1]
25:[["$","$L23",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}]]}]]}]}],["$","$L24",null,{}]]}]}]]
26:["$","$L27",null,{"children":["$","$L28",null,{"children":[["$","$L20",null,{"providerId":"page:/shepherd-experiences","segmentMap":{"children":["__PAGE__"]},"children":["$","$L21",null,{"id":"page:/shepherd-experiences"}]}],null]}]}]
29:I["adcfca7c898a",[],"CategoryListing",1]
1:[["$","$L23",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"children":["$","$L29",null,{"title":{"en":"Shepherd experiences","it":"Esperienze del pastore"},"photo":"/sardinia-discovery-travels/shepherd-experiences/goats.webp","cards":[{"group":"shepherd-experiences","slug":"apericapra","title":{"en":"Apericapra","it":"Apericapra"},"badge":{"en":"Experience","it":"Esperienza"},"text":{"en":"An experience to remember on the farm, with the animals. Sofia, the goat mascot, takes you to discover the flora and fauna of the Sardinian countryside, and back into the real work of the shepherd in Sardinia, the games and the old traditions. After a short walk with the goats, and feeding them, you can taste local zero-kilometre products in an outdoor place of calm, 15 minutes by car from the sea.","it":"Un’esperienza da ricordare in fattoria, in compagnia degli animali. Sofia, la capretta mascotte, accompagna alla scoperta della flora e della fauna della campagna sarda, e fa fare un tuffo nel passato raccontando il vero lavoro del pastore in Sardegna, i giochi e le tradizioni antiche. Dopo una breve passeggiata con le caprette e aver dato loro da mangiare, è possibile degustare i prodotti locali a km zero in un’oasi di relax all’aria aperta, a soli 15 minuti di auto dal mare."},"image":"/sardinia-discovery-travels/shepherd-experiences/goats.webp","gallery":["/sardinia-discovery-travels/shepherd-experiences/goats.webp","/sardinia-discovery-travels/shepherd-experiences/goats-2.webp","/sardinia-discovery-travels/shepherd-experiences/barn.webp","/sardinia-discovery-travels/shepherd-experiences/games.webp","/sardinia-discovery-travels/shepherd-experiences/tasting.webp"],"duration":{"en":"2 hours","it":"2 ore"},"people":{"en":"Minimum 4","it":"Minimo 4"},"place":{"en":"Torpè","it":"Torpè"},"when":{"en":"All year. Morning, around 09:00","it":"Tutto l’anno. Mattino, ore 09:00 circa"},"blocks":[{"title":{"en":"The experience","it":"L’esperienza"},"lines":[{"en":"Difficulty: T - Tourist, F - Family friendly, D - Disabled.","it":"Difficoltà: T - Turista, F - Family friendly, D - Disabili."},{"en":"About 2 hours, in the morning at around 09:00, on the farm in Torpè.","it":"Circa 2 ore, al mattino verso le 09:00, in fattoria a Torpè."},{"en":"A short walk with the goats, then feeding them, and a visit to the animal farm.","it":"Una breve passeggiata con le caprette, poi da mangiare per loro, e la visita alla fattoria degli animali."},{"en":"Sofia, the goat mascot, tells the real work of the shepherd in Sardinia, the games and the old traditions.","it":"Sofia, la capretta mascotte, racconta il vero lavoro del pastore in Sardegna, i giochi e le tradizioni antiche."},{"en":"Tasting of local zero-kilometre products outdoors, 15 minutes by car from the sea.","it":"Degustazione di prodotti locali a km zero all’aria aperta, a 15 minuti di auto dal mare."}]},{"title":{"en":"What's included","it":"Cosa include"},"lines":[{"en":"An environmental hiking guide and the shepherd","it":"Accompagnamento di una Guida Ambientale Escursionistica e del pastore"},{"en":"A walk with the goats and a visit to the animal farm","it":"Passeggiata con le caprette e visita alla fattoria degli animali"},{"en":"Aperitif tasting of typical zero-kilometre products, with drinks (water and wine)","it":"Aperitivo con degustazione di prodotti tipici a km zero, con bevande (acqua e vino)"}]},{"title":{"en":"Not included","it":"Cosa non include"},"lines":[{"en":"Accident insurance, optional, with a supplement to request when booking","it":"Assicurazione infortunio, facoltativa e con supplemento da richiedere all’atto della prenotazione"},{"en":"Dogs are not admitted","it":"Cani non ammessi"}]},{"title":{"en":"What to bring","it":"Attrezzatura e abbigliamento"},"lines":[{"en":"Casual clothing","it":"Abbigliamento casual"},{"en":"Comfortable shoes","it":"Scarpe comode"},{"en":"Cap","it":"Cappellino"},{"en":"Sunscreen","it":"Crema solare"}]},{"title":{"en":"On request, with a supplement","it":"Su richiesta, con supplemento"},"lines":[{"en":"Vegetarian, vegan or gluten-free products","it":"Prodotti vegetariani, vegani o senza glutine"}]},{"title":{"en":"Good to know","it":"Da sapere"},"lines":[{"en":"The guide may cancel or change the excursion according to the weather.","it":"La guida si riserva di annullare e/o modificare l’escursione in base alle condizioni meteorologiche."},{"en":"The environmental hiking guide can adapt to you: individuals, couples, families, children, older people, people with reduced mobility and disabled people. On request the experience can be customised or made exclusive.","it":"La Guida Ambientale Escursionistica può adattarsi alle vostre esigenze: singoli, coppie, famiglie, bambini, anziani, persone con mobilità ridotta e disabili. Su richiesta è possibile personalizzare l’esperienza o richiedere l’esclusiva."},{"en":"The experiences are eco-sustainable, for individuals and small groups.","it":"Le esperienze sono eco-sostenibili, per individuali e piccoli gruppi."},{"en":"They are led by professionals registered in the relevant regional register. Ask to see the professional card, and be wary of unauthorised guides.","it":"Sono guidate da professionisti iscritti al rispettivo Registro Regionale. Si consiglia di diffidare dalle guide non autorizzate e di richiedere visione del tesserino professionale."}]}]},{"group":"shepherd-experiences","slug":"esperienza-del-pastore","title":{"en":"The shepherd's experience","it":"Esperienza del pastore"},"badge":"$1:1:props:children:props:children:0:props:children:props:cards:0:badge","text":{"en":"This experience takes you into the soul of Sardinia and its agro-pastoral life. On the farm you meet the animals, watch the milking or the making of cheese and ricotta by traditional methods, on request and with a minimum number of participants, and taste a full dinner of the shepherd's products. The shepherd and an environmental hiking guide are with you for the whole experience.","it":"Questa esperienza fa immergere nell’anima della Sardegna e della sua vita agropastorale. In fattoria si conoscono i vari animali, si ammira dal vivo la mungitura o la produzione del formaggio e della ricotta con metodi tradizionali, su richiesta e con un numero minimo di partecipanti, e si degusta una cena completa a base dei prodotti del pastore. Per tutta l’esperienza si è accompagnati dal pastore e da una Guida Ambientale Escursionistica."},"image":"/sardinia-discovery-travels/shepherd-experiences/cheese.webp","gallery":["/sardinia-discovery-travels/shepherd-experiences/cheese.webp","/sardinia-discovery-travels/shepherd-experiences/dinner.webp"],"duration":{"en":"3 hours","it":"3 ore"},"people":"$1:1:props:children:props:children:0:props:children:props:cards:0:people","place":"$1:1:props:children:props:children:0:props:children:props:cards:0:place","when":{"en":"All year. From 19:30","it":"Tutto l’anno. Dalle 19:30"},"blocks":[{"title":{"en":"The experience","it":"L’esperienza"},"lines":[{"en":"Difficulty: T - Tourist, F - Family friendly, D - Disabled.","it":"Difficoltà: T - Turista, F - Family friendly, D - Disabili."},{"en":"About 3 hours, from 19:30, on the farm in Torpè.","it":"Circa 3 ore, dalle 19:30, in fattoria a Torpè."},{"en":"Visit the animal farm.","it":"Visita alla fattoria degli animali."},{"en":"Watch the milking, or the making of cheese and ricotta by traditional methods, on request and with a minimum number of participants.","it":"Si ammira dal vivo la mungitura o la produzione del formaggio e della ricotta con metodi tradizionali, su richiesta e con un numero minimo di partecipanti."},{"en":"A full dinner of the shepherd's products.","it":"Cena completa a base dei prodotti del pastore."},{"en":"The shepherd and the guide tell Sardinia from an unusual point of view, away from the usual clichés.","it":"Il pastore e la guida raccontano la Sardegna da un punto di vista inedito e lontano dai luoghi comuni."}]},{"title":{"en":"What's included","it":"Cosa include"},"lines":[{"en":"An environmental hiking guide and the shepherd","it":"Accompagnamento di una Guida Ambientale Escursionistica e del pastore"},{"en":"Visit to the animal farm","it":"Visita alla fattoria degli animali"},{"en":"Milking and cheese-making demonstration","it":"Dimostrazione di mungitura e caseificazione"},{"en":"Full dinner of typical zero-kilometre products, with drinks (water and wine)","it":"Cena completa a base di prodotti tipici a km zero, con bevande (acqua e vino)"}]},{"title":{"en":"Not included","it":"Cosa non include"},"lines":"$1:1:props:children:props:children:0:props:children:props:cards:0:blocks:2:lines"},{"title":{"en":"What to bring","it":"Attrezzatura e abbigliamento"},"lines":"$1:1:props:children:props:children:0:props:children:props:cards:0:blocks:3:lines"},{"title":{"en":"On request, with a supplement","it":"Su richiesta, con supplemento"},"lines":"$1:1:props:children:props:children:0:props:children:props:cards:0:blocks:4:lines"},{"title":{"en":"Good to know","it":"Da sapere"},"lines":"$1:1:props:children:props:children:0:props:children:props:cards:0:blocks:5:lines"}]},{"group":"shepherd-experiences","slug":"seulo-farm-tour","title":{"en":"Seulo farm tour with tasting of local products","it":"Seulo: tour dell’azienda agricola con degustazione di prodotti tipici"},"badge":"$1:1:props:children:props:children:0:props:children:props:cards:0:badge","text":{"en":"Discover rural life with an authentic experience on a farm in Seulo, in the heart of Barbagia. Surrounded by unspoilt landscapes, you walk through the sheepfold, meet friendly sheep, goats, piglets and hens, and see where the island’s most genuine flavours come from. With the owners, it is a genuine, engaging experience: you hear stories of rural life, learn traditional farming techniques, and discover how each product takes shape with passion and originality. The visit ends with a tasting of typical local products such as artisan salami, pane carasau and local wine. A journey through flavours and culture in the heart of Sardinia.","it":"Scopri la vita rurale con un’esperienza autentica in una fattoria a Seulo, nel cuore della Barbagia. Circondato da paesaggi incontaminati, camminerai nell’ovile, incontrerai pecore, capre, maialini e galline amichevoli e osserverai da dove provengono i sapori più genuini dell’isola. Accompagnato dai proprietari, vivrai un’esperienza vera e coinvolgente: ascolterai storie di vita rurale, imparerai le tecniche agricole tradizionali e scoprirai come ogni prodotto prende forma con passione e originalità. La visita si conclude con una degustazione di prodotti tipici locali come salame artigianale, pane carasau e vino locale. Un viaggio tra sapori e cultura nel cuore della Sardegna."},"image":"/sardinia-discovery-travels/shepherd-experiences/farm-tour.webp","gallery":["/sardinia-discovery-travels/shepherd-experiences/farm-tour.webp"],"place":{"en":"Taccu, Seulo","it":"Taccu, Seulo"},"blocks":[{"title":{"en":"The visit","it":"La visita"},"lines":[{"en":"Rural life at a farm stay in Seulo, in Barbagia.","it":"La vita rurale in un agriturismo a Seulo, in Barbagia."},{"en":"A visit to a local farm in the heart of Barbagia.","it":"Una visita in un’azienda agricola locale, nel cuore della Barbagia."},{"en":"Meet sheep, goats, piglets and hens in their natural habitat.","it":"Incontro con pecore, capre, maialini e galline nel loro habitat naturale."},{"en":"Traditional farming techniques, with the owners of the farm.","it":"Le tecniche agricole tradizionali, dai proprietari dell’azienda agricola."},{"en":"A tasting of local products such as artisan cured meats and cheeses.","it":"Una degustazione di prodotti locali come salumi artigianali e formaggi."}]},{"title":{"en":"Programme","it":"Programma"},"lines":[{"en":"A visit to the farm, and themed workshops on the farm’s production.","it":"Visita alla fattoria e laboratori tematici sulle attività produttive dell’azienda agricola."},{"en":"A taste of the typical products.","it":"Assaggio dei prodotti tipici."}]},{"title":{"en":"Tasting","it":"Degustazione"},"lines":[{"en":"A board of cheeses of different ages, and other local products.","it":"Tagliere con formaggi di varie stagionature e altri prodotti locali."}]},{"title":{"en":"What's included","it":"Cosa è incluso"},"lines":[{"en":"Visit to the farm","it":"Visita dell’azienda agricola"},{"en":"Tasting","it":"Degustazione"}]},{"title":{"en":"What to bring","it":"Porta con te"},"lines":[{"en":"Water","it":"Acqua"},{"en":"Clothing suited to the weather","it":"Abbigliamento adeguato al clima"}]},{"title":{"en":"Good to know","it":"Da sapere"},"lines":[{"en":"Meeting point: Taccu, 08030 Seulo.","it":"Punto di incontro: Taccu, 08030 Seulo."},{"en":"Options for allergies, intolerances, or vegetarian and vegan choices, on request at the number on the booking voucher, at least 24 hours in advance.","it":"Sono disponibili opzioni per allergie, intolleranze o soluzioni vegetariane e vegane, su richiesta al numero indicato sul voucher di prenotazione, con almeno 24 ore di anticipo."},{"en":"This experience is wheelchair accessible.","it":"Questa esperienza è accessibile in sedia a rotelle."}]}]},{"group":"shepherd-experiences","slug":"nelca-picnic","title":{"en":"Picnic at Nelca","it":"Pic-nic a Nelca"},"badge":{"en":"Experience","it":"Esperienza"},"text":{"en":"A relaxing experience of nature and original flavours. A basket is prepared for you, with dishes chosen when you book: cured meats and cheeses, fritters, aubergine parmigiana, lasagne, meat and small desserts, with a glass of wine. The picnic is on your own, in the ancient chestnut wood of Nelca, close to the Domus de Janas. The menu is chosen when booking. Individual dishes cannot be ordered.","it":"Un’esperienza rilassante tra natura e sapori originali. Viene preparato un cesto personalizzato con piatti scelti al momento della prenotazione: salumi e formaggi, fritelline, melanzane alla parmigiana, lasagne, carne e dolcetti, accompagnati da un bicchiere di vino. Il picnic si svolge in autonomia nel castagneto secolare di Nelca, a due passi dalle Domus de Janas. Il menù si sceglie al momento della prenotazione. Non si possono ordinare singole pietanze."},"image":"/sardinia-discovery-travels/shepherd-experiences/nelca-picnic.webp","gallery":["/sardinia-discovery-travels/shepherd-experiences/nelca-picnic.webp","/sardinia-discovery-travels/shepherd-experiences/nelca-picnic-2.webp"],"duration":{"en":"Full day","it":"Intera giornata"},"place":{"en":"Nelca, Belvì","it":"Nelca, Belvì"},"blocks":[{"title":{"en":"The basket","it":"Il cesto"},"lines":[{"en":"Cured meats and cheeses.","it":"Salumi e formaggi."},{"en":"Fritters.","it":"Fritelline."},{"en":"Aubergine parmigiana.","it":"Melanzane alla parmigiana."},{"en":"Lasagne.","it":"Lasagne."},{"en":"Meat and small desserts, with a glass of wine.","it":"Carne e dolcetti, con un bicchiere di vino."}]},{"title":{"en":"Where","it":"Dove"},"lines":[{"en":"On your own, in the ancient chestnut wood of Nelca.","it":"In autonomia, nel castagneto secolare di Nelca."},{"en":"Close to the Domus de Janas.","it":"A due passi dalle Domus de Janas."}]},{"title":{"en":"Booking","it":"Prenotazione"},"lines":[{"en":"The dishes are chosen when you book.","it":"I piatti si scelgono al momento della prenotazione."},{"en":"Individual dishes cannot be ordered.","it":"Non si possono ordinare singole pietanze."}]}]},{"group":"shepherd-experiences","slug":"nelca-lunch","title":{"en":"Lunch at Nelca","it":"Pranzo a Nelca"},"badge":{"en":"Experience","it":"Esperienza"},"text":{"en":"A traditional lunch in nature, in the heart of the Nelca chestnut wood. The menu includes starters of cured meats, cheeses, vegetables and fried food, then roast suckling pig cooked in view, stewed meats and side dishes. It closes with dessert, and wine, water and liqueur are included. A genuine, convivial experience, for groups of 10 or more.","it":"Un pranzo tradizionale immerso nella natura, nel cuore del castagneto di Nelca. Il menù include antipasti di salumi, formaggi, verdure e fritti, seguito da maialetto arrosto cucinato a vista, carni in umido e contorni. Il tutto si chiude in dolcezza con dessert, vino, acqua e liquore inclusi. Esperienza genuina e conviviale, per gruppi da 10 persone in su."},"image":"/sardinia-discovery-travels/shepherd-experiences/nelca-lunch.webp","gallery":["/sardinia-discovery-travels/shepherd-experiences/nelca-lunch.webp"],"duration":{"en":"2 hours","it":"2 ore"},"people":{"en":"10 or more","it":"Da 10 in su"},"place":"$1:1:props:children:props:children:0:props:children:props:cards:3:place","blocks":[{"title":{"en":"The menu","it":"Il menù"},"lines":[{"en":"Starters of cured meats, cheeses, vegetables and fried food.","it":"Antipasti di salumi, formaggi, verdure e fritti."},{"en":"Roast suckling pig, cooked in view.","it":"Maialetto arrosto, cucinato a vista."},{"en":"Stewed meats and side dishes.","it":"Carni in umido e contorni."},{"en":"Dessert, with wine, water and liqueur included.","it":"Dessert, con vino, acqua e liquore inclusi."}]},{"title":{"en":"Good to know","it":"Da sapere"},"lines":[{"en":"In the heart of the Nelca chestnut wood.","it":"Nel cuore del castagneto di Nelca."},{"en":"For groups of 10 or more.","it":"Per gruppi da 10 persone in su."}]}]},{"group":"shepherd-experiences","slug":"cowbell-making-tonara","title":{"en":"Cowbell making in Tonara","it":"Campanacci a Tonara"},"badge":{"en":"Experience","it":"Esperienza"},"text":{"en":"In Tonara, spend 1.5 to 2 hours watching part of how Sardinian cowbells are made. You see the handwork behind these bronze bells: the patience, the metal, and the tuning that gives each one its own sound. Shepherds from different parts of Sardinia look for different tones, and the same craft belongs to the island's traditional masks. It is a close look at a workshop tradition carried on for generations.","it":"A Tonara, in un'ora e mezza o due ore, si vede una parte di come nascono i campanacci sardi. Si osserva il lavoro manuale dietro queste campane di bronzo: la pazienza, il metallo e l'accordatura che dà a ogni pezzo un suono proprio. I pastori delle diverse zone della Sardegna cercano tonalità diverse, e la stessa arte appartiene alle maschere tradizionali dell'isola. È uno sguardo ravvicinato a una tradizione di bottega portata avanti da generazioni."},"image":"/sardinia-discovery-travels/workshop/cowbell/1.webp","gallery":["/sardinia-discovery-travels/workshop/cowbell/1.webp","/sardinia-discovery-travels/workshop/cowbell/2.webp","/sardinia-discovery-travels/workshop/cowbell/3.webp","/sardinia-discovery-travels/workshop/cowbell/4.webp","/sardinia-discovery-travels/workshop/cowbell/5.webp","/sardinia-discovery-travels/workshop/cowbell/6.webp","/sardinia-discovery-travels/workshop/cowbell/7.webp","/sardinia-discovery-travels/workshop/cowbell/8.webp","/sardinia-discovery-travels/workshop/cowbell/9.webp","/sardinia-discovery-travels/workshop/cowbell/10.webp","/sardinia-discovery-travels/workshop/cowbell/11.webp","/sardinia-discovery-travels/workshop/cowbell/12.webp","/sardinia-discovery-travels/workshop/cowbell/13.webp","/sardinia-discovery-travels/workshop/cowbell/14.webp","/sardinia-discovery-travels/workshop/cowbell/vertical.webp"],"duration":{"en":"1.5 to 2 hours","it":"1 ora e mezza o 2 ore"},"place":{"en":"Tonara","it":"Tonara"},"blocks":[]}]}]}],"$L2a"]}]}]]
2a:["$","$L24",null,{}]
