:HL["/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css","style"     ]
2:T2244,(function () {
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
})();0:{"__route":"route:/cooking-class","__interceptionContext":null,"__layoutIds":["layout:/"],"__rootLayout":"/","__sourcePage":"/sardinia-discovery-travels/cooking-class/page","page:/cooking-class":"$L1","layout:/":[[[["$","link","css:/_next/static/css/index.CxjfxnU5.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css"}],"$undefined"],["$","html",null,{"lang":"en","data-theme":"dark","suppressHydrationWarning":true,"children":[["$","head",null,{"children":[["$","meta",null,{"name":"viewport","content":"width=device-width, initial-scale=1, viewport-fit=cover"}],["$","meta",null,{"name":"theme-color","content":"#121313"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{localStorage.removeItem(\"sdt-theme\");var r=document.documentElement;r.setAttribute(\"data-theme\",\"dark\");r.style.colorScheme=\"dark\";r.removeAttribute(\"data-boat-theme\");var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute(\"content\",\"#121313\");}catch(e){document.documentElement.setAttribute(\"data-theme\",\"dark\");}})();"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{var q=new URLSearchParams(location.search).get(\"lang\");var p=location.pathname.replace(/^\\/sardinia-discovery-travels(?=\\/|$)/,\"\")||\"/\";var lang=(q===\"it\"||q===\"en\"||q===\"nl\")?q:((p===\"/sardinia-discovery-travels/pacchetti\"||p.indexOf(\"/sardinia-discovery-travels/pacchetti/\")===0||p===\"/sardinia-discovery-travels/termini-partner\"||p===\"/sardinia-discovery-travels/pianifica-il-viaggio\")?\"it\":(localStorage.getItem(\"sdt-site-lang\")||\"en\"));if(lang===\"it\"||lang===\"en\"||lang===\"nl\")document.documentElement.lang=lang;}catch(e){}})();"}}],["$","script",null,{"type":"application/ld+json","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":[\"TravelAgency\",\"LocalBusiness\"],\"name\":\"Sardinia Discovery Travels\",\"legalName\":\"Sardinia Discovery Travels di Claudio Alias\",\"url\":\"https://sardiniadiscoverytravels.com\",\"email\":\"info@sardiniadiscoverytravels.com\",\"telephone\":\"+39 375 847 4768\",\"vatID\":\"IT03012880906\",\"image\":\"https://sardiniadiscoverytravels.com/og-image.jpg\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"Via Giovanni XXIII 2/a\",\"postalCode\":\"07029\",\"addressLocality\":\"Tempio Pausania\",\"addressRegion\":\"SS\",\"addressCountry\":\"IT\"}}"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){function fit(){document.querySelectorAll('meta[name=\"viewport\"]').forEach(function(meta){if(!/viewport-fit\\s*=/.test(meta.content))meta.content+=\", viewport-fit=cover\";});}fit();document.addEventListener(\"DOMContentLoaded\",fit);new MutationObserver(fit).observe(document.documentElement,{childList:true,subtree:true});})();"}}],["$","link",null,{"rel":"expect","href":"#vt-wipe","blocking":"render"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"$2"}}],"$L3","$L4","$L5","$L6","$L7","$L8","$L9","$La","$Lb","$Lc","$Ld","$Le"]}],"$Lf"]}]],"$L10"],"route:/cooking-class":"$L11","__layoutFlags":{"layout:/":"s"},"__artifactCompatibility":{"schemaVersion":1,"graphVersion":"app-route-graph:47338d910c9f3ba8","deploymentVersion":"78e9f515-102e-4b69-ba66-7381acb471fe","appElementsSchemaVersion":1,"rscPayloadSchemaVersion":1,"rootBoundaryId":"/","renderEpoch":null},"__renderObservation":{"schemaVersion":1,"output":{"kind":"app-rsc","mountedSlotsFingerprint":null,"renderEpoch":null,"rootBoundaryId":"/","routeId":"route:/cooking-class"},"completeness":"partial","boundaryOutcome":{"kind":"unknown"},"requestApis":[{"kind":"connection","status":"unknown"},{"kind":"cookies","status":"unknown"},{"kind":"draftMode","status":"unknown"},{"kind":"headers","status":"unknown"},{"kind":"params","status":"unknown"},{"kind":"searchParams","status":"unknown"}],"dynamicFetches":[],"cacheTags":["/sardinia-discovery-travels/cooking-class","_N_T_/cooking-class","_N_T_/cooking-class/layout","_N_T_/cooking-class/page","_N_T_/layout"],"pathTags":["/sardinia-discovery-travels/cooking-class"],"cacheability":"unknown","downgrade":{"target":"freshRender","reasons":[{"code":"CP_DOWNGRADE_CACHEABILITY_UNKNOWN","target":"freshRender"},{"code":"CP_DOWNGRADE_INCOMPLETE_OBSERVATION","completeness":"partial","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"connection","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"cookies","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"draftMode","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"headers","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"params","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"searchParams","target":"freshRender"}],"fallback":{"kind":"breakerFallback","code":"CP_PRIVATE_DYNAMIC_DOWNGRADE","mode":"renderFresh","scope":"affectedOutput","fields":{"reasonCodes":["CP_DOWNGRADE_CACHEABILITY_UNKNOWN","CP_DOWNGRADE_INCOMPLETE_OBSERVATION","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API"],"target":"freshRender"}},"isPublicCacheCandidate":false}}}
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
11:[[["$","meta",null,{"charSet":"utf-8"}],[["$","title","0",{"children":"Cooking class | Sardinia Discovery Travels"}],["$","meta","1",{"name":"description","content":"A cooking class, private or shared. The private class is for 2 to 12 people."}],["$","meta","2",{"property":"og:title","content":"Cooking class | Sardinia Discovery Travels"}],["$","meta","3",{"property":"og:description","content":"A cooking class, private or shared. The private class is for 2 to 12 people."}],["$","meta","4",{"property":"og:url","content":"https://sardiniadiscoverytravels.com/cooking-class"}],["$","meta","5",{"property":"og:site_name","content":"Sardinia Discovery Travels"}],["$","meta","6",{"property":"og:type","content":"website"}],["$","meta","7",{"property":"og:locale","content":"en_US"}],["$","meta","8",{"property":"og:image","content":"https://sardiniadiscoverytravels.com/og-image.jpg"}],["$","meta","9",{"property":"og:image:width","content":"1200"}],["$","meta","10",{"property":"og:image:height","content":"630"}],["$","meta","11",{"property":"og:image:alt","content":"A motor yacht crossing clear turquoise water off the coast of Sardinia"}],["$","meta","12",{"name":"twitter:card","content":"summary_large_image"}],["$","meta","13",{"name":"twitter:title","content":"Cooking class | Sardinia Discovery Travels"}],["$","meta","14",{"name":"twitter:description","content":"A cooking class, private or shared. The private class is for 2 to 12 people."}],["$","meta","15",{"name":"twitter:image","content":"https://sardiniadiscoverytravels.com/og-image.jpg"}],["$","link","16",{"rel":"shortcut icon","href":"/sardinia-discovery-travels/favicon.ico"}],["$","link","17",{"rel":"icon","href":"/sardinia-discovery-travels/favicon.ico"}],["$","link","18",{"rel":"icon","href":"/sardinia-discovery-travels/favicon.svg","type":"image/svg+xml"}],["$","link","19",{"rel":"apple-touch-icon","href":"/sardinia-discovery-travels/apple-touch-icon.png"}],["$","link","20",{"rel":"canonical","href":"https://sardiniadiscoverytravels.com/cooking-class"}]],[["$","meta","0",{"name":"viewport","content":"width=device-width, initial-scale=1"}]]],["$","$L1d",null,{"fallback":"$1e","children":["$","$L1f",null,{"fallback":"$1e","children":["$","$L20",null,{"providerId":"layout:/","segmentMap":{"children":["cooking-class"]},"children":["$","$L21",null,{"id":"layout:/","parallelSlots":"$undefined","children":["$","$L22",null,{"resetKey":"cooking-class","fallback":[[["$","link","css:/_next/static/css/index.CxjfxnU5.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css"}],"$undefined"],[["$","$L23",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}]]}]]}]}],["$","$L24",null,{}]]}]}]]],"children":["$","$L22",null,{"resetKey":"[\"cooking-class\"]","fallback":[[["$","link","css:/_next/static/css/index.CxjfxnU5.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.CxjfxnU5.css"}],"$undefined"],"$L25"],"children":"$L26"}]}]}]}]}]}],null,null]
27:I["9276801271d6",[],"AppRouterScrollTarget",1]
28:I["593f344dc510",[],"RedirectBoundary",1]
25:[["$","$L23",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"children":["$","svg",null,{"className":"ui-glyph","viewBox":"0 0 24 24","width":"1em","height":"1em","fill":"none","stroke":"currentColor","strokeWidth":"1.8","strokeLinecap":"round","strokeLinejoin":"round","aria-hidden":"true","focusable":"false","children":[["$","path",null,{"d":"M5 12h14"}],["$","path",null,{"d":"m13 6 6 6-6 6"}]]}]}]}]]}]]}]]}]}],["$","$L24",null,{}]]}]}]]
26:["$","$L27",null,{"children":["$","$L28",null,{"children":[["$","$L20",null,{"providerId":"page:/cooking-class","segmentMap":{"children":["__PAGE__"]},"children":["$","$L21",null,{"id":"page:/cooking-class"}]}],null]}]}]
29:I["adcfca7c898a",[],"CategoryListing",1]
1:[["$","$L23",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"children":["$","$L29",null,{"title":{"en":"Cooking class","it":"Corso di cucina"},"photo":"/sardinia-discovery-travels/experiences/cooking-class.webp","cards":[{"group":"cooking-class","slug":"luogosanto","title":{"en":"Private - North: Luogosanto","it":"Nord, Luogosanto"},"badge":{"en":"Cooking class","it":"Corso di cucina"},"text":{"en":"A cooking class, private or shared. The private class is for 2 to 12 people.","it":"Una lezione di cucina, privata o condivisa. La versione privata è da 2 a 12 persone."},"image":"/sardinia-discovery-travels/experiences/cooking-class.webp","people":{"en":"Min 2, max 5","it":"Min: 2 / Max: 5"},"place":{"en":"Luogosanto","it":"Luogosanto"},"blocks":[{"title":{"en":"Private experience","it":"Esperienza privata"},"lines":[{"en":"Private experience - contact us","it":"Esperienza privata - contattaci"}]}]},{"group":"cooking-class","slug":"priatu","title":{"en":"Private - North: Priatu","it":"Priatu"},"badge":"$1:1:props:children:props:children:0:props:children:props:cards:0:badge","text":"$1:1:props:children:props:children:0:props:children:props:cards:0:text","image":"/sardinia-discovery-travels/experiences/cooking-class.webp","duration":{"en":"6h","it":"6h"},"people":{"en":"Min 2, max 12","it":"Min: 2 / Max: 12"},"place":{"en":"Priatu","it":"Priatu"},"blocks":[{"title":{"en":"Private experience","it":"Esperienza privata"},"lines":[{"en":"Private experience - contact us","it":"Esperienza privata - contattaci"}]}]},{"group":"cooking-class","slug":"sestu","title":{"en":"Private - South: Sestu, Cagliari","it":"Sud, Sestu, Cagliari"},"badge":"$1:1:props:children:props:children:0:props:children:props:cards:0:badge","text":{"en":"A fresh pasta cooking class for beginners. The total cost is 700 euro. You learn tagliatelle and traditional culurgiones: kneading, rolling the dough by hand, and the Sardinian spike-shaped closure. At the end there is a full lunch or dinner, with a starter, the two pastas prepared, and a typical dessert. Small groups of 2 to 6, in the kitchen in Sestu (CA). Monday to Sunday, 10:00–13:00 or 17:00–20:00. Children from 0 to 3 are free. Children from 3 to 10 are 25 euro.","it":"Una cooking class di pasta fresca per principianti. Il costo totale è 700 euro. Si imparano le tagliatelle e i culurgiones tradizionali: impastare, tirare la sfoglia a mano e la chiusura a spiga sarda. Alla fine c’è un pranzo o una cena completa, con un antipasto, le due paste preparate e un dolce tipico. Piccoli gruppi da 2 a 6 persone, nella cucina di Sestu (CA). Dal lunedì alla domenica, 10:00–13:00 o 17:00–20:00. I bambini da 0 a 3 anni sono gratis. I bambini da 3 a 10 anni pagano 25 euro."},"image":"/sardinia-discovery-travels/cooking-class/sestu/2.webp","gallery":["/sardinia-discovery-travels/cooking-class/sestu/2.webp","/sardinia-discovery-travels/cooking-class/sestu/3.webp","/sardinia-discovery-travels/cooking-class/sestu/4.webp","/sardinia-discovery-travels/cooking-class/sestu/5.webp","/sardinia-discovery-travels/cooking-class/sestu/6.webp","/sardinia-discovery-travels/cooking-class/sestu/7.webp","/sardinia-discovery-travels/cooking-class/sestu/8.webp","/sardinia-discovery-travels/cooking-class/sestu/9.webp","/sardinia-discovery-travels/cooking-class/sestu/10.webp","/sardinia-discovery-travels/cooking-class/sestu/11.webp","/sardinia-discovery-travels/cooking-class/sestu/12.webp","/sardinia-discovery-travels/cooking-class/sestu/13.webp","/sardinia-discovery-travels/cooking-class/sestu/14.webp","/sardinia-discovery-travels/cooking-class/sestu/15.webp","/sardinia-discovery-travels/cooking-class/sestu/16.webp","/sardinia-discovery-travels/cooking-class/sestu/17.webp"],"duration":{"en":"6h","it":"6h"},"people":{"en":"Min 2, max 6","it":"Min: 2 / Max: 6"},"place":{"en":"Sestu, Cagliari","it":"Sestu, Cagliari"},"blocks":[{"title":{"en":"The class","it":"La lezione"},"lines":[{"en":"Tagliatelle and traditional culurgiones: kneading, rolling the dough by hand, and the Sardinian spike-shaped closure.","it":"Tagliatelle e culurgiones tradizionali: impastare, tirare la sfoglia a mano e la chiusura a spiga sarda."},{"en":"A full lunch or dinner: a starter, the two pastas prepared, and a typical dessert.","it":"Un pranzo o una cena completa: un antipasto, le due paste preparate e un dolce tipico."}]},{"title":{"en":"Good to know","it":"Da sapere"},"lines":[{"en":"Total cost 700 euro.","it":"Costo totale 700 euro."},{"en":"Monday to Sunday, 10:00–13:00 or 17:00–20:00.","it":"Dal lunedì alla domenica, 10:00–13:00 o 17:00–20:00."},{"en":"Children from 0 to 3 are free. Children from 3 to 10 are 25 euro.","it":"I bambini da 0 a 3 anni sono gratis. I bambini da 3 a 10 anni pagano 25 euro."}]}]},{"group":"cooking-class","slug":"shared","title":{"en":"Shared Sardinian cooking class","it":"Lezione di cucina sarda condivisa"},"badge":"$1:1:props:children:props:children:0:props:children:props:cards:0:badge","text":"$1:1:props:children:props:children:0:props:children:props:cards:0:text","image":"/sardinia-discovery-travels/experiences/cooking-class.webp","duration":{"en":"5 hours","it":"5 ore"},"people":{"en":"Min 2, max 12","it":"Min: 2 / Max: 12"},"blocks":[]},{"group":"cooking-class","slug":"traditional-sardinian-pasta-making","title":{"en":"Traditional Sardinian Pasta Making","it":"Laboratorio di pasta sarda"},"badge":{"en":"Cooking class","it":"Corso di cucina"},"text":{"en":"A hands-on class in making, cooking and serving Sardinian pasta, with chefs from local restaurants and grandmothers who cook. It covers how to choose ingredients, a tomato sauce, the fresh pasta shapes of Sardinia, and durum wheat and semolina. Dinner, or lunch, is the pasta just made, at an agriturismo. The page gives 4.5 to 5 hours, 10:00 to 14:30 or 16:30 to 21:30. Easy. From 120 euro per participant. A private workshop is quoted on request. Lunch or dinner, the van for up to 8 people, and hotel pickup and return are included. A licensed guide and a certified sommelier.","it":"Un laboratorio pratico per fare, cuocere e servire la pasta sarda, con chef di ristoranti locali e nonne che cucinano. Si parla di come scegliere gli ingredienti, di un sugo di pomodoro, dei formati di pasta fresca della Sardegna, e del grano duro e della semola. Si cena, o si pranza, con la pasta appena fatta, in un agriturismo. La pagina indica da 4,5 a 5 ore, dalle 10:00 alle 14:30 oppure dalle 16:30 alle 21:30. Facile. Da 120 euro a partecipante. Un laboratorio privato si quota su richiesta. Pranzo o cena, van fino a 8 persone e prelievo e rientro in hotel sono inclusi. Guida abilitata e sommelier certificato."},"image":"/sardinia-discovery-travels/escursioni/slow/traditional-sardinian-pasta-making-1.webp","gallery":["/sardinia-discovery-travels/escursioni/slow/traditional-sardinian-pasta-making-1.webp","/sardinia-discovery-travels/escursioni/slow/traditional-sardinian-pasta-making-2.webp","/sardinia-discovery-travels/escursioni/slow/traditional-sardinian-pasta-making-3.webp","/sardinia-discovery-travels/escursioni/slow/traditional-sardinian-pasta-making-4.webp","/sardinia-discovery-travels/escursioni/slow/traditional-sardinian-pasta-making-5.webp"],"duration":{"en":"4.5 to 5 hours","it":"Da 4,5 a 5 ore"},"place":{"en":"An agriturismo","it":"Un agriturismo"},"blocks":[{"title":{"en":"Departure","it":"Partenza"},"lines":["$1:1:props:children:props:children:0:props:children:props:cards:4:place"]},{"title":{"en":"Duration","it":"Durata"},"lines":["$1:1:props:children:props:children:0:props:children:props:cards:4:duration"]},{"title":{"en":"Good to know","it":"Da sapere"},"lines":[{"en":"Comfortable shoes and clothes, and sun protection. Lunch or dinner is included.","it":"Scarpe e vestiti comodi, e protezione solare. Pranzo o cena è incluso."},{"en":"A licensed guide and a certified sommelier. The van holds up to 8 people, with hotel pickup and return. A private workshop is quoted on request.","it":"Guida abilitata e sommelier certificato. Il van è fino a 8 persone, con prelievo e rientro in hotel. Un laboratorio privato si quota su richiesta."},{"en":"From 120 euro per participant. Children up to 5 years: 45 euro. Children from 5 to 12: 90 euro. Previous clients have 10% off.","it":"Da 120 euro a partecipante. Bambini fino a 5 anni: 45 euro. Bambini da 5 a 12 anni: 90 euro. I clienti già venuti hanno il 10% di sconto."}]}]}]}]}],"$L2a"]}]}]]
2a:["$","$L24",null,{}]
