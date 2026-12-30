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
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.2 4.2 4.2L19 7.5"/></svg>',
  };
  const OPTION_ICON = {
    holiday: 'suitcase', break: 'calendar', experience: 'compass',
    fixed: 'calendar', flex: 'clock', idea: 'compass',
    d12: 'clock', d35: 'calendar', w1: 'calendar',
    solo: 'person', couple: 'heart', family: 'home', friends: 'people', company: 'building',
    acc_mobility: 'person', acc_families: 'home', acc_seniors: 'people', acc_pets: 'heart',
    sv_olb: 'plane', sv_aho: 'plane', sv_cag: 'plane', sv_ports: 'ferry', here: 'pin',
    trasferimento_singolo: 'car', andata_ritorno: 'return', noleggio_conducente: 'guide', rent_a_car: 'key',
    st_hotel: 'building', st_resort: 'spa', st_guesthouse: 'home', st_bb: 'bed', st_agriturismo: 'barn', st_casavacanze: 'key', none: 'compass',
    artigianato: 'craft', enogastronomia: 'fork', cultura: 'landmark', natura: 'mountain', mare: 'wave', guide: 'guide', trasporti: 'bus', sport: 'bike', benessere: 'spa',
    north: 'pin', south: 'pin', east: 'pin', west: 'pin', central: 'mountain',
  };

  const COPY = {
    en: {
      groups: ['Trip', 'People', 'Stay', 'Experiences', 'Contact', 'Done'],
      back: 'Back', next: 'Next', close: 'Close', skip: 'Skip', cont: 'Continue',
      kindTitle: 'What are you planning?',
      kindSub: 'Choose the kind of trip you have in mind.',
      kindHoliday: 'Full holiday', kindHolidayText: 'Several days across Sardinia.',
      kindBreak: 'Weekend or 2 to 3 days', kindBreakText: 'A short escape on the island.',
      kindOne: 'A single experience', kindOneText: 'One tailored activity, within a day.',
      flexTitle: 'How fixed are your dates?',
      flexFixed: 'Fixed dates', flexFixedText: 'I already have a precise date.',
      flexFlex: 'Flexible dates', flexFlexText: 'I can move it earlier or later.',
      flexIdea: 'Just an idea', flexIdeaText: 'I am still considering the period.',
      arrivalTitle: 'When do you arrive?',
      departureTitle: 'When do you leave?',
      preferredTitle: 'Which date do you prefer?',
      monthTitle: 'Which month, or rough period?',
      monthPh: 'For example a month, or flexible',
      windowTitle: 'How far can the dates move?',
      adultsTitle: 'How many adults?',
      childrenTitle: 'How many children?',
      agesTitle: 'How old is each child?',
      olderTitle: 'Any older guests?',
      olderSub: 'You can skip this if it does not apply.',
      groupTitle: 'Who is travelling?',
      accessTitle: 'Any travel needs?',
      accessSub: 'Choose any that apply, or skip.',
      pointTitle: 'Where do you arrive?',
      transferTitle: 'Do you need a transfer?',
      chTripTitle: 'One way, or return?',
      chPickTitle: 'Where should the driver meet you?',
      chDateTitle: 'Pickup date?',
      chTimeTitle: 'Pickup time?',
      chRetDateTitle: 'Return date?',
      chRetTimeTitle: 'Return time?',
      chFromTitle: 'Pickup location?',
      chToTitle: 'Drop-off location?',
      stayTitle: 'Where would you like to stay?',
      roomsTitle: 'How many rooms?',
      wishesTitle: 'What should the stay include?',
      catsTitle: 'What would you like to do?',
      catsSub: 'Choose every interest that fits.',
      specsTitle: (name) => 'Which ' + name.toLowerCase() + ' experiences?',
      eventsTitle: 'Any Top Events in mind?',
      eventsSub: 'Optional. Skip if none.',
      blueTitle: 'Include the Blue Zone?',
      blueYes: 'Yes, include it', blueNo: 'Not this time',
      areasTitle: 'Which areas of Sardinia?',
      placesTitle: 'Places already in mind?',
      placesPh: 'Towns, beaches, or sites',
      modeTitle: 'Private or shared?',
      timeTitle: 'When do you prefer to be out?',
      levelTitle: 'What physical level?',
      langsTitle: 'Which guide languages?',
      paceTitle: 'What pace for the days?',
      dietsTitle: 'Any dietary needs?',
      allergiesTitle: 'Any food allergies?',
      allergiesPh: 'Write them here, or say none',
      cuisineTitle: 'Which cuisine?',
      budgetTitle: 'What is the total budget?',
      budgetSub: 'Total for the whole trip, in euro.',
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
      privacyTitle: 'May we use these details to reply?',
      privacyYes: 'Yes, I agree',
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
      kindHoliday: 'Vacanza completa',       kindHolidayText: 'Più giorni per vivere la Sardegna.',
      kindBreak: 'Weekend o 2 o 3 giorni', kindBreakText: 'Una breve fuga sull\'isola.',
      kindOne: 'Una singola esperienza', kindOneText: 'Un\'attività su misura, in giornata.',
      flexTitle: 'Quanto sono fisse le date?',
      flexFixed: 'Date fisse', flexFixedText: 'Ho già una data precisa.',
      flexFlex: 'Date flessibili', flexFlexText: 'Posso anticipare o posticipare.',
      flexIdea: 'Solo un idea', flexIdeaText: 'Sto ancora valutando il periodo.',
      arrivalTitle: 'Quando arrivi?',
      departureTitle: 'Quando riparti?',
      preferredTitle: 'Quale data preferisci?',
      monthTitle: 'Quale mese, o periodo indicativo?',
      monthPh: 'Per esempio un mese, o flessibile',
      windowTitle: 'Di quanto possono spostarsi le date?',
      adultsTitle: 'Quanti adulti?',
      childrenTitle: 'Quanti bambini?',
      agesTitle: 'Quanti anni ha ogni bambino?',
      olderTitle: 'Ci sono ospiti anziani?',
      olderSub: 'Puoi saltare se non serve.',
      groupTitle: 'Chi viaggia?',
      accessTitle: 'Ci sono esigenze di viaggio?',
      accessSub: 'Scegli quelle che servono, oppure salta.',
      pointTitle: 'Dove arrivi?',
      transferTitle: 'Ti serve un transfer?',
      chTripTitle: 'Solo andata, o andata e ritorno?',
      chPickTitle: 'Dove deve incontrarti l autista?',
      chDateTitle: 'Data del pickup?',
      chTimeTitle: 'Ora del pickup?',
      chRetDateTitle: 'Data del ritorno?',
      chRetTimeTitle: 'Ora del ritorno?',
      chFromTitle: 'Luogo di pickup?',
      chToTitle: 'Luogo di destinazione?',
      stayTitle: 'Dove vorresti soggiornare?',
      roomsTitle: 'Quante camere?',
      wishesTitle: 'Cosa deve includere il soggiorno?',
      catsTitle: 'Cosa vorresti fare?',
      catsSub: 'Scegli tutti gli interessi che ti riguardano.',
      specsTitle: (name) => 'Quali esperienze di ' + name.toLowerCase() + '?',
      eventsTitle: 'Hai in mente qualche Top Evento?',
      eventsSub: 'Facoltativo. Salta se non ce ne sono.',
      blueTitle: 'Includere la Blue Zone?',
      blueYes: 'Sì, includila', blueNo: 'Non questa volta',
      areasTitle: 'Quali zone della Sardegna?',
      placesTitle: 'Hai gia dei luoghi in mente?',
      placesPh: 'Paesi, spiagge o siti',
      modeTitle: 'Privata o condivisa?',
      timeTitle: 'Quando preferisci uscire?',
      levelTitle: 'Quale livello fisico?',
      langsTitle: 'In quali lingue può accompagnarti la guida?',
      paceTitle: 'Che ritmo per le giornate?',
      dietsTitle: 'Ci sono esigenze alimentari?',
      allergiesTitle: 'Ci sono allergie alimentari?',
      allergiesPh: 'Scrivile qui, oppure indica che non ce ne sono',
      cuisineTitle: 'Quale cucina?',
      budgetTitle: 'Qual è il budget totale?',
      budgetSub: 'Totale per l intero viaggio, in euro.',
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
      privacyTitle: 'Possiamo usare questi dati per risponderti?',
      privacyYes: 'Sì, acconsento',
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
    if (!root || root.dataset.ready) return global.SDTPlanFlow;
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
    let plan = Object.assign(emptyPlan(), opts.seed || {});
    if (!plan.language) plan.language = lang;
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

    function buildSteps() {
      const S = [];
      const add = s => S.push(s);
      add({ id: 'kind', kind: 'single', group: 0, key: 'kind', layout: 'cards', cols: 1, title: t.kindTitle, sub: t.kindSub, options: () => [
        { value: 'holiday', label: t.kindHoliday, small: t.kindHolidayText, icon: 'suitcase' },
        { value: 'break', label: t.kindBreak, small: t.kindBreakText, icon: 'calendar' },
        { value: 'experience', label: t.kindOne, small: t.kindOneText, icon: 'compass' },
      ] });
      add({ id: 'flex', kind: 'single', group: 0, key: 'flex', layout: 'cards', title: t.flexTitle, options: () => [
        { value: 'fixed', label: t.flexFixed, small: t.flexFixedText, icon: 'calendar' },
        { value: 'flex', label: t.flexFlex, small: t.flexFlexText, icon: 'calendar' },
        { value: 'idea', label: t.flexIdea, small: t.flexIdeaText, icon: 'compass' },
      ] });
      if (plan.flex === 'fixed' && holiday()) {
        add({ id: 'arrival', kind: 'text', group: 0, field: 'arrival', type: 'date', title: t.arrivalTitle, validate: v => v ? null : t.needDate });
        add({ id: 'departure', kind: 'text', group: 0, field: 'departure', type: 'date', title: t.departureTitle, validate: v => {
          if (!v) return t.needDate;
          if (plan.arrival && v < plan.arrival) return t.needOrder;
          return null;
        } });
      } else if (plan.flex === 'fixed' || plan.flex === 'flex') {
        add({ id: 'preferred', kind: 'text', group: 0, field: 'preferred', type: 'date', title: t.preferredTitle, validate: v => v ? null : t.needDate });
      }
      if (plan.flex === 'flex') {
        add({ id: 'flexWindow', kind: 'single', group: 0, key: 'flexWindow', layout: 'pills', title: t.windowTitle, options: () => optsOf(data.FLEX_SPAN) });
      }
      if (plan.flex === 'idea') {
        add({ id: 'month', kind: 'text', group: 0, field: 'month', title: t.monthTitle, placeholder: t.monthPh, validate: v => v.trim() ? null : t.need });
      }
      add({ id: 'adults', kind: 'slider', group: 1, key: 'adults', min: 1, max: 20, step: 1, title: t.adultsTitle });
      add({ id: 'children', kind: 'slider', group: 1, key: 'children', min: 0, max: 10, step: 1, title: t.childrenTitle });
      if (plan.children > 0) add({ id: 'ages', kind: 'fields', group: 1, title: t.agesTitle, fields: Array.from({ length: plan.children }, (_, i) => ({ key: 'age' + i, label: (lang === 'it' ? 'Bambino ' : 'Child ') + (i + 1), validate: v => v.trim() ? null : t.need })) });
      add({ id: 'older', kind: 'slider', group: 1, key: 'older', min: 0, max: 10, step: 1, title: t.olderTitle, sub: t.olderSub, optional: true });
      add({ id: 'group', kind: 'single', group: 1, key: 'group', layout: 'pills', title: t.groupTitle, options: () => optsOf(data.GROUPS, 'people') });
      add({ id: 'access', kind: 'multi', group: 1, key: 'access', layout: 'cards', optional: true, title: t.accessTitle, sub: t.accessSub, options: () => optsOf(data.ACCESS) });
      if (holiday()) {
        add({ id: 'arrivalPoint', kind: 'single', group: 2, key: 'arrivalPoint', layout: 'cards', title: t.pointTitle, options: () => optsOf(data.ARRIVALS, 'pin') });
        add({ id: 'transfer', kind: 'single', group: 2, key: 'transfer', layout: 'cards', title: t.transferTitle, options: () => optsOf(data.TRANSFERS, 'car') });
        if (plan.transfer === 'noleggio_conducente') {
          add({ id: 'chauffeurTrip', kind: 'single', group: 2, key: 'chauffeurTrip', layout: 'pills', title: t.chTripTitle, options: () => [
            { value: 'oneway', label: lang === 'it' ? 'Solo andata' : 'One way' },
            { value: 'return', label: lang === 'it' ? 'Andata e ritorno' : 'Return' },
          ] });
          add({ id: 'chauffeurPickup', kind: 'single', group: 2, key: 'chauffeurPickup', layout: 'pills', title: t.chPickTitle, options: () => [
            { value: 'airport', label: lang === 'it' ? 'Aeroporto' : 'Airport' },
            { value: 'hotel', label: 'Hotel' },
            { value: 'other', label: lang === 'it' ? 'Altro' : 'Other' },
          ] });
          add({ id: 'chauffeurDate', kind: 'text', group: 2, field: 'chauffeurDate', type: 'date', title: t.chDateTitle, validate: v => v ? null : t.needDate });
          add({ id: 'chauffeurTime', kind: 'text', group: 2, field: 'chauffeurTime', type: 'time', title: t.chTimeTitle, validate: v => v ? null : t.need });
          if (plan.chauffeurTrip === 'return') {
            add({ id: 'chauffeurReturnDate', kind: 'text', group: 2, field: 'chauffeurReturnDate', type: 'date', title: t.chRetDateTitle, validate: v => v ? null : t.needDate });
            add({ id: 'chauffeurReturnTime', kind: 'text', group: 2, field: 'chauffeurReturnTime', type: 'time', title: t.chRetTimeTitle, validate: v => v ? null : t.need });
          }
          add({ id: 'chauffeurFrom', kind: 'text', group: 2, field: 'chauffeurFrom', title: t.chFromTitle, validate: v => v.trim() ? null : t.need });
          add({ id: 'chauffeurTo', kind: 'text', group: 2, field: 'chauffeurTo', title: t.chToTitle, validate: v => v.trim() ? null : t.need });
        }
        add({ id: 'stay', kind: 'single', group: 2, key: 'stay', layout: 'cards', title: t.stayTitle, options: () => optsOf(data.STAYS, 'home') });
        if (plan.stay && plan.stay !== 'none') {
          add({ id: 'rooms', kind: 'text', group: 2, field: 'rooms', title: t.roomsTitle, placeholder: '1', validate: v => v.trim() ? null : t.need });
          add({ id: 'wishes', kind: 'multi', group: 2, key: 'wishes', layout: 'pills', title: t.wishesTitle, options: () => optsOf(data.WISHES) });
        }
      }
      add({ id: 'categories', kind: 'multi', group: 3, key: 'categories', layout: 'cards', title: t.catsTitle, sub: t.catsSub, options: () => data.CATEGORIES.map(c => ({ value: c.id, label: c[lang], icon: OPTION_ICON[c.id] || 'compass' })) });
      data.CATEGORIES.forEach(cat => {
        if (!plan.categories.includes(cat.id) || !cat.items.length) return;
        add({ id: 'specs-' + cat.id, kind: 'multi', group: 3, key: 'specs', filter: cat.items.map(i => i.id), layout: 'pills', title: t.specsTitle(cat[lang]), options: () => optsOf(cat.items) });
      });
      add({ id: 'events', kind: 'multi', group: 3, key: 'events', layout: 'pills', optional: true, title: t.eventsTitle, sub: t.eventsSub, options: () => data.EVENTS.map(e => ({ value: e.id, label: e[lang] })) });
      add({ id: 'blueZone', kind: 'single', group: 3, key: 'blueChoice', layout: 'pills', title: t.blueTitle, options: () => [
        { value: 'yes', label: t.blueYes }, { value: 'no', label: t.blueNo },
      ] });
      add({ id: 'areas', kind: 'multi', group: 3, key: 'areas', layout: 'pills', title: t.areasTitle, options: () => optsOf(data.AREAS, 'pin') });
      add({ id: 'places', kind: 'text', group: 3, field: 'places', optional: true, title: t.placesTitle, placeholder: t.placesPh });
      add({ id: 'mode', kind: 'single', group: 3, key: 'mode', layout: 'pills', title: t.modeTitle, options: () => optsOf(data.MODES) });
      add({ id: 'bands', kind: 'multi', group: 3, key: 'bands', layout: 'pills', title: t.timeTitle, options: () => optsOf(data.BANDS) });
      if (needsLevel()) add({ id: 'level', kind: 'single', group: 3, key: 'level', layout: 'pills', title: t.levelTitle, options: () => optsOf(data.LEVELS) });
      add({ id: 'langs', kind: 'multi', group: 3, key: 'langs', layout: 'pills', title: t.langsTitle, options: () => optsOf(data.LANGS) });
      add({ id: 'pace', kind: 'single', group: 3, key: 'pace', layout: 'pills', title: t.paceTitle, options: () => optsOf(data.PACE) });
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
      add({ id: 'channel', kind: 'single', group: 4, key: 'channel', layout: 'pills', title: t.channelTitle, options: () => optsOf(data.CHANNELS) });
      add({ id: 'language', kind: 'single', group: 4, key: 'language', layout: 'pills', title: t.languageTitle, options: () => optsOf(data.LANGS) });
      add({ id: 'privacy', kind: 'single', group: 4, key: 'privacyChoice', layout: 'pills', title: t.privacyTitle, options: () => [{ value: 'yes', label: t.privacyYes }] });
      add({ id: 'done', kind: 'done', group: 5, title: t.doneTitle });
      return S;
    }

    let steps = buildSteps();
    const current = () => steps[index];
    function refresh() {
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
        if (s.key === 'privacyChoice') return plan.privacy ? 'yes' : '';
        return plan[s.key] || '';
      }
      if (s.kind === 'multi') return plan[s.key] || [];
      if (s.kind === 'slider') return plan[s.key];
      return plan[s.field] || '';
    }
    function stepValid(s) {
      if (!s) return true;
      if (s.kind === 'single') return s.optional || Boolean(valueOf(s));
      if (s.kind === 'multi') {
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
      if (s.kind === 'slider') return true;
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
      kind: 'compass', flex: 'calendar', arrival: 'calendar', departure: 'calendar', preferred: 'calendar', month: 'calendar', flexWindow: 'calendar',
      adults: 'people', children: 'people', ages: 'people', older: 'people', group: 'people', access: 'heart',
      arrivalPoint: 'pin', transfer: 'car', chauffeurTrip: 'car', chauffeurPickup: 'pin', chauffeurDate: 'calendar', chauffeurTime: 'clock',
      chauffeurReturnDate: 'calendar', chauffeurReturnTime: 'clock', chauffeurFrom: 'pin', chauffeurTo: 'pin',
      stay: 'home', rooms: 'home', wishes: 'home', categories: 'heart', events: 'spark', blueZone: 'leaf', areas: 'pin', places: 'pin',
      mode: 'compass', bands: 'clock', level: 'leaf', langs: 'chat', pace: 'compass', diets: 'fork', allergies: 'fork', cuisine: 'fork',
      budget: 'wallet', includes: 'wallet', occasion: 'spark', notes: 'note', name: 'person', email: 'mail', phone: 'phone',
      country: 'globe', channel: 'chat', language: 'chat', privacy: 'lock',
    };
    function questionIcon(s) {
      const key = STEP_ICON[s.id] || (String(s.id).indexOf('specs-') === 0 ? 'leaf' : 'compass');
      const paths = QPATH[key] || QPATH.compass;
      return '<svg class="wl-check wl-qicon" width="64" height="64" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="currentColor"/><g fill="none" stroke="#fff" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + paths.replace(/<(path|circle|rect) /g, '<$1 stroke-dasharray="1" ') + '</g></svg>';
    }
    function headHTML(s) {
      return '<div class="wl-qicon-wrap">' + questionIcon(s) + '</div><div class="wl-head-block" data-wl-in>' + titleHTML(s.title) + (s.sub ? '<p class="cz-sub">' + esc(s.sub) + '</p>' : '') + '</div>';
    }
    function playMark(svg) {
      if (!svg) return;
      const c = svg.querySelector('circle');
      anim(c, { scale: [.6, 1] }, { duration: 250, delay: 100, easing: 'cubic-bezier(.34,1.56,.64,1)' });
      anim(c, { opacity: [0, 1] }, { duration: 200, delay: 100, easing: 'ease-out' });
      svg.querySelectorAll('path, rect, g circle').forEach(p => {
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
      const cls = ['cz-options', layout === 'pills' ? 'cz-pills' : '', layout !== 'pills' && s.cols ? 'cz-cols-' + s.cols : ''].join(' ');
      return '<div class="' + cls + '" role="' + (multi ? 'group' : 'radiogroup') + '">' + s.options().map(x =>
        '<button type="button" class="cz-opt" data-value="' + esc(x.value) + '" ' + (multi ? 'aria-pressed="' : 'aria-checked="') + selected(x.value) + '">' +
        (x.icon && ICO[x.icon] ? '<span class="cz-opt__ico">' + ICO[x.icon] + '</span>' : '') +
        '<span class="cz-opt__txt"><b>' + esc(x.label) + '</b>' + (x.small ? '<small>' + esc(x.small) + '</small>' : '') + '</span>' +
        '<span class="cz-opt__check" aria-hidden="true">' + ICO.check + '</span></button>').join('') + '</div>';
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
        return make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in>' +
          '<div class="wl-row" data-wl-row><div class="wl-grow"><label class="wl-ring"><input data-wl-input type="' + (s.type || 'text') + '" autocomplete="' + (s.autocomplete || 'off') + '" aria-label="' + esc(s.title) + '" placeholder="' + esc(s.placeholder || '') + '" value="' + esc(v) + '"></label></div><div class="wl-spacer"></div><div class="wl-send" data-wl-send></div></div>' +
          '<div data-wl-note aria-live="polite"></div>' +
          (s.optional ? '<button type="button" class="wl-btn wl-skip" data-wl-skip>' + t.skip + '</button>' : '') + '</div></div></form>');
      }
      if (s.kind === 'textarea') {
        const v = plan[s.field] || '';
        return make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in>' +
          '<div class="wl-row cz-area-row" data-wl-row><div class="wl-grow wl-area"><label class="wl-ring"><textarea data-wl-input rows="4" aria-label="' + esc(s.title) + '" placeholder="' + esc(s.placeholder || '') + '">' + esc(v) + '</textarea></label></div><div class="wl-spacer"></div><div class="wl-send" data-wl-send></div></div>' +
          '<div data-wl-note aria-live="polite"></div></div></div></form>');
      }
      if (s.kind === 'fields') {
        return make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in><div class="cz-fields" data-wl-row>' +
          s.fields.map(f => '<div class="cz-field"><span>' + esc(f.label) + '</span><label class="wl-ring"><input data-age="' + f.key + '" type="text" inputmode="numeric" value="' + esc(plan.childAges[Number(f.key.slice(3))] || '') + '" aria-label="' + esc(f.label) + '"></label></div>').join('') +
          '</div>' + actionsHTML(s) + '</div></div></form>');
      }
      if (s.kind === 'slider' || s.kind === 'budget') {
        const isBudget = s.kind === 'budget';
        const min = isBudget ? 250 : s.min, max = isBudget ? 30000 : s.max, step = isBudget ? 50 : s.step;
        if (isBudget && !String(plan.budget || '').trim()) plan.budget = '1500';
        const val = isBudget ? (Number(plan.budget) || 1500) : Number(plan[s.key] || 0);
        const shown = isBudget ? ('€ ' + val) : String(val);
        return make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in><div class="cz-budget" data-wl-row>' +
          '<output class="cz-budget__value" data-budget-output>' + esc(shown) + '</output>' +
          '<input class="cz-range" type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '" aria-label="' + esc(s.title) + '">' +
          '<div class="cz-scale"><span>' + min + '</span><span>' + max + (isBudget ? '+' : '') + '</span></div>' +
          (isBudget ? '<button type="button" class="wl-btn cz-unknown" data-budget-unknown>' + t.budgetUnknown + '</button>' : '') +
          '</div>' + actionsHTML(s) + '</div></div></form>');
      }
      const many = s.options().length > 8;
      const lots = s.options().length > 12;
      return make('<form novalidate class="wl-screen' + (many ? ' cz-top cz-many' : '') + (lots ? ' cz-lots' : '') + '"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' +
        '<div class="cz-group' + (many ? ' cz-scroll' : '') + '" data-wl-row>' + optionsHTML(s) + '</div>' + actionsHTML(s) + '</div></div></form>');
    }

    const WA_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
    const GM_ICON = '<svg width="22" height="17" viewBox="52 42 88 66" aria-hidden="true"><path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6"/><path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15"/><path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2"/><path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92"/><path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2"/></svg>';
    const PDF_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/></svg>';
    function renderDone(s) {
      return make('<div class="wl-screen wl-done wl-contact-done">' +
        '<div data-wl-in><img class="wl-logo" src="' + esc(opts.logoSrc || '/sardinia-logo.webp') + '" alt="Sardinia Discovery Travels"></div>' +
        '<div data-wl-in><svg class="wl-check" width="48" height="48" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="currentColor"/><path d="M8.35 12.46 11.16 15.25 15.85 8.75" pathLength="1" stroke="#fff" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1"/></svg></div>' +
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
      if (dialog.open) focusStep();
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
      if (s.kind === 'text' || s.kind === 'textarea') {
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
        input.addEventListener('input', () => {
          plan[s.field] = input.value;
          ring.removeAttribute('data-invalid'); if (note) note.innerHTML = '';
          sync(); chrome();
        });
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

      if (s.kind === 'single' || s.kind === 'multi') {
        el.querySelectorAll('.cz-opt').forEach(btn => btn.onclick = () => {
          const v = btn.dataset.value, multi = s.kind === 'multi';
          if (multi) {
            const list = (plan[s.key] || []).slice();
            const i = list.indexOf(v);
            if (i >= 0) list.splice(i, 1); else list.push(v);
            if (s.key === 'areas' && v === 'none') plan.areas = list.includes('none') ? ['none'] : list.filter(x => x !== 'none');
            else if (s.key === 'areas') plan.areas = list.filter(x => x !== 'none');
            else plan[s.key] = list;
          } else if (s.key === 'blueChoice') { plan.blueZone = v === 'yes'; plan._blueSet = true; }
          else if (s.key === 'privacyChoice') plan.privacy = v === 'yes';
          else plan[s.key] = plan[s.key] === v ? '' : v;
          if (s.key === 'kind') { plan.arrival = ''; plan.departure = ''; plan.preferred = ''; plan.month = ''; plan.flex = ''; plan.flexWindow = ''; }
          refresh();
          el.querySelectorAll('.cz-opt').forEach(b => {
            const bv = b.dataset.value;
            const on = multi ? (plan[s.key] || []).includes(bv) : valueOf(s) === bv;
            b.setAttribute(multi ? 'aria-pressed' : 'aria-checked', String(on));
          });
          changed();
        });
      }
      if (s.kind === 'slider' || s.kind === 'budget') {
        const range = q('.cz-range'), out = q('[data-budget-output]');
        const paint = () => {
          const v = Number(range.value), min = Number(range.min), max = Number(range.max);
          range.style.setProperty('--p', ((v - min) / (max - min) * 100) + '%');
          out.textContent = s.kind === 'budget' ? ('€ ' + v) : String(v);
        };
        range.addEventListener('input', () => {
          if (s.kind === 'budget') plan.budget = range.value;
          else plan[s.key] = Number(range.value);
          if (s.key === 'children') plan.childAges = Array.from({ length: plan.children }, (_, i) => plan.childAges[i] || '');
          paint(); changed(); refresh();
        });
        const unk = q('[data-budget-unknown]');
        if (unk) unk.onclick = () => { plan.budget = plan.budget || '1500'; paint(); changed(); tryAdvance(); };
        paint();
      }
      if (s.kind === 'fields') {
        el.querySelectorAll('[data-age]').forEach(inp => inp.addEventListener('input', () => {
          plan.childAges[Number(inp.dataset.age.slice(3))] = inp.value;
          changed();
        }));
      }
      const skip = q('[data-skip]');
      if (skip) skip.onclick = () => advance();
      if (el.tagName === 'FORM') el.onsubmit = e => { e.preventDefault(); tryAdvance(); };
      syncActionArrow(el, s, false);
    }

    const MARK = '<span class="wl-mark" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke-width="1.5"><circle class="wl-track" cx="12" cy="12" r="9"/><circle class="wl-prog" cx="12" cy="12" r="9" pathLength="1" stroke-linecap="round" transform="rotate(-90 12 12)" style="stroke-dashoffset:1;opacity:0"/></svg><svg class="wl-full" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="currentColor"/><path d="M7.75 12.46 10.56 15.25 15.25 8.75" pathLength="1" stroke="#fff" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span></span>';
    function chrome() {
      const s = current();
      const DONE = steps.length - 1;
      back.disabled = index === 0 || index === DONE;
      forward.disabled = index >= DONE - 1 || index + 1 > reachedIndex();
      back.setAttribute('aria-label', t.back);
      forward.setAttribute('aria-label', t.next);
      const group = s.group, last = t.groups.length - 1;
      const info = t.groups.map((label, g) => {
        if (g === last) return index === DONE ? { label, complete: true, on: true } : { label };
        if (index === DONE || g < group) return { label, complete: true, on: true };
        if (g > group) return { label };
        const members = steps.map((x, i) => x.group === g ? i : -1).filter(i => i >= 0);
        const pos = members.indexOf(index);
        return { label, progress: (pos + 1) / (members.length + 1), on: true };
      });
      if (!foot.children.length) foot.innerHTML = t.groups.map(() => '<li>' + MARK + '</li>').join('');
      info.forEach((d, i) => {
        const li = foot.children[i], ringEl = li.querySelector('.wl-prog'), p = d.complete ? 1 : d.progress || 0;
        li.toggleAttribute('data-on', !!d.on); li.toggleAttribute('data-complete', !!d.complete);
        ringEl.style.strokeDashoffset = 1 - p; ringEl.style.opacity = p ? 1 : 0;
        li.lastChild.textContent = d.label;
        if (d.on && !d.complete) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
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
