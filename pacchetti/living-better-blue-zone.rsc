:HL["/sardinia-discovery-travels/_next/static/css/index.CZS6ua6p.css","style"     ]
2:T2386,(function () {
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
})();0:{"__route":"route:/pacchetti/living-better-blue-zone","__interceptionContext":null,"__layoutIds":["layout:/"],"__rootLayout":"/","__sourcePage":"/sardinia-discovery-travels/pacchetti/[slug]/page","page:/pacchetti/living-better-blue-zone":"$L1","layout:/":[[[["$","link","css:/_next/static/css/index.CZS6ua6p.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.CZS6ua6p.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.CZS6ua6p.css"}],"$undefined"],["$","html",null,{"lang":"en","data-theme":"dark","suppressHydrationWarning":true,"children":[["$","head",null,{"children":[["$","meta",null,{"name":"viewport","content":"width=device-width, initial-scale=1, viewport-fit=cover"}],["$","meta",null,{"name":"theme-color","content":"#121313"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{var boat=/(^|\\/)boat-tours(\\/|$)/.test(location.pathname||\"/\");var t=\"dark\";if(boat){var stored=localStorage.getItem(\"sdt-theme\");t=stored===\"light\"?\"light\":\"dark\";}var r=document.documentElement;r.setAttribute(\"data-theme\",t);r.style.colorScheme=t;if(boat)r.setAttribute(\"data-boat-theme\",\"\");else r.removeAttribute(\"data-boat-theme\");var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute(\"content\",t===\"dark\"?\"#121313\":\"#FAFAF8\");}catch(e){document.documentElement.setAttribute(\"data-theme\",\"dark\");}})();"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){try{var q=new URLSearchParams(location.search).get(\"lang\");var p=location.pathname.replace(/^\\/sardinia-discovery-travels(?=\\/|$)/,\"\")||\"/\";var lang=(q===\"it\"||q===\"en\"||q===\"nl\")?q:((p===\"/sardinia-discovery-travels/pacchetti\"||p.indexOf(\"/sardinia-discovery-travels/pacchetti/\")===0||p===\"/sardinia-discovery-travels/termini-partner\")?\"it\":(localStorage.getItem(\"sdt-site-lang\")||\"en\"));if(lang===\"it\"||lang===\"en\"||lang===\"nl\")document.documentElement.lang=lang;}catch(e){}})();"}}],["$","script",null,{"type":"application/ld+json","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":[\"TravelAgency\",\"LocalBusiness\"],\"name\":\"Sardinia Discovery Travels\",\"legalName\":\"Sardinia Discovery Travels di Claudio Alias\",\"url\":\"https://sardiniadiscoverytravels.com\",\"email\":\"info@sardiniadiscoverytravels.com\",\"telephone\":\"+39 375 847 4768\",\"vatID\":\"IT03012880906\",\"image\":\"https://sardiniadiscoverytravels.com/og-image.jpg\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"Via Giovanni XXIII 2/a\",\"postalCode\":\"07029\",\"addressLocality\":\"Tempio Pausania\",\"addressRegion\":\"SS\",\"addressCountry\":\"IT\"}}"}}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"(function(){function fit(){document.querySelectorAll('meta[name=\"viewport\"]').forEach(function(meta){if(!/viewport-fit\\s*=/.test(meta.content))meta.content+=\", viewport-fit=cover\";});}fit();document.addEventListener(\"DOMContentLoaded\",fit);new MutationObserver(fit).observe(document.documentElement,{childList:true,subtree:true});})();"}}],["$","link",null,{"rel":"expect","href":"#vt-wipe","blocking":"render"}],["$","script",null,{"dangerouslySetInnerHTML":{"__html":"$2"}}],"$L3","$L4","$L5","$L6","$L7","$L8","$L9","$La","$Lb","$Lc","$Ld","$Le"]}],"$Lf"]}]],"$L10"],"route:/pacchetti/living-better-blue-zone":"$L11","__layoutFlags":{"layout:/":"s"},"__artifactCompatibility":{"schemaVersion":1,"graphVersion":"app-route-graph:897403cec0283604","deploymentVersion":"a2963c1a-06eb-427c-bc3b-3dd7d57c50ef","appElementsSchemaVersion":1,"rscPayloadSchemaVersion":1,"rootBoundaryId":"/","renderEpoch":null},"__renderObservation":{"schemaVersion":1,"output":{"kind":"app-rsc","mountedSlotsFingerprint":null,"renderEpoch":null,"rootBoundaryId":"/","routeId":"route:/pacchetti/living-better-blue-zone"},"completeness":"partial","boundaryOutcome":{"kind":"unknown"},"requestApis":[{"kind":"connection","status":"unknown"},{"kind":"cookies","status":"unknown"},{"kind":"draftMode","status":"unknown"},{"kind":"headers","status":"unknown"},{"kind":"params","status":"observed"},{"kind":"searchParams","status":"unknown"}],"dynamicFetches":[],"cacheTags":["/sardinia-discovery-travels/pacchetti/living-better-blue-zone","_N_T_/layout","_N_T_/pacchetti/[slug]/layout","_N_T_/pacchetti/[slug]/page","_N_T_/pacchetti/layout","_N_T_/pacchetti/living-better-blue-zone"],"pathTags":["/sardinia-discovery-travels/pacchetti/living-better-blue-zone"],"cacheability":"unknown","downgrade":{"target":"freshRender","reasons":[{"code":"CP_DOWNGRADE_CACHEABILITY_UNKNOWN","target":"freshRender"},{"code":"CP_DOWNGRADE_INCOMPLETE_OBSERVATION","completeness":"partial","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"connection","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"cookies","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"draftMode","target":"freshRender"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"headers","target":"freshRender"},{"code":"CP_DOWNGRADE_PUBLIC_REQUEST_API","requestApi":"params","target":"publicVariant"},{"code":"CP_DOWNGRADE_UNKNOWN_REQUEST_API","requestApi":"searchParams","target":"freshRender"}],"fallback":{"kind":"breakerFallback","code":"CP_PRIVATE_DYNAMIC_DOWNGRADE","mode":"renderFresh","scope":"affectedOutput","fields":{"reasonCodes":["CP_DOWNGRADE_CACHEABILITY_UNKNOWN","CP_DOWNGRADE_INCOMPLETE_OBSERVATION","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API","CP_DOWNGRADE_PUBLIC_REQUEST_API","CP_DOWNGRADE_UNKNOWN_REQUEST_API"],"target":"freshRender"}},"isPublicCacheCandidate":false}}}
13:I["8c0f216c4604",[],"Children",1]
14:I["e756c13ab43d",[],"BasketChrome",1]
15:I["2de78b0c6cdc",[],"FloatingActions",1]
16:I["6306e2d9f6f0",[],"BackToTop",1]
17:I["60f387d9e0f4",[],"default",1]
19:I["593f344dc510",[],"GlobalErrorBoundary",1]
1a:I["0b874ad30386",[],"default",1]
1b:I["593f344dc510",[],"ErrorBoundary",1]
1c:I["15c18cfaeeff",[],"LayoutSegmentProvider",1]
1d:I["8c0f216c4604",[],"Slot",1]
1e:I["593f344dc510",[],"NotFoundBoundary",1]
1f:I["fb8df7f31d30",[],"SiteHeader",1]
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
18:Tf7a,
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
          f:["$","body",null,{"className":"__variable_geist_013ydlh __variable_geist_mono_0bm7fsx __variable_playfair_display_0y5gggp __variable_caveat_09o25g0 antialiased","children":[["$","$L13",null,{}],["$","$L14",null,{}],["$","$L15",null,{}],["$","$L16",null,{}],["$","div",null,{"className":"vt-backdrop","aria-hidden":"true"}],["$","div",null,{"className":"vt-wipe","id":"vt-wipe","aria-hidden":"true"}],["$","$L17",null,{"id":"home-about-animations","strategy":"afterInteractive","children":"$18"}]]}]
10:null
11:[[["$","meta",null,{"charSet":"utf-8"}],[["$","title","0",{"children":"Living Better: 8 days in the Sardinian Blue Zone | Sardinia Discovery Travels"}],["$","meta","1",{"name":"description","content":"Eight days between Ogliastra and Barbagia, based first in Villagrande Strisaili and then in Aritzo. Easy walks, meetings with shepherds and village elders, bread, culurgiones, and a longevity researcher, alongside a local hiking and environmental guide. Arrival and departure at Cagliari Elmas Airport, with a private minibus."}],["$","meta","2",{"property":"og:title","content":"Living Better: 8 days in the Sardinian Blue Zone | Sardinia Discovery Travels"}],["$","meta","3",{"property":"og:description","content":"Eight days between Ogliastra and Barbagia, based first in Villagrande Strisaili and then in Aritzo. Easy walks, meetings with shepherds and village elders, bread, culurgiones, and a longevity researcher, alongside a local hiking and environmental guide. Arrival and departure at Cagliari Elmas Airport, with a private minibus."}],["$","meta","4",{"property":"og:url","content":"https://sardiniadiscoverytravels.com/packages/living-better-blue-zone"}],["$","meta","5",{"property":"og:site_name","content":"Sardinia Discovery Travels"}],["$","meta","6",{"property":"og:type","content":"website"}],["$","meta","7",{"property":"og:locale","content":"en_US"}],["$","meta","8",{"property":"og:image","content":"https://sardiniadiscoverytravels.com/og-image.jpg"}],["$","meta","9",{"property":"og:image:width","content":"1200"}],["$","meta","10",{"property":"og:image:height","content":"630"}],["$","meta","11",{"property":"og:image:alt","content":"A motor yacht crossing clear turquoise water off the coast of Sardinia"}],["$","meta","12",{"name":"twitter:card","content":"summary_large_image"}],["$","meta","13",{"name":"twitter:title","content":"Living Better: 8 days in the Sardinian Blue Zone | Sardinia Discovery Travels"}],["$","meta","14",{"name":"twitter:description","content":"Eight days between Ogliastra and Barbagia, based first in Villagrande Strisaili and then in Aritzo. Easy walks, meetings with shepherds and village elders, bread, culurgiones, and a longevity researcher, alongside a local hiking and environmental guide. Arrival and departure at Cagliari Elmas Airport, with a private minibus."}],["$","meta","15",{"name":"twitter:image","content":"https://sardiniadiscoverytravels.com/og-image.jpg"}],["$","link","16",{"rel":"shortcut icon","href":"/sardinia-discovery-travels/favicon.ico"}],["$","link","17",{"rel":"icon","href":"/sardinia-discovery-travels/favicon.ico"}],["$","link","18",{"rel":"icon","href":"/sardinia-discovery-travels/favicon.svg","type":"image/svg+xml"}],["$","link","19",{"rel":"apple-touch-icon","href":"/sardinia-discovery-travels/apple-touch-icon.png"}],["$","link","20",{"rel":"canonical","href":"https://sardiniadiscoverytravels.com/packages/living-better-blue-zone"}]],[["$","meta","0",{"name":"viewport","content":"width=device-width, initial-scale=1"}]]],["$","$L19",null,{"fallback":"$1a","children":["$","$L1b",null,{"fallback":"$1a","children":["$","$L1c",null,{"providerId":"layout:/","segmentMap":{"children":["pacchetti","living-better-blue-zone"]},"children":["$","$L1d",null,{"id":"layout:/","parallelSlots":"$undefined","children":["$","$L1e",null,{"resetKey":"pacchetti","fallback":[[["$","link","css:/_next/static/css/index.CZS6ua6p.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.CZS6ua6p.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.CZS6ua6p.css"}],"$undefined"],[["$","$L1f",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],"$L20"]}]}],"$L21"]}]}]]],"children":"$L22"}]}]}]}]}],null,null]
23:I["432822c11498",[],"SiteFooter",1]
24:I["9276801271d6",[],"AppRouterScrollTarget",1]
25:I["593f344dc510",[],"RedirectBoundary",1]
20:["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"aria-hidden":"true","children":"→"}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"aria-hidden":"true","children":"→"}]}]]}]]}]
21:["$","$L23",null,{}]
22:["$","$L1e",null,{"resetKey":"[\"pacchetti\",\"slug|living-better-blue-zone|d\"]","fallback":[[["$","link","css:/_next/static/css/index.CZS6ua6p.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/index.CZS6ua6p.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/index.CZS6ua6p.css"}],"$undefined"],[["$","$L1f",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"className":"nf-page","children":["$","section",null,{"className":"nf-hero","aria-labelledby":"nf-title","children":[["$","p",null,{"className":"nf-code","children":"Error 404"}],["$","h1",null,{"id":"nf-title","className":"nf-title","children":"We couldn't find this page"}],["$","p",null,{"className":"nf-text","children":"The link may be old or the page has moved. Start again from the home page, or tell us what you are looking for and we will point you the right way."}],["$","div",null,{"className":"nf-actions","children":[["$","a",null,{"className":"button-02 button-02--teal nf-btn","href":"/sardinia-discovery-travels/","children":[["$","span",null,{"className":"inner","children":"Home"}],["$","span",null,{"className":"circle","children":["$","span",null,{"aria-hidden":"true","children":"→"}]}]]}],["$","a",null,{"className":"button-02 nf-btn","href":"/sardinia-discovery-travels/contact","children":[["$","span",null,{"className":"inner","children":"Contact"}],["$","span",null,{"className":"circle","children":["$","span",null,{"aria-hidden":"true","children":"→"}]}]]}]]}]]}]}],["$","$L23",null,{}]]}]}]]],"children":["$","$L24",null,{"children":["$","$L25",null,{"children":[["$","$L1c",null,{"providerId":"page:/pacchetti/living-better-blue-zone","segmentMap":{"children":["__PAGE__"]},"children":["$","$L1d",null,{"id":"page:/pacchetti/living-better-blue-zone"}]}],null]}]}]}]
:HL["/sardinia-discovery-travels/_next/static/css/pacchetti.r8OBCFb3.css","style"     ]
1:[[["$","link","css:/_next/static/css/pacchetti.r8OBCFb3.css",{"rel":"stylesheet","precedence":"vite-rsc/importer-resources","href":"/sardinia-discovery-travels/_next/static/css/pacchetti.r8OBCFb3.css","data-rsc-css-href":"/sardinia-discovery-travels/_next/static/css/pacchetti.r8OBCFb3.css"}],"$undefined"],"$L26"]
27:I["3c891c197c1f",[],"PackageDetail",1]
26:[["$","$L1f",null,{}],["$","div",null,{"id":"smooth-wrapper","children":["$","div",null,{"id":"smooth-content","children":[["$","main",null,{"children":["$","$L27",null,{"pkg":{"example":false,"slug":"living-better-blue-zone","theme":"natura","zone":"interno","days":8,"nights":7,"priceFrom":null,"images":["/sardinia-discovery-travels/images/stock/experiences/barbagia.webp","/sardinia-discovery-travels/images/stock/experiences/trekking.webp","/sardinia-discovery-travels/images/stock/experiences/shepherd.webp","/sardinia-discovery-travels/images/stock/experiences/cooking.webp","/sardinia-discovery-travels/images/stock/experiences/cheese.webp"],"dates":[],"it":{"title":"Vivere meglio: 8 giorni nel cuore della Blue Zone","intro":"Otto giorni tra Ogliastra e Barbagia, con base prima a Villagrande Strisaili e poi ad Aritzo. Camminate facili, incontri con pastori e anziani, pane, culurgiones e un ricercatore sulla longevità, insieme a una guida escursionistica e ambientale locale. Arrivo e partenza dall’aeroporto di Cagliari Elmas, con minibus privato.","notes":["8 giorni / 7 notti","Trasferimenti privati in minibus da e per Cagliari Elmas","Guida locale e ricercatore sulla longevità"],"days":[{"title":"Giorno 1 – Arrivo e boschi di Villagrande","text":"Accoglienza all’aeroporto di Cagliari Elmas e trasferimento privato in Alta Ogliastra, circa 2 ore. Check-in in un hotel 4 stelle con spa, immerso nella foresta di Santa Barbara a Villagrande Strisaili. In serata aperitivo di benvenuto e briefing del ricercatore sui quattro pilastri della Blue Zone, poi cena tradizionale in hotel."},{"title":"Giorno 2 – Sentieri di Santa Barbara e civiltà nuragica","text":"Camminata facile ad anello nei boschi intorno all’hotel, sui sentieri pianeggianti del parco di Santa Barbara, circa 5–6 km e 120 m di dislivello. Nel pomeriggio trasferimento breve, circa 20 minuti, per la visita guidata al complesso nuragico di S’Arcu ’e Is Forros. Cena in hotel e conversazione con il ricercatore."},{"title":"Giorno 3 – Contadini, pastori e culurgiones","text":"Al mattino trasferimento in campagna per incontrare piccoli agricoltori e pastori, visitare un orto e un allevamento, e vedere come si fanno i formaggi di pecora. Nel pomeriggio cooking class in hotel per preparare i culurgiones ogliastrini con gli ingredienti raccolti al mattino."},{"title":"Giorno 4 – Pane pistoccu, assaggi e ritmo lento","text":"Laboratorio di panificazione nei forni antichi dell’hotel, per impastare e cuocere il pane pistoccu, con il ricercatore sul ruolo della fermentazione. Pomeriggio libero nel bosco o in spa. Nel tardo pomeriggio degustazione di prosciutto di Villagrande, formaggi, miele e Cannonau, con un intervento su convivialità e riposo."},{"title":"Giorno 5 – Bosco Seleni e arrivo in Barbagia","text":"Check-out e trasferimento a Lanusei, circa 25 minuti. Camminata facile di circa 2 km sull’Anello Andala Segura nel parco archeologico di Bosco Seleni, tra lecci, tombe dei giganti e nuraghi, con vista sulla costa ogliastrina. Poi trasferimento panoramico ad Aritzo, circa 1 ora e 30 minuti, e check-in in un hotel 4 stelle di montagna con centro benessere. Cena barbaricina in hotel."},{"title":"Giorno 6 – Su Texile e le voci degli anziani di Aritzo","text":"Trasferimento breve al sentiero del monumento naturale di Su Texile: circa 1,5 km a tratta e 100 m di dislivello, tra castagni e noccioli, fino alla base della roccia calcarea. Nel pomeriggio passeggiata nel centro di Aritzo, museo etnografico e neviere, poi un dialogo con gli anziani del paese, moderato dal ricercatore e dalla guida."},{"title":"Giorno 7 – Seulo, vita pastorale e laboratorio finale","text":"Trasferimento a Seulo, circa 35 minuti. Camminata facile lungo un tratto pianeggiante dell’alto Flumendosa, tra sorgenti e flora di fiume, su sentieri comodi. Pranzo conviviale in un ovile o agriturismo della campagna di Seulo, con dimostrazione casearia. Rientro ad Aritzo per il laboratorio finale con il ricercatore, un piano personale da portare a casa, e cena di saluto."},{"title":"Giorno 8 – Colazione lenta e partenza","text":"Colazione in hotel e trasferimento privato in minibus all’aeroporto di Cagliari Elmas, circa 1 ora e 45 minuti."}],"included":["7 notti: 4 in un hotel 4 stelle con spa nella foresta di Villagrande Strisaili, 3 in un hotel 4 stelle di montagna con centro benessere ad Aritzo","Minibus privato per tutta la durata del viaggio","Guida escursionistica e ambientale locale, con un ricercatore sulla longevità","Le camminate, le visite e i laboratori indicati nel programma"],"excluded":["Voli","Pasti non indicati nel programma","Attività extra su richiesta"]},"en":{"title":"Living Better: 8 days in the Sardinian Blue Zone","intro":"Eight days between Ogliastra and Barbagia, based first in Villagrande Strisaili and then in Aritzo. Easy walks, meetings with shepherds and village elders, bread, culurgiones, and a longevity researcher, alongside a local hiking and environmental guide. Arrival and departure at Cagliari Elmas Airport, with a private minibus.","notes":["8 days / 7 nights","Private minibus transfers to and from Cagliari Elmas","Local guide and longevity researcher"],"days":[{"title":"Day 1 – Arrival and the forests of Villagrande","text":"Meet the group at Cagliari Elmas Airport and transfer privately to Alta Ogliastra, about 2 hours. Check in at a 4-star forest hotel with a spa, in the Santa Barbara forest of Villagrande Strisaili. In the evening, a welcome aperitif and a briefing by the researcher on the four pillars of the Blue Zone, then a traditional dinner at the hotel."},{"title":"Day 2 – Santa Barbara trails and Nuragic civilisation","text":"An easy loop walk in the woods around the hotel, on the flat forest tracks of Santa Barbara park, about 5–6 km and 120 m of climbing. In the afternoon, a short transfer of about 20 minutes for a guided visit to the Nuragic complex of S’Arcu ’e Is Forros. Dinner at the hotel and a conversation with the researcher."},{"title":"Day 3 – Farmers, shepherds, and culurgiones","text":"In the morning, a short transfer into the countryside to meet small farmers and shepherds, visit a vegetable garden and a pastoral farm, and see how sheep’s cheese is made. In the afternoon, a cooking class at the hotel to make Ogliastra culurgiones with the morning’s ingredients."},{"title":"Day 4 – Pistoccu bread, tastings, and a slow pace","text":"A bread workshop in the hotel’s old ovens, kneading and baking pane pistoccu, with the researcher on fermentation. Free time in the forest or the spa. In the late afternoon, a tasting of Villagrande ham, cheeses, honey, and Cannonau, with a talk on conviviality and rest."},{"title":"Day 5 – Bosco Seleni and arrival in Barbagia","text":"Check out and transfer to Lanusei, about 25 minutes. An easy walk of about 2 km on the Andala Segura loop in Bosco Seleni archaeological park, among holm oaks, Giants’ Tombs, and nuraghi, with views of the Ogliastra coast. Then a scenic transfer to Aritzo, about 1 hour 30 minutes, and check-in at a 4-star mountain hotel with a wellness centre. Traditional Barbagia dinner at the hotel."},{"title":"Day 6 – Su Texile and the elders of Aritzo","text":"A short transfer to the Su Texile natural monument: about 1.5 km each way and 100 m of climbing, through chestnut and hazel woods to the limestone rock. In the afternoon, a walk in Aritzo, the ethnographic museum and the old snow houses, then a conversation with village elders, moderated by the researcher and the guide."},{"title":"Day 7 – Seulo, pastoral life, and the closing workshop","text":"Transfer to Seulo, about 35 minutes. An easy walk on a flat stretch of the upper Flumendosa, among springs and river plants, on comfortable paths. A shared lunch at a shepherd’s farm in the Seulo countryside, with a cheesemaking demonstration. Return to Aritzo for the final workshop with the researcher, a personal plan to take home, and a farewell dinner."},{"title":"Day 8 – Slow breakfast and departure","text":"Breakfast at the hotel and a private minibus transfer to Cagliari Elmas Airport, about 1 hour 45 minutes."}],"included":["7 nights: 4 in a 4-star forest hotel with spa in Villagrande Strisaili, 3 in a 4-star mountain hotel with wellness centre in Aritzo","Private minibus throughout the trip","A local hiking and environmental guide, with a longevity researcher","The walks, visits, and workshops named in the programme"],"excluded":["Flights","Meals not named in the programme","Extra activities on request"]}}}]}],"$L28"]}]}]]
28:["$","$L23",null,{}]
