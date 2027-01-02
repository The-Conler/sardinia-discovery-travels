/* Availability and basket request pop-up.
   Same CONLER modal engine and SDT dark brand as Plan your trip:
   one question per screen, teal glyph, no scrolling inside the card. */
(function (global) {
  'use strict';

  const WA = 'https://wa.me/393758474768';
  const MAIL = 'info@sardiniadiscoverytravels.com';

  const ICO = {
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M8 3.5V7M16 3.5V7M3.5 10h17"/></svg>',
    people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5S14 16 14.5 19"/><circle cx="17" cy="9" r="2.2"/><path d="M16 14.6c2 .3 3.6 1.6 4.2 4.4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.2 4.2 4.2L19 7.5"/></svg>',
    boat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15h16l-1.6 4H5.6z"/><path d="M7 15V9h10v6M12 9V6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11z"/><circle cx="12" cy="10" r="2.2"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v4.2L15 14"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.5-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z"/></svg>',
    whatsapp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
    gmail: '<svg width="22" height="17" viewBox="52 42 88 66" aria-hidden="true"><path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6"/><path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15"/><path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2"/><path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92"/><path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2"/></svg>',
  };

  const COPY = {
    en: {
      groupsExp: ['Date', 'Guests', 'Contact', 'Done'],
      groupsBasket: ['Trip', 'Contact', 'Done'],
      back: 'Back', next: 'Next', close: 'Close', skip: 'Skip', cont: 'Continue',
      dateTitle: 'Which date do you prefer?',
      dateNeed: 'Choose a date to check availability.',
      guestsTitle: 'How many guests?',
      guestsMax: (n) => 'This experience takes up to ' + n + ' guests.',
      boatTitle: 'Which boat?',
      departTitle: 'Where do you depart from?',
      typeTitle: 'Shared or private?',
      shared: 'Shared tour', sharedText: 'Share the experience with other travellers.',
      private: 'Exclusive / private booking', privateText: 'The boat is reserved for your group.',
      estimate: 'Estimate', privateBoat: 'Private boat',
      noRateSeason: 'This date has no rate in the table. The listed season is April–October.',
      noRateTable: 'This date has no rate in the published table.',
      basketTitle: 'Add this to your trip selection?',
      basketAdd: 'Add to my trip', basketOn: 'In my trip selection',
      basketKeep: 'Keep it in the selection', basketOff: 'Leave it out for now',
      selectedTitle: 'Your selected experiences',
      selectedSub: 'Review each experience, then add your details.',
      removeLine: 'Remove',
      prevPage: 'Previous experiences',
      nextPage: 'Next experiences',
      whenTitle: (name) => 'When for ' + name + '?',
      dateTab: 'Preferred date', periodTab: 'Approximate period',
      periodTitle: 'Which months could work?',
      lineGuests: (name) => 'How many guests for ' + name + '?',
      extraTitle: (label) => label,
      nameTitle: 'What is your name?', namePh: 'Your name',
      emailTitle: 'And your email?', emailPh: 'you@email.com',
      phoneTitle: 'A phone or WhatsApp number?', phonePh: '+39 333 123 4567',
      countryTitle: 'Which country are you in?', countryPh: 'Country',
      channelTitle: 'How should we reply?',
      notesTitle: 'Anything else we should know?', notesPh: 'Your message (optional)...',
      privacyTitle: 'May we use these details to reply?',
      privacyYes: 'Yes, I agree',
      privacyText: 'I have read the Privacy Policy and agree to the processing of my personal data to answer this request (EU Reg. 2016/679)',
      privacyBefore: 'I have read the ',
      privacyAfter: ' and agree to the processing of my personal data to answer this request (EU Reg. 2016/679)',
      doneTitle: 'Thank you. We have your request.',
      doneSub: 'We will reply with availability and the details. You can also write to us now.',
      wa: 'WhatsApp', emailBtn: 'Email', pdf: 'Summary PDF',
      need: 'Complete this step to continue.',
      needPrivacy: 'The privacy consent is required to send.',
      needEmail: 'This email does not look complete.',
      needPhone: 'This number does not look complete.',
      needDate: 'Add a preferred date or an approximate period.',
      needChannel: 'Choose a preferred contact method.',
      fail: 'The request could not be sent. Your details are still here.',
      trust: ['This request is not a confirmed booking.', 'We reply with availability and the details.', 'No payment is taken on this page.'],
      prevMonth: 'Previous month', nextMonth: 'Next month',
      prevYear: 'Previous year', nextYear: 'Next year',
      chooseDate: 'Choose a date', chooseMonth: 'Choose a month',
    },
    it: {
      groupsExp: ['Data', 'Ospiti', 'Contatti', 'Fatto'],
      groupsBasket: ['Viaggio', 'Contatti', 'Fatto'],
      back: 'Indietro', next: 'Avanti', close: 'Chiudi', skip: 'Salta', cont: 'Continua',
      dateTitle: 'Quale data preferisci?',
      dateNeed: 'Scegli una data per verificare la disponibilità.',
      guestsTitle: 'Quante persone?',
      guestsMax: (n) => 'Questa esperienza accetta fino a ' + n + ' persone.',
      boatTitle: 'Quale barca?',
      departTitle: 'Da dove partite?',
      typeTitle: 'Condivisa o privata?',
      shared: 'Tour condiviso', sharedText: 'Condividi l\'esperienza con altri viaggiatori.',
      private: 'Uscita esclusiva / privata', privateText: 'La barca è riservata al tuo gruppo.',
      estimate: 'Stima', privateBoat: 'Barca privata',
      noRateSeason: 'Per questa data non c\'è una tariffa in tabella. La stagione indicata è aprile–ottobre.',
      noRateTable: 'Per questa data non c\'è una tariffa nel listino pubblicato.',
      basketTitle: 'Aggiungere questa esperienza alla selezione?',
      basketAdd: 'Aggiungi al tuo viaggio', basketOn: 'Nella tua selezione',
      basketKeep: 'Lasciala nella selezione', basketOff: 'Per ora no',
      selectedTitle: 'Le esperienze selezionate',
      selectedSub: 'Rivedi ogni esperienza, poi aggiungi i tuoi dati.',
      removeLine: 'Rimuovi',
      prevPage: 'Esperienze precedenti',
      nextPage: 'Esperienze successive',
      whenTitle: (name) => 'Quando per ' + name + '?',
      dateTab: 'Data preferita', periodTab: 'Periodo indicativo',
      periodTitle: 'Quali mesi possono andare bene?',
      lineGuests: (name) => 'Quante persone per ' + name + '?',
      extraTitle: (label) => label,
      nameTitle: 'Come ti chiami?', namePh: 'Il tuo nome',
      emailTitle: 'E la tua email?', emailPh: 'tu@email.it',
      phoneTitle: 'Un numero di telefono o WhatsApp?', phonePh: '+39 333 123 4567',
      countryTitle: 'In quale paese ti trovi?', countryPh: 'Paese',
      channelTitle: 'Come preferisci che ti rispondiamo?',
      notesTitle: 'C\'è altro che dovremmo sapere?', notesPh: 'Il tuo messaggio (facoltativo)...',
      privacyTitle: 'Possiamo usare questi dati per risponderti?',
      privacyYes: 'Sì, acconsento',
      privacyText: 'Ho letto la Privacy Policy e acconsento al trattamento dei miei dati personali per rispondere a questa richiesta (Reg. UE 2016/679)',
      privacyBefore: 'Ho letto la ',
      privacyAfter: ' e acconsento al trattamento dei miei dati personali per rispondere a questa richiesta (Reg. UE 2016/679)',
      doneTitle: 'Grazie. Abbiamo la tua richiesta.',
      doneSub: 'Ti rispondiamo con disponibilità e dettagli. Puoi anche scriverci subito.',
      wa: 'WhatsApp', emailBtn: 'Email', pdf: 'PDF riepilogo',
      need: 'Completa questo passaggio per continuare.',
      needPrivacy: 'Il consenso privacy è necessario per inviare.',
      needEmail: 'Questo indirizzo non sembra completo.',
      needPhone: 'Questo numero non sembra completo.',
      needDate: 'Aggiungi una data preferita o un periodo indicativo.',
      needChannel: 'Scegli un metodo di contatto.',
      fail: 'La richiesta non è stata inviata. I dati restano qui.',
      trust: ['La richiesta non è una prenotazione confermata.', 'Ti rispondiamo con disponibilità e dettagli.', 'Nessun pagamento in questa pagina.'],
      prevMonth: 'Mese precedente', nextMonth: 'Mese successivo',
      prevYear: 'Anno precedente', nextYear: 'Anno successivo',
      chooseDate: 'Scegli una data', chooseMonth: 'Scegli un mese',
    },
  };

  let active = null;

  function unmount() {
    if (active && active.destroy) active.destroy();
    active = null;
    global.SDTAvailFlow = null;
  }

  function mount(opts) {
    unmount();
    const root = document.querySelector('[data-avail-modal]');
    if (!root) return null;
    const lang = opts.lang === 'it' ? 'it' : 'en';
    const t = COPY[lang];
    const mode = opts.mode === 'basket' ? 'basket' : 'experience';
    const $ = (s, el = root) => el.querySelector(s);
    const dialog = $('[data-wl-dialog]'), popup = $('[data-wl-popup]'), body = $('[data-wl-body]'), foot = $('[data-wl-foot]');
    const back = $('[data-wl-back]'), forward = $('[data-wl-forward]');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const timers = new Set(), later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); f(); }, ms); timers.add(id); return id; };
    let state = JSON.parse(JSON.stringify(opts.seed || {}));
    if (!state.contact) state.contact = { name: '', email: '', phone: '', country: '', channel: '', notes: '', privacy: false };
    if (state.maxGuests && Number(state.people) > Number(state.maxGuests)) state.people = Number(state.maxGuests);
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
    function isoDay(d) {
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
    function parseDay(value) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return null;
      const p = value.split('-').map(Number);
      return new Date(p[0], p[1] - 1, p[2]);
    }
    function formatDay(value) {
      const d = parseDay(value);
      if (!d) return '';
      return new Intl.DateTimeFormat(lang === 'it' ? 'it-IT' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
    }
    function formatMonths(value) {
      return String(value || '').split(',').map(part => part.trim()).filter(part => /^\d{4}-\d{2}$/.test(part)).map(part => {
        const p = part.split('-').map(Number);
        return new Intl.DateTimeFormat(lang === 'it' ? 'it-IT' : 'en-GB', { month: 'long', year: 'numeric' }).format(new Date(p[0], p[1] - 1, 1));
      }).join(', ');
    }
    function quote() {
      return typeof opts.quote === 'function' ? opts.quote(state) : { estimate: null, text: '', noRate: false, exclusiveOn: false };
    }
    function persist() {
      if (typeof opts.onChange === 'function') opts.onChange(state);
    }

    function lineAt(id) {
      return (state.lines || []).find(line => line.id === id);
    }

    function buildSteps() {
      const S = [];
      const add = s => S.push(s);
      if (mode === 'experience') {
        add({ id: 'date', kind: 'calendar', group: 0, mode: 'single', key: 'date', title: t.dateTitle, sub: t.trust.join(' ') });
        add({ id: 'guests', kind: 'counts', group: 1, title: t.guestsTitle, sub: t.guestsMax(state.maxGuests || 12), counts: [{ key: 'people', label: lang === 'it' ? 'Persone' : 'Guests', min: 1, max: state.maxGuests || 12 }] });
        if ((state.choices || []).length > 1) {
          add({ id: 'boat', kind: 'single', group: 1, key: 'choiceId', layout: 'cards', title: t.boatTitle, options: () => state.choices.map(item => ({ value: item.id, label: item.label, icon: 'boat' })) });
        }
        if ((state.departures || []).length) {
          add({ id: 'departure', kind: 'single', group: 1, key: 'departure', layout: 'pills', title: t.departTitle, options: () => state.departures.map(place => ({ value: place, label: place, icon: 'pin' })) });
        }
        if (state.perPerson) {
          add({ id: 'tourType', kind: 'single', group: 1, key: 'exclusiveChoice', layout: 'cards', title: t.typeTitle, options: () => [
            { value: 'shared', label: t.shared, small: t.sharedText, icon: 'people' },
            { value: 'private', label: t.private, small: t.privateText, icon: 'boat' },
          ] });
        }
        add({ id: 'basket', kind: 'single', group: 1, key: 'basketChoice', layout: 'cards', title: t.basketTitle, options: () => [
          { value: 'on', label: state.basketOn ? t.basketOn : t.basketAdd, small: t.basketKeep, icon: 'bag' },
          { value: 'off', label: t.basketOff, icon: 'bag' },
        ] });
      } else {
        add({ id: 'selected', kind: 'list', group: 0, title: t.selectedTitle, sub: t.selectedSub });
        (state.lines || []).forEach(line => {
          add({ id: 'when-' + line.id, kind: 'when', group: 0, lineId: line.id, title: t.whenTitle(line.title) });
          add({ id: 'people-' + line.id, kind: 'counts', group: 0, lineId: line.id, title: t.lineGuests(line.title), sub: t.guestsMax(line.maxGuests || 12), counts: [{ key: 'people', label: lang === 'it' ? 'Persone' : 'Guests', min: 1, max: line.maxGuests || 12 }] });
          (line.extras || []).forEach(field => {
            add({ id: 'extra-' + line.id + '-' + field.id, kind: 'single', group: 0, lineId: line.id, extraId: field.id, layout: 'pills', title: t.extraTitle(field.label), options: () => field.options.map(opt => ({ value: opt.value, label: opt.label })) });
          });
        });
      }
      add({ id: 'name', kind: 'text', group: mode === 'basket' ? 1 : 2, field: 'name', title: t.nameTitle, placeholder: t.namePh, autocomplete: 'name', validate: v => v.trim() ? null : t.need });
      add({ id: 'email', kind: 'text', group: mode === 'basket' ? 1 : 2, field: 'email', type: 'email', title: t.emailTitle, placeholder: t.emailPh, autocomplete: 'email', validate: v => !v.trim() ? t.need : (hasEmail(v) ? null : t.needEmail) });
      add({ id: 'phone', kind: 'text', group: mode === 'basket' ? 1 : 2, field: 'phone', type: 'tel', title: t.phoneTitle, placeholder: t.phonePh, autocomplete: 'tel', validate: v => {
        const d = String(v || '').replace(/\D/g, '');
        return d.length >= 6 && d.length <= 15 ? null : t.needPhone;
      } });
      add({ id: 'country', kind: 'text', group: mode === 'basket' ? 1 : 2, field: 'country', title: t.countryTitle, placeholder: t.countryPh, autocomplete: 'country-name', optional: true });
      add({ id: 'channel', kind: 'single', group: mode === 'basket' ? 1 : 2, key: 'channel', layout: 'pills', title: t.channelTitle, options: () => [
        { value: 'email', label: 'Email', icon: 'gmail' }, { value: 'phone', label: lang === 'it' ? 'Telefono' : 'Phone', icon: 'phone' }, { value: 'whatsapp', label: 'WhatsApp', icon: 'whatsapp' },
      ] });
      add({ id: 'notes', kind: 'textarea', group: mode === 'basket' ? 1 : 2, field: 'notes', title: t.notesTitle, placeholder: t.notesPh, optional: true });
      add({ id: 'privacy', kind: 'consent', group: mode === 'basket' ? 1 : 2, title: t.privacyTitle });
      add({ id: 'done', kind: 'done', group: mode === 'basket' ? 2 : 3, title: t.doneTitle });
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

    function contactVal(field) { return state.contact[field] || ''; }
    function valueOf(s) {
      if (s.kind === 'single') {
        if (s.key === 'privacyChoice') return state.contact.privacy ? 'yes' : '';
        if (s.key === 'channel') return state.contact.channel || '';
        if (s.key === 'exclusiveChoice') return state._exclusiveSet ? (state.exclusive ? 'private' : 'shared') : '';
        if (s.key === 'basketChoice') return state.basketChoice || '';
        if (s.extraId) {
          const line = lineAt(s.lineId);
          return (line && line.answers && line.answers[s.extraId]) || '';
        }
        return state[s.key] || '';
      }
      return '';
    }
    function stepValid(s) {
      if (!s) return true;
      if (s.kind === 'list') return (state.lines || []).length > 0;
      if (s.kind === 'single') return Boolean(valueOf(s));
      if (s.kind === 'consent') return Boolean(state.contact.privacy);
      if (s.kind === 'text' || s.kind === 'textarea') {
        const v = String(contactVal(s.field) || '');
        if (s.optional) return !s.validate || !s.validate(v);
        return v.trim() !== '' && (!s.validate || !s.validate(v));
      }
      if (s.kind === 'calendar') {
        if (mode === 'experience') {
          if (!state.date) return false;
          const q = quote();
          if ((state.rates || []).length && q.noRate) return false;
          if ((state.rates || []).length && q.estimate == null) return false;
          return true;
        }
        return Boolean(state._lineDate);
      }
      if (s.kind === 'when') {
        const line = lineAt(s.lineId);
        return Boolean(line && (line.date || line.period));
      }
      if (s.kind === 'months') return Boolean(String(state._linePeriod || '').trim());
      if (s.kind === 'counts') {
        if (s.lineId) {
          const line = lineAt(s.lineId);
          return Boolean(line && line.people >= 1);
        }
        return Number(state.people) >= 1;
      }
      return true;
    }

    const ARROW_SVG = '<svg class="wl-arrow-ico" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5.75 20.25 12 14 18.25M19.5 12H3.75"/></svg><i class="wl-spin"></i>';
    const arrow = '<button type="submit" class="wl-btn wl-arrow" data-wl-submit aria-label="' + t.cont + '"><span>' + ARROW_SVG + '</span></button>';
    const arrowBtn = '<button type="button" class="wl-btn wl-arrow" data-wl-next aria-label="' + t.cont + '"><span>' + ARROW_SVG + '</span></button>';
    const titleHTML = title => '<h3 class="wl-title" id="cm-title" aria-label="' + esc(title) + '">' + title.split(' ').map((w, i, a) => '<span aria-hidden="true">' + esc(w) + (i < a.length - 1 ? ' ' : '') + '</span>').join('') + '</h3>';
    const QPATH = {
      calendar: '<rect x="5" y="6.2" width="14" height="12.2" rx="1.8" pathLength="1"/><path d="M8.2 4.6v3M15.8 4.6v3M5 10h14" pathLength="1"/>',
      people: '<circle cx="9.2" cy="9" r="2.4" pathLength="1"/><path d="M4.8 17.2c.5-2.4 2.2-3.6 4.4-3.6s3.9 1.2 4.4 3.6" pathLength="1"/><circle cx="16.2" cy="9.6" r="1.8" pathLength="1"/><path d="M15.2 13.8c1.6.3 2.8 1.4 3.3 3.4" pathLength="1"/>',
      pin: '<path d="M12 19.2s5.4-4.2 5.4-8.2a5.4 5.4 0 1 0-10.8 0c0 4 5.4 8.2 5.4 8.2z" pathLength="1"/><circle cx="12" cy="10.8" r="1.7" pathLength="1"/>',
      person: '<circle cx="12" cy="8.6" r="2.6" pathLength="1"/><path d="M6.4 18c.7-3 2.8-4.6 5.6-4.6s4.9 1.6 5.6 4.6" pathLength="1"/>',
      mail: '<rect x="4.4" y="7" width="15.2" height="10.4" rx="1.6" pathLength="1"/><path d="m5.2 8.2 6.8 5 6.8-5" pathLength="1"/>',
      phone: '<path d="M8.2 5.4h2.2l1 3.2-1.6 1.2a9.2 9.2 0 0 0 4.4 4.4l1.2-1.6 3.2 1v2.2c0 .8-.6 1.5-1.4 1.6-6.2.8-11.4-4.4-10.6-10.6.1-.8.8-1.4 1.6-1.4z" pathLength="1"/>',
      globe: '<circle cx="12" cy="12" r="6.4" pathLength="1"/><path d="M5.6 12h12.8M12 5.6c1.8 1.8 2.8 4 2.8 6.4S13.8 16.6 12 18.4C10.2 16.6 9.2 14.4 9.2 12S10.2 7.4 12 5.6z" pathLength="1"/>',
      chat: '<path d="M6 16.6 4.8 19.2 8 17.6A7.2 7.2 0 1 0 6 16.6z" pathLength="1"/>',
      note: '<path d="M7 5.6h7.2L18.4 10v8.4H7z" pathLength="1"/><path d="M14.2 5.6V10h4.2M9.2 13h5.6M9.2 15.6h4" pathLength="1"/>',
      lock: '<rect x="6.4" y="11" width="11.2" height="7.4" rx="1.5" pathLength="1"/><path d="M8.6 11V8.8a3.4 3.4 0 0 1 6.8 0V11" pathLength="1"/>',
      bag: '<path d="M7 8h10l-.8 10H7.8z" pathLength="1"/><path d="M9 8V6.8A3 3 0 0 1 15 6.8V8" pathLength="1"/>',
      boat: '<path d="M5 15h14l-1.4 3.4H6.4z" pathLength="1"/><path d="M8 15V10h8v5M12 10V7" pathLength="1"/>',
      compass: '<circle cx="12" cy="12" r="6.2" pathLength="1"/><path d="m14.4 9.6-1.1 3.7-3.7 1.1 1.1-3.7z" pathLength="1"/>',
    };
    const STEP_ICON = {
      date: 'calendar', guests: 'people', boat: 'boat', departure: 'pin', tourType: 'boat', basket: 'bag',
      selected: 'bag', name: 'person', email: 'mail', phone: 'phone', country: 'globe', channel: 'chat', notes: 'note', privacy: 'lock',
    };
    function questionIcon(s) {
      const key = STEP_ICON[s.id] || (String(s.id).indexOf('when-') === 0 || String(s.id).indexOf('period-') === 0 ? 'calendar' : String(s.id).indexOf('people-') === 0 ? 'people' : 'compass');
      const paths = QPATH[key] || QPATH.compass;
      return '<svg class="wl-qicon" width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden="true"><g fill="none" stroke="#11b6bb" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + paths.replace(/<(path|circle|rect) /g, '<$1 stroke-dasharray="1" ') + '</g></svg>';
    }
    function cardHTML(card, basket) {
      if (!card || !card.title) return '';
      const meta = (card.meta || []).filter(Boolean).map(item => '<span>' + esc(item) + '</span>').join('');
      const photo = '<div class="xp-card-photo">' + (card.photo ? '<img src="' + esc(card.photo) + '" alt=""' + (card.photoPos ? ' style="object-position:' + esc(card.photoPos) + '"' : '') + '>' : '') + '</div>';
      if (!basket) {
        return '<article class="xp-card xp-card-mini">' + photo +
          '<div class="xp-card-blur" aria-hidden="true"></div>' +
          '<div class="xp-card-shade" aria-hidden="true"></div>' +
          (card.category ? '<div class="xp-card-top"><span class="xp-card-badge">' + esc(card.category) + '</span></div>' : '') +
          '<div class="xp-card-body"><h3>' + esc(card.title) + '</h3>' + (meta ? '<div class="xp-card-meta">' + meta + '</div>' : '') + '</div>' +
          '</article>';
      }
      return '<article class="xp-card xp-card-mini" data-line-id="' + esc(card.id || '') + '">' + photo +
        '<div class="xp-card-body"><div class="basket-title-row"><h3>' + esc(card.title) + '</h3>' +
        (card.category ? '<span class="xp-card-badge">' + esc(card.category) + '</span>' : '') +
        '<button type="button" class="basket-remove" data-remove-line="' + esc(card.id || '') + '" aria-label="' + esc(t.removeLine + ' ' + card.title) + '"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg></button>' +
        '</div>' + (meta ? '<div class="xp-card-meta">' + meta + '</div>' : '') + '</div></article>';
    }
    function xpHTML(s) {
      if (mode !== 'experience' || !state.title) return '';
      if (!steps.length || s.id !== steps[0].id) return '';
      return '<div class="cz-xp" data-wl-in>' + cardHTML(state) + '</div>';
    }
    function headHTML(s) {
      return '<div class="wl-qicon-wrap">' + questionIcon(s) + '</div><div class="wl-head-block" data-wl-in>' + titleHTML(s.title) + (s.sub ? '<p class="cz-sub">' + esc(s.sub) + '</p>' : '') + '</div>' + xpHTML(s);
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
      const selected = v => valueOf(s) === v;
      const layout = s.layout || 'cards';
      if (s.id === 'channel') return channelHTML(s, selected);
      const cls = ['cz-options', layout === 'pills' ? 'cz-pills' : '', layout !== 'pills' && s.cols ? 'cz-cols-' + s.cols : ''].join(' ');
      return '<div class="' + cls + '" role="radiogroup">' + s.options().map(x =>
        '<button type="button" class="cz-opt" data-value="' + esc(x.value) + '" aria-checked="' + selected(x.value) + '">' +
        (x.icon && ICO[x.icon] ? '<span class="cz-opt__ico">' + ICO[x.icon] + '</span>' : '') +
        '<span class="cz-opt__txt"><b>' + esc(x.label) + '</b>' + (x.small ? '<small>' + esc(x.small) + '</small>' : '') + '</span>' +
        '<span class="cz-opt__check" aria-hidden="true">' + ICO.check + '</span></button>').join('') + '</div>';
    }
    function calendarHTML(selected) {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const seed = parseDay(selected) || today;
      if (state._calY == null) { state._calY = seed.getFullYear(); state._calM = seed.getMonth(); }
      const y = state._calY, m = state._calM;
      const label = new Intl.DateTimeFormat(lang === 'it' ? 'it-IT' : 'en-GB', { month: 'long', year: 'numeric' }).format(new Date(y, m, 1));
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
      const q = mode === 'experience' ? quote() : null;
      let summary = formatDay(selected) || t.chooseDate;
      if (q && selected) {
        if (q.noRate) summary = (state.rates || []).some(rate => rate.start) ? t.noRateTable : t.noRateSeason;
        else if (q.text) summary = (q.exclusiveOn ? t.privateBoat : t.estimate) + ': ' + q.text;
      }
      return '<div class="cz-cal" data-cal>' +
        '<div class="cz-cal__bar"><button type="button" data-cal-prev aria-label="' + esc(t.prevMonth) + '"' + (atMin ? ' disabled' : '') + '>‹</button><strong>' + esc(label) + '</strong><button type="button" data-cal-next aria-label="' + esc(t.nextMonth) + '">›</button></div>' +
        '<div class="cz-cal__week">' + week.map(d => '<span>' + d + '</span>').join('') + '</div>' +
        '<div class="cz-cal__grid">' + cells.map(value => {
          if (!value) return '<span></span>';
          const past = parseDay(value) < today;
          const on = value === selected;
          return '<button type="button" data-day="' + value + '"' + (past ? ' disabled' : '') + (on ? ' class="is-on"' : '') + '>' + Number(value.slice(8)) + '</button>';
        }).join('') + '</div>' +
        '<p class="cz-cal__sum">' + esc(summary) + '</p></div>';
    }
    function monthsHTML(selected) {
      const now = new Date();
      const min = now.getFullYear() * 12 + now.getMonth();
      const max = min + 17;
      if (state._monthYear == null) state._monthYear = now.getFullYear();
      const year = state._monthYear;
      const names = lang === 'it' ? ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'] : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const set = new Set(String(selected || '').split(',').map(p => p.trim()).filter(p => /^\d{4}-\d{2}$/.test(p)));
      return '<div class="cz-cal cz-months" data-months>' +
        '<div class="cz-cal__bar"><button type="button" data-year-prev aria-label="' + esc(t.prevYear) + '"' + (year <= Math.floor(min / 12) ? ' disabled' : '') + '>‹</button><strong>' + year + '</strong><button type="button" data-year-next aria-label="' + esc(t.nextYear) + '"' + (year >= Math.floor(max / 12) ? ' disabled' : '') + '>›</button></div>' +
        '<div class="cz-month-grid">' + names.map((name, i) => {
          const key = year + '-' + String(i + 1).padStart(2, '0');
          const at = year * 12 + i;
          const on = set.has(key);
          return '<button type="button" data-month="' + key + '" role="checkbox" aria-checked="' + on + '"' + (at < min || at > max ? ' disabled' : '') + (on ? ' class="is-on"' : '') + '>' + name + '</button>';
        }).join('') + '</div>' +
        '<p class="cz-cal__sum">' + esc(formatMonths(selected) || t.chooseMonth) + '</p></div>';
    }
    function countsHTML(s) {
      return '<div class="cz-counts" data-wl-row>' + s.counts.map(c => {
        const line = s.lineId ? lineAt(s.lineId) : null;
        const v = line ? Number(line.people || 1) : Number(state.people || 1);
        return '<div class="cz-count"><span>' + esc(c.label) + '</span><div><button type="button" data-count="' + c.key + '" data-dir="-1" aria-label="-">−</button><strong>' + v + '</strong><button type="button" data-count="' + c.key + '" data-dir="1" aria-label="+">+</button></div></div>';
      }).join('') + '</div>';
    }
    function consentHTML() {
      const link = '<a href="/privacy-policy/" target="_blank" rel="noopener noreferrer" data-privacy-link>Privacy Policy</a>';
      return '<div class="cz-checks" data-wl-row>' +
        '<label class="cz-check"><input type="checkbox" data-privacy required' + (state.contact.privacy ? ' checked' : '') + '><span>' + esc(t.privacyBefore) + link + esc(t.privacyAfter) + ' *</span></label>' +
        '</div>';
    }
    function basketPageSize() {
      return window.matchMedia('(max-width: 767px)').matches ? 3 : 6;
    }
    function listHTML() {
      const lines = state.lines || [];
      const pageSize = basketPageSize();
      const pages = Math.max(1, Math.ceil(lines.length / pageSize));
      const page = Math.min(Math.max(0, Number(state._basketPage) || 0), pages - 1);
      state._basketPage = page;
      const cards = lines.map((line, i) => {
        const html = cardHTML(line, true);
        return Math.floor(i / pageSize) === page ? html : html.replace('<article ', '<article hidden ');
      }).join('');
      const pager = pages < 2 ? '' : '<div class="basket-pager">' +
        '<button type="button" class="wl-btn wl-icon" data-basket-prev aria-label="' + esc(t.prevPage) + '"' + (page === 0 ? ' disabled' : '') + '><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 6 9 12l5.5 6"/></svg></button>' +
        '<div class="basket-dots">' + Array.from({ length: pages }, (_, i) => '<button type="button" class="basket-dot" data-basket-page="' + i + '" aria-label="' + (i + 1) + '"' + (i === page ? ' aria-current="true"' : '') + '></button>').join('') + '</div>' +
        '<button type="button" class="wl-btn wl-icon" data-basket-next aria-label="' + esc(t.nextPage) + '"' + (page === pages - 1 ? ' disabled' : '') + '><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 6 15 12l-5.5 6"/></svg></button>' +
        '</div>';
      return '<div class="cz-lines' + (lines.length <= 4 ? ' is-roomy' : '') + '" data-wl-row>' + cards + '</div>' + pager;
    }
    function whenHTML(s) {
      const line = lineAt(s.lineId) || { date: '', period: '', mode: 'date' };
      const modeWhen = line.mode || (line.period && !line.date ? 'period' : 'date');
      return '<div class="cz-options cz-pills" role="radiogroup">' +
        '<button type="button" class="cz-opt" data-when="date" aria-checked="' + (modeWhen === 'date') + '"><span class="cz-opt__ico">' + ICO.calendar + '</span><span class="cz-opt__txt"><b>' + esc(t.dateTab) + '</b></span><span class="cz-opt__check" aria-hidden="true">' + ICO.check + '</span></button>' +
        '<button type="button" class="cz-opt" data-when="period" aria-checked="' + (modeWhen === 'period') + '"><span class="cz-opt__ico">' + ICO.clock + '</span><span class="cz-opt__txt"><b>' + esc(t.periodTab) + '</b></span><span class="cz-opt__check" aria-hidden="true">' + ICO.check + '</span></button></div>' +
        (modeWhen === 'period' ? monthsHTML(line.period) : calendarHTML(line.date));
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
        const v = contactVal(s.field);
        return make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in>' +
          '<div class="wl-row" data-wl-row><div class="wl-grow"><label class="wl-ring"><input data-wl-input type="' + (s.type || 'text') + '" autocomplete="' + (s.autocomplete || 'off') + '" aria-label="' + esc(s.title) + '" placeholder="' + esc(s.placeholder || '') + '" value="' + esc(v) + '"></label></div><div class="wl-spacer"></div><div class="wl-send" data-wl-send></div></div>' +
          '<div data-wl-note aria-live="polite"></div>' +
          (s.optional ? '<button type="button" class="wl-btn wl-skip" data-wl-skip>' + t.skip + '</button>' : '') + '</div></div></form>');
      }
      if (s.kind === 'textarea') {
        const v = contactVal(s.field);
        return make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in>' +
          '<div class="wl-row cz-area-row" data-wl-row><div class="wl-grow wl-area"><label class="wl-ring"><textarea data-wl-input rows="4" aria-label="' + esc(s.title) + '" placeholder="' + esc(s.placeholder || '') + '">' + esc(v) + '</textarea></label></div><div class="wl-spacer"></div><div class="wl-send" data-wl-send></div></div>' +
          '<div data-wl-note aria-live="polite"></div>' +
          (s.optional ? '<button type="button" class="wl-btn wl-skip" data-wl-skip>' + t.skip + '</button>' : '') + '</div></div></form>');
      }
      if (s.kind === 'calendar') {
        const selected = mode === 'experience' ? state.date : state._lineDate;
        return make('<form novalidate class="wl-screen"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' + calendarHTML(selected) + actionsHTML(s) + '</div></div></form>');
      }
      if (s.kind === 'when') {
        return make('<form novalidate class="wl-screen"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' + whenHTML(s) + actionsHTML(s) + '</div></div></form>');
      }
      if (s.kind === 'counts' || s.kind === 'list') {
        const body = s.kind === 'list' ? listHTML() : countsHTML(s);
        return make('<form novalidate class="wl-screen"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' + body + actionsHTML(s) + '</div></div></form>');
      }
      if (s.kind === 'consent') {
        return make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in class="cz-body">' + consentHTML() + actionsHTML(s) + '</div></div></form>');
      }
      const many = s.options().length > 8;
      const lots = s.options().length > 12;
      return make('<form novalidate class="wl-screen' + (many ? ' cz-top cz-many' : '') + (lots ? ' cz-lots' : '') + '"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' +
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
      a.download = 'sardinia-availability-request.pdf';
      a.click();
      URL.revokeObjectURL(a.href);
    }

    function render() {
      const s = current();
      popup.classList.toggle('basket-wide', s.id === 'selected');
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
      const f = screen && (screen.querySelector('[data-wl-input]') || screen.querySelector('[data-privacy]') || screen.querySelector('input:not([type=checkbox]):not([type=range]), textarea, .cz-opt'));
      (f || popup).focus({ preventScroll: true });
    }
    function syncActionArrow(el, s, animate = true) {
      const holder = el.querySelector('[data-action-arrow]');
      if (!holder) return;
      const ok = stepValid(s), had = Boolean(holder.firstChild);
      if (s.kind === 'single') {
        if (had) holder.innerHTML = '';
        return;
      }
      if (s.kind === 'consent') {
        if (!had) {
          holder.innerHTML = arrowBtn;
          holder.firstChild.onclick = () => tryAdvance();
        }
        holder.firstChild.disabled = !ok;
        return;
      }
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
        if (a) a.finished.then(() => b.remove(), () => {});
        else b.remove();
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
        const okNow = () => { const v = input.value; if (s.optional) return !s.validate || !s.validate(v); if (s.kind === 'textarea') return Boolean(v.trim()); return v.trim() !== '' && (!s.validate || !s.validate(v)); };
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
              if (a) a.finished.then(() => b.remove(), () => {});
              else b.remove();
            }
          }
        };
        const onField = () => {
          state.contact[s.field] = input.value;
          ring.removeAttribute('data-invalid'); if (note) note.innerHTML = '';
          sync(); chrome(); persist();
        };
        input.addEventListener('input', onField);
        input.addEventListener('change', onField);
        const skip = q('[data-wl-skip]');
        if (skip) skip.onclick = () => { state.contact[s.field] = ''; input.value = ''; advance(); };
        const fail = msg => {
          ring.setAttribute('data-invalid', '');
          shake(row);
          note.innerHTML = '<p class="wl-note wl-error">' + esc(msg) + '</p>';
          enter(note.firstChild, { wait: .1 });
        };
        el.onsubmit = e => { e.preventDefault(); const err = !s.optional && s.validate ? s.validate(input.value) : (s.optional && s.validate ? s.validate(input.value) : null); if (err) return fail(err); if (!s.optional && s.kind === 'textarea' && !input.value.trim()) return fail(t.need); advance(); };
        el.wlValidate = () => { const err = s.validate ? s.validate(input.value) : null; if (!s.optional && !String(input.value || '').trim()) { fail(t.need); return false; } if (err) { fail(err); return false; } return true; };
        sync(false);
        return;
      }

      const row = q('[data-wl-row]');
      const fail = msg => {
        if (row) { row.setAttribute('data-invalid', ''); shake(row); }
        if (note) { note.textContent = msg; note.classList.add('wl-error'); enter(note, { wait: .1 }); }
      };
      const clearErr = () => { if (row) row.removeAttribute('data-invalid'); if (note && note.classList.contains('wl-error')) { note.classList.remove('wl-error'); note.textContent = ''; } };
      el.wlValidate = () => {
        if (stepValid(s)) return true;
        if (s.kind === 'calendar' && mode === 'experience' && state.date) {
          const info = quote();
          fail(info.noRate ? ((state.rates || []).some(rate => rate.start) ? t.noRateTable : t.noRateSeason) : t.dateNeed);
          return false;
        }
        fail(s.kind === 'consent' ? t.needPrivacy : s.kind === 'when' || s.kind === 'calendar' ? t.needDate : t.need);
        return false;
      };
      const changed = () => { clearErr(); syncActionArrow(el, s); chrome(); persist(); };

      if (s.kind === 'single') {
        el.querySelectorAll('.cz-opt').forEach(btn => btn.onclick = () => {
          const v = btn.dataset.value;
          if (s.key === 'privacyChoice') state.contact.privacy = v === 'yes';
          else if (s.key === 'channel') state.contact.channel = v;
          else if (s.key === 'exclusiveChoice') { state.exclusive = v === 'private'; state._exclusiveSet = true; }
          else if (s.key === 'basketChoice') { state.basketChoice = v; state.basketOn = v === 'on'; }
          else if (s.extraId) {
            const line = lineAt(s.lineId);
            if (line) { line.answers = line.answers || {}; line.answers[s.extraId] = v; }
          } else state[s.key] = v;
          el.querySelectorAll('.cz-opt').forEach(b => b.setAttribute('aria-checked', String(b.dataset.value === v)));
          changed();
          later(() => advance(), 250);
        });
      }
      if (s.kind === 'calendar' || s.kind === 'when') {
        const redraw = () => { render(); };
        const selectedDate = () => {
          if (s.kind === 'when') { const line = lineAt(s.lineId); return line ? line.date : ''; }
          return mode === 'experience' ? state.date : state._lineDate;
        };
        const setDate = value => {
          if (s.kind === 'when') {
            const line = lineAt(s.lineId);
            if (line) { line.date = value; line.period = ''; line.mode = 'date'; }
          } else if (mode === 'experience') state.date = value;
          else state._lineDate = value;
        };
        el.querySelector('[data-cal-prev]')?.addEventListener('click', () => {
          if (state._calM === 0) { state._calY -= 1; state._calM = 11; } else state._calM -= 1;
          redraw();
        });
        el.querySelector('[data-cal-next]')?.addEventListener('click', () => {
          if (state._calM === 11) { state._calY += 1; state._calM = 0; } else state._calM += 1;
          redraw();
        });
        el.querySelectorAll('[data-day]').forEach(btn => btn.onclick = () => { setDate(btn.getAttribute('data-day')); redraw(); });
        el.querySelectorAll('[data-when]').forEach(btn => btn.onclick = () => {
          const line = lineAt(s.lineId);
          if (!line) return;
          line.mode = btn.getAttribute('data-when');
          if (line.mode === 'date') line.period = '';
          else line.date = '';
          state._calY = null; state._monthYear = null;
          redraw();
        });
        el.querySelector('[data-year-prev]')?.addEventListener('click', () => { state._monthYear -= 1; redraw(); });
        el.querySelector('[data-year-next]')?.addEventListener('click', () => { state._monthYear += 1; redraw(); });
        el.querySelectorAll('[data-month]').forEach(btn => btn.onclick = () => {
          const line = lineAt(s.lineId);
          if (!line) return;
          const key = btn.getAttribute('data-month');
          const set = new Set(String(line.period || '').split(',').map(p => p.trim()).filter(p => /^\d{4}-\d{2}$/.test(p)));
          if (set.has(key)) set.delete(key); else set.add(key);
          line.period = [...set].sort().join(', ');
          line.date = '';
          line.mode = 'period';
          redraw();
        });
        void selectedDate;
      }
      if (s.kind === 'consent') {
        const box = q('[data-privacy]');
        if (box) box.onchange = () => { state.contact.privacy = box.checked; changed(); };
        el.querySelectorAll('[data-privacy-link]').forEach(link => {
          link.addEventListener('click', e => { e.stopPropagation(); });
        });
      }
      if (s.kind === 'counts') {
        el.querySelectorAll('[data-count]').forEach(btn => btn.onclick = () => {
          const spec = s.counts[0];
          const dir = Number(btn.getAttribute('data-dir'));
          if (s.lineId) {
            const line = lineAt(s.lineId);
            if (line) line.people = Math.min(spec.max, Math.max(spec.min, Number(line.people || 1) + dir));
          } else state.people = Math.min(spec.max, Math.max(spec.min, Number(state.people || 1) + dir));
          const box = q('.cz-counts');
          if (box) box.outerHTML = countsHTML(s);
          wire(el, s);
          changed();
        });
      }
      const skip = q('[data-skip]');
      if (skip) skip.onclick = () => advance();
      if (s.kind === 'list') {
        const pages = Math.max(1, Math.ceil((state.lines || []).length / basketPageSize()));
        const goPage = next => { state._basketPage = Math.min(Math.max(0, next), pages - 1); render(); };
        const prev = q('[data-basket-prev]');
        const next = q('[data-basket-next]');
        if (prev) prev.onclick = () => goPage((state._basketPage || 0) - 1);
        if (next) next.onclick = () => goPage((state._basketPage || 0) + 1);
        el.querySelectorAll('[data-basket-page]').forEach(btn => { btn.onclick = () => goPage(Number(btn.getAttribute('data-basket-page')) || 0); });
        el.querySelectorAll('[data-remove-line]').forEach(btn => {
          btn.onclick = () => {
            const id = btn.getAttribute('data-remove-line');
            state.lines = (state.lines || []).filter(line => line.id !== id);
            persist();
            if (!state.lines.length) { close(); return; }
            refresh();
            render();
          };
        });
      }
      if (el.tagName === 'FORM') el.onsubmit = e => { e.preventDefault(); tryAdvance(); };
      syncActionArrow(el, s, false);
    }

    function groups() { return mode === 'basket' ? t.groupsBasket : t.groupsExp; }
    function chrome() {
      const s = current();
      const DONE = steps.length - 1;
      const labels = groups();
      back.disabled = index === 0 || index === DONE;
      forward.disabled = index >= DONE - 1 || index + 1 > reachedIndex();
      back.setAttribute('aria-label', t.back);
      forward.setAttribute('aria-label', t.next);
      const group = index === DONE ? labels.length - 1 : s.group;
      const stepName = popup.querySelector('[data-wl-step-name]');
      if (stepName) stepName.textContent = labels[group] || '';
      if (foot.dataset.dots !== String(labels.length)) {
        foot.dataset.dots = String(labels.length);
        foot.innerHTML = labels.map(label => '<li><span class="wl-sr">' + label + '</span></li>').join('');
      }
      labels.forEach((label, i) => {
        const li = foot.children[i];
        li.toggleAttribute('data-complete', i < group);
        li.toggleAttribute('data-current', i === group);
        li.querySelector('.wl-sr').textContent = label;
        if (i === group) li.setAttribute('aria-current', 'step');
        else li.removeAttribute('aria-current');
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
      if (s.id === 'channel' && (state.contact.channel === 'phone' || state.contact.channel === 'whatsapp') && String(state.contact.phone || '').replace(/\D/g, '').length < 6) {
        const phoneIndex = indexOfId('phone');
        if (phoneIndex >= 0) { go(phoneIndex); return; }
      }
      if (s.id === 'privacy') { await send(); return; }
      go(Math.min(index + 1, steps.length - 1));
    }
    async function send() {
      if (busy) return;
      busy = true;
      setBusy(true);
      try {
        const result = await opts.submit(state, lang, mode);
        if (result && result.ok === false) {
          busy = false; setBusy(false);
          const note = screen && screen.querySelector('[data-wl-note]');
          if (note) { note.textContent = t.fail; note.classList.add('wl-error'); }
          return;
        }
        sentSummary = result && result.summary ? result.summary : '';
      } catch {
        busy = false; setBusy(false);
        return;
      }
      busy = false;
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
        index = 0; reachedId = null;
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
      }, reduced.matches ? 0 : 150);
    }
    function destroy() {
      timers.forEach(id => clearTimeout(id));
      close();
      stopSweep();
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

    $('[data-wl-close]').onclick = close;
    back.onclick = () => { if (index === 0 || current().kind === 'done') return; busy = false; refresh(); go(index - 1); };
    forward.onclick = () => {
      if (forward.disabled) return;
      if (screen && screen.wlValidate && !screen.wlValidate()) return;
      busy = false; refresh(); go(index + 1);
    };
    dialog.addEventListener('cancel', e => { e.preventDefault(); close(); });
    dialog.addEventListener('click', e => {
      if (e.target === dialog || e.target.hasAttribute('data-wl-shade') || e.target.hasAttribute('data-wl-center') || e.target.hasAttribute('data-wl-sweep')) close();
    });

    const api = { open, close, destroy };
    active = api;
    global.SDTAvailFlow = api;
    if (opts.autoOpen !== false) open();
    return api;
  }

  global.SDTAvailPopup = { mount, unmount, COPY };
})(window);
