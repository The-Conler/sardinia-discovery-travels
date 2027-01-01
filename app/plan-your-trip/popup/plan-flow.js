/* Plan your trip pop-up.
   Engine reused from the CONLER Contatto diretto / Consulenze reference:
   spring() to linear() easings, enter/leave, word titles, ring inputs,
   arrow button, busy spinner, shake errors, footer marks, done screen, WebGL sweep.
   Only the questions, copy and brand marks change. */
(function (global) {
  'use strict';

  const WA = 'https://wa.me/393758474768';
  const MAIL = 'info@sardiniadiscoverytravels.com';

  const ICO = {
    suitcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="7" width="16" height="12" rx="2"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M4 12h16"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M8 3.5V7M16 3.5V7M3.5 10h17"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="m14.8 9.2-1.3 4.3-4.3 1.3 1.3-4.3z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11z"/><circle cx="12" cy="10" r="2.2"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16h16v-3.2L18.2 8H5.8L4 12.8V16z"/><circle cx="7.5" cy="16.5" r="1.4"/><circle cx="16.5" cy="16.5" r="1.4"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 5l8 6.5V20H4z"/><path d="M10 20v-6h4v6"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14z"/><path d="M5 19c3-4 7-7 12-9"/></svg>',
    wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"/><path d="M3 10c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"/></svg>',
    fork: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v8M6 3v5a2 2 0 0 0 4 0V3M8 11v10M16 3v18M16 3c2.2 0 3.5 1.8 3.5 4.2S18 11 16 11"/></svg>',
    people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5S14 16 14.5 19"/><circle cx="17" cy="9" r="2.2"/><path d="M16 14.6c2 .3 3.6 1.6 4.2 4.4"/></svg>',
    person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3"/><path d="M5.5 19c.7-3.2 3-5 6.5-5s5.8 1.8 6.5 5"/></svg>',
    group: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7.6" r="2.5"/><path d="M7.2 18.2c.5-2.6 2.3-4 4.8-4s4.3 1.4 4.8 4"/><circle cx="5.4" cy="9" r="1.8"/><path d="M2.6 17.4c.4-1.8 1.6-2.8 3.2-3"/><circle cx="18.6" cy="9" r="1.8"/><path d="M21.4 17.4c-.4-1.8-1.6-2.8-3.2-3"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19.2S4.8 14.6 4.8 9.6A3.8 3.8 0 0 1 12 7.4a3.8 3.8 0 0 1 7.2 2.2c0 5-7.2 9.6-7.2 9.6z"/></svg>',
    craft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18c4-1 6-4 7-8"/><path d="M14 6.5 18.5 11 11 18.5 6.5 14z"/><path d="m16.2 4.8 3 3"/></svg>',
    landmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19h16M6 19V10l6-4 6 4v9M9 19v-5h6v5"/></svg>',
    mountain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m3 18 6.2-9 3.2 4.4L15.5 9 21 18z"/></svg>',
    guide: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7.5" r="2.6"/><path d="M8 20v-5.2A4 4 0 0 1 12 11a4 4 0 0 1 4 3.8V20"/><path d="M16.5 13.5 19 12"/></svg>',
    bus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="12" rx="2"/><path d="M4 11h16M8 17v2M16 17v2"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/></svg>',
    bike: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="6.5" cy="16" r="3"/><circle cx="17.5" cy="16" r="3"/><path d="M6.5 16 10 8h4l3.5 8M10 8l2.2 8"/></svg>',
    spa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19c-3.2-2.2-5-4.6-5-7.2A5 5 0 0 1 12 7a5 5 0 0 1 5 4.8c0 2.6-1.8 5-5 7.2z"/><path d="M12 7V4.5"/></svg>',
    plane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13.5 21 8l-2.2 3.2L21 14l-7.2-.4L10 19l-1.2-3.4L4 16z"/></svg>',
    ferry: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15h16l-1.6 4H5.6z"/><path d="M7 15V9h10v6M12 9V6"/></svg>',
    return: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8h10l-2.4-2.4M17 16H7l2.4 2.4"/></svg>',
    key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="14" r="3"/><path d="M10.6 12.2 19 4.8M16.2 7.2l2 2"/></svg>',
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18V9h8a4 4 0 0 1 4 4v5M3 14h18v4"/><path d="M7 9V7"/></svg>',
    building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20V6h9v14M14 10h5v10M8 9h3M8 12h3M8 15h3"/></svg>',
    barn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10l8-5 8 5v10"/><path d="M9 20v-6h6v6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v4.2L15 14"/></svg>',
    sunrise: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3M5.2 8.2l1.6 1.6M18.8 8.2l-1.6 1.6M3 16h18"/><path d="M7 16a5 5 0 0 1 10 0"/><path d="M12 16v3"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 4.2A7.8 7.8 0 1 0 19.8 15 6.2 6.2 0 0 1 15.5 4.2z"/></svg>',
    day: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="11" r="3.2"/><path d="M12 4.5v1.6M12 15.9v1.6M5.5 11H3.9M20.1 11h-1.6M7.1 6.1l1.1 1.1M15.8 14.8l1.1 1.1M16.9 6.1l-1.1 1.1M8.2 14.8l-1.1 1.1"/><path d="M4 19.5h16"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.2 4.2 4.2L19 7.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.5-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z"/></svg>',
    whatsapp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
    gmail: '<svg width="22" height="17" viewBox="52 42 88 66" aria-hidden="true"><path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6"/><path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15"/><path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2"/><path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92"/><path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2"/></svg>',
    accessibility: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="4" r="1"/><path d="m18 19 1-7-6 1"/><path d="m5 8 3-3 5.5 3-2.36 3.5"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/></svg>',
    baby: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/></svg>',
    standing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="1"/><path d="m9 20 3-6 3 6"/><path d="m6 8 6 2 6-2"/><path d="M12 10v4"/></svg>',
    paw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/></svg>',
    wheel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 14v5"/><path d="M5.2 9.5h13.6"/><path d="m7.2 16.2 3.2-2.4"/><path d="m16.8 16.2-3.2-2.4"/></svg>',
    hotel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v14"/><path d="M16 10h2a2 2 0 0 1 2 2v8"/><path d="M8 8h2M8 12h2M8 16h2"/><path d="M3 20h18"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2M14 2v2"/><path d="M6 8h10v7a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V8z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M6 21h12"/></svg>',
    utensils: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h0a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>',
    waves: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>',
    parking: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>',
    wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.86a10 10 0 0 1 14 0"/><path d="M8.5 16.43a5 5 0 0 1 7 0"/></svg>',
    palm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"/><path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"/><path d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35Z"/><path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-12"/></svg>',
    ban: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/></svg>',
    wine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M8 22h8"/><path d="M12 15v7"/><path d="M7 3h10l-1 7a4 4 0 0 1-8 0z"/></svg>',
    chef: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13.5V20h12v-6.5"/><path d="M6 13.5a4 4 0 0 1-.5-7.9A4.5 4.5 0 0 1 12 3a4.5 4.5 0 0 1 6.5 2.6 4 4 0 0 1-.5 7.9"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h16v10H4z"/><path d="M3 10 5 4h14l2 6"/><path d="M9 20v-6h6v6"/></svg>',
    cheese: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14 14 4l6 4v10H4z"/><circle cx="10" cy="14" r="1"/><circle cx="15" cy="12" r="1"/></svg>',
    droplet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.2 6 10.2A6 6 0 0 1 6 13.2C6 9.2 12 3 12 3z"/></svg>',
    grape: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3"/><path d="M9 5c1.2-1.4 4.8-1.4 6 0"/><circle cx="9" cy="10" r="2"/><circle cx="15" cy="10" r="2"/><circle cx="12" cy="13.5" r="2"/><circle cx="8.5" cy="16.5" r="2"/><circle cx="15.5" cy="16.5" r="2"/><circle cx="12" cy="19.5" r="2"/></svg>',
    beef: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M16.4 4.6A8 8 0 0 0 5 16.2L7.8 19a2.1 2.1 0 0 0 3 0l8.4-8.4a4 4 0 0 0-2.8-6z"/><circle cx="10" cy="12" r="1.4"/></svg>',
    wheat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V8"/><path d="M12 8c-2-3-2-5 0-6 2 1 2 3 0 6z"/><path d="M12 12c-3-1-5-3-5-5 3 0 5 2 5 5z"/><path d="M12 12c3-1 5-3 5-5-3 0-5 2-5 5z"/><path d="M12 16c-3-1-5-3-5-5 3 0 5 2 5 5z"/><path d="M12 16c3-1 5-3 5-5-3 0-5 2-5 5z"/></svg>',
    honey: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 20 7.5v9L12 21 4 16.5v-9z"/><path d="M12 8v8M8.5 10.5 12 12.5l3.5-2"/></svg>',
    package: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5 12 4l9 4.5v9L12 22 3 17.5z"/><path d="M12 22V12.5"/><path d="m3 8.5 9 4 9-4"/></svg>',
    apple: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7c-3.5 0-6 2.6-6 6.2C6 17.2 8.4 21 12 21s6-3.8 6-7.8C18 9.6 15.5 7 12 7z"/><path d="M12 7c0-2 1-3.5 3-4"/></svg>',
    circleX: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/></svg>',
  };
  const SHOW_EVENTS = false; // Restore the Top Events question by setting this to true.
  const OPTION_ICON = {
    holiday: 'suitcase', break: 'calendar', experience: 'compass',
    fixed: 'calendar', flex: 'clock', idea: 'compass',
    d12: 'clock', d35: 'calendar', w1: 'calendar',
    solo: 'person', couple: 'heart', family: 'home', friends: 'people', company: 'building',
    acc_mobility: 'accessibility', acc_families: 'baby', acc_seniors: 'standing', acc_pets: 'paw',
    hs_breakfast: 'coffee', hs_restaurant: 'utensils', hs_pool: 'waves', hs_parking: 'parking', hs_spa: 'spa', hs_access: 'accessibility', hs_pets: 'paw', hs_wifi: 'wifi',
    sv_olb: 'plane', sv_aho: 'plane', sv_cag: 'plane', sv_ports: 'ferry', here: 'pin',
    trasferimento_singolo: 'car', andata_ritorno: 'return', noleggio_conducente: 'guide', rent_a_car: 'key',
    st_hotel: 'hotel', st_resort: 'palm', st_guesthouse: 'home', st_bb: 'bed', st_agriturismo: 'barn', st_casavacanze: 'key', none: 'ban',
    artigianato: 'craft', enogastronomia: 'fork', cultura: 'landmark', natura: 'mountain', mare: 'wave', guide: 'guide', trasporti: 'bus', sport: 'bike', benessere: 'spa',
    degustazione: 'wine', cooking_class: 'chef', visita_produttore: 'store', pranzo_cena: 'utensils', esperienza_culinaria: 'fork', vino: 'wine', formaggi: 'cheese', olio: 'droplet', mirto: 'grape', salumi_carni: 'beef', panificazione: 'wheat', miele: 'honey', prodotti_tipici: 'package', altri_alimentari: 'apple',
    north: 'pin', south: 'pin', east: 'pin', west: 'pin', central: 'mountain',
  };

  const COPY = {
    en: {
      groups: ['Trip', 'People', 'Stay', 'Experiences', 'Contact', 'Done'],
      back: 'Back', next: 'Next', close: 'Close', skip: 'Skip', cont: 'Continue',
      kindTitle: 'What are you planning?',
      kindSub: 'Choose the kind of trip you have in mind.',
      kindNote: 'We will tailor the next questions to your choice.',
      kindHoliday: 'Full holiday', kindHolidayText: 'A trip of several days to experience the whole of Sardinia.',
      kindBreak: 'Weekend / 2-3 days', kindBreakText: 'A short escape to discover the best of the island.',
      kindOne: 'A single experience', kindOneText: 'A tailored activity or experience, within a day.',
      tagDays: 'Several days', tagBreak: '2-3 days', tagDay: 'Same day',
      basketFrom: 'From your trip selection',
      flexTitle: 'How fixed are your dates?',
      flexFixed: 'Fixed dates', flexFixedText: 'I already have a precise date.',
      flexFlex: 'Flexible dates', flexFlexText: 'I can move it earlier or later.',
      flexIdea: 'Just an idea', flexIdeaText: 'I am still considering the period.',
      rangeTitle: 'Which dates for the trip?',
      preferredTitle: 'Which date do you prefer?',
      monthTitle: 'Which months could work?',
      windowTitle: 'How far can the dates move?',
      prevMonth: 'Previous month', nextMonth: 'Next month',
      prevYear: 'Previous year', nextYear: 'Next year',
      fromLabel: 'From', toLabel: 'To', dateLabel: 'Date', monthLabel: 'Month',
      durationLabel: 'Duration', chooseDates: 'Choose your dates', chooseDate: 'Choose a date', chooseMonth: 'Choose a month',
      dateNote: 'We will use this to suggest an experience that suits your preferred period.',
      adultsTitle: 'How many adults?',
      childrenTitle: 'How many children?',
      adultsHint: 'From 1 to 40',
      childrenHint: 'From 0 to 12',
      olderHint: 'From 0 to 20',
      agesTitle: 'How old is each child?',
      agePick: 'Select age',
      childN: (n) => 'Child ' + n,
      olderTitle: 'Any older guests?',
      olderSub: 'You can skip this if it does not apply.',
      groupTitle: 'Who is travelling?',
      accessTitle: 'Any travel needs?',
      accessSub: 'Choose any that apply, or skip.',
      pointTitle: 'Where do you arrive?',
      transferTitle: 'Do you need a transfer?',
      transferOne: 'A single transfer from your arrival point to your accommodation.',
      transferReturn: 'A transfer to your accommodation and back to the airport or port.',
      transferDriver: 'A private driver at your disposal for flexible travel around the island.',
      transferCar: 'Rent a car and explore the island at your own pace.',
      chTripTitle: 'One way, or return?',
      chPickTitle: 'Where should the driver meet you?',
      chDateTitle: 'Pickup date?',
      chTimeTitle: 'Pickup time?',
      chRetDateTitle: 'Return date?',
      chRetTimeTitle: 'Return time?',
      chFromTitle: 'Pickup location?',
      chToTitle: 'Drop-off location?',
      chAirportPh: 'Select airport or ferry port',
      chHotelPh: 'Search your hotel or resort',
      chAddressPh: 'Search any address in Sardinia',
      chPeopleTitle: 'Who is riding with the driver?',
      chAdults: 'Adults', chChildren: 'Children',
      chExtrasTitle: 'Any seats or a bike box?',
      chExtrasSub: 'Leave a count at zero if you do not need it.',
      seatInfant: 'Child seat (0-1 yr)', seatToddler: 'Child seat (3+ yr)', booster: 'Booster seat', bike: 'Bike box',
      stayTitle: 'Where would you like to stay?',
      roomsTitle: 'How many rooms?',
      wishesTitle: 'What should the stay include?',
      catsTitle: 'What would you like to do?',
      catsSub: 'Choose every interest that fits. You can also continue with the Blue Zone.',
      specsTitle: (name) => 'Which ' + name.toLowerCase() + ' experiences?',
      eventsTitle: 'Any Top Events in mind?',
      eventsSub: 'Optional. Skip if none.',
      blueTitle: 'Include the Blue Zone?',
      blueYes: 'Yes, include it', blueNo: 'Not this time',
      areasTitle: 'Which areas of Sardinia?',
      placesTitle: 'Places already in mind?',
      placesPh: 'Towns, beaches, or sites',
      modeTitle: 'Private or shared?',
      modePrivate: 'An experience just for you and your group.',
      modeShared: 'Share the experience with other travellers, in small groups.',
      modeBoth: 'Consider both private and shared options.',
      timeTitle: 'When do you prefer to be out?',
      timeMorning: 'The first part of the day.',
      timeAfternoon: 'After midday.',
      timeEvening: 'The later part of the day.',
      timeFull: 'From morning to evening.',
      levelTitle: 'What physical level?',
      levelEasy: 'Little physical effort.',
      levelMedium: 'Some physical effort.',
      levelHard: 'A demanding effort.',
      langsTitle: 'Which guide languages?',
      paceTitle: 'What pace for the days?',
      paceRelaxed: 'A quiet rhythm.',
      paceBalanced: 'A middle rhythm.',
      paceFull: 'A full rhythm.',
      dietsTitle: 'Any dietary needs?',
      allergiesTitle: 'Any food allergies?',
      allergiesPh: 'Write them here, or say none',
      cuisineTitle: 'Which cuisine?',
      budgetTitle: 'What is the total budget?',
      budgetSub: 'Total for the whole trip, in euro.',
      budgetSlider: 'Use slider', budgetType: 'Type an amount',
      budgetUnknown: 'I am not sure yet',
      includesTitle: 'What should the budget include?',
      occasionTitle: 'Is there an occasion?',
      notesTitle: 'Anything else we should know?',
      notesPh: 'Wishes, constraints, or ideas',
      nameTitle: 'What is your name?',
      namePh: 'Your name',
      emailTitle: 'And your email?',
      emailPh: 'you@email.com',
      phoneTitle: 'A phone or WhatsApp number?',
      phonePh: '+39 333 123 4567',
      countryTitle: 'Which country are you in?',
      countryPh: 'Country',
      channelTitle: 'How should we reply?',
      languageTitle: 'Which language should we use?',
      privacyHead: 'One last step.',
      privacyConsent: 'I have read the <a class="cz-privacy-link" href="/privacy-policy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and agree to the processing of my personal data to answer this request (EU Reg. 2016/679)',
      doneTitle: 'Thank you. We have your trip request.',
      doneSub: 'We will read it and come back with a proposal. You can also write to us now.',
      wa: 'WhatsApp', emailBtn: 'Email', pdf: 'Summary PDF',
      reopen: 'Plan your trip',
      need: 'Complete this step to continue.',
      needEmail: 'This email does not look complete.',
      needPhone: 'This number does not look complete.',
      needDate: 'Add a date to continue.',
      needOrder: 'The departure date is before the arrival date.',
      pageTitle: 'Plan your trip',
      pageSub: 'Tell us the dates, the group and what you want to do in Sardinia.',
    },
    it: {
      groups: ['Viaggio', 'Gruppo', 'Soggiorno', 'Esperienze', 'Contatti', 'Fatto'],
      back: 'Indietro', next: 'Avanti', close: 'Chiudi', skip: 'Salta', cont: 'Continua',
      kindTitle: 'Cosa stai organizzando?',
      kindSub: 'Scegli la tipologia di viaggio che hai in mente.',
      kindNote: 'Personalizzeremo le prossime domande in base alla tua scelta.',
      kindHoliday: 'Vacanza completa', kindHolidayText: 'Un viaggio di più giorni per vivere la Sardegna a tutto tondo.',
      kindBreak: 'Weekend / 2-3 giorni', kindBreakText: 'Una breve fuga per scoprire il meglio dell\'isola.',
      kindOne: 'Una singola esperienza', kindOneText: 'Un\'attività o un\'esperienza su misura, in giornata.',
      tagDays: 'Più giorni', tagBreak: '2-3 giorni', tagDay: 'In giornata',
      basketFrom: 'Dalla tua selezione',
      flexTitle: 'Quanto sono fisse le date?',
      flexFixed: 'Date fisse', flexFixedText: 'Ho già una data precisa.',
      flexFlex: 'Date flessibili', flexFlexText: 'Posso anticipare o posticipare.',
      flexIdea: 'Solo un\'idea', flexIdeaText: 'Sto ancora valutando il periodo.',
      rangeTitle: 'Quali date per il viaggio?',
      preferredTitle: 'Quale data preferisci?',
      monthTitle: 'Quali mesi possono andare bene?',
      windowTitle: 'Di quanto possono spostarsi le date?',
      prevMonth: 'Mese precedente', nextMonth: 'Mese successivo',
      prevYear: 'Anno precedente', nextYear: 'Anno successivo',
      fromLabel: 'Da', toLabel: 'A', dateLabel: 'Data', monthLabel: 'Mese',
      durationLabel: 'Durata', chooseDates: 'Scegli le date', chooseDate: 'Scegli una data', chooseMonth: 'Scegli un mese',
      dateNote: 'Useremo questo periodo per proporti un\'esperienza adatta.',
      adultsTitle: 'Quanti adulti?',
      childrenTitle: 'Quanti bambini?',
      adultsHint: 'Da 1 a 40',
      childrenHint: 'Da 0 a 12',
      olderHint: 'Da 0 a 20',
      agesTitle: 'Quanti anni ha ogni bambino?',
      agePick: 'Seleziona l\'età',
      childN: (n) => 'Bambino ' + n,
      olderTitle: 'Ci sono ospiti anziani?',
      olderSub: 'Puoi saltare se non serve.',
      groupTitle: 'Chi viaggia?',
      accessTitle: 'Ci sono esigenze di viaggio?',
      accessSub: 'Scegli quelle che servono, oppure salta.',
      pointTitle: 'Dove arrivi?',
      transferTitle: 'Ti serve un transfer?',
      transferOne: 'Un solo trasferimento dal punto di arrivo all alloggio.',
      transferReturn: 'Un trasferimento all alloggio e ritorno in aeroporto o porto.',
      transferDriver: 'Un autista privato a disposizione per muoversi sull\'isola.',
      transferCar: 'Noleggia un\'auto per esplorare l\'isola in autonomia.',
      chTripTitle: 'Solo andata, o andata e ritorno?',
      chPickTitle: 'Dove deve incontrarti l autista?',
      chDateTitle: 'Data del pickup?',
      chTimeTitle: 'Ora del pickup?',
      chRetDateTitle: 'Data del ritorno?',
      chRetTimeTitle: 'Ora del ritorno?',
      chFromTitle: 'Luogo di pickup?',
      chToTitle: 'Luogo di destinazione?',
      chAirportPh: 'Seleziona aeroporto o porto traghetti',
      chHotelPh: 'Cerca il tuo hotel o resort',
      chAddressPh: 'Cerca un indirizzo in Sardegna',
      chPeopleTitle: 'Chi viaggia con l autista?',
      chAdults: 'Adulti', chChildren: 'Bambini',
      chExtrasTitle: 'Servono seggiolini o un box bici?',
      chExtrasSub: 'Lascia a zero ciò che non serve.',
      seatInfant: 'Seggiolino (0-1 anno)', seatToddler: 'Seggiolino (3+ anni)', booster: 'Rialzo', bike: 'Box per bici',
      stayTitle: 'Dove vorresti soggiornare?',
      roomsTitle: 'Quante camere?',
      wishesTitle: 'Cosa deve includere il soggiorno?',
      catsTitle: 'Cosa vorresti fare?',
      catsSub: 'Scegli tutti gli interessi che ti riguardano. Puoi anche proseguire con la Blue Zone.',
      specsTitle: (name) => 'Quali esperienze di ' + name.toLowerCase() + '?',
      eventsTitle: 'Hai in mente qualche Top Evento?',
      eventsSub: 'Facoltativo. Salta se non ce ne sono.',
      blueTitle: 'Includere la Blue Zone?',
      blueYes: 'Sì, includila', blueNo: 'Non questa volta',
      areasTitle: 'Quali zone della Sardegna?',
      placesTitle: 'Hai già dei luoghi in mente?',
      placesPh: 'Paesi, spiagge o siti',
      modeTitle: 'Privata o condivisa?',
      modePrivate: 'Un\'esperienza esclusiva, solo per te e il tuo gruppo.',
      modeShared: 'Condividi l\'esperienza con altri viaggiatori, in piccoli gruppi.',
      modeBoth: 'Valuta sia opzioni private che condivise.',
      timeTitle: 'Quando preferisci uscire?',
      timeMorning: 'La prima parte della giornata.',
      timeAfternoon: 'Dopo mezzogiorno.',
      timeEvening: 'Verso sera.',
      timeFull: 'Dalla mattina alla sera.',
      levelTitle: 'Quale livello fisico?',
      levelEasy: 'Poco sforzo fisico.',
      levelMedium: 'Un certo sforzo fisico.',
      levelHard: 'Uno sforzo impegnativo.',
      langsTitle: 'In quali lingue può accompagnarti la guida?',
      paceTitle: 'Che ritmo per le giornate?',
      paceRelaxed: 'Un ritmo tranquillo.',
      paceBalanced: 'Un ritmo medio.',
      paceFull: 'Un ritmo intenso.',
      dietsTitle: 'Ci sono esigenze alimentari?',
      allergiesTitle: 'Ci sono allergie alimentari?',
      allergiesPh: 'Scrivile qui, oppure indica che non ce ne sono',
      cuisineTitle: 'Quale cucina?',
      budgetTitle: 'Qual è il budget totale?',
      budgetSub: 'Totale per l intero viaggio, in euro.',
      budgetSlider: 'Usa il cursore', budgetType: 'Scrivi un importo',
      budgetUnknown: 'Non lo so ancora',
      includesTitle: 'Cosa deve comprendere il budget?',
      occasionTitle: 'C\'è un\'occasione?',
      notesTitle: 'C\'è altro che dovremmo sapere?',
      notesPh: 'Desideri, vincoli o idee',
      nameTitle: 'Come ti chiami?',
      namePh: 'Il tuo nome',
      emailTitle: 'E la tua email?',
      emailPh: 'tu@email.it',
      phoneTitle: 'Un numero di telefono o WhatsApp?',
      phonePh: '+39 333 123 4567',
      countryTitle: 'In quale paese ti trovi?',
      countryPh: 'Paese',
      channelTitle: 'Come preferisci che ti rispondiamo?',
      languageTitle: 'In quale lingua dobbiamo scriverti?',
      privacyHead: 'Un ultimo passo.',
      privacyConsent: 'Ho letto la <a class="cz-privacy-link" href="/privacy-policy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a> e acconsento al trattamento dei miei dati personali per rispondere a questa richiesta (Reg. UE 2016/679)',
      doneTitle: 'Grazie. Abbiamo la tua richiesta di viaggio.',
      doneSub: 'La leggiamo e ti rispondiamo con una proposta. Puoi anche scriverci subito.',
      wa: 'WhatsApp', emailBtn: 'Email', pdf: 'PDF riepilogo',
      reopen: 'Pianifica il viaggio',
      need: 'Completa questo passaggio per continuare.',
      needEmail: 'Questo indirizzo non sembra completo.',
      needPhone: 'Questo numero non sembra completo.',
      needDate: 'Aggiungi una data per continuare.',
      needOrder: 'La partenza è prima dell\'arrivo.',
      pageTitle: 'Pianifica il viaggio',
      pageSub: 'Raccontaci le date, il gruppo e cosa vuoi fare in Sardegna.',
    },
  };

  function emptyPlan() {
    return {
      kind: '', arrival: '', departure: '', preferred: '', month: '', flex: '', flexWindow: '', nights: '',
      adults: 2, children: 0, childAges: [], older: 0, group: '', access: [],
      arrivalPoint: '', transfer: '',
      chauffeurTrip: '', chauffeurPickup: '', chauffeurDate: '', chauffeurTime: '12:00',
      chauffeurReturnDate: '', chauffeurReturnTime: '12:00', chauffeurFrom: '', chauffeurTo: '',
      chauffeurAdults: 2, chauffeurChildren: 0, chauffeurSeatInfant: 0, chauffeurSeatToddler: 0, chauffeurBooster: 0, chauffeurBike: 0,
      stay: '', rooms: '', wishes: [],
      diets: [], allergies: '', cuisine: [],
      categories: [], specs: [], events: [], blueZone: false, areas: [], places: '',
      mode: '', bands: [], level: '', langs: [], pace: '',
      budgetScope: '', budget: '1500', includes: [], occasion: '', notes: '',
      packageSlug: '',
      name: '', email: '', phone: '', country: '', channel: '', language: '', privacy: false,
    };
  }

  function mount(opts) {
    const root = document.querySelector('[data-plan-modal]');
    if (!root) return global.SDTPlanFlow;
    if (root.dataset.ready && global.SDTPlanFlow) return global.SDTPlanFlow;
    root.dataset.ready = '1';
    const lang = opts.lang === 'it' ? 'it' : 'en';
    const t = COPY[lang];
    const data = opts.data;
    const $ = (s, el = root) => el.querySelector(s);
    const dialog = $('[data-wl-dialog]'), popup = $('[data-wl-popup]'), body = $('[data-wl-body]'), foot = $('[data-wl-foot]');
    const back = $('[data-wl-back]'), forward = $('[data-wl-forward]');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const timers = new Set(), later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); f(); }, ms); timers.add(id); return id; };
    const delay = 350;
    const DRAFT_KEY = 'sdt-plan-draft';
    let plan = Object.assign(emptyPlan(), opts.seed || {});
    if (!plan.language) plan.language = lang;
    function saveDraft() {
      try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ plan: plan, step: current() ? current().id : '' })); } catch (e) { /* ignore quota */ }
    }
    let index = 0, busy = false, screen = null, reachedId = null, closing = 0, sentSummary = '';

    function spring(stiffness, damping) {
      let x = 0, v = 0, time = 0, still = 0; const pts = [0], dt = 1 / 600;
      while (still < 30 && time < 3) {
        for (let i = 0; i < 10; i++) { v += (-stiffness * (x - 1) - damping * v) * dt; x += v * dt; time += dt; }
        pts.push(+x.toFixed(4));
        still = Math.abs(x - 1) < .002 && Math.abs(v) < .03 ? still + 1 : 0;
      }
      pts.push(1);
      const easing = 'linear(' + pts.join(',') + ')';
      return { duration: time * 1000, easing: CSS.supports('animation-timing-function', easing) ? easing : 'ease-out' };
    }
    const SPRING = spring(150, 19), SETTLE = spring(150, 25), LAYOUT = spring(260, 30), PRESS = spring(210, 22);
    let easeSpring = 'linear(0,-.021 7%,-.036 13%,-.042 20%,-.031 27%,.02 33%,.13 39%,.3 45%,.51 51%,.71 57%,.86 63%,.96 69%,1.021 74%,1.042 79%,1.034 85%,1.015 92%,1)';
    if (!CSS.supports('animation-timing-function', easeSpring)) easeSpring = 'ease-out';
    root.style.setProperty('--wl-layout-time', LAYOUT.duration + 'ms');
    root.style.setProperty('--wl-layout-ease', LAYOUT.easing);
    const anim = (el, frames, o) => reduced.matches ? null : el.animate(frames, { fill: 'backwards', ...o });
    function enter(el, { wait = 0, y = 16, blur = 8, move = SPRING } = {}) {
      const d = wait * 1000, soft = { duration: 1000, easing: easeSpring, delay: d };
      anim(el, { translate: ['0 ' + y + 'px', '0 0'] }, { ...move, delay: d });
      anim(el, { opacity: [0, 1] }, soft);
      anim(el, { filter: ['blur(' + blur + 'px)', 'blur(0px)'] }, soft);
    }
    function leave(el) {
      el.style.pointerEvents = 'none'; el.inert = true;
      if (reduced.matches) return el.remove();
      anim(el, { translate: ['0 0', '0 -16px'] }, { ...spring(260, 30), fill: 'forwards' });
      anim(el, { opacity: [1, 0] }, { duration: 200, easing: 'ease-out', fill: 'forwards' });
      anim(el, { filter: ['blur(0px)', 'blur(8px)'] }, { duration: 300, easing: 'ease-out', fill: 'forwards' });
      later(() => el.remove(), 320);
    }
    const make = html => { const tpl = document.createElement('template'); tpl.innerHTML = html.trim(); return tpl.content.firstChild; };
    const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const hasEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim());
    const labelOf = (list, id) => { const item = list.find(x => x.id === id); return item ? item[lang] : id; };
    const optsOf = (list, icon) => list.map(x => ({ value: x.id, label: x[lang], icon: OPTION_ICON[x.id] || icon || '' }));

    function needsLevel() {
      return plan.categories.includes('natura') || plan.categories.includes('sport') || plan.specs.includes('snorkeling') || plan.specs.includes('guida_gae');
    }
    function holiday() { return plan.kind !== 'experience'; }
    const CHAUFFEUR_AIRPORTS = [
      'Olbia Costa Smeralda Airport (OLB)',
      'Alghero-Fertilia Airport (AHO)',
      'Cagliari Elmas Airport (CAG)',
      'Olbia Isola Bianca (ferry port)',
      'Golfo Aranci (ferry port)',
      'Porto Torres (ferry port)',
      'Cagliari (ferry port)',
      'Santa Teresa Gallura (ferry port)',
      'Arbatax / Tortolì (ferry port)',
    ];
    const ARRIVAL_CODE = { sv_olb: 'OLB', sv_aho: 'AHO', sv_cag: 'CAG' };
    const MODE_PHOTO = {
      privata: '/images/stock/experiences/trekking.webp',
      condivisa: '/images/stock/experiences/kayak.webp',
      entrambe: '/locations/castelsardo.webp',
    };
    function isoDay(d) {
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
    function parseDay(value) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return null;
      const p = value.split('-').map(Number);
      return new Date(p[0], p[1] - 1, p[2]);
    }
    function nightsBetween(start, end) {
      const a = parseDay(start), b = parseDay(end);
      if (!a || !b) return '';
      const diff = Math.round((b.getTime() - a.getTime()) / 86400000);
      return diff >= 0 ? String(diff) : '';
    }
    function stayLength(nights) {
      const n = Number(nights);
      if (!Number.isFinite(n) || n <= 0) return lang === 'it' ? '1 giorno' : '1 day';
      const days = n + 1;
      if (lang === 'it') return n + (n === 1 ? ' notte' : ' notti') + ' · ' + days + (days === 1 ? ' giorno' : ' giorni');
      return n + (n === 1 ? ' night' : ' nights') + ' · ' + days + (days === 1 ? ' day' : ' days');
    }
    function formatMonths(value) {
      return String(value || '').split(',').map(part => part.trim()).filter(part => /^\d{4}-\d{2}$/.test(part)).map(part => {
        const p = part.split('-').map(Number);
        return new Intl.DateTimeFormat(lang === 'it' ? 'it-IT' : 'en-GB', { month: 'long', year: 'numeric' }).format(new Date(p[0], p[1] - 1, 1));
      }).join(', ');
    }
    function groupOk(id) {
      const total = plan.adults + plan.children + plan.older;
      if (id === 'solo') return total === 1;
      if (id === 'couple') return plan.adults === 2 && plan.children === 0 && plan.older === 0;
      return total >= 2;
    }
    function suggestGroup() {
      const total = plan.adults + plan.children + plan.older;
      if (plan.group && groupOk(plan.group) && !(plan.children > 0 && (plan.group === 'solo' || plan.group === 'couple'))) return plan.group;
      if (total === 1) return 'solo';
      if (plan.adults === 2 && plan.children === 0 && plan.older === 0) return 'couple';
      if (plan.children > 0 && total >= 2) return 'family';
      return groupOk(plan.group) ? plan.group : '';
    }
    function hasInterest() {
      return plan.categories.length > 0 || plan.blueZone || (SHOW_EVENTS && plan.events.length > 0);
    }

    function buildSteps() {
      const S = [];
      const add = s => S.push(s);
      const kindBits = [t.kindSub, t.kindNote, opts.packageTitle || ''].filter(Boolean).join(' ');
      add({ id: 'kind', kind: 'single', group: 0, key: 'kind', layout: 'rows', cols: 1, title: t.kindTitle, sub: kindBits, options: () => [
        { value: 'holiday', label: t.kindHoliday, small: t.kindHolidayText, tag: t.tagDays, icon: 'suitcase' },
        { value: 'break', label: t.kindBreak, small: t.kindBreakText, tag: t.tagBreak, icon: 'calendar' },
        { value: 'experience', label: t.kindOne, small: t.kindOneText, tag: t.tagDay, icon: 'compass' },
      ] });
      add({ id: 'flex', kind: 'single', group: 0, key: 'flex', layout: 'rows', title: t.flexTitle, options: () => [
        { value: 'fixed', label: t.flexFixed, small: t.flexFixedText, icon: 'calendar' },
        { value: 'flex', label: t.flexFlex, small: t.flexFlexText, icon: 'calendar' },
        { value: 'idea', label: t.flexIdea, small: t.flexIdeaText, icon: 'compass' },
      ] });
      if (plan.flex === 'fixed' && holiday()) {
        add({ id: 'dates', kind: 'calendar', group: 0, mode: 'range', title: t.rangeTitle, sub: t.dateNote });
      } else if (plan.flex === 'fixed' || plan.flex === 'flex') {
        add({ id: 'preferred', kind: 'calendar', group: 0, mode: 'single', title: t.preferredTitle, sub: t.dateNote });
      }
      if (plan.flex === 'flex') {
        add({ id: 'flexWindow', kind: 'single', group: 0, key: 'flexWindow', layout: 'pills', title: t.windowTitle, options: () => optsOf(data.FLEX_SPAN) });
      }
      if (plan.flex === 'idea') {
        add({ id: 'month', kind: 'months', group: 0, title: t.monthTitle, sub: t.dateNote });
      }
      add({ id: 'adults', kind: 'chips', group: 1, key: 'adults', min: 1, max: 40, title: t.adultsTitle, hint: t.adultsHint });
      add({ id: 'children', kind: 'chips', group: 1, key: 'children', min: 0, max: 12, title: t.childrenTitle, hint: t.childrenHint });
      if (plan.children > 0) add({ id: 'ages', kind: 'fields', group: 1, title: t.agesTitle, fields: Array.from({ length: plan.children }, (_, i) => ({ key: 'age' + i, label: t.childN(i + 1), validate: v => String(v).trim() ? null : t.need })) });
      add({ id: 'older', kind: 'chips', group: 1, key: 'older', min: 0, max: 20, title: t.olderTitle, sub: t.olderSub, hint: t.olderHint, optional: true });
      add({ id: 'group', kind: 'single', group: 1, key: 'group', layout: 'pills', title: t.groupTitle, options: () => data.GROUPS.map(x => ({ value: x.id, label: x[lang], icon: OPTION_ICON[x.id] || 'people', disabled: !groupOk(x.id) })) });
      add({ id: 'access', kind: 'multi', group: 1, key: 'access', layout: 'cards', optional: true, title: t.accessTitle, sub: t.accessSub, options: () => optsOf(data.ACCESS) });
      if (holiday()) {
        add({ id: 'arrivalPoint', kind: 'single', group: 2, key: 'arrivalPoint', layout: 'rows', title: t.pointTitle, options: () => data.ARRIVALS.map(x => {
          const code = ARRIVAL_CODE[x.id] || '';
          const city = code ? (lang === 'it' ? x.it.replace(/^Aeroporto di /, '') : x.en.replace(/ airport$/, '')) : x[lang];
          return { value: x.id, label: city, small: code ? ((lang === 'it' ? 'Aeroporto' : 'Airport') + ' · ' + code) : '', icon: OPTION_ICON[x.id] || 'pin' };
        }) });
        add({ id: 'transfer', kind: 'single', group: 2, key: 'transfer', layout: 'rows', title: t.transferTitle, options: () => [
          { value: 'trasferimento_singolo', label: labelOf(data.TRANSFERS, 'trasferimento_singolo'), small: t.transferOne, icon: 'car' },
          { value: 'andata_ritorno', label: labelOf(data.TRANSFERS, 'andata_ritorno'), small: t.transferReturn, icon: 'swap' },
          { value: 'noleggio_conducente', label: labelOf(data.TRANSFERS, 'noleggio_conducente'), small: t.transferDriver, icon: 'wheel' },
          { value: 'rent_a_car', label: labelOf(data.TRANSFERS, 'rent_a_car'), small: t.transferCar, icon: 'key' },
        ] });
        if (plan.transfer === 'noleggio_conducente') {
          add({ id: 'chauffeurTrip', kind: 'single', group: 2, key: 'chauffeurTrip', layout: 'rows', title: t.chTripTitle, options: () => [
            { value: 'oneway', label: lang === 'it' ? 'Solo andata' : 'One way', icon: 'car' },
            { value: 'return', label: lang === 'it' ? 'Andata e ritorno' : 'Return', icon: 'swap' },
          ] });
          add({ id: 'chauffeurPickup', kind: 'single', group: 2, key: 'chauffeurPickup', layout: 'rows', title: t.chPickTitle, options: () => [
            { value: 'airport', label: lang === 'it' ? 'Aeroporto' : 'Airport', icon: 'plane' },
            { value: 'hotel', label: 'Hotel', icon: 'hotel' },
            { value: 'other', label: lang === 'it' ? 'Altro' : 'Other', icon: 'pin' },
          ] });
          add({ id: 'chauffeurDate', kind: 'calendar', group: 2, mode: 'single', field: 'chauffeurDate', title: t.chDateTitle });
          add({ id: 'chauffeurTime', kind: 'text', group: 2, field: 'chauffeurTime', type: 'time', pill: true, title: t.chTimeTitle, validate: v => v ? null : t.need });
          if (plan.chauffeurTrip === 'return') {
            add({ id: 'chauffeurReturnDate', kind: 'calendar', group: 2, mode: 'single', field: 'chauffeurReturnDate', title: t.chRetDateTitle });
            add({ id: 'chauffeurReturnTime', kind: 'text', group: 2, field: 'chauffeurReturnTime', type: 'time', pill: true, title: t.chRetTimeTitle, validate: v => v ? null : t.need });
          }
          if (plan.chauffeurPickup === 'airport') {
            add({ id: 'chauffeurFrom', kind: 'select', group: 2, field: 'chauffeurFrom', pill: true, title: t.chFromTitle, placeholder: t.chAirportPh, choices: CHAUFFEUR_AIRPORTS });
          } else {
            add({ id: 'chauffeurFrom', kind: 'text', group: 2, field: 'chauffeurFrom', pill: true, title: t.chFromTitle, placeholder: plan.chauffeurPickup === 'hotel' ? t.chHotelPh : t.chAddressPh, validate: v => v.trim() ? null : t.need });
          }
          add({ id: 'chauffeurTo', kind: 'text', group: 2, field: 'chauffeurTo', pill: true, title: t.chToTitle, placeholder: t.chAddressPh, validate: v => v.trim() ? null : t.need });
          add({ id: 'chauffeurPeople', kind: 'counts', group: 2, title: t.chPeopleTitle, counts: [
            { key: 'chauffeurAdults', label: t.chAdults, min: 1, max: 30 },
            { key: 'chauffeurChildren', label: t.chChildren, min: 0, max: 30 },
          ] });
          add({ id: 'chauffeurExtras', kind: 'counts', group: 2, optional: true, title: t.chExtrasTitle, sub: t.chExtrasSub, counts: [
            { key: 'chauffeurSeatInfant', label: t.seatInfant, min: 0, max: 30 },
            { key: 'chauffeurSeatToddler', label: t.seatToddler, min: 0, max: 30 },
            { key: 'chauffeurBooster', label: t.booster, min: 0, max: 30 },
            { key: 'chauffeurBike', label: t.bike, min: 0, max: 30 },
          ] });
        }
        add({ id: 'stay', kind: 'single', group: 2, key: 'stay', layout: 'cards', title: t.stayTitle, options: () => optsOf(data.STAYS, 'home') });
        if (plan.stay && plan.stay !== 'none') {
          add({ id: 'wishes', kind: 'multi', group: 2, key: 'wishes', layout: 'pills', title: t.wishesTitle, options: () => optsOf(data.WISHES) });
        }
      }
      add({ id: 'categories', kind: 'multi', group: 3, key: 'categories', layout: 'cards', optional: true, title: t.catsTitle, sub: t.catsSub, options: () => data.CATEGORIES.map(c => ({ value: c.id, label: c[lang], icon: OPTION_ICON[c.id] || 'compass' })) });
      data.CATEGORIES.forEach(cat => {
        if (!plan.categories.includes(cat.id) || !cat.items.length) return;
        add({ id: 'specs-' + cat.id, kind: 'multi', group: 3, key: 'specs', filter: cat.items.map(i => i.id), layout: 'pills', title: t.specsTitle(cat[lang]), options: () => optsOf(cat.items) });
      });
      if (SHOW_EVENTS) add({ id: 'events', kind: 'multi', group: 3, key: 'events', layout: 'pills', optional: true, title: t.eventsTitle, sub: t.eventsSub, options: () => data.EVENTS.map(e => ({ value: e.id, label: e[lang] })) });
      add({ id: 'blueZone', kind: 'single', group: 3, key: 'blueChoice', layout: 'pills', title: t.blueTitle, options: () => [
        { value: 'yes', label: t.blueYes, icon: 'leaf' }, { value: 'no', label: t.blueNo, icon: 'circleX' },
      ] });
      add({ id: 'areas', kind: 'multi', group: 3, key: 'areas', layout: 'pills', title: t.areasTitle, options: () => optsOf(data.AREAS.filter(x => x.id !== 'none'), 'pin') });
      add({ id: 'mode', kind: 'single', group: 3, key: 'mode', layout: 'pills', title: t.modeTitle, options: () => [
        { value: 'privata', label: labelOf(data.MODES, 'privata'), small: t.modePrivate, icon: 'person' },
        { value: 'condivisa', label: labelOf(data.MODES, 'condivisa'), small: t.modeShared, icon: 'people' },
        { value: 'entrambe', label: labelOf(data.MODES, 'entrambe'), small: t.modeBoth, icon: 'group' },
      ] });
      add({ id: 'bands', kind: 'multi', group: 3, key: 'bands', layout: 'cards', title: t.timeTitle, options: () => [
        { value: 'band_morning', label: labelOf(data.BANDS, 'band_morning'), small: t.timeMorning, icon: 'sunrise' },
        { value: 'band_afternoon', label: labelOf(data.BANDS, 'band_afternoon'), small: t.timeAfternoon, icon: 'sun' },
        { value: 'band_evening', label: labelOf(data.BANDS, 'band_evening'), small: t.timeEvening, icon: 'moon' },
        { value: 'band_full', label: labelOf(data.BANDS, 'band_full'), small: t.timeFull, icon: 'day' },
      ] });
      if (needsLevel()) add({ id: 'level', kind: 'single', group: 3, key: 'level', layout: 'cards', title: t.levelTitle, options: () => [
        { value: 'diff_easy', label: labelOf(data.LEVELS, 'diff_easy'), small: t.levelEasy, icon: 'leaf' },
        { value: 'diff_medium', label: labelOf(data.LEVELS, 'diff_medium'), small: t.levelMedium, icon: 'mountain' },
        { value: 'diff_hard', label: labelOf(data.LEVELS, 'diff_hard'), small: t.levelHard, icon: 'mountain' },
      ] });
      add({ id: 'langs', kind: 'multi', group: 3, key: 'langs', layout: 'pills', title: t.langsTitle, options: () => optsOf(data.LANGS) });
      add({ id: 'pace', kind: 'single', group: 3, key: 'pace', layout: 'cards', title: t.paceTitle, options: () => [
        { value: 'relaxed', label: labelOf(data.PACE, 'relaxed'), small: t.paceRelaxed, icon: 'wave' },
        { value: 'balanced', label: labelOf(data.PACE, 'balanced'), small: t.paceBalanced, icon: 'compass' },
        { value: 'full', label: labelOf(data.PACE, 'full'), small: t.paceFull, icon: 'clock' },
      ] });
      if (plan.categories.includes('enogastronomia')) {
        add({ id: 'diets', kind: 'multi', group: 3, key: 'diets', layout: 'pills', optional: true, title: t.dietsTitle, options: () => optsOf(data.DIETS) });
        add({ id: 'allergies', kind: 'text', group: 3, field: 'allergies', optional: true, title: t.allergiesTitle, placeholder: t.allergiesPh });
        add({ id: 'cuisine', kind: 'multi', group: 3, key: 'cuisine', layout: 'pills', optional: true, title: t.cuisineTitle, options: () => optsOf(data.CUISINE) });
      }
      add({ id: 'budget', kind: 'budget', group: 4, title: t.budgetTitle, sub: t.budgetSub });
      add({ id: 'includes', kind: 'multi', group: 4, key: 'includes', layout: 'pills', title: t.includesTitle, options: () => optsOf(data.INCLUDES) });
      add({ id: 'occasion', kind: 'single', group: 4, key: 'occasion', layout: 'pills', title: t.occasionTitle, options: () => optsOf(data.OCCASIONS) });
      add({ id: 'notes', kind: 'textarea', group: 4, field: 'notes', title: t.notesTitle, placeholder: t.notesPh });
      add({ id: 'name', kind: 'text', group: 4, field: 'name', title: t.nameTitle, placeholder: t.namePh, autocomplete: 'name', validate: v => v.trim() ? null : t.need });
      add({ id: 'email', kind: 'text', group: 4, field: 'email', type: 'email', title: t.emailTitle, placeholder: t.emailPh, autocomplete: 'email', validate: v => !v.trim() ? t.need : (hasEmail(v) ? null : t.needEmail) });
      add({ id: 'phone', kind: 'text', group: 4, field: 'phone', type: 'tel', title: t.phoneTitle, placeholder: t.phonePh, autocomplete: 'tel', validate: v => {
        const d = String(v || '').replace(/\D/g, '');
        if (!String(v || '').trim()) return t.need;
        return d.length >= 6 && d.length <= 15 ? null : t.needPhone;
      } });
      add({ id: 'country', kind: 'text', group: 4, field: 'country', title: t.countryTitle, placeholder: t.countryPh, autocomplete: 'country-name', validate: v => v.trim() ? null : t.need });
      add({ id: 'channel', kind: 'single', group: 4, key: 'channel', layout: 'pills', title: t.channelTitle, options: () => [
        { value: 'email', label: labelOf(data.CHANNELS, 'email'), icon: 'gmail' },
        { value: 'phone', label: labelOf(data.CHANNELS, 'phone'), icon: 'phone' },
        { value: 'whatsapp', label: labelOf(data.CHANNELS, 'whatsapp'), icon: 'whatsapp' },
      ] });
      add({ id: 'privacy', kind: 'consent', group: 4, title: t.privacyHead });
      add({ id: 'done', kind: 'done', group: 5, title: t.doneTitle });
      return S;
    }

    let steps = buildSteps();
    const current = () => steps[index];
    function refresh() {
      if (current() && current().id === 'group') plan.group = suggestGroup();
      const id = current() ? current().id : null;
      steps = buildSteps();
      let i = steps.findIndex(s => s.id === id);
      if (i < 0) i = Math.min(index, steps.length - 1);
      index = i;
    }
    const indexOfId = id => steps.findIndex(s => s.id === id);
    const reachedIndex = () => { const i = reachedId ? indexOfId(reachedId) : 0; return i < 0 ? index : i; };

    function valueOf(s) {
      if (s.kind === 'single') {
        if (s.key === 'blueChoice') return plan.blueZone ? 'yes' : (plan._blueSet ? 'no' : '');
        return plan[s.key] || '';
      }
      if (s.kind === 'multi') return plan[s.key] || [];
      if (s.kind === 'slider' || s.kind === 'chips') return plan[s.key];
      return plan[s.field] || '';
    }
    function stepValid(s) {
      if (!s) return true;
      if (s.kind === 'single') return s.optional || Boolean(valueOf(s));
      if (s.kind === 'multi') {
        if (s.id === 'areas' && !hasInterest()) return false;
        if (s.optional) return true;
        const list = plan[s.key] || [];
        if (s.filter) return s.filter.some(id => list.includes(id));
        return list.length > 0;
      }
      if (s.kind === 'text' || s.kind === 'textarea') {
        const v = String(plan[s.field] || '');
        if (s.optional) return true;
        if (s.kind === 'textarea') return Boolean(v.trim());
        return v.trim() !== '' && (!s.validate || !s.validate(v));
      }
      if (s.kind === 'fields') return s.fields.every(f => !f.validate || !f.validate(plan.childAges[Number(f.key.slice(3))] || ''));
      if (s.kind === 'budget') return Boolean(String(plan.budget || '').trim());
      if (s.kind === 'slider' || s.kind === 'chips') return true;
      if (s.kind === 'select') return Boolean(String(plan[s.field] || '').trim());
      if (s.kind === 'calendar') {
        if (s.field) return Boolean(plan[s.field]);
        if (s.mode === 'range') return Boolean(plan.arrival && plan.departure && plan.departure >= plan.arrival);
        return Boolean(plan.preferred);
      }
      if (s.kind === 'months') return Boolean(String(plan.month || '').trim());
      if (s.kind === 'counts') return s.counts.every(c => Number(plan[c.key]) >= c.min);
      if (s.id === 'areas') return hasInterest() && (plan.areas || []).length > 0;
      if (s.id === 'group') return Boolean(plan.group) && groupOk(plan.group);
      if (s.kind === 'consent') return Boolean(plan.privacy);
      return true;
    }

    const ARROW_SVG = '<svg class="wl-arrow-ico" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5.75 20.25 12 14 18.25M19.5 12H3.75"/></svg><i class="wl-spin"></i>';
    const arrow = '<button type="submit" class="wl-btn wl-arrow" data-wl-submit aria-label="' + t.cont + '"><span>' + ARROW_SVG + '</span></button>';
    const arrowBtn = '<button type="button" class="wl-btn wl-arrow" data-wl-next aria-label="' + t.cont + '"><span>' + ARROW_SVG + '</span></button>';
    const titleHTML = title => '<h3 class="wl-title" id="cm-title" aria-label="' + esc(title) + '">' + title.split(' ').map((w, i, a) => '<span aria-hidden="true">' + esc(w) + (i < a.length - 1 ? ' ' : '') + '</span>').join('') + '</h3>';
    const QPATH = {
      compass: '<circle cx="12" cy="12" r="6.2" pathLength="1"/><path d="m14.4 9.6-1.1 3.7-3.7 1.1 1.1-3.7z" pathLength="1"/>',
      calendar: '<rect x="5" y="6.2" width="14" height="12.2" rx="1.8" pathLength="1"/><path d="M8.2 4.6v3M15.8 4.6v3M5 10h14" pathLength="1"/>',
      people: '<circle cx="9.2" cy="9" r="2.4" pathLength="1"/><path d="M4.8 17.2c.5-2.4 2.2-3.6 4.4-3.6s3.9 1.2 4.4 3.6" pathLength="1"/><circle cx="16.2" cy="9.6" r="1.8" pathLength="1"/><path d="M15.2 13.8c1.6.3 2.8 1.4 3.3 3.4" pathLength="1"/>',
      pin: '<path d="M12 19.2s5.4-4.2 5.4-8.2a5.4 5.4 0 1 0-10.8 0c0 4 5.4 8.2 5.4 8.2z" pathLength="1"/><circle cx="12" cy="10.8" r="1.7" pathLength="1"/>',
      car: '<path d="M5 15.2h14v-2.6L17.4 9H6.6L5 12.6v2.6z" pathLength="1"/><circle cx="8" cy="15.6" r="1.2" pathLength="1"/><circle cx="16" cy="15.6" r="1.2" pathLength="1"/>',
      home: '<path d="M5 11.2 12 5.6l7 5.6V19H5z" pathLength="1"/><path d="M10 19v-5h4v5" pathLength="1"/>',
      heart: '<path d="M12 18.4s-6.2-3.8-6.2-8A3.4 3.4 0 0 1 12 8.2 3.4 3.4 0 0 1 18.2 10.4c0 4.2-6.2 8-6.2 8z" pathLength="1"/>',
      leaf: '<path d="M6 18c7.2 0 12-5.2 12-12-6.8 0-12 5.2-12 12z" pathLength="1"/><path d="M6 18c2.6-3.4 6-6 11-7.6" pathLength="1"/>',
      wallet: '<rect x="4.6" y="7.2" width="14.8" height="10.4" rx="1.8" pathLength="1"/><path d="M4.6 10.2h14.8" pathLength="1"/><circle cx="15.6" cy="13.6" r="1" pathLength="1"/>',
      person: '<circle cx="12" cy="8.6" r="2.6" pathLength="1"/><path d="M6.4 18c.7-3 2.8-4.6 5.6-4.6s4.9 1.6 5.6 4.6" pathLength="1"/>',
      mail: '<rect x="4.4" y="7" width="15.2" height="10.4" rx="1.6" pathLength="1"/><path d="m5.2 8.2 6.8 5 6.8-5" pathLength="1"/>',
      phone: '<path d="M8.2 5.4h2.2l1 3.2-1.6 1.2a9.2 9.2 0 0 0 4.4 4.4l1.2-1.6 3.2 1v2.2c0 .8-.6 1.5-1.4 1.6-6.2.8-11.4-4.4-10.6-10.6.1-.8.8-1.4 1.6-1.4z" pathLength="1"/>',
      globe: '<circle cx="12" cy="12" r="6.4" pathLength="1"/><path d="M5.6 12h12.8M12 5.6c1.8 1.8 2.8 4 2.8 6.4S13.8 16.6 12 18.4C10.2 16.6 9.2 14.4 9.2 12S10.2 7.4 12 5.6z" pathLength="1"/>',
      chat: '<path d="M6 16.6 4.8 19.2 8 17.6A7.2 7.2 0 1 0 6 16.6z" pathLength="1"/>',
      note: '<path d="M7 5.6h7.2L18.4 10v8.4H7z" pathLength="1"/><path d="M14.2 5.6V10h4.2M9.2 13h5.6M9.2 15.6h4" pathLength="1"/>',
      lock: '<rect x="6.4" y="11" width="11.2" height="7.4" rx="1.5" pathLength="1"/><path d="M8.6 11V8.8a3.4 3.4 0 0 1 6.8 0V11" pathLength="1"/>',
      clock: '<circle cx="12" cy="12" r="6.4" pathLength="1"/><path d="M12 8.4V12l2.6 1.8" pathLength="1"/>',
      fork: '<path d="M8.2 5.2v5.2M6.6 5.2v3.4a1.6 1.6 0 0 0 3.2 0V5.2M8.2 10.4V18.8M15.4 5.2v13.6M15.4 5.2c1.8 0 2.8 1.5 2.8 3.4S17.2 12 15.4 12" pathLength="1"/>',
      spark: '<path d="M12 4.8v3.2M12 16v3.2M4.8 12h3.2M16 12h3.2M7.2 7.2l2.2 2.2M14.6 14.6l2.2 2.2M16.8 7.2l-2.2 2.2M9.4 14.6l-2.2 2.2" pathLength="1"/>',
    };
    const STEP_ICON = {
      kind: 'compass', flex: 'calendar', dates: 'calendar', preferred: 'calendar', month: 'calendar', flexWindow: 'calendar',
      adults: 'people', children: 'people', ages: 'people', older: 'people', group: 'people', access: 'heart',
      arrivalPoint: 'pin', transfer: 'car', chauffeurTrip: 'car', chauffeurPickup: 'pin', chauffeurDate: 'calendar', chauffeurTime: 'clock',
      chauffeurReturnDate: 'calendar', chauffeurReturnTime: 'clock', chauffeurFrom: 'pin', chauffeurTo: 'pin',
      chauffeurPeople: 'people', chauffeurExtras: 'car',
      stay: 'home', rooms: 'home', wishes: 'home', categories: 'heart', events: 'spark', blueZone: 'leaf', areas: 'pin', places: 'pin',
      mode: 'compass', bands: 'clock', level: 'leaf', langs: 'chat', pace: 'compass', diets: 'fork', allergies: 'fork', cuisine: 'fork',
      budget: 'wallet', includes: 'wallet', occasion: 'spark', notes: 'note', name: 'person', email: 'mail', phone: 'phone',
      country: 'globe', channel: 'chat', language: 'chat', privacy: 'lock',
    };
    function questionIcon(s) {
      const key = STEP_ICON[s.id] || (String(s.id).indexOf('specs-') === 0 ? 'leaf' : 'compass');
      const paths = QPATH[key] || QPATH.compass;
      return '<svg class="wl-qicon" width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden="true"><g fill="none" stroke="#11b6bb" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + paths.replace(/<(path|circle|rect) /g, '<$1 stroke-dasharray="1" ') + '</g></svg>';
    }
    function basketHTML() {
      const items = opts.basket || [];
      if (!items.length) return '';
      return '<div class="cz-basket" data-wl-in><p>' + esc(t.basketFrom) + '</p><div>' + items.map(name => '<span>' + esc(name) + '</span>').join('') + '</div></div>';
    }
    function headHTML(s) {
      return '<div class="wl-qicon-wrap">' + questionIcon(s) + '</div><div class="wl-head-block" data-wl-in>' + titleHTML(s.title) + (s.sub ? '<p class="cz-sub">' + esc(s.sub) + '</p>' : '') + '</div>' + (s.id === 'kind' ? basketHTML() : '');
    }
    function playMark(svg) {
      if (!svg) return;
      anim(svg, { scale: [.6, 1] }, { duration: 250, delay: 100, easing: 'cubic-bezier(.34,1.56,.64,1)' });
      anim(svg, { opacity: [0, 1] }, { duration: 200, delay: 100, easing: 'ease-out' });
      svg.querySelectorAll('path, rect, circle').forEach(p => {
        anim(p, { strokeDashoffset: [1, 0] }, { duration: 400, delay: 400, easing: 'ease-out' });
        anim(p, { opacity: [0, 1] }, { duration: 120, delay: 400 });
      });
    }
    function optionsHTML(s) {
      const multi = s.kind === 'multi';
      const selected = v => {
        if (s.kind === 'single') return valueOf(s) === v;
        const list = plan[s.key] || [];
        return list.includes(v);
      };
      const layout = s.layout || 'cards';
      if (s.id === 'stay') {
        const opts = s.options();
        const tiles = opts.filter(x => x.value !== 'none');
        const none = opts.find(x => x.value === 'none');
        const tile = x => '<button type="button" class="cz-opt cz-stay__tile" data-value="' + esc(x.value) + '" aria-checked="' + selected(x.value) + '">' +
          '<span class="cz-stay__ico">' + (ICO[x.icon] || '') + '</span>' +
          '<span class="cz-stay__label">' + esc(x.label) + '</span>' +
          '<span class="cz-stay__check" aria-hidden="true">' + ICO.check + '</span></button>';
        return '<div class="cz-stay" role="radiogroup">' +
          '<div class="cz-stay__grid">' + tiles.map(tile).join('') + '</div>' +
          (none ? '<button type="button" class="cz-opt cz-stay__none" data-value="none" aria-checked="' + selected('none') + '"><span class="cz-stay__ico">' + (ICO[none.icon] || '') + '</span><span>' + esc(none.label) + '</span><span class="cz-stay__check" aria-hidden="true">' + ICO.check + '</span></button>' : '') +
          '</div>';
      }
      if (s.id === 'categories' || s.id === 'specs-enogastronomia') {
        const food = s.id === 'specs-enogastronomia';
        return '<div class="cz-pick' + (food ? ' cz-pick--food' : ' cz-pick--cats') + '" role="group">' + s.options().map(x =>
          '<button type="button" class="cz-opt cz-pick__item" data-value="' + esc(x.value) + '" aria-pressed="' + selected(x.value) + '">' +
          '<span class="cz-pick__ico">' + (ICO[x.icon] || '') + '</span>' +
          '<span class="cz-pick__label">' + esc(x.label) + '</span>' +
          '<span class="cz-pick__check" aria-hidden="true">' + ICO.check + '</span></button>').join('') + '</div>';
      }
      if (s.id === 'areas') {
        const photo = {
          north: '/images/stock/experiences/castelsardo.webp',
          south: '/images/stock/experiences/boat-cagliari.webp',
          east: '/images/about-sardinia/stock/hero.webp',
          west: '/images/stock/experiences/bosa.webp',
          central: '/images/about-sardinia/stock/pace-car.webp',
        };
        return '<div class="cz-zones" role="group">' + s.options().map(x =>
          '<button type="button" class="cz-opt cz-zone" data-value="' + esc(x.value) + '" aria-pressed="' + selected(x.value) + '">' +
          '<img class="cz-zone__photo" src="' + esc(photo[x.value] || '') + '" alt="">' +
          '<span class="cz-zone__label">' + esc(x.label) + '</span>' +
          '<span class="cz-zone__check" aria-hidden="true">' + ICO.check + '</span></button>').join('') + '</div>';
      }
      if (s.id === 'access' || s.id === 'wishes' || s.id === 'blueZone' || s.id === 'mode') {
        const radio = s.id === 'blueZone' || s.id === 'mode';
        return '<div class="cz-needs' + (s.id === 'wishes' ? ' cz-needs--many' : '') + (s.id === 'mode' ? ' cz-needs--mode' : '') + '" role="' + (radio ? 'radiogroup' : 'group') + '">' + s.options().map(x =>
          '<button type="button" class="cz-opt cz-need" data-value="' + esc(x.value) + '" role="' + (radio ? 'radio' : 'switch') + '" aria-checked="' + selected(x.value) + '">' +
          '<span class="cz-need__ico">' + (ICO[x.icon] || '') + '</span>' +
          (s.id === 'mode'
            ? '<span class="cz-need__text"><span class="cz-need__label">' + esc(x.label) + '</span><span class="cz-need__desc">' + esc(x.small || '') + '</span></span>'
            : '<span class="cz-need__label">' + esc(x.label) + '</span>') +
          '<span class="cz-switch" aria-hidden="true"><i></i></span></button>').join('') + '</div>';
      }
      if (s.id === 'channel') return channelHTML(s, selected);
      const cls = ['cz-options', layout === 'pills' ? 'cz-pills' : '', layout === 'photos' ? 'cz-photos' : '', layout === 'rows' ? 'cz-rows' : '', s.id === 'kind' ? 'cz-kind' : '', s.id === 'flex' ? 'cz-flex' : '', s.id === 'group' ? 'cz-who' : '', s.id === 'bands' ? 'cz-bands' : '', (s.id === 'transfer' || s.id === 'chauffeurTrip' || s.id === 'chauffeurPickup') ? 'cz-drive' : '', layout !== 'pills' && layout !== 'photos' && layout !== 'rows' && s.cols ? 'cz-cols-' + s.cols : ''].join(' ');
      return '<div class="' + cls + '" role="' + (multi ? 'group' : 'radiogroup') + '">' + s.options().map(x =>
        '<button type="button" class="cz-opt' + (x.photo ? ' cz-opt--photo' : '') + '" data-value="' + esc(x.value) + '" ' + (x.disabled ? 'disabled ' : '') + (multi ? 'aria-pressed="' : 'aria-checked="') + selected(x.value) + '">' +
        (x.photo ? '<img src="' + esc(x.photo) + '" alt="">' : '') +
        (x.icon && ICO[x.icon] ? '<span class="cz-opt__ico">' + ICO[x.icon] + '</span>' : '') +
        '<span class="cz-opt__txt"><b>' + esc(x.label) + '</b>' + (x.small ? '<small>' + esc(x.small) + '</small>' : '') + (x.tag ? '<em>' + esc(x.tag) + '</em>' : '') + (x.code ? '<em>' + esc(x.code) + '</em>' : '') + '</span>' +
        '<span class="cz-opt__check" aria-hidden="true">' + ICO.check + '</span></button>').join('') + '</div>';
    }
    function calChevrons(prevAttr, nextAttr, prevLabel, nextLabel, prevOff, nextOff) {
      const chev = dir => '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="' + (dir < 0 ? 'M14.5 5.5 8 12l6.5 6.5' : 'M9.5 5.5 16 12l-6.5 6.5') + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      return '<div class="cz-cal__nav">' +
        '<button type="button" ' + prevAttr + ' aria-label="' + esc(prevLabel) + '"' + (prevOff ? ' disabled' : '') + '>' + chev(-1) + '</button>' +
        '<button type="button" ' + nextAttr + ' aria-label="' + esc(nextLabel) + '"' + (nextOff ? ' disabled' : '') + '>' + chev(1) + '</button>' +
        '</div>';
    }
    function calendarHTML(s) {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const start = s.field ? plan[s.field] : (s.mode === 'range' ? plan.arrival : plan.preferred);
      const end = s.mode === 'range' ? plan.departure : '';
      const seed = parseDay(start) || today;
      const calOwner = s.field || s.id;
      if (plan._calY == null || plan._calOwner !== calOwner) { plan._calOwner = calOwner; plan._calY = seed.getFullYear(); plan._calM = seed.getMonth(); }
      const y = plan._calY, m = plan._calM;
      const labelRaw = new Intl.DateTimeFormat(lang === 'it' ? 'it-IT' : 'en-GB', { month: 'long', year: 'numeric' }).format(new Date(y, m, 1));
      const label = lang === 'it' ? labelRaw.toLocaleLowerCase('it-IT') : labelRaw;
      const week = lang === 'it' ? ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      const first = new Date(y, m, 1);
      const lead = (first.getDay() + 6) % 7;
      const count = new Date(y, m + 1, 0).getDate();
      const cells = [];
      for (let i = 0; i < lead; i++) cells.push('');
      for (let day = 1; day <= count; day++) cells.push(isoDay(new Date(y, m, day)));
      while (cells.length % 7) cells.push('');
      const min = today.getFullYear() * 12 + today.getMonth();
      const atMin = y * 12 + m <= min;
      const nights = s.mode === 'range' ? nightsBetween(plan.arrival, plan.departure) : '';
      return '<div class="cz-cal" data-cal>' +
        '<div class="cz-cal__bar"><strong>' + esc(label) + '</strong>' + calChevrons('data-cal-prev', 'data-cal-next', t.prevMonth, t.nextMonth, atMin, false) + '</div>' +
        '<div class="cz-cal__week">' + week.map(d => '<span>' + d + '</span>').join('') + '</div>' +
        '<div class="cz-cal__grid">' + cells.map((value, index) => {
          if (!value) return '<span></span>';
          const past = parseDay(value) < today;
          const col = index % 7;
          const classes = [];
          if ((s.mode === 'single' || s.field) && value === start) classes.push('is-on');
          if (s.mode === 'range' && start && value === start) {
            classes.push('is-on');
            if (end && end !== start) classes.push('is-start');
          }
          if (s.mode === 'range' && end && value === end && start && start !== end) classes.push('is-on', 'is-end');
          if (s.mode === 'range' && start && end && value > start && value < end) classes.push('is-in');
          if (col === 0) classes.push('is-week-start');
          if (col === 6) classes.push('is-week-end');
          return '<button type="button" data-day="' + value + '"' + (past ? ' disabled' : '') + (classes.length ? ' class="' + classes.join(' ') + '"' : '') + '>' + Number(value.slice(8)) + '</button>';
        }).join('') + '</div>' +
        (s.mode === 'range' && nights ? '<p class="cz-cal__sum">' + esc(stayLength(nights)) + '</p>' : '') +
        '</div>';
    }
    function monthsHTML() {
      const now = new Date();
      const min = now.getFullYear() * 12 + now.getMonth();
      const max = min + 17;
      if (plan._monthYear == null) plan._monthYear = now.getFullYear();
      const year = plan._monthYear;
      const names = lang === 'it' ? ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'] : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const selected = new Set(String(plan.month || '').split(',').map(p => p.trim()).filter(p => /^\d{4}-\d{2}$/.test(p)));
      const picked = formatMonths(plan.month);
      return '<div class="cz-cal cz-months" data-months>' +
        '<div class="cz-cal__bar"><strong>' + year + '</strong>' + calChevrons('data-year-prev', 'data-year-next', t.prevYear, t.nextYear, year <= Math.floor(min / 12), year >= Math.floor(max / 12)) + '</div>' +
        '<div class="cz-month-grid">' + names.map((name, index) => {
          const key = year + '-' + String(index + 1).padStart(2, '0');
          const at = year * 12 + index;
          const on = selected.has(key);
          return '<button type="button" data-month="' + key + '" role="checkbox" aria-checked="' + on + '"' + (at < min || at > max ? ' disabled' : '') + (on ? ' class="is-on"' : '') + '>' + name + '</button>';
        }).join('') + '</div>' +
        (picked ? '<p class="cz-cal__sum">' + esc(picked) + '</p>' : '') +
        '</div>';
    }
    function chipsHTML(s) {
      const value = Number(plan[s.key] || 0);
      const labels = [];
      for (let n = s.min; n <= 9; n++) labels.push(String(n));
      labels.push('10+');
      const plusOn = value >= 10;
      return '<div class="cz-chips ' + (s.key === 'adults' ? 'cz-chips--5' : 'cz-chips--kids') + '" data-chips="' + s.key + '">' +
        '<div class="cz-chips__grid" role="radiogroup" aria-label="' + esc(s.title) + '">' +
        labels.map(label => {
          const on = label === '10+' ? plusOn : Number(label) === value && !plusOn;
          return '<button type="button" class="cz-chip" data-chip="' + label + '" role="radio" aria-checked="' + on + '">' + label + '</button>';
        }).join('') + '</div>' +
        (plusOn ? '<div class="cz-step" data-stepper><button type="button" data-step="-1" aria-label="-"' + (value <= 10 ? ' disabled' : '') + '>−</button><strong>' + value + '</strong><button type="button" data-step="1" aria-label="+"' + (value >= s.max ? ' disabled' : '') + '>+</button></div>' : '') +
        '<p class="cz-chips__hint">' + esc(s.hint || '') + '</p></div>';
    }
    function agesHTML(s) {
      const many = plan.children > 2;
      const lots = plan.children > 6;
      return '<div class="cz-ages' + (many ? ' cz-ages--many' : '') + (lots ? ' cz-ages--lots' : '') + '" data-ages>' + s.fields.map(f => {
        const cur = String(plan.childAges[Number(f.key.slice(3))] || '');
        return '<div class="cz-age"><span>' + esc(f.label) + '</span><div class="cz-age__chips" role="radiogroup" aria-label="' + esc(f.label) + '">' +
          Array.from({ length: 18 }, (_, n) => '<button type="button" class="cz-chip" data-age="' + f.key + '" data-age-value="' + n + '" role="radio" aria-checked="' + (String(n) === cur) + '">' + n + '</button>').join('') +
          '</div></div>';
      }).join('') + '</div>';
    }
    function countsHTML(s) {
      return '<div class="cz-counts" data-wl-row>' + s.counts.map(c => {
        const v = Number(plan[c.key] || 0);
        return '<div class="cz-count"><span>' + esc(c.label) + '</span><div><button type="button" data-count="' + c.key + '" data-dir="-1" aria-label="-">−</button><strong>' + v + '</strong><button type="button" data-count="' + c.key + '" data-dir="1" aria-label="+">+</button></div></div>';
      }).join('') + '</div>';
    }
    function actionsHTML(s) {
      return '<div class="cz-actions" data-actions>' +
        (s.optional ? '<button type="button" class="wl-btn cz-skip" data-skip>' + t.skip + '</button>' : '') +
        '<span data-action-arrow></span></div>' +
        '<p class="cz-note-center" data-wl-note aria-live="polite"></p>';
    }

    function renderScreen(s) {
      if (s.kind === 'done') return renderDone(s);
      if (s.kind === 'text') {
        const v = plan[s.field] || '';
        const pillIco = s.pill ? '<span class="cz-pill__ico">' + (s.type === 'time' ? ICO.clock : ICO.pin) + '</span>' : '';
        return make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in>' +
          '<div class="wl-row' + (s.pill ? ' cz-pill-field' : '') + '" data-wl-row><div class="wl-grow"><label class="wl-ring">' + pillIco + '<input data-wl-input type="' + (s.type || 'text') + '" autocomplete="' + (s.autocomplete || 'off') + '" aria-label="' + esc(s.title) + '" placeholder="' + esc(s.placeholder || '') + '" value="' + esc(v) + '"></label></div><div class="wl-spacer"></div><div class="wl-send" data-wl-send></div></div>' +
          '<div data-wl-note aria-live="polite"></div>' +
          (s.optional ? '<button type="button" class="wl-btn wl-skip" data-wl-skip>' + t.skip + '</button>' : '') + '</div></div></form>');
      }
      if (s.kind === 'select') {
        const v = plan[s.field] || '';
        const pillIco = s.pill ? '<span class="cz-pill__ico">' + ICO.pin + '</span>' : '';
        return make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in>' +
          '<div class="wl-row' + (s.pill ? ' cz-pill-field' : '') + '" data-wl-row><div class="wl-grow"><label class="wl-ring">' + pillIco + '<select data-wl-input aria-label="' + esc(s.title) + '"><option value="">' + esc(s.placeholder || '') + '</option>' +
          s.choices.map(name => '<option value="' + esc(name) + '"' + (v === name ? ' selected' : '') + '>' + esc(name) + '</option>').join('') +
          '</select></label></div><div class="wl-spacer"></div><div class="wl-send" data-wl-send></div></div>' +
          '<div data-wl-note aria-live="polite"></div></div></div></form>');
      }
      if (s.kind === 'textarea') {
        const v = plan[s.field] || '';
        return make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in>' +
          '<div class="wl-row cz-area-row" data-wl-row><div class="wl-grow wl-area"><label class="wl-ring"><textarea data-wl-input rows="4" aria-label="' + esc(s.title) + '" placeholder="' + esc(s.placeholder || '') + '">' + esc(v) + '</textarea></label></div><div class="wl-spacer"></div><div class="wl-send" data-wl-send></div></div>' +
          '<div data-wl-note aria-live="polite"></div></div></div></form>');
      }
      if (s.kind === 'fields') {
        return make('<form novalidate class="wl-screen"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' + agesHTML(s) + actionsHTML(s) + '</div></div></form>');
      }
      if (s.kind === 'chips') {
        return make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in class="cz-body">' + chipsHTML(s) + actionsHTML(s) + '</div></div></form>');
      }
      if (s.kind === 'consent') {
        return make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in class="cz-body">' +
          '<div class="cz-checks" data-wl-row><label class="cz-check"><input type="checkbox" data-privacy required' + (plan.privacy ? ' checked' : '') + '><span>' + t.privacyConsent + ' *</span></label></div>' +
          actionsHTML(s) + '</div></div></form>');
      }
      if (s.kind === 'calendar' || s.kind === 'months' || s.kind === 'counts') {
        const body = s.kind === 'calendar' ? calendarHTML(s) : s.kind === 'months' ? monthsHTML() : countsHTML(s);
        return make('<form novalidate class="wl-screen"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' + body + actionsHTML(s) + '</div></div></form>');
      }
      if (s.kind === 'slider' || s.kind === 'budget') {
        const isBudget = s.kind === 'budget';
        const min = isBudget ? 250 : s.min, max = isBudget ? 30000 : s.max, step = isBudget ? 50 : s.step;
        if (isBudget && !String(plan.budget || '').trim()) plan.budget = '1500';
        const raw = Number(plan[s.key] || 0);
        const val = isBudget ? (Number(plan.budget) || 1500) : raw;
        const shown = isBudget ? ('€ ' + val) : String(val);
        const typed = isBudget && plan._budgetEntry === 'type';
        return make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in><div class="cz-budget" data-wl-row>' +
          (isBudget ? '<div class="cz-budget-mode" role="radiogroup"><button type="button" data-budget-mode="slider" aria-checked="' + (!typed) + '">' + esc(t.budgetSlider) + '</button><button type="button" data-budget-mode="type" aria-checked="' + typed + '">' + esc(t.budgetType) + '</button></div>' : '') +
          '<output class="cz-budget__value" data-budget-output>' + esc(shown) + '</output>' +
          (typed
            ? '<label class="cz-budget-type"><span>€</span><input data-budget-typed inputmode="numeric" value="' + esc(String(val)) + '" aria-label="' + esc(s.title) + '"></label>'
            : '<input class="cz-range" type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + Math.min(max, Math.max(min, val)) + '" aria-label="' + esc(s.title) + '"><div class="cz-scale"><span>' + (isBudget ? '€ 250' : min) + '</span><span>' + (isBudget ? (lang === 'it' ? '€ 30.000' : '€ 30,000') : max) + '</span></div>') +
          (isBudget ? '<button type="button" class="wl-btn cz-unknown" data-budget-unknown>' + t.budgetUnknown + '</button>' : '') +
          '</div>' + actionsHTML(s) + '</div></div></form>');
      }
      const pick = s.id === 'categories' || s.id === 'specs-enogastronomia';
      const many = !pick && s.options().length > 8;
      const lots = !pick && s.options().length > 12;
      return make('<form novalidate class="wl-screen' + (many ? ' cz-top cz-many' : '') + (lots ? ' cz-lots' : '') + (s.id === 'wishes' ? ' cz-wishes' : '') + (pick ? ' cz-picks' : '') + '"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' +
        '<div class="cz-group' + (many ? ' cz-scroll' : '') + '" data-wl-row>' + optionsHTML(s) + '</div>' + actionsHTML(s) + '</div></div></form>');
    }

    const PHONE_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.5-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z"/></svg>';
    function channelHTML(s, selected) {
      return '<div class="cz-options cz-channel" role="radiogroup">' + s.options().map(x => {
        const tone = x.value === 'whatsapp' ? 'wl-btn--whatsapp' : 'wl-btn--email';
        const icon = x.value === 'whatsapp' ? WA_ICON : x.value === 'email' ? GM_ICON : PHONE_ICON;
        return '<button type="button" class="cz-opt wl-btn ' + tone + '" data-value="' + esc(x.value) + '" role="radio" aria-checked="' + selected(x.value) + '">' +
          icon + '<span>' + esc(x.label) + '</span><span class="cz-opt__check" aria-hidden="true">' + ICO.check + '</span></button>';
      }).join('') + '</div>';
    }
    const WA_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
    const GM_ICON = '<svg width="22" height="17" viewBox="52 42 88 66" aria-hidden="true"><path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6"/><path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15"/><path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2"/><path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92"/><path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2"/></svg>';
    const PDF_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/></svg>';
    function renderDone(s) {
      return make('<div class="wl-screen wl-done wl-contact-done">' +
        '<div data-wl-in><img class="wl-logo" src="' + esc(opts.logoSrc || '/sardinia-logo.webp') + '" alt="Sardinia Discovery Travels"></div>' +
        '<div data-wl-in><svg class="wl-check" width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5.5 12.4 10.1 17 18.6 7.4" pathLength="1" stroke="#11b6bb" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1"/></svg></div>' +
        '<div data-wl-in><h3 class="wl-title" id="cm-title">' + esc(s.title) + '</h3></div>' +
        '<div data-wl-in><p class="wl-first" style="margin-inline:auto!important">' + esc(t.doneSub) + '</p></div>' +
        '<div class="wl-alt" data-wl-in>' +
        '<a class="wl-btn wl-btn--primary wl-btn--whatsapp" href="' + WA + '" target="_blank" rel="noopener">' + WA_ICON + '<span>' + t.wa + '</span></a>' +
        '<a class="wl-btn wl-btn--email" href="mailto:' + MAIL + '">' + GM_ICON + '<span>' + t.emailBtn + '</span></a>' +
        '<button type="button" class="wl-btn wl-btn--pdf" data-plan-pdf>' + PDF_ICON + '<span>' + t.pdf + '</span></button></div>' +
        '<div data-wl-in><button type="button" class="wl-btn wl-close-link" data-wl-next>' + t.close + '</button></div>' +
        '</div>');
    }

    function downloadPdf() {
      const text = sentSummary || '';
      const lines = text.split('\n');
      const content = ['BT /F1 11 Tf 50 780 Td 14 TL'];
      lines.forEach((line, i) => {
        const safe = line.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
        content.push((i ? 'T* ' : '') + '(' + safe.slice(0, 90) + ') Tj');
      });
      content.push('ET');
      const stream = content.join('\n');
      const objs = [];
      objs.push('1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n');
      objs.push('2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n');
      objs.push('3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj\n');
      objs.push('4 0 obj << /Length ' + stream.length + ' >> stream\n' + stream + '\nendstream endobj\n');
      objs.push('5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n');
      let pdf = '%PDF-1.4\n';
      const offsets = [0];
      objs.forEach(o => { offsets.push(pdf.length); pdf += o; });
      const xref = pdf.length;
      pdf += 'xref\n0 6\n0000000000 65535 f \n' + offsets.slice(1).map(n => String(n).padStart(10, '0') + ' 00000 n \n').join('');
      pdf += 'trailer << /Size 6 /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF';
      const blob = new Blob([pdf], { type: 'application/pdf' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'sardinia-trip-request.pdf';
      a.click();
      URL.revokeObjectURL(a.href);
    }

    function render() {
      const s = current();
      if (screen) leave(screen);
      const el = renderScreen(s);
      el.dataset.stepId = s.id;
      body.append(el); screen = el;
      wire(el, s);
      const titleDelay = s.kind === 'done' ? 0 : .55;
      el.querySelectorAll('.wl-title span').forEach((w, i) => enter(w, { wait: titleDelay + i * .025, blur: 4 }));
      const blocks = el.querySelectorAll('[data-wl-in]');
      if (s.kind === 'done') {
        blocks.forEach((b, i) => enter(b, { wait: i * .1, blur: i === 1 || i === 2 ? 10 : 8 }));
        playMark(el.querySelector('.wl-check'));
      } else {
        playMark(el.querySelector('.wl-qicon'));
        blocks.forEach(b => enter(b, { wait: b.classList.contains('wl-head-block') ? .55 : .7, move: SETTLE }));
      }
      chrome();
      saveDraft();
      fitMobileScreen(el);
      if (dialog.open) focusStep();
    }
    let fitObserver = null;
    let fitting = false;
    function fitMobileScreen(screenEl) {
      if (!screenEl || fitting) return;
      fitting = true;
      const mobile = window.matchMedia('(max-width: 767px)').matches;
      screenEl.classList.remove('is-overflowing');
      if (mobile) {
        const block = screenEl.querySelector('.wl-form') || screenEl;
        const style = getComputedStyle(screenEl);
        const pad = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
        const overflow = screenEl.scrollHeight > screenEl.clientHeight + 1 || block.scrollHeight + pad > screenEl.clientHeight + 1;
        screenEl.classList.toggle('is-overflowing', overflow);
        if (fitObserver) fitObserver.disconnect();
        fitObserver = new ResizeObserver(() => fitMobileScreen(screenEl));
        fitObserver.observe(screenEl);
        fitObserver.observe(block);
      }
      fitting = false;
    }
    function focusStep() {
      const f = screen && (screen.querySelector('[data-wl-input]') || screen.querySelector('input:not([type=checkbox]):not([type=range]), textarea, .cz-opt'));
      (f || popup).focus({ preventScroll: true });
    }
    function syncActionArrow(el, s, animate = true) {
      const holder = el.querySelector('[data-action-arrow]');
      if (!holder) return;
      const ok = stepValid(s), had = Boolean(holder.firstChild);
      if (ok && !had) {
        holder.innerHTML = arrowBtn;
        const b = holder.firstChild;
        b.onclick = () => tryAdvance();
        fitMobileScreen(el);
        if (animate) {
          anim(b, { translate: ['0 12px', '0 0'], scale: [.9, 1] }, { ...PRESS, delay: 50 });
          anim(b, { opacity: [0, 1] }, { duration: 200, delay: 50, easing: 'ease-out' });
          anim(b, { filter: ['blur(8px)', 'blur(0px)'] }, { duration: 250, delay: 50, easing: 'ease-out' });
        }
      } else if (!ok && had) {
        const b = holder.firstChild;
        b.disabled = true;
        const a = anim(b, { opacity: [1, 0], translate: ['0 0', '0 12px'], filter: ['blur(0px)', 'blur(8px)'] }, { duration: 200, easing: 'ease-out', fill: 'forwards' });
        a ? a.finished.then(() => b.remove(), () => {}) : b.remove();
      }
    }
    function shake(target) { if (!target) return; target.classList.remove('wl-shake'); void target.offsetWidth; target.classList.add('wl-shake'); }

    function wire(el, s) {
      const q = x => el.querySelector(x);
      if (s.kind === 'done') {
        q('[data-wl-next]').onclick = () => close();
        q('[data-plan-pdf]').onclick = () => downloadPdf();
        return;
      }
      const note = q('[data-wl-note]');
      if (s.kind === 'text' || s.kind === 'textarea' || s.kind === 'select') {
        const row = q('[data-wl-row]'), ring = q('.wl-ring'), sendEl = q('[data-wl-send]'), input = q('[data-wl-input]');
        const okNow = () => { const v = input.value; if (s.optional) return true; if (s.kind === 'textarea') return Boolean(v.trim()); return v.trim() !== '' && (!s.validate || !s.validate(v)); };
        const sync = (animate = true) => {
          const ok = okNow(), had = row.hasAttribute('data-ready');
          row.toggleAttribute('data-ready', ok);
          ring.toggleAttribute('data-valid', ok && Boolean(input.value.trim()) && !(s.type === 'email' && !hasEmail(input.value)));
          if (ok && !had) {
            sendEl.innerHTML = arrow;
            const b = sendEl.firstChild;
            if (animate) {
              anim(b, { translate: ['16px 0', '0 0'], scale: [.9, 1] }, { ...PRESS, delay: 50 });
              anim(b, { opacity: [0, 1] }, { duration: 200, delay: 50, easing: 'ease-out' });
              anim(b, { filter: ['blur(8px)', 'blur(0px)'] }, { duration: 250, delay: 50, easing: 'ease-out' });
            }
          } else if (!ok && had) {
            const b = sendEl.firstChild;
            if (b) {
              b.disabled = true;
              const a = anim(b, { opacity: [1, 0], translate: ['0 0', '16px 0'], filter: ['blur(0px)', 'blur(8px)'] }, { duration: 200, easing: 'ease-out', fill: 'forwards' });
              a ? a.finished.then(() => b.remove(), () => {}) : b.remove();
            }
          }
        };
        const onField = () => {
          plan[s.field] = input.value;
          ring.removeAttribute('data-invalid'); if (note) note.innerHTML = '';
          sync(); chrome(); saveDraft();
        };
        input.addEventListener('input', onField);
        input.addEventListener('change', onField);
        const skip = q('[data-wl-skip]');
        if (skip) skip.onclick = () => { plan[s.field] = ''; input.value = ''; advance(); };
        const fail = msg => {
          ring.setAttribute('data-invalid', '');
          shake(row);
          note.innerHTML = '<p class="wl-note wl-error">' + esc(msg) + '</p>';
          enter(note.firstChild, { wait: .1 });
        };
        el.onsubmit = e => { e.preventDefault(); const err = !s.optional && s.validate ? s.validate(input.value) : null; if (err) return fail(err); if (!s.optional && s.kind === 'textarea' && !input.value.trim()) return fail(t.need); advance(); };
        el.wlValidate = () => { const err = !s.optional && s.validate ? s.validate(input.value) : (!s.optional && !input.value.trim() && s.kind !== 'text' ? t.need : null); if (s.kind === 'textarea' && !s.optional && !input.value.trim()) { fail(t.need); return false; } if (err) { fail(err); return false; } return true; };
        if (s.kind === 'textarea') input.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); tryAdvance(); } });
        sync(false);
        return;
      }

      const row = q('[data-wl-row]');
      const fail = msg => {
        if (row) { row.setAttribute('data-invalid', ''); shake(row); }
        if (note) { note.textContent = msg; note.classList.add('wl-error'); enter(note, { wait: .1 }); }
      };
      const clearErr = () => { if (row) row.removeAttribute('data-invalid'); if (note && note.classList.contains('wl-error')) { note.classList.remove('wl-error'); note.textContent = ''; } };
      el.wlValidate = () => { if (stepValid(s)) return true; fail(t.need); return false; };
      const changed = () => { clearErr(); syncActionArrow(el, s); chrome(); };

      if (s.kind === 'consent') {
        const box = q('[data-privacy]');
        box.onchange = () => { plan.privacy = box.checked; changed(); saveDraft(); };
        el.querySelectorAll('.cz-privacy-link').forEach(link => link.addEventListener('click', e => e.stopPropagation()));
      }
      if (s.kind === 'single' || s.kind === 'multi') {
        el.querySelectorAll('.cz-opt').forEach(btn => btn.onclick = () => {
          if (btn.disabled) return;
          const v = btn.dataset.value, multi = s.kind === 'multi';
          if (s.id === 'bands') plan.bands = [v];
          else if (multi) {
            const list = (plan[s.key] || []).slice();
            const i = list.indexOf(v);
            if (i >= 0) list.splice(i, 1); else list.push(v);
            if (s.key === 'areas' && v === 'none') plan.areas = list.includes('none') ? ['none'] : list.filter(x => x !== 'none');
            else if (s.key === 'areas') plan.areas = list.filter(x => x !== 'none');
            else plan[s.key] = list;
          } else if (s.key === 'blueChoice') { plan.blueZone = v === 'yes'; plan._blueSet = true; }
          else if (s.id === 'mode') plan.mode = v;
          else plan[s.key] = plan[s.key] === v ? '' : v;
          if (s.key === 'kind') { plan.arrival = ''; plan.departure = ''; plan.preferred = ''; plan.month = ''; plan.flex = ''; plan.flexWindow = ''; plan.nights = ''; plan._calY = null; }
          if (s.key === 'flex') { plan.arrival = ''; plan.departure = ''; plan.preferred = ''; plan.month = ''; plan.flexWindow = ''; plan.nights = ''; plan._calY = null; }
          if (s.key === 'chauffeurPickup') plan.chauffeurFrom = '';
          if (s.key === 'stay' && plan.stay === 'none') plan.wishes = [];
          if (s.key === 'categories') {
            const keep = new Set();
            data.CATEGORIES.forEach(cat => { if (plan.categories.includes(cat.id)) cat.items.forEach(item => keep.add(item.id)); });
            plan.specs = plan.specs.filter(id => keep.has(id));
          }
          refresh();
          el.querySelectorAll('.cz-opt').forEach(b => {
            const bv = b.dataset.value;
            const on = multi ? (plan[s.key] || []).includes(bv) : valueOf(s) === bv;
            b.setAttribute(b.getAttribute('role') === 'switch' || !multi ? 'aria-checked' : 'aria-pressed', String(on));
          });
          changed(); saveDraft();
        });
      }
      if (s.kind === 'slider' || s.kind === 'budget') {
        const range = q('.cz-range'), out = q('[data-budget-output]');
        const paint = () => {
          if (!range) return;
          const v = Number(range.value), min = Number(range.min), max = Number(range.max);
          range.style.setProperty('--p', ((v - min) / (max - min) * 100) + '%');
          out.textContent = s.kind === 'budget' ? ('€ ' + v) : String(v);
        };
        if (range) range.addEventListener('input', () => {
          if (s.kind === 'budget') { plan.budget = range.value; plan.budgetScope = ''; }
          else plan[s.key] = Number(range.value);
          if (s.key === 'children') plan.childAges = Array.from({ length: plan.children }, (_, i) => plan.childAges[i] || '');
          if (s.key === 'adults' || s.key === 'children' || s.key === 'older') plan.group = suggestGroup();
          paint(); changed(); refresh(); saveDraft();
        });
        const typed = q('[data-budget-typed]');
        if (typed) typed.addEventListener('input', () => {
          const digits = typed.value.replace(/[^\d]/g, '');
          typed.value = digits;
          const n = Math.min(30000, Math.max(0, Number(digits) || 0));
          plan.budget = String(n);
          plan.budgetScope = '';
          out.textContent = '€ ' + n;
          changed(); saveDraft();
        });
        el.querySelectorAll('[data-budget-mode]').forEach(btn => btn.onclick = () => {
          plan._budgetEntry = btn.getAttribute('data-budget-mode');
          if (plan._budgetEntry === 'slider') {
            const snapped = Math.min(30000, Math.max(250, Math.round((Number(plan.budget) || 1500) / 50) * 50));
            plan.budget = String(snapped);
          }
          render();
        });
        const unk = q('[data-budget-unknown]');
        if (unk) unk.onclick = () => { plan.budget = plan.budget || '1500'; if (range) paint(); changed(); tryAdvance(); };
        paint();
      }
      if (s.kind === 'fields') {
        const wireAges = () => {
          el.querySelectorAll('[data-age]').forEach(btn => btn.onclick = () => {
            plan.childAges[Number(btn.getAttribute('data-age').slice(3))] = btn.getAttribute('data-age-value');
            const box = q('[data-ages]');
            if (box) box.outerHTML = agesHTML(s);
            wireAges();
            changed(); saveDraft();
          });
        };
        wireAges();
      }
      if (s.kind === 'chips') {
        const applyCount = value => {
          plan[s.key] = value;
          if (s.key === 'children') plan.childAges = Array.from({ length: plan.children }, (_, i) => plan.childAges[i] || '');
          if (s.key === 'adults' || s.key === 'children' || s.key === 'older') plan.group = suggestGroup();
          const box = q('[data-chips]');
          if (box) box.outerHTML = chipsHTML(s);
          wire();
          changed(); refresh(); saveDraft();
        };
        const wire = () => {
          el.querySelectorAll('[data-chip]').forEach(btn => btn.onclick = () => {
            const label = btn.getAttribute('data-chip');
            applyCount(label === '10+' ? Math.max(10, Number(plan[s.key] || 0)) : Number(label));
          });
          el.querySelectorAll('[data-step]').forEach(btn => btn.onclick = () => {
            const next = Math.min(s.max, Math.max(10, Number(plan[s.key] || 0) + Number(btn.getAttribute('data-step'))));
            applyCount(next);
          });
        };
        wire();
      }
      if (s.kind === 'calendar') {
        const redraw = () => { const box = q('[data-cal]'); if (box) box.outerHTML = calendarHTML(s); wireCalendar(el, s); changed(); saveDraft(); };
        const wireCalendar = (rootEl, step) => {
          rootEl.querySelector('[data-cal-prev]')?.addEventListener('click', () => {
            if (plan._calM === 0) { plan._calY -= 1; plan._calM = 11; } else plan._calM -= 1;
            redraw();
          });
          rootEl.querySelector('[data-cal-next]')?.addEventListener('click', () => {
            if (plan._calM === 11) { plan._calY += 1; plan._calM = 0; } else plan._calM += 1;
            redraw();
          });
          rootEl.querySelectorAll('[data-day]').forEach(btn => btn.onclick = () => {
            const value = btn.getAttribute('data-day');
            if (step.field) plan[step.field] = value;
            else if (step.mode === 'single') plan.preferred = value;
            else if (!plan.arrival || plan.departure) { plan.arrival = value; plan.departure = ''; plan.nights = ''; }
            else if (value < plan.arrival) { plan.departure = plan.arrival; plan.arrival = value; plan.nights = nightsBetween(plan.arrival, plan.departure); }
            else { plan.departure = value; plan.nights = nightsBetween(plan.arrival, plan.departure); }
            redraw();
          });
        };
        wireCalendar(el, s);
      }
      if (s.kind === 'months') {
        const redraw = () => { const box = q('[data-months]'); if (box) box.outerHTML = monthsHTML(); wireMonths(el); changed(); saveDraft(); };
        const wireMonths = rootEl => {
          rootEl.querySelector('[data-year-prev]')?.addEventListener('click', () => { plan._monthYear -= 1; redraw(); });
          rootEl.querySelector('[data-year-next]')?.addEventListener('click', () => { plan._monthYear += 1; redraw(); });
          rootEl.querySelectorAll('[data-month]').forEach(btn => btn.onclick = () => {
            const key = btn.getAttribute('data-month');
            const set = new Set(String(plan.month || '').split(',').map(p => p.trim()).filter(p => /^\d{4}-\d{2}$/.test(p)));
            if (set.has(key)) set.delete(key); else set.add(key);
            plan.month = [...set].sort().join(', ');
            redraw();
          });
        };
        wireMonths(el);
      }
      if (s.kind === 'counts') {
        const bindCounts = () => {
          el.querySelectorAll('[data-count]').forEach(btn => btn.onclick = () => {
            const spec = s.counts.find(c => c.key === btn.getAttribute('data-count'));
            const next = Math.min(spec.max, Math.max(spec.min, Number(plan[spec.key] || 0) + Number(btn.getAttribute('data-dir'))));
            plan[spec.key] = next;
            const box = q('.cz-counts');
            if (box) box.outerHTML = countsHTML(s);
            bindCounts();
            changed(); saveDraft();
          });
        };
        bindCounts();
      }
      const skip = q('[data-skip]');
      if (skip) skip.onclick = () => advance();
      if (el.tagName === 'FORM') el.onsubmit = e => { e.preventDefault(); tryAdvance(); };
      syncActionArrow(el, s, false);
    }

    function chrome() {
      const s = current();
      const DONE = steps.length - 1;
      back.disabled = index === 0 || index === DONE;
      forward.disabled = index >= DONE - 1 || index + 1 > reachedIndex();
      back.setAttribute('aria-label', t.back);
      forward.setAttribute('aria-label', t.next);
      const group = s.group, last = t.groups.length - 1;
      const info = t.groups.map((label, g) => {
        if (index === DONE) return g === last ? { label, current: true } : { label, complete: true };
        if (g < group) return { label, complete: true };
        if (g > group) return { label };
        return { label, current: true };
      });
      if (!foot.children.length) foot.innerHTML = t.groups.map(label => '<li><span class="wl-sr">' + label + '</span></li>').join('');
      const stepName = popup.querySelector('[data-wl-step-name]');
      const active = info.find(d => d.current);
      if (stepName && active) stepName.textContent = active.label;
      info.forEach((d, i) => {
        const li = foot.children[i];
        li.toggleAttribute('data-complete', !!d.complete);
        li.toggleAttribute('data-current', !!d.current);
        li.querySelector('.wl-sr').textContent = d.label;
        if (d.current) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
      });
    }

    function go(i) {
      index = i;
      refresh();
      const r = reachedIndex();
      if (index > r || !reachedId) reachedId = steps[index].id;
      render();
    }
    function setBusy(yes) {
      busy = yes;
      const b = screen && screen.querySelector('[data-wl-submit], [data-wl-next]');
      if (b) { b.disabled = yes; b.toggleAttribute('data-busy', yes); }
    }
    function tryAdvance() {
      if (screen && screen.wlValidate && !screen.wlValidate()) return;
      advance();
    }
    async function advance() {
      if (busy) return;
      refresh();
      const s = current();
      if (s.kind === 'done') return;
      if (s.id === 'privacy') { await send(); return; }
      const from = screen;
      setBusy(true);
      await new Promise(r => later(r, delay));
      busy = false;
      if (from !== screen) return;
      refresh();
      go(Math.min(index + 1, steps.length - 1));
    }
    async function send() {
      if (busy) return;
      busy = true;
      setBusy(true);
      try {
        const result = await opts.submit(plan, lang);
        sentSummary = result && result.summary ? result.summary : '';
        try { sessionStorage.removeItem(DRAFT_KEY); } catch (e) { /* ignore */ }
      } finally {
        busy = false;
      }
      go(steps.length - 1);
      sweep();
    }

    function open() {
      clearTimeout(closing);
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      if (!dialog.open) {
        dialog.showModal();
        if (screen) { screen.remove(); screen = null; }
        body.textContent = '';
        render();
      }
      void dialog.offsetWidth;
      dialog.setAttribute('data-shown', '');
      focusStep();
    }
    function close() {
      if (!dialog.open) return;
      dialog.removeAttribute('data-shown');
      closing = later(() => {
        dialog.close();
        busy = false; stopSweep();
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        const btn = document.querySelector('[data-plan-reopen]');
        if (btn) btn.focus({ preventScroll: true });
      }, reduced.matches ? 0 : 150);
    }

    const canvas = $('[data-wl-sweep]');
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
    let program, loc = {}, raf = 0;
    if (gl) {
      const compile = (type, src) => { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); return sh; };
      program = gl.createProgram();
      gl.attachShader(program, compile(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, 'precision mediump float;\nuniform vec2 res; uniform float time, progress, alpha; uniform vec3 from, to;\nvoid main(){\n  vec2 uv = gl_FragCoord.xy / res;\n  float pos = -.2 + progress * 1.4;\n  float wave = sin(uv.y*6. + time*1.3)*.020 + sin(uv.y*13. - time*.9 + 1.4)*.012 + sin(uv.y*21. + time*1.7 + 2.6)*.006;\n  float d = uv.x - pos - wave;\n  float band = exp(-d*d*14.);\n  vec3 n = normalize(vec3(2.*d*14.*band*.18, 0., 1.));\n  float trail = pow(clamp(.5 - d*1.3, 0., 1.), 2.5) * .30;\n  float body = max(band*.95, trail);\n  float edge = smoothstep(0., .015, uv.y) * smoothstep(1., .985, uv.y);\n  float tt = n.x*.45 + uv.x*1.4 + uv.y*.35 + time*.04;\n  vec3 col = (from + to)*.5 + (from - to)*.5*cos(3.14159265*tt);\n  float spec = pow(clamp(dot(n, normalize(normalize(vec3(.35,.55,.9)) + vec3(0.,0.,1.))), 0., 1.), 80.);\n  float fres = pow(1. - clamp(n.z, 0., 1.), 3.);\n  float fade = mix(.2, 1., 4.*progress*(1. - progress));\n  float a = body*edge*alpha*fade;\n  float hi = band*edge*alpha*fade*.55;\n  gl_FragColor = vec4(col*a + (col*fres*.55 + vec3(spec)*1.1)*hi, min(a + (fres*.4 + spec*.9)*hi, 1.));\n}'));
      gl.linkProgram(program); gl.useProgram(program);
      const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const p = gl.getAttribLocation(program, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
      ['res', 'time', 'progress', 'alpha', 'from', 'to'].forEach(n => loc[n] = gl.getUniformLocation(program, n));
    }
    const rgb = css => { const c = document.createElement('canvas').getContext('2d'); c.fillStyle = css; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3).map(v => v / 255); };
    function stopSweep() { cancelAnimationFrame(raf); if (gl) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); } }
    function sweep() {
      if (!gl || !program || reduced.matches) return;
      cancelAnimationFrame(raf);
      const css = getComputedStyle(root), from = rgb(css.getPropertyValue('--site-color-accent').trim()), to = rgb(css.getPropertyValue('--wl-success-ring').trim());
      const start = performance.now(), SWEEP = 1100, OUT = 700;
      const frame = now => {
        const ms = Math.max(0, now - start), dpr = Math.min(devicePixelRatio || 1, 2);
        const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
        const progress = 1 - Math.pow(1 - Math.min(1, ms / SWEEP), 4);
        const k = Math.min(1, Math.max(0, (ms - SWEEP) / OUT)), alpha = 1 - (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
        if (ms >= SWEEP + OUT) return stopSweep();
        gl.uniform2f(loc.res, w, h); gl.uniform1f(loc.time, ms / 1000); gl.uniform1f(loc.progress, progress); gl.uniform1f(loc.alpha, alpha);
        gl.uniform3fv(loc.from, from); gl.uniform3fv(loc.to, to);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    }

    $('[data-wl-close]').addEventListener('click', close);
    back.addEventListener('click', () => { if (index === 0 || current().kind === 'done') return; busy = false; refresh(); go(index - 1); });
    forward.addEventListener('click', () => {
      if (forward.disabled) return;
      if (screen && screen.wlValidate && !screen.wlValidate()) return;
      busy = false; refresh(); go(index + 1);
    });
    dialog.addEventListener('cancel', e => { e.preventDefault(); close(); });
    dialog.addEventListener('click', e => {
      if (e.target === dialog || e.target.hasAttribute('data-wl-shade') || e.target.hasAttribute('data-wl-center') || e.target.hasAttribute('data-wl-sweep')) close();
    });
    dialog.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      const f = [...popup.querySelectorAll('button, a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])')]
        .filter(x => !x.disabled && !x.closest('[hidden]') && !x.closest('[inert]') && x.getClientRects().length);
      if (!f.length) { e.preventDefault(); popup.focus(); return; }
      const first = f[0], last = f[f.length - 1], active = document.activeElement;
      if (e.shiftKey && (active === first || active === popup || !popup.contains(active))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (active === last || !popup.contains(active))) { e.preventDefault(); first.focus(); }
    });

    const api = {
      steps: () => steps.map(s => ({ id: s.id, kind: s.kind, group: s.group, title: s.title })),
      index: () => index,
      plan: () => plan,
      open, close,
      go,
    };
    global.SDTPlanFlow = api;
    if (opts.autoOpen !== false) open();
    return api;
  }

  global.SDTPlanPopup = { mount, COPY };
})(window);
