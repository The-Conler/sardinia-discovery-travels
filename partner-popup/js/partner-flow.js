/* Sardinia Discovery Travels, partner application pop-up.
   Engine reused unchanged from the CONLER "Contatto diretto" pop-up via
   /workspace/consulenze-redesign/js/consult-flow.js: spring() to linear() easings,
   enter/leave transitions, word-by-word titles, ring inputs, arrow button, busy spinner,
   shake errors, footer progress marks, done screen and WebGL sweep.
   Only the questions, the copy (IT/EN) and the brand change.
   When window.SDT_PARTNER_ENDPOINT is empty, the payload is built and the thank-you screen is shown, with no network call. When it is set, the full JSON is POSTed there with an Idempotency-Key header. */
(function () {
  'use strict';
  if (window.__sdtPartnerFlowBooted) return;
  window.__sdtPartnerFlowBooted = true;
  const D = window.SDT_PARTNER_DATA;
  const MAIL = 'info@sardiniadiscoverytravels.com';
  const WHATSAPP = 'https://wa.me/393758474768';
  const partnerEndpoint = () => String(window.SDT_PARTNER_ENDPOINT || '').trim();
  const PREVIEW = false;
  let lang = 'it';
  const t = k => D.T[lang][k];
  const root = document.querySelector('[data-consult-modal]');
  const $ = (s, el = root) => el.querySelector(s);
  const dialog = $('[data-wl-dialog]'), popup = $('[data-wl-popup]'), body = $('[data-wl-body]'), foot = $('[data-wl-foot]');
  const back = $('[data-wl-back]'), forward = $('[data-wl-forward]'), asBox = $('[data-wl-as]'), asName = $('[data-wl-as-name]'), asLabel = $('[data-wl-as-label]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const timers = new Set(), later = (f, ms) => { const t = setTimeout(() => { timers.delete(t); f(); }, ms); timers.add(t); return t; };
  const delay = 350;

  /* ---------------- state ---------------- */
  const PAR = window.SDT_PARITY || null;
  function freshState() {
    return {
      types: new Set(), collab: new Set(), zones: new Set(), offer: new Set(), langs: new Set(),
      pref: '', capacity: 8, capacityTouched: false, draftId: 'pp-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      fields: {
        comune: '', offerOther: '', description: '', orgName: '', vat: '', website: '',
        refName: '', role: '', auth: '', email: '', phone: '', privacy: '', evaluation: '',
        partnerTerms: '', refFirst: '', refLast: '', contactLang: '',
        'org.region': 'Sardegna', 'org.country': 'Italia', 'org.sameOp': '1', 'conv.sameBooking': '1',
      },
      lists: {}, photos: {}, expCount: 1, photoErr: '',
      fleet: {}, activeBoat: {}, ops: {}, activePort: {}, activePriceBoat: {}, slots: {},
      reviewExp: 0,
    };
  }
  function blankBoat(idx) {
    return { id: 'b' + (idx + 1) + '_' + Math.random().toString(36).slice(2, 6), name: '', type: 'barca_vela', brand: '', length: '', width: '', cap: '', crew: '', home: '', sell: '', gear: '' };
  }
  function ensureFleet(i) {
    if (!Array.isArray(state.fleet[i]) || !state.fleet[i].length) state.fleet[i] = [blankBoat(0)];
    if (typeof state.activeBoat[i] !== 'number' || state.activeBoat[i] >= state.fleet[i].length) state.activeBoat[i] = 0;
    return state.fleet[i];
  }
  function blankOp(area, port) {
    return { id: 'op_' + Math.random().toString(36).slice(2, 6), area: area || 'maddalena', port: port || '', meetSame: 'same', meet: '', bands: [], boatIds: [], offer: {} };
  }
  function ensureOps(i) {
    if (!Array.isArray(state.ops[i])) state.ops[i] = [];
    if (typeof state.activePort[i] !== 'number' || state.activePort[i] >= Math.max(1, state.ops[i].length)) state.activePort[i] = 0;
    return state.ops[i];
  }
  function ensureBoatOffer(op, boatId) {
    if (!op.offer) op.offer = {};
    if (!op.offer[boatId]) op.offer[boatId] = { modes: '', gear: '', shared: { unit: 'persona', low: '', mid: '', high: '', min: '2', max: '8', minAge: '0' }, priv: { unit: 'gruppo', low: '', mid: '', high: '', min: '2', max: '8', minAge: '0' } };
    return op.offer[boatId];
  }
  const HIKE_MODES = ['facile', 'media', 'difficile'];
  const HIKE_TONE = { facile: 'green', media: 'orange', difficile: 'red' };
  const hikeKeysOf = i => {
    const w = EF(i, 'hike.ways') || 'one';
    if (w === 'multi') {
      const ms = EL(i, 'hike.modes').filter(m => HIKE_MODES.includes(m));
      return ms.length ? ms : ['facile'];
    }
    return ['solo'];
  };
  const orKeysOf = i => {
    const w = EF(i, 'offroad.ways') || 'one';
    if (w === 'multi') {
      const ms = EL(i, 'offroad.modes').filter(m => HIKE_MODES.includes(m));
      return ms.length ? ms : ['facile'];
    }
    return ['solo'];
  };
  let state = freshState();
  const F = k => String(state.fields[k] || '').trim();
  const hasEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim());
  const label = x => lang === 'en' ? x.en : x.it;
  const optBy = (list, v) => list.find(x => x.value === v);
  const labelsOf = (list, set) => list.filter(x => set.has(x.value)).map(label);

  /* ---------------- motion (identical to contact-modal.js) ---------------- */
  function spring(stiffness, damping) {
    let x = 0, v = 0, t = 0, still = 0; const pts = [0], dt = 1 / 600;
    while (still < 30 && t < 3) {
      for (let i = 0; i < 10; i++) { v += (-stiffness * (x - 1) - damping * v) * dt; x += v * dt; t += dt; }
      pts.push(+x.toFixed(4));
      still = Math.abs(x - 1) < .002 && Math.abs(v) < .03 ? still + 1 : 0;
    }
    pts.push(1);
    const easing = 'linear(' + pts.join(',') + ')';
    return { duration: t * 1000, easing: CSS.supports('animation-timing-function', easing) ? easing : 'ease-out' };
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
  const make = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));


  /* ---------------- steps (v2: long-form fields added) ----------------
     Footer groups: 0 Attività · 1 Dati legali · 2 Sede e contatti · 3 Esperienze / Convenzione · 4 Referente · 5 Contatti · 6 Fatto */
  const CAT = window.SDT_PARTNER_CATALOG;
  const GGFX = window.SDT_PARTNER_GRAPHICS;
  const GROUPS = () => {
    const g = t('groups').slice();
    if (!wantsExp() && state.collab.has('B')) g[3] = t('gConv');
    return g;
  };
  const req = msg => v => String(v || '').trim() ? null : msg();
  const emailRule = () => v => !String(v || '').trim() ? t('emailEmpty') : (hasEmail(v) ? null : t('emailBad'));
  const vatRule = v => { const d = String(v || '').replace(/\s/g, ''); return !d || /^\d{11}$/.test(d) ? null : t('vatErr'); };
  const phoneRule = v => { const d = String(v || '').replace(/\D/g, ''); return !String(v || '').trim() || (d.length >= 6 && d.length <= 15) ? null : t('phoneBad'); };
  const phoneReq = v => !String(v || '').trim() ? t('phoneEmpty') : phoneRule(v);
  const cfRule = v => { const d = String(v || '').replace(/\s/g, ''); return !d || /^[A-Za-z0-9]{11}$/.test(d) || /^[A-Za-z0-9]{16}$/.test(d) ? null : t('cfErr'); };
  const locOpts = list => list.map(x => ({ value: x.value, icon: x.icon, label: label(x), small: lang === 'en' ? x.smallEn : x.smallIt }));
  const cl = c => { const x = CAT.L[c]; return x ? (lang === 'en' ? x.en : x.it) : c; };
  const copts = (codes, prefix) => codes.map(c => ({ value: c, label: prefix ? prefix + cl(c) : cl(c) }));
  const LV = k => state.lists[k] || [];
  const FV = k => String(state.fields[k] == null ? '' : state.fields[k]).trim();
  const wantsExp = () => state.collab.has('A') || state.collab.has('C');
  const EK = (i, f) => 'e' + i + '.' + f;
  const EL = (i, f) => LV(EK(i, f));
  const EF = (i, f) => FV(EK(i, f));
  const sectorOf = i => EF(i, 'sector');
  const specOf = i => EL(i, 'spec')[0] || '';
  const typesOf = i => EL(i, 'type');
  const HIKE = ['trekking','ciaspolate','vie_ferrate','arrampicata','acquatrek'];
  const OFFROAD = ['jeep','quad','buggy','4x4_altro'];
  const WATER = ['kayak','sup','snorkeling','scuba','rafting'];
  const OTHERSPEC = ['altre_artigianali','altri_alimentari','altri_autorizzati'];
  const isHike = i => sectorOf(i) === 'natura' && HIKE.includes(specOf(i));
  const isOffroad = i => sectorOf(i) === 'natura' && OFFROAD.includes(specOf(i));
  const isWater = i => sectorOf(i) === 'natura' && WATER.includes(specOf(i));
  const isRental = i => sectorOf(i) === 'sport' && typesOf(i).includes('noleggio') && !typesOf(i).includes('escursione_guidata');
  const isSportGuided = i => sectorOf(i) === 'sport' && typesOf(i).includes('escursione_guidata');
  const showsDifficulty = i => sectorOf(i) === 'natura' && !isHike(i) && !isOffroad(i);
  const VAT_REQ = ['impresa_ind','societa','lib_prof_iva','cooperativa'];
  const CF_REQ = ['associazione','ente_pubblico'];
  const isIT = () => /^ital/i.test(FV('org.country'));
  const expEyebrow = i => t('expN').replace('{n}', String(i + 1));
  const sectorsForPaths = () => {
    const hasA = state.collab.has('A'), hasC = state.collab.has('C');
    return Object.keys(CAT.SECTORS).filter(c => {
      const svc = c === 'guide' || c === 'trasporti';
      if (hasA && hasC) return true;
      if (hasC && !hasA) return svc;
      if (hasA && !hasC) return !svc;
      return true;
    });
  };
  const includesFor = i => {
    const sec = sectorOf(i);
    const omit = { artigianato: ['inc_tasting','inc_meal','inc_drinks'], enogastronomia: ['inc_materials','inc_tickets','inc_equipment','inc_insurance','inc_meal','inc_drinks'],
      cultura: ['inc_materials','inc_tasting','inc_meal','inc_drinks','inc_equipment'], cooking_class: ['inc_materials','inc_tickets','inc_insurance'], benessere: ['inc_materials','inc_tickets'] }[sec] || [];
    return ['inc_guide','inc_materials','inc_tasting','inc_meal','inc_drinks','inc_transport','inc_tickets','inc_equipment','inc_insurance','inc_photos'].filter(c => {
      if (c === 'inc_materials') return false;
      if (omit.includes(c)) return false;
      if (sec === 'enogastronomia' && c === 'inc_tasting' && typesOf(i).includes('degustazione')) return false;
      if ((isWater(i) || sec === 'sport') && c === 'inc_tickets') return false;
      return true;
    });
  };
  const blocksOf = i => { const m = EF(i, 'mode'); return m === 'entrambe' ? ['priv','shared'] : m === 'condivisa' ? ['shared'] : ['priv']; };
  const num = v => { const n = Number(String(v == null ? '' : v).replace(',', '.')); return Number.isFinite(n) ? n : NaN; };
  const pos = v => String(v == null ? '' : v).trim() !== '' && num(v) > 0;

  function buildSteps() {
    const S = [];
    const add = s => S.push(s);
    const G = k => t('groups')[k];
    /* 0 Attività */
    add({ id: 'types', kind: 'multi', group: 0, set: 'types', layout: 'cards', cols: 2, eyebrow: G(0),
      title: t('typesTitle'), sub: t('typesSub'), options: () => locOpts(D.TYPES), error: t('typesErr'),
      extra: { when: () => state.types.has('altro'), fields: [{ key: 'offerOther', label: t('offerOther'), placeholder: '', full: true }] } });
    add({ id: 'collab', kind: 'multi', group: 0, set: 'collab', layout: 'photos', cols: 2, eyebrow: G(0),
      title: t('collabTitle'), sub: t('collabSub'), options: () => locOpts(D.COLLAB).map(o => ({ ...o, img: PAR && PAR.assetUrl ? PAR.assetUrl(PAR.COLLAB_IMG[o.value] || 'assets/partner-img/cat-hiking.webp') : (PAR && PAR.COLLAB_IMG[o.value] || 'assets/partner-img/cat-hiking.webp'), hint: o.value === 'A' ? t('collabHintA') : (o.value === 'B' ? t('collabHintB') : '') })), error: t('collabErr') });
    add({ id: 'offer', kind: 'multi', group: 0, set: 'offer', layout: 'pills', eyebrow: G(0),
      title: t('offerTitle'), sub: t('offerSub'), options: () => locOpts(D.OFFER), error: t('offerErr') });
    add({ id: 'description', kind: 'textarea', group: 0, field: 'description', optional: true, eyebrow: G(0), title: t('descTitle'), sub: t('descSub'), placeholder: t('descPh') });
    add({ id: 'capacity', kind: 'capacity', group: 0, eyebrow: G(0), title: t('capTitle'), sub: t('capSub') });
    add({ id: 'langs', kind: 'multi', group: 0, set: 'langs', layout: 'pills', optional: true, eyebrow: G(0), title: t('langsTitle'), sub: t('langsSub'), options: () => locOpts(D.LANGS) });

    /* 1 Dati legali */
    const L1 = G(1);
    add({ id: 'legalForm', kind: 'single', group: 1, path: 'org.form', icon: 'scales', layout: 'cards', cols: 2, eyebrow: L1,
      title: t('ofTitle'), sub: t('ofSub'), options: () => copts(['impresa_ind','societa','lib_prof_iva','associazione','cooperativa','ente_pubblico','altra_forma']), error: t('ofErr') });
    const form = FV('org.form');
    if (form && form !== 'impresa_ind') {
      const base = { id: 'legalExtra', group: 1, icon: 'building', eyebrow: L1, title: t('oeTitle') };
      if (form === 'societa') add({ ...base, kind: 'single', path: 'org.socForm', layout: 'pills', options: () => copts(['srl','srls','snc','sas','spa','altra_soc']), error: t('pickErr') });
      else if (form === 'cooperativa') add({ ...base, kind: 'single', path: 'org.coopType', layout: 'pills', options: () => copts(['coop_lavoro','coop_sociale','coop_agricola','coop_servizi','coop_altro']), error: t('pickErr') });
      else if (form === 'lib_prof_iva') add({ ...base, kind: 'fields', fields: [
        { key: 'org.profession', label: t('fProfession'), full: true },
        { key: 'org.albo', label: t('fAlbo') + ' ' + t('opt') },
        { key: 'org.abil', label: t('fAbil') + ' ' + t('opt') }], check: () => FV('org.profession') ? null : t('fillErr') });
      else if (form === 'associazione') {
        add({ id: 'legalExtra', kind: 'single', group: 1, path: 'org.assocType', icon: 'building', layout: 'pills', eyebrow: L1, title: t('oeTitle'), options: () => copts(['assoc_cult','aps','ets','odv','pro_loco','assoc_altro']), error: t('pickErr') });
        add({ id: 'legalRep', kind: 'text', group: 1, field: 'org.legalRep', icon: 'person', eyebrow: L1, title: t('legalRepTitle'), placeholder: t('legalRepPh'), validate: req(() => t('fillErr')) });
        add({ id: 'runts', kind: 'text', group: 1, field: 'org.runts', icon: 'building', optional: true, eyebrow: L1, title: t('runtsTitle'), sub: t('optionalSub'), placeholder: t('runtsPh') });
      }
      else if (form === 'ente_pubblico') add({ ...base, kind: 'fields', fields: [
        { key: 'org.office', label: t('fOffice'), full: true }, { key: 'org.opRef', label: t('fOpRef'), full: true }], check: () => FV('org.office') && FV('org.opRef') ? null : t('fillErr') });
      else if (form === 'altra_forma') add({ ...base, kind: 'fields', fields: [
        { key: 'org.otherForm', label: t('fOtherForm'), full: true }, { key: 'org.otherNotes', label: t('fOtherNotes') + ' ' + t('opt'), full: true }],
        check: () => FV('org.otherForm').length >= 3 ? null : t('otherFormErr') });
    }
    add({ id: 'orgIdent', kind: 'fields', group: 1, icon: 'idcard', eyebrow: L1, title: t('oiTitle'), sub: t('oiSub'), fields: () => {
      const f = FV('org.form');
      return [
        { key: 'orgName', label: t('fOrgName'), full: true },
        { key: 'org.brand', label: t('fBrand') + ' ' + t('opt'), full: true },
        { key: 'vat', label: t('fVat') + (VAT_REQ.includes(f) ? '' : ' ' + t('opt')), inputmode: 'numeric' },
        { key: 'org.cf', label: t('fCf') + (CF_REQ.includes(f) ? '' : ' ' + t('opt')) },
      ];
    }, check: () => {
      const f = FV('org.form');
      if (!FV('orgName')) return t('nameErr');
      const vat = FV('vat');
      if (!vat && VAT_REQ.includes(f)) return t('vatReqErr');
      if (vat && vatRule(vat)) return t('vatErr');
      const cf = FV('org.cf');
      if (!cf && CF_REQ.includes(f)) return t('cfReqErr');
      if (cf && cfRule(cf)) return t('cfErr');
      return null;
    } });

    /* 2 Sede e contatti */
    const L2 = G(2);
    add({ id: 'zones', kind: 'multi', group: 2, set: 'zones', layout: 'cards', cols: 2, eyebrow: L2,
      title: t('zonesTitle'), sub: t('zonesSub'), options: () => locOpts(D.ZONES), error: t('zonesErr') });
    add({ id: 'addr', kind: 'text', group: 2, field: 'org.addr', icon: 'house', eyebrow: L2, title: t('addrTitle'), sub: t('oaSub'), placeholder: t('addrPh'), autocomplete: 'street-address',
      validate: v => String(v || '').trim().length >= 3 ? null : t('addrErr') });
    add({ id: 'addrPlace', kind: 'fields', group: 2, icon: 'pin', eyebrow: L2, title: t('placeTitle'), sub: t('placeSub'), fields: [
      { key: 'org.cap', label: t('fCap'), inputmode: 'numeric' },
      { key: 'org.comune', label: t('fComune'), comune: true, placeholder: t('comunePh') },
      { key: 'org.prov', label: t('fProv') },
    ], check: () => {
      const cap = FV('org.cap');
      if (isIT() ? !/^\d{5}$/.test(cap) : cap.length < 3) return isIT() ? t('capErr') : t('capErrForeign');
      if (!FV('org.comune')) return t('comuneErr');
      if (!FV('org.prov')) return t('provErr');
      return null;
    } });
    add({ id: 'addrRegion', kind: 'fields', group: 2, icon: 'globe', eyebrow: L2, title: t('regionTitle'), fields: [
      { key: 'org.region', label: t('fRegion') }, { key: 'org.country', label: t('fCountry') },
    ], check: () => FV('org.country') ? null : t('countryErr') });
    add({ id: 'sameOp', kind: 'single', group: 2, path: 'org.sameOp', icon: 'house', layout: 'cards', cols: 2, eyebrow: L2, title: t('sameOpTitle'),
      options: () => [{ value: '1', label: t('sameOpYes') }, { value: '0', label: t('sameOpNo') }], error: t('pickErr') });
    if (FV('org.sameOp') === '0') add({ id: 'opAddr', kind: 'fields', group: 2, icon: 'pin', eyebrow: L2, title: t('opAddrTitle'), fields: [
      { key: 'org.opAddr', label: t('fOpAddr'), full: true }, { key: 'org.opComune', label: t('fOpComune'), comune: true, full: true },
    ], check: () => FV('org.opAddr').length >= 3 && FV('org.opComune') ? null : t('opAddrErr') });
    add({ id: 'orgContacts', kind: 'fields', group: 2, icon: 'mail', eyebrow: L2, title: t('ocTitle'), sub: t('ocSub'),
      toggle: { key: 'org.useContact', label: t('useContactLabel') },
      fields: [
        { key: 'org.email', label: t('fOrgEmail'), type: 'email', full: true },
        { key: 'org.phone', label: t('fOrgPhone'), type: 'tel', full: true },
      ], check: () => FV('org.useContact') === '1' ? null : (emailRule()(FV('org.email')) || phoneReq(FV('org.phone'))) });
    add({ id: 'website', kind: 'text', group: 2, field: 'website', optional: true, eyebrow: L2, title: t('webTitle'), placeholder: t('webPh'), hint: t('webHint') });

    /* 3 Esperienze (paths A or C) */
    if (wantsExp()) {
      /* loop: each experience is followed by "Vuoi aggiungere un'altra esperienza?"; Sì opens the next sheet right after */
      let n = 0;
      for (;;) {
        addExperience(S, n);
        S.push({ id: 'expMore' + n, kind: 'single', group: 3, path: 'expMore.' + n, icon: 'plus', layout: 'cards', cols: 2, eyebrow: expEyebrow(n),
          title: t('moTitle'), sub: t('moSub'), options: () => [{ value: 'yes', label: t('moYes') }, { value: 'no', label: t('moNo') }], error: t('pickErr'), more: n });
        if (FV('expMore.' + n) === 'yes' && n < 9) { n++; continue; }
        break;
      }
      state.expCount = n + 1;
    }
    /* 3 Convenzione (path B) */
    if (state.collab.has('B')) addConvenzione(S);

    /* 4 Referente */
    const L4 = G(4);
    add({ id: 'refName', kind: 'fields', group: 4, icon: 'person', eyebrow: L4, title: t('refTitle'), sub: t('refSub'), fields: [
      { key: 'refFirst', label: t('fFirst') }, { key: 'refLast', label: t('fLast') },
    ], check: () => FV('refFirst') && FV('refLast') ? null : t('refErr') });
    add({ id: 'role', kind: 'single', group: 4, path: 'contact.role', icon: 'badge', layout: 'cards', cols: 2, eyebrow: L4, title: t('roleTitle'), sub: t('rrSub'),
      options: () => copts(['titolare','legale_rapp','socio','dipendente','resp_comm','libero_prof']), error: t('pickErr') });
    add({ id: 'contactLang', kind: 'single', group: 4, path: 'contact.lang', icon: 'globe', layout: 'pills', eyebrow: L4, title: t('rlTitle'), sub: t('rlSub'),
      options: () => ['it','en','nl','de','fr','es'].map(c => ({ value: c, label: cl('lang_' + c) })), error: t('pickErr') });
    add({ id: 'auth', kind: 'consent', group: 4, eyebrow: L4, title: t('raTitle'), sub: t('raSub') });
    /* 5 Contatti */
    const L5 = G(5);
    add({ id: 'email', kind: 'text', group: 5, field: 'email', type: 'email', eyebrow: L5, title: t('emailTitle'), placeholder: t('emailPh'), autocomplete: 'email', validate: emailRule() });
    add({ id: 'phone', kind: 'text', group: 5, field: 'phone', type: 'tel', eyebrow: L5, title: t('phoneTitle'), placeholder: t('phonePhReq'), autocomplete: 'tel', validate: phoneReq });
    add({ id: 'pref', kind: 'single', group: 5, key: 'pref', layout: 'cards', cols: 3, eyebrow: L5, title: t('prefTitle'), options: () => locOpts(D.CONTACT_PREF), error: t('prefErr') });
    add({ id: 'review', kind: 'review', group: 5, icon: 'check2', eyebrow: L5, title: t('revTitle'), sub: t('revSub') });
    add({ id: 'consent', kind: 'consent', group: 5, eyebrow: L5, title: t('consentTitle'), sub: t('consentSub'), submit: true });
    add({ id: 'done', kind: 'done', group: 6, title: t('doneTitle') });
    return S;
  }

  /* Experience sheet, one experience i. Order follows the current form per sector. */
  function addExperience(S, i) {
    const add = s => S.push({ group: 3, eyebrow: expEyebrow(i), exp: i, ...s });
    const id = k => 'e' + i + '_' + k;
    const sec = sectorOf(i);
    const SC = CAT.SECTORS[sec] || { spec: [], types: [] };
    add({ id: id('sector'), kind: 'single', path: EK(i, 'sector'), icon: 'compass', layout: 'photos', cols: 4, title: t('esTitle'),
      options: () => sectorsForPaths().map(c => ({ value: c, label: CAT.SECTORS[c].letter + '. ' + cl(c), img: PAR && PAR.assetUrl ? PAR.assetUrl(PAR.SECTOR_IMG[c] || '') : (PAR && PAR.SECTOR_IMG[c] || '') })), error: t('pickErr') });
    if (!sec) return;
    const order = sec === 'artigianato'
      ? ['sector','spec','type','g1','g3','g4','mode','price','incl','reqs','avail','slots','cond','photos']
      : isRental(i)
      ? ['sector','spec','type','g2','price','g4','equip','avail','slots','cond','photos']
      : sec === 'natura'
      ? ['sector','spec','g1','g2','g4','g3','mode','slots','price','incl','equip','reqs','scuba','sq','avail','cond','photos']
      : isSportGuided(i)
      ? ['sector','spec','type','g1','g2','g3','g4','mode','slots','price','incl','equip','reqs','avail','cond','photos']
      : sec === 'sport'
      ? ['sector','spec','type','g1','g2','g3','g4','mode','slots','price','incl','equip','avail','cond','photos']
      : sec === 'mare'
      ? ['sector','btfleet','btmap','g1','g4','incl','equip','reqs','slots','cond','photos']
      : sec === 'altro'
      ? ['sector','g1','cond']
      : sec === 'cooking_class'
      ? ['sector','g1','g2','g3','g4','incl','avail','slots','cond','photos']
      : sec === 'benessere'
      ? ['sector','spec','g1','g2','g3','g4','mode','price','incl','equip','reqs','avail','slots','cond','photos']
      : ['sector','spec','type','g1','g2','g3','g4','mode','price','incl','equip','reqs','sq','avail','slots','cond','photos'];
    const hasTickets = sec === 'cultura';
    if (hasTickets) { const q = order.indexOf('sq'); if (q >= 0) order.splice(q, 1); const at = order.indexOf('incl'); if (at >= 0) order.splice(at + 1, 0, 'sq'); }
    order.forEach(k => {
      if (k === 'sector') return;
      if (k === 'spec' && !SC.spec.length) return;
      if (k === 'type' && !SC.types.length) return;
      if (k === 'type' && isHike(i)) return;
      if (k === 'type' && SC.spec.length && !specOf(i)) return;
      if (k === 'reqs' && isWater(i) && specOf(i) !== 'rafting') return;
      if (k === 'sq' && (sec === 'sport' || (isWater(i) && specOf(i) !== 'rafting'))) return;
      if (k === 'incl' && isRental(i)) return;
      if (k === 'scuba' && !isWater(i)) return;
      if (k === 'sq' && (sec === 'artigianato' || !sectorQs(i).length)) return;
      if (k === 'sq' && hasTickets && !['inc','sup'].includes(EF(i, 'incl.inc_tickets'))) return;
      if (k === 'g2' && sec === 'artigianato') return;
      if (k === 'equip' && ['artigianato','enogastronomia','cooking_class','cultura'].includes(sec)) return;
      if (k === 'reqs' && ['enogastronomia','cooking_class','benessere'].includes(sec)) return;
      EXP_ADD[k](add, i, id);
    });
  }
  function sectorQs(i) {
    const sec = sectorOf(i);
    let qs = [];
    if (sec === 'enogastronomia') {
      const lunch = typesOf(i).includes('pranzo_cena'), only = lunch && typesOf(i).length === 1;
      if (!only) qs.push({ k: 'tasting', t: 'multi', o: ['tp_vino','tp_formaggi','tp_salumi','tp_olio','tp_pane','tp_dolci','tp_miele'] });
      if (lunch) qs.push({ k: 'menu_kind', t: 'single', o: ['menu_carta','menu_fisso'], req: true }, { k: 'menu_offer', t: 'single', o: ['menu_mare','menu_terra','menu_misto'], req: true });
      qs.push({ k: 'diets', t: 'multi', o: ['diet_veg','diet_vegan','diet_gf','diet_lf'] }, { k: 'allergens', t: 'toggle' });
      if (!only) qs.push({ k: 'certs', t: 'multi', o: ['cert_bio','cert_dop','cert_doc','cert_docg','cert_igp','cert_igt','cert_none'] });
    } else if (sec === 'cultura') {
      qs.push({ k: 'tickets', t: 'single', o: ['tk_inc','tk_extra','tk_na'], req: true }, { k: 'site_booking', t: 'toggle' }, { k: 'licensed_guide', t: 'toggle' });
    } else if (sec === 'natura') {
      qs.push({ k: 'licensed_guide', t: 'toggle' }, { k: 'insurance', t: 'toggle' });
    } else if (sec === 'guide') {
      qs.push({ k: 'license_type', t: 'single', o: ['gl_turistica','gl_gae','gl_accomp','gl_altro'], req: true }, { k: 'license_no', t: 'text', req: true }, { k: 'areas', t: 'text' }, { k: 'insurance', t: 'toggle' });
    } else if (sec === 'trasporti') {
      qs.push({ k: 'auth_type', t: 'single', o: ['ta_ncc','ta_bus','ta_altro'], req: true }, { k: 'license_no', t: 'text', req: true },
        { k: 'vehicles', t: 'multi', o: ['vh_auto','vh_van','vh_minibus','vh_bus'], req: true }, { k: 'seats', t: 'num', req: true }, { k: 'fleet', t: 'num' },
        { k: 'served', t: 'multi', o: ['sv_olb','sv_aho','sv_cag','sv_ports','sv_island'] }, { k: 'child_seats', t: 'toggle' });
    } else if (sec === 'artigianato') {
      qs.push({ k: 'takehome', t: 'toggle' }, { k: 'can_buy', t: 'toggle' });
    }
    if (sec === 'cultura') qs = qs.filter(q => q.k !== 'tickets');
    return qs;
  }
  const placeOk = i => {
    if (sectorOf(i) === 'mare') return !!EF(i, 'comune') && EF(i, 'meet').length >= 3;
    if (!EF(i, 'comune') || EF(i, 'address').length < 3) return false;
    return EF(i, 'meetDifferent') !== '1' || (EF(i, 'meetAddress').length >= 3 && EF(i, 'activityAddress').length >= 3);
  };
  const EXP_ADD = {
    spec: (add, i, id) => {
      const SC = CAT.SECTORS[sectorOf(i)];
      add({ id: id('spec'), kind: 'single', path: EK(i, 'spec1'), icon: 'tag', layout: 'pills', title: t('espTitle'),
        options: () => copts(SC.spec), error: t('pickErr'), specSingle: i });
      if (OTHERSPEC.includes(specOf(i))) add({ id: id('specOther'), kind: 'text', field: EK(i, 'specOther'), icon: 'tag', title: t('specOtherTitle'), validate: v => String(v || '').trim().length >= 3 ? null : t('fillErr') });
      if (specOf(i) === '4x4_altro') add({ id: id('vehicle'), kind: 'text', field: EK(i, 'vehicle'), icon: 'tag', title: t('vehicleTitle'), validate: v => String(v || '').trim().length >= 2 ? null : t('fillErr') });
    },
    type: (add, i, id) => add({ id: id('type'), kind: 'multi', path: EK(i, 'type'), icon: 'tag', layout: 'pills', title: t('etTitle'), sub: t('multiSub'),
      options: () => copts(CAT.SECTORS[sectorOf(i)].types), error: t('pickErr') }),
    g1: (add, i, id) => add({ id: id('g1'), kind: 'fields', icon: 'chat', title: t('g1Title'), fields: [
      { key: EK(i, 'name'), label: t('fExpName'), full: true },
      { key: EK(i, 'desc'), label: t('fExpDesc') + ' ' + t('opt'), full: true, area: true },
    ], check: () => EF(i, 'name').length >= 3 ? null : t('expNameErr') }),
    g2: (add, i, id) => {
      if (sectorOf(i) === 'mare') {
        add({ id: id('g2'), kind: 'fields', icon: 'pin', title: t('g2Title'), fields: [
          { key: EK(i, 'comune'), label: t('fExpComune'), comune: true }, { key: EK(i, 'localita'), label: t('fLocalita') + ' ' + t('opt') },
          { key: EK(i, 'meet'), label: t('fMeet'), full: true }, { key: EK(i, 'end'), label: t('fEnd') + ' ' + t('opt'), full: true },
        ], check: () => placeOk(i) ? null : t('placeErrMare') });
        return;
      }
      add({ id: id('g2'), kind: 'fields', icon: 'pin', title: t('g2Title'), fields: () => {
        const f = [{ key: EK(i, 'comune'), label: t('fExpComune'), comune: true }, { key: EK(i, 'address'), label: t('fExpAddr') }];
        if (EF(i, 'meetDifferent') === '1') f.push({ key: EK(i, 'meetAddress'), label: t('fMeetAddr') }, { key: EK(i, 'activityAddress'), label: t('fActAddr') });
        return f;
      }, toggle: { key: EK(i, 'meetDifferent'), label: t('meetDiff') }, check: () => placeOk(i) ? null : t('placeErr') });
    },
    g3: (add, i, id) => {
      const cooking = sectorOf(i) === 'cooking_class';
      add({ id: id('g3'), kind: 'fields', icon: 'clock', title: t('g3Title'), fields: [
        { key: EK(i, 'durH'), label: t('fHours'), type: 'number', def: '2' },
        { key: EK(i, 'durM'), label: t('fMins') + ' ' + t('opt'), type: 'number', def: '0' },
        { key: EK(i, 'min'), label: t('fMinP'), type: 'number', def: '2' },
        { key: EK(i, 'max'), label: t('fMaxP'), type: 'number', def: '8' },
        { key: EK(i, 'minAge'), label: t('fMinAge'), type: 'number', def: '0' },
      ], check: () => {
        const h = num(EF(i, 'durH') || '2'), mn = num(EF(i, 'min') || '2'), mx = num(EF(i, 'max') || '8');
        if (!(h > 0)) return t('durErr');
        if (!(mn >= 2)) return t('minErr');
        if (!(mx >= mn)) return t('maxErr');
        return null;
      } });
      if (cooking) {
        add({ id: id('g3mode'), kind: 'single', path: EK(i, 'mode'), icon: 'people', layout: 'cards', cols: 3, title: t('mdTitle'), options: modeOpts, error: t('pickErr') });
        addPrice(add, i, id, 'g3price');
      }
    },
    g4: (add, i, id) => {
      if (sectorOf(i) === 'guide') {
        add({ id: id('g4'), kind: 'guidelang', exp: i, icon: 'globe', title: t('g4Title'), sub: t('gdSub'), check: () => {
          const ls = EL(i, 'langs');
          const lvls = ['base', 'intermedio', 'avanzato'];
          if (!ls.length || !ls.some(c => c !== 'it') || !ls.every(c => lvls.includes(EF(i, 'langLevel.' + c)))) return t('gdErr');
          if (specOf(i) === 'traduttore' && (!['yes', 'no'].includes(EF(i, 'student')) || !['yes', 'no'].includes(EF(i, 'native')))) return t('pickErr');
          return null;
        } });
        return;
      }
      if (isRental(i)) {
        add({ id: id('g4'), kind: 'multi', path: EK(i, 'langs'), icon: 'globe', layout: 'pills', title: t('g4TitleRent'), sub: t('multiSub'), options: langOpts, error: t('pickErr') });
        add({ id: id('handover'), kind: 'single', path: EK(i, 'handover'), icon: 'tag', layout: 'cards', cols: 3, title: t('handTitle'), options: () => copts(['hand_checkin','hand_staff','hand_guided']), error: t('pickErr') });
        return;
      }
      add({ id: id('g4'), kind: 'multi', path: EK(i, 'langs'), icon: 'globe', layout: 'pills', title: t('g4Title'), sub: t('g4Sub'), options: langOpts, error: t('pickErr'),
        extra: { when: () => true, checks: ['acc_mobility','acc_families','acc_seniors','acc_pets'].map(c => ({ path: EK(i, 'access'), value: c, label: cl(c) })), label: t('access') } });
    },
    mode: (add, i, id) => add({ id: id('mode'), kind: 'single', path: EK(i, 'mode'), icon: 'people', layout: 'cards', cols: 3, title: t('mdTitle'), options: modeOpts, error: t('pickErr') }),
    price: (add, i, id) => { if (sectorOf(i) === 'enogastronomia') return; addPrice(add, i, id, 'price'); },
    incl: (add, i, id) => {
      if (sectorOf(i) === 'mare') {
        add({ id: id('incl'), kind: 'multi', path: EK(i, 'mareIncl'), icon: 'check2', layout: 'pills', optional: true, title: t('inTitle'), sub: t('inclSub'),
          options: () => copts(['skipper','gear','aperitivo','lunch','beverage','transport','fuel','insurance','photos']) });
        if (EL(i, 'mareIncl').length) add({ id: id('mareInclMode'), kind: 'inclmode', mare: true, icon: 'euro', title: t('inclModeTitle'), sub: t('inclModeSub') });
        add({ id: id('mareGames'), kind: 'multi', path: EK(i, 'mareGames'), icon: 'boat', layout: 'pills', optional: true, title: t('mareGamesTitle'), sub: t('optionalSub'),
          options: () => ['gm_sup','gm_snork','gm_seabob','gm_tender','gm_kayak','gm_fishing'].map(c => ({ value: c, label: t(c) })) });
        return;
      }
      add({ id: id('incl'), kind: 'multi', path: EK(i, 'inclSel'), icon: 'check2', layout: 'pills', optional: true, title: t('inTitle'), sub: t('inclSub'), options: () => copts(includesFor(i)) });
      if (EL(i, 'inclSel').length) add({ id: id('inclMode'), kind: 'inclmode', icon: 'euro', title: t('inclModeTitle'), sub: t('inclModeSub') });
    },
    equip: (add, i, id) => {
      if (sectorOf(i) === 'mare') return;
      add({ id: id('equip'), kind: 'fields', icon: 'tag', title: t('eqTitle'), toggle: { key: EK(i, 'equipProvided'), label: t('eqProvided') },
        checks: ['br_water','br_shoes','br_swim','br_hat','br_jacket','br_towel'].map(c => ({ path: EK(i, 'bring'), value: c, label: t(c) })),
        fields: () => EF(i, 'equipProvided') === '1' ? [] : [{ key: EK(i, 'bringNote'), label: t('fBring'), full: true, area: true }],
        check: () => EF(i, 'equipProvided') === '1' || EF(i, 'bringNote').length >= 3 || EL(i, 'bring').length > 0 ? null : t('equipErr') });
    },
    reqs: (add, i, id) => {
      const sec = sectorOf(i);
      if (sec === 'artigianato') {
        EXP_ADD.g2(add, i, k => id('reqs'));
        sectorQs(i).length && add({ id: id('artsq'), kind: 'checks', icon: 'tag', title: t('artSqTitle'), optional: true,
          checks: sectorQs(i).map(q => ({ key: EK(i, 'sq.' + q.k), label: t('q_' + q.k) })) });
        return;
      }
      if (isHike(i) || isSportGuided(i)) {
        add({ id: id('hike_ways'), kind: 'single', path: EK(i, 'hike.ways'), icon: 'compass', layout: 'cards', cols: 2, title: t('hikeWaysTitle'),
          options: () => [{ value: 'one', label: t('hikeOne') }, { value: 'multi', label: t('hikeMulti') }], error: t('pickErr') });
        if (EF(i, 'hike.ways') === 'multi') {
          add({ id: id('hike_modes'), kind: 'multi', path: EK(i, 'hike.modes'), icon: 'compass', layout: 'pills', coloredDiff: true, title: t('hikeModesTitle'), sub: t('multiSub'),
            options: () => HIKE_MODES.map(m => ({ value: m, label: t('hk_' + m), tone: HIKE_TONE[m] })), error: t('pickErr') });
        }
        const hKeys = hikeKeysOf(i);
        hKeys.forEach((mk, idx) => {
          const pfx = mk === 'solo' ? 'hike' : ('hike.' + mk);
          add({ id: id(mk === 'solo' ? 'hike' : 'hike_' + mk), kind: 'fields', viz: 'hike', hikeKey: mk, hikePfx: pfx, hikeIdx: idx, hikeTot: hKeys.length, exp: i, icon: 'compass',
            title: t('hikeTitle'),
            sub: mk === 'solo' ? '' : t('hikeProfileSub').replace('{n}', String(idx + 1)).replace('{tot}', String(hKeys.length)).replace('{mode}', t('hk_' + mk)),
            fields: [
              { key: EK(i, pfx + '.km'), label: t('fKm'), inputmode: 'decimal' }, { key: EK(i, pfx + '.elev'), label: t('fElev'), inputmode: 'numeric' },
              { key: EK(i, pfx + '.dur'), label: t('fHikeDur') }, { key: EK(i, pfx + '.alt'), label: t('fAlt'), inputmode: 'numeric' },
            ], check: () => null });
        });
        add({ id: id('hike_car'), kind: 'fields', icon: 'compass', title: t('hikeCarTitle'),
          pills: { path: EK(i, 'hike.car'), label: '', options: () => [{ value: 'no', label: t('carNo') }, { value: 'yes', label: t('carYes') }] },
          checks: EF(i, 'hike.car') === 'yes' ? ['paved','dirt','offroad','exposed'].map(c => ({ path: EK(i, 'hike.carKind'), value: c, label: t('car_' + c) })) : null,
          fields: () => EF(i, 'hike.car') === 'yes' ? [
            { key: EK(i, 'hike.carFrom'), label: t('fCarFrom') }, { key: EK(i, 'hike.carDur'), label: t('fCarDur') },
          ] : [],
          check: () => !EF(i, 'hike.car') ? t('pickErr') : (EF(i, 'hike.car') === 'yes' && (!EF(i, 'hike.carFrom') || !EF(i, 'hike.carDur')) ? t('fillErr') : null) });
        return;
      }
      if (isOffroad(i)) {
        add({ id: id('or_ways'), kind: 'single', path: EK(i, 'offroad.ways'), icon: 'compass', layout: 'cards', cols: 2, title: t('orWaysTitle'),
          options: () => [{ value: 'one', label: t('hikeOne') }, { value: 'multi', label: t('hikeMulti') }], error: t('pickErr') });
        if (EF(i, 'offroad.ways') === 'multi') {
          add({ id: id('or_modes'), kind: 'multi', path: EK(i, 'offroad.modes'), icon: 'compass', layout: 'pills', coloredDiff: true, title: t('orModesTitle'), sub: t('multiSub'),
            options: () => HIKE_MODES.map(m => ({ value: m, label: t('hk_' + m), tone: HIKE_TONE[m] })), error: t('pickErr') });
        }
        const oKeys = orKeysOf(i);
        oKeys.forEach((mk, idx) => {
          const pfx = mk === 'solo' ? 'offroad' : ('offroad.' + mk);
          add({ id: id(mk === 'solo' ? 'offroad' : 'offroad_' + mk), kind: 'fields', orKey: mk, orIdx: idx, orTot: oKeys.length, exp: i, icon: 'compass',
            title: t('orTitle'),
            sub: mk === 'solo' ? '' : t('hikeProfileSub').replace('{n}', String(idx + 1)).replace('{tot}', String(oKeys.length)).replace('{mode}', t('hk_' + mk)),
            toggle: { key: EK(i, pfx + '.obstacles'), label: t('orObst') },
            fields: () => {
              const f = [{ key: EK(i, pfx + '.km'), label: t('fKm'), inputmode: 'decimal' }, { key: EK(i, pfx + '.dur'), label: t('fHikeDur') }];
              if (EF(i, pfx + '.obstacles') === '1') f.push({ key: EK(i, pfx + '.obstacleNote'), label: t('fObstNote'), full: true });
              return f;
            },
            checks: ['tr_reg','tr_rough','tr_sand','tr_rock','tr_mud','tr_mix'].map(c => ({ path: EK(i, pfx + '.terrain'), value: c, label: cl(c) })), check: () => null });
        });
        add({ id: id('or_drv'), kind: 'fields', icon: 'compass', title: t('orDrvTitle'),
          pills: { path: EK(i, 'offroad.driver'), label: '', options: () => [{ value: 'provider', label: t('or_drv_provider') }, { value: 'client', label: t('or_drv_client') }] },
          pills2: { path: EK(i, 'offroad.experience'), label: t('orExpTitle'), options: () => ['ox_none','ox_prev','ox_adv'].map(c => ({ value: c, label: t(c) })) },
          fields: [],
          check: () => EF(i, 'offroad.driver') && EF(i, 'offroad.experience') ? null : t('pickErr') });
        return;
      }
      if (sec === 'mare') return;
      add({ id: id('reqs'), kind: 'fields', icon: 'shield', title: t('rqTitle'), optionalFields: true,
        toggle: { key: EK(i, 'prevExp'), label: t('prevExpLabel') },
        pills: showsDifficulty(i) ? { path: EK(i, 'difficulty'), label: t('difficulty'), options: () => copts(['diff_easy','diff_medium','diff_hard']) } : null,
        fields: [{ key: EK(i, 'limits'), label: t('fLimits') + ' ' + t('opt'), full: true }, { key: EK(i, 'safety'), label: t('fSafety') + ' ' + t('opt'), full: true }],
        check: () => showsDifficulty(i) && !EF(i, 'difficulty') ? t('pickErr') : null });
    },
    scuba: (add, i, id) => add({ id: id('scuba'), kind: 'fields', viz: 'scuba', exp: i, icon: 'compass', title: t('scTitle'), fields: [
      { key: EK(i, 'scuba.depth'), label: t('fDepth'), inputmode: 'decimal' }, { key: EK(i, 'scuba.pressure'), label: t('fPressure') }, { key: EK(i, 'scuba.seabed'), label: t('fSeabed'), full: true },
    ], check: () => pos(EF(i, 'scuba.depth')) && EF(i, 'scuba.pressure') && EF(i, 'scuba.seabed').length >= 2 ? null : t('fillErr') }),
    sq: (add, i, id) => addSectorQs(add, i, id),
    avail: (add, i, id) => {
      add({ id: id('avail'), kind: 'single', path: EK(i, 'period'), icon: 'calendar', layout: 'cards', cols: 2, title: t('avTitle'), options: () => copts(['op_year','op_season']), error: t('pickErr') });
      add({ id: id('months'), kind: 'multi', path: EK(i, 'months'), icon: 'calendar', layout: 'pills', title: t('monthsTitle'), sub: t('multiSub'),
        options: () => t('months').map((m, k) => ({ value: String(k), label: m })), error: t('pickErr') });
      add({ id: id('days'), kind: 'multi', path: EK(i, 'days'), icon: 'calendar', layout: 'pills', title: t('daysTitle'), sub: t('multiSub'), options: () => copts(['d1','d2','d3','d4','d5','d6','d7']), error: t('pickErr') });
    },
    slots: (add, i, id) => {
      if (sectorOf(i) !== 'mare') add({ id: id('bands'), kind: 'multi', path: EK(i, 'bands'), icon: 'clock', layout: 'pills', hasSlots: true, exp: i, title: t('bandsTitle'), sub: t('multiSub'),
        options: () => copts(['band_morning','band_afternoon','band_evening','band_full']), error: t('pickErr') });
      add({ id: id('notice'), kind: 'single', path: EK(i, 'notice'), icon: 'clock', layout: 'pills', title: t('noticeTitle'), options: () => copts(['n24','n48','n72','n1w','n2w']), error: t('pickErr') });
    },
    cond: (add, i, id) => add({ id: id('cond'), kind: 'cond', icon: 'lock', title: t('cdTitle'), sub: t('cdSub') }),
    photos: (add, i, id) => add({ id: id('photos'), kind: 'photos', icon: 'camera', title: t('phTitle'), sub: t('phSub') }),
    btfleet: (add, i, id) => {
      ensureFleet(i);
      add({ id: id('btfleet'), kind: 'btfleet', viz: 'boat3d', exp: i, icon: 'boat', title: t('btBoatTitle'), error: t('pickErr') });
      add({ id: id('btboat'), kind: 'btboat', exp: i, icon: 'boat', title: t('btSpecTitle'), check: () => {
        const fl = ensureFleet(i);
        const ok = fl.every(b => b.name.trim().length >= 2 && b.brand.trim().length >= 2 && pos(b.length) && pos(b.width) && num(b.cap) >= 2 && pos(b.crew));
        return ok ? null : t('boatErr');
      } });
      add({ id: id('btboat2'), kind: 'btboat2', exp: i, icon: 'boat', title: t('btSpecTitle2'), check: () => {
        const fl = ensureFleet(i);
        return fl.every(b => b.home.trim().length >= 2) ? null : t('fillErr');
      } });
    },
    btmap: (add, i, id) => {
      ensureOps(i);
      add({ id: id('btmap'), kind: 'btmap', viz: 'btmap', exp: i, path: EK(i, 'mare.areas'), portKey: EK(i, 'op.port'), icon: 'pin', title: t('btAreasTitle'), error: t('pickErr') });
      add({ id: id('btlink'), kind: 'btlink', exp: i, icon: 'pin', title: t('btLinkTitle'), check: () => {
        const ops = ensureOps(i);
        if (!ops.length) return t('fillErr');
        return ops.every(op => op.port.trim().length >= 2 && op.bands.length > 0 && (op.meetSame !== 'diff' || op.meet.trim().length >= 2)) ? null : t('fillErr');
      } });
      add({ id: id('btprice'), kind: 'btprice', exp: i, icon: 'euro', title: t('btPriceTitleBoat'), sub: t('prSub'), check: () => {
        const fl = ensureFleet(i), ops = ensureOps(i);
        if (!ops.length) return t('priceErr');
        return fl.every(b => {
          const of = ensureBoatOffer(ops[0], b.id);
          return pos(of.shared.low) || pos(of.priv.low);
        }) ? null : t('priceErr');
      } });
    },
  };
  const langOpts = () => ['it','en','fr','de','es','nl','sc'].map(c => ({ value: c, label: cl('lang_' + c) }));
  const modeOpts = () => ['privata','condivisa','entrambe'].map(c => ({ value: c, label: cl(c), small: t('md_' + c) }));
  function addPrice(add, i, id, key) {
    const art = sectorOf(i) === 'artigianato';
    if (!art && !isRental(i)) add({ id: id(key + 'Mode'), kind: 'single', path: EK(i, 'priceMode'), icon: 'euro', layout: 'pills', title: t('prModeTitle'),
      options: () => copts(sectorOf(i) === 'cooking_class' ? ['pm_persona','pm_gruppo'] : ['pm_persona','pm_gruppo','pm_ora','pm_mezza','pm_giornata','pm_esperienza']), error: t('pickErr') });
    if (isRental(i)) add({ id: id(key + 'Unit'), kind: 'single', path: EK(i, 'priceUnit'), icon: 'euro', layout: 'pills', title: t('prUnitTitle'), options: () => copts(['u_ora','u_mezza','u_full']), error: t('pickErr') });
    add({ id: id(key), kind: 'fields', icon: 'euro', title: t('prTitle'), sub: t('prSub'), fields: () => {
      const bl = blocksOf(i), f = [];
      bl.forEach(b => {
        const tag = bl.length > 1 ? ' (' + t(b === 'priv' ? 'prPriv' : 'prShared') + ')' : '';
        f.push({ key: EK(i, 'price.' + b + '.base'), label: (art ? t('fPriceArt') : t('fPriceBase')) + tag, money: true });
        if (!art) f.push({ key: EK(i, 'price.' + b + '.incl'), label: t('fPriceIncl') + tag, type: 'number', def: '1' });
      });
      return f;
    }, check: () => {
      for (const b of blocksOf(i)) {
        if (!pos(EF(i, 'price.' + b + '.base'))) return t('priceErr');
        if (!art && !(num(EF(i, 'price.' + b + '.incl') || '1') >= 1)) return t('priceInclErr');
      }
      return null;
    } });
  }
  function addSectorQs(add, i, id) {
    const qs = sectorQs(i);
    const sec = sectorOf(i);
    const choices = qs.filter(q => q.t !== 'text' && q.t !== 'num');
    const texts = qs.filter(q => q.t === 'text' || q.t === 'num');
    if (choices.length) add({ id: id('sq'), kind: 'sq', icon: 'tag', title: t('sqTitle').replace('{s}', cl(sec).toLowerCase()), qs: choices.filter(q => q.t !== 'toggle'),
      checks: choices.filter(q => q.t === 'toggle').map(q => ({ key: EK(i, 'sq.' + q.k), label: t('q_' + q.k) })),
      check: () => {
        for (const q of choices) {
          if (!q.req) continue;
          if (q.t === 'multi' && !EL(i, 'sq.' + q.k).length) return t('pickErr');
          if (q.t === 'single' && !EF(i, 'sq.' + q.k)) return t('pickErr');
        }
        return null;
      } });
    if (texts.length) add({ id: id('sqtext'), kind: 'fields', icon: 'badge', title: t('sqTextTitle'), fields: texts.map(q => ({ key: EK(i, 'sq.' + q.k), label: t('q_' + q.k) + (q.req ? '' : ' ' + t('opt')), full: true })),
      check: () => texts.every(q => !q.req || EF(i, 'sq.' + q.k)) ? null : t('fillErr') });
  }

  function addConvenzione(S) {
    const add = s => S.push({ group: 3, eyebrow: t('convH'), ...s });
    add({ id: 'convType', kind: 'single', path: 'conv.type', icon: 'bed', layout: 'pills', title: t('ctTitle'),
      options: () => copts(['st_hotel','st_resort','st_guesthouse','st_bb','st_agriturismo','st_casavacanze','st_ristorante','st_trattoria','st_catering','st_chef','st_altro']), error: t('pickErr') });
    const type = FV('conv.type');
    if (!type) return;
    const g = CAT.STRUCT_GROUP[type] || 'altro';
    if (g === 'ricettivo') {
      add({ id: 'convStars', kind: 'single', path: 'conv.stars', icon: 'bed', layout: 'pills', title: t('starsTitle'), options: () => copts(['s1','s2','s3','s4','s5','s_nd']), error: t('pickErr') });
      add({ id: 'convDetails', kind: 'fields', icon: 'bed', title: t('convDetTitle'), fields: [
        { key: 'conv.units', label: t('fUnits'), inputmode: 'numeric' }, { key: 'conv.beds', label: t('fBeds') + ' ' + t('opt'), inputmode: 'numeric' }, { key: 'conv.cin', label: t('fCin') + ' ' + t('opt'), full: true },
      ], checks: ['hs_breakfast','hs_restaurant','hs_pool','hs_parking','hs_spa','hs_transfer','hs_access','hs_pets','hs_wifi'].map(c => ({ path: 'conv.services', value: c, label: cl(c) })),
      check: () => pos(FV('conv.units')) ? null : t('unitsErr') });
      add({ id: 'convOpening', kind: 'single', path: 'conv.opening', icon: 'calendar', layout: 'cards', cols: 2, title: t('openingTitle'), options: () => copts(['op_year','op_season']), error: t('pickErr') });
      if (FV('conv.opening') === 'op_season') {
        add({ id: 'convMonths', kind: 'multi', path: 'conv.months', icon: 'calendar', layout: 'pills', title: t('convMonthsTitle'), sub: t('multiSub'),
          options: () => t('months').map((m, k) => ({ value: String(k), label: m })), error: t('pickErr') });
      }
      add({ id: 'convExtra', kind: 'fields', icon: 'people', title: t('convExtraTitle'), optionalFields: true,
        toggle: { key: 'conv.groups', label: t('convGroupsLabel') },
        fields: [{ key: 'conv.area', label: t('fConvArea'), full: true }], check: () => null });
    } else if (g === 'ristorazione') {
      const seated = ['st_ristorante','st_trattoria'].includes(type);
      add({ id: 'convCuisine', kind: 'multi', path: 'conv.cuisine', icon: 'tag', layout: 'pills', title: t('cuisineTitle'), sub: t('multiSub'), options: () => copts(['cu_sarda','cu_mare','cu_terra','cu_pizzeria','cu_gourmet','cu_veg']), error: t('pickErr') });
      add({ id: 'convDetails', kind: 'fields', icon: 'people', title: t('convDetTitle'), fields: seated
        ? [{ key: 'conv.seatsIn', label: t('fSeatsIn'), inputmode: 'numeric' }, { key: 'conv.seatsOut', label: t('fSeatsOut') + ' ' + t('opt'), inputmode: 'numeric' }, { key: 'conv.groupMax', label: t('fGroupMax'), inputmode: 'numeric', full: true }]
        : [{ key: 'conv.maxGuests', label: t('fMaxGuests'), inputmode: 'numeric', full: true }, { key: 'conv.area', label: t('fConvArea'), full: true }],
        check: () => seated ? (pos(FV('conv.seatsIn')) ? null : t('fillErr')) : (pos(FV('conv.maxGuests')) ? null : t('fillErr')) });
      add({ id: 'convExtra', kind: 'fields', icon: 'tag', title: t('convExtraTitle'), optionalFields: true,
        toggle: seated ? { key: 'conv.groupMenu', label: t('convGroupMenuLabel') } : null,
        checks: ['diet_veg','diet_vegan','diet_gf','diet_lf'].map(c => ({ path: 'conv.diets', value: c, label: cl(c) })),
        pills: seated ? { path: 'conv.closing', label: t('fConvClosing'), options: () => copts(['d1','d2','d3','d4','d5','d6','d7']) } : null,
        fields: seated ? [{ key: 'conv.area', label: t('fConvArea'), full: true }] : [], check: () => null });
      if (seated) {
        add({ id: 'convOpening', kind: 'single', path: 'conv.opening', icon: 'calendar', layout: 'cards', cols: 2, title: t('openingTitle'), options: () => copts(['op_year','op_season']), error: t('pickErr') });
        if (FV('conv.opening') === 'op_season') add({ id: 'convMonths', kind: 'multi', path: 'conv.months', icon: 'calendar', layout: 'pills', title: t('convMonthsTitle'), sub: t('multiSub'), options: () => t('months').map((m, k) => ({ value: String(k), label: m })), error: t('pickErr') });
      }
    } else {
      add({ id: 'convDetails', kind: 'fields', icon: 'chat', title: t('otherDescTitle'), fields: [
        { key: 'conv.otherDesc', label: t('otherDescTitle'), area: true, full: true, placeholder: t('otherDescPh') },
        { key: 'conv.area', label: t('fConvArea'), full: true },
      ], check: () => FV('conv.otherDesc').length >= 20 ? null : t('otherDescErr') });
    }
    add({ id: 'convInterest', kind: 'multi', path: 'conv.interests', icon: 'handshake', layout: 'pills', title: t('ciTitle'), sub: t('multiSub'),
      options: () => copts(['int_tariffe','int_sconti','int_commissioni','int_pacchetti','int_gruppi','int_continuative','int_occasionali','int_concordare']), error: t('pickErr') });
    add({ id: 'convOps', kind: 'multi', path: 'conv.channels', icon: 'chat', layout: 'pills', title: t('coTitle'), sub: t('multiSub'), options: () => copts(['ch_email','ch_phone','ch_whatsapp','ch_portal']), error: t('pickErr') });
    add({ id: 'convResponse', kind: 'single', path: 'conv.response', icon: 'clock', layout: 'pills', title: t('responseTitle'), options: () => copts(['rt_2h','rt_day','rt_24','rt_48']), error: t('pickErr') });
    add({ id: 'convBooking', kind: 'fields', icon: 'person', title: t('convBookTitle'),
      toggle: { key: 'conv.sameBooking', label: t('sameBookingLabel') },
      fields: () => FV('conv.sameBooking') !== '1' ? [
        { key: 'conv.bookName', label: t('fBookName'), full: true },
        { key: 'conv.bookEmail', label: t('fBookEmail'), type: 'email', full: true },
      ] : [],
      check: () => FV('conv.sameBooking') !== '1' ? ((FV('conv.bookName').length >= 2 && !emailRule()(FV('conv.bookEmail'))) ? null : t('bookErr')) : null });
    add({ id: 'convNotes', kind: 'textarea', field: 'conv.notes', icon: 'chat', optional: true, title: t('convNotesTitle'), sub: t('optionalSub') });
  }

  let steps = buildSteps();
  let index = 0, busy = false, screen = null, reachedId = null;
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

  /* validity */
  function stepValid(s) {
    if (!s) return true;
    switch (s.kind) {
      case 'single': return s.optional || Boolean(s.path ? state.fields[s.path] : state[s.key]);
      case 'multi': return s.optional || (s.path ? LV(s.path).length > 0 : state[s.set].size > 0);
      case 'btmap': return EL(s.exp, 'mare.areas').length > 0 && (ensureOps(s.exp).length > 0 || EF(s.exp, 'op.port').length >= 2);
      case 'btfleet': return ensureFleet(s.exp).every(b => !!b.type);
      case 'btboat': case 'btboat2': case 'btlink': case 'btprice': case 'guidelang': return !s.check || !s.check();
      case 'review': return true;
      case 'fields': return !s.check || !s.check();
      case 'checks': return true;
      case 'sq': return !s.check || !s.check();
      case 'inclmode': return EL(s.exp, s.mare ? 'mareIncl' : 'inclSel').every(c => EF(s.exp, 'inclmode.' + c) !== 'sup' || pos(EF(s.exp, 'inclprice.' + c)));
      case 'cond': return EF(s.exp, 'termsAccepted') === '1' && !!EF(s.exp, 'billing');
      case 'photos': return (state.photos[s.exp] || []).length >= 1;
      case 'text': {
        const v = state.fields[s.field] || '';
        if (s.optional) return !s.validate || !s.validate(v);
        return v.trim() !== '' && (!s.validate || !s.validate(v));
      }
      case 'textarea': return true;
      case 'capacity': return true;
      case 'consent': return s.id === 'auth' ? state.fields.auth === '1' : (state.fields.privacy === '1' && state.fields.evaluation === '1' && state.fields.partnerTerms === '1');
      default: return true;
    }
  }

  /* ---------------- markup helpers ---------------- */
  const ARROW_SVG = '<svg class="wl-arrow-ico" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5.75 20.25 12 14 18.25M19.5 12H3.75"/></svg><i class="wl-spin"></i>';
  const arrow = '<button type="submit" class="wl-btn wl-arrow" data-wl-submit aria-label="' + t('next') + '"><span>' + ARROW_SVG + '</span></button>';
  const arrowBtn = '<button type="button" class="wl-btn wl-arrow" data-wl-next aria-label="' + t('next') + '"><span>' + ARROW_SVG + '</span></button>';
  const titleHTML = s => '<h3 class="wl-title" id="cm-title" aria-label="' + esc(s) + '">' + s.split(' ').map((w, i, a) => '<span aria-hidden="true">' + esc(w) + (i < a.length - 1 ? ' ' : '') + '</span>').join('') + '</h3>';

  /* ---------------- step icons (same style and effect as the final .wl-check) ---------------- */
  const S = ' fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1"';
  const ICONS = {
    bed: '<path d="M3 19v-9"' + S + '/><path d="M3 14h18v5"' + S + '/><path d="M21 19v-5"' + S + '/><path d="M3 10V6"' + S + '/><path d="M6.5 14v-2.5A1.5 1.5 0 0 1 8 10h2.5A1.5 1.5 0 0 1 12 11.5V14"' + S + '/><path d="M12 14v-2.5a1.5 1.5 0 0 1 1.5-1.5H16a1.5 1.5 0 0 1 1.5 1.5V14"' + S + '/>',
    handshake: '<path d="M3 8.5 7 6l4 1.5 2-1 4 1.5 4-1.5v8l-3 1.5"' + S + '/><path d="m8 12 3.5 3.2a1.4 1.4 0 0 0 2-2L11 10.8"' + S + '/><path d="m13.5 13.2 1.6 1.5a1.3 1.3 0 0 0 1.9-1.8l-1.4-1.4"' + S + '/><path d="M3 8.5v7l3 1.5 2.5-2"' + S + '/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21Z"' + S + '/><circle cx="12" cy="10.5" r="2.3"' + S + '/>',
    compass: '<circle cx="12" cy="12" r="8.5"' + S + '/><path d="m15.2 8.8-1.9 4.5-4.5 1.9 1.9-4.5 4.5-1.9Z"' + S + '/>',
    chat: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5v-7Z"' + S + '/><path d="M8 8.5h8M8 11.5h5"' + S + '/>',
    people: '<circle cx="9" cy="8.5" r="3"' + S + '/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"' + S + '/><path d="M15.5 5.8a3 3 0 0 1 0 5.4"' + S + '/><path d="M17.5 14.4c1.7.7 2.7 2.3 3 4.6"' + S + '/>',
    globe: '<circle cx="12" cy="12" r="8.5"' + S + '/><path d="M3.5 12h17"' + S + '/><path d="M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5S9.6 5.9 12 3.5Z"' + S + '/>',
    briefcase: '<rect x="3.5" y="7.5" width="17" height="12" rx="2"' + S + '/><path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5"' + S + '/><path d="M3.5 12.5h17"' + S + '/>',
    receipt: '<path d="M6 3.5h12v17l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3-2 1.3v-17Z"' + S + '/><path d="M9 8h6M9 11.5h6M9 15h3.5"' + S + '/>',
    person: '<circle cx="12" cy="8" r="3.5"' + S + '/><path d="M5 20c.7-3.8 3.4-6 7-6s6.3 2.2 7 6"' + S + '/>',
    badge: '<rect x="4" y="5" width="16" height="15" rx="2"' + S + '/><path d="M9.5 5V3.8A1.3 1.3 0 0 1 10.8 2.5h2.4a1.3 1.3 0 0 1 1.3 1.3V5"' + S + '/><circle cx="12" cy="11" r="2.2"' + S + '/><path d="M8.5 17c.5-1.8 1.8-2.7 3.5-2.7s3 .9 3.5 2.7"' + S + '/>',
    shield: '<path d="M12 3 5 5.8v5.4c0 4.3 2.9 7.6 7 9.3 4.1-1.7 7-5 7-9.3V5.8L12 3Z"' + S + '/><path d="m8.8 12 2.2 2.2 4.2-4.4"' + S + '/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"' + S + '/><path d="m4.5 7 7.5 6 7.5-6"' + S + '/>',
    phone: '<path d="M6.2 3.8h2.6l1.6 4-2 1.4a11 11 0 0 0 6.4 6.4l1.4-2 4 1.6v2.6a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 4.2 5.9a2 2 0 0 1 2-2.1Z"' + S + '/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"' + S + '/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"' + S + '/><path d="M12 14.5v2.5"' + S + '/>',
    scales: '<path d="M12 4v16"' + S + '/><path d="M6 20h12"' + S + '/><path d="M5 7h14"' + S + '/><path d="M5 7 2.5 13h5L5 7Z"' + S + '/><path d="M19 7l-2.5 6h5L19 7Z"' + S + '/>',
    idcard: '<rect x="3" y="5.5" width="18" height="13" rx="2"' + S + '/><circle cx="8.5" cy="11" r="2"' + S + '/><path d="M5.8 15.8c.5-1.5 1.5-2.2 2.7-2.2s2.2.7 2.7 2.2"' + S + '/><path d="M14 10h4M14 13.5h3"' + S + '/>',
    house: '<path d="M4 11 12 4.5 20 11"' + S + '/><path d="M6 9.5V19.5h12V9.5"' + S + '/><path d="M10 19.5v-5h4v5"' + S + '/>',
    euro: '<path d="M17.5 6.2A6.5 6.5 0 1 0 17.5 17.8"' + S + '/><path d="M4.5 10.3h9M4.5 13.7h9"' + S + '/>',
    camera: '<path d="M4 8.5h3l1.5-2.5h7L17 8.5h3a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1Z"' + S + '/><circle cx="12" cy="13.5" r="3.2"' + S + '/>',
    clock: '<circle cx="12" cy="12" r="8.5"' + S + '/><path d="M12 7.5V12l3 2"' + S + '/>',
    calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="2"' + S + '/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"' + S + '/>',
    plus: '<path d="M12 6v12M6 12h12"' + S + '/>',
    tag: '<path d="M4 4.5h7.2L20 13.3 13.3 20 4.5 11.2V4.5Z"' + S + '/><circle cx="8.3" cy="8.3" r="1.3"' + S + '/>',
    boat: '<path d="M4 15.5h16l-2 4H6l-2-4Z"' + S + '/><path d="M12 15.5V4l6 8.5"' + S + '/><path d="M12 6.5 7 12.5h5"' + S + '/>',
    check2: '<path d="M5 12.5 10 17.5 19 7"' + S + '/>',
    building: '<path d="M5 20V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5V20"' + S + '/><path d="M15 9.5h3.5A1.5 1.5 0 0 1 20 11v9"' + S + '/><path d="M3.5 20h17"' + S + '/><path d="M8 8h4M8 11.5h4M8 15h4"' + S + '/>',
  };
  const STEP_ICON = { types: 'bed', collab: 'handshake', zones: 'pin', comune: 'pin', offer: 'compass', description: 'chat', capacity: 'people', langs: 'globe',
    orgName: 'briefcase', vat: 'receipt', website: 'globe', refName: 'person', role: 'badge', auth: 'shield', email: 'mail', phone: 'phone', pref: 'chat', consent: 'lock' };
  function stepIconHTML(s) {
    const k = s.icon || STEP_ICON[s.id];
    if (!k) return '';
    return '<span class="wl-step-icon" data-wl-step-icon aria-hidden="true"><svg class="wl-check" width="44" height="44" viewBox="0 0 24 24" fill="none">' + ICONS[k] + '</svg></span>';
  }
  function headHTML(s) {
    return '<div class="wl-head-block" data-wl-in>' + stepIconHTML(s) + (s.eyebrow ? '<span class="cz-eyebrow">' + esc(s.eyebrow) + '</span>' : '') + titleHTML(s.title) + (s.sub ? '<p class="cz-sub">' + esc(s.sub) + '</p>' : '') + '</div>';
  }
  function fieldHTML(f) {
    const v = state.fields[f.key] || '';
    return '<div class="cz-field' + (f.full ? ' cz-field--full' : '') + '"><span>' + esc(f.label) + '</span><label class="wl-ring" data-ring-for="' + f.key + '"><input data-field="' + f.key + '" type="text" placeholder="' + esc(f.placeholder || '') + '" value="' + esc(v) + '" aria-label="' + esc(f.label) + '" autocomplete="off"></label></div>';
  }
  function extraHTML(s) {
    if (!s.extra) return '';
    const show = s.extra.when();
    if (s.extra.checks) return '<div class="cz-extra" data-extra' + (show ? '' : ' hidden') + '>' + (s.extra.label ? '<span class="pp-glabel">' + esc(s.extra.label) + ' ' + esc(t('opt')) + '</span>' : '') + '<div class="cz-options cz-pills">' +
      s.extra.checks.map(c => '<button type="button" class="cz-opt" data-check-path="' + esc(c.path) + '" data-value="' + esc(c.value) + '" aria-pressed="' + LV(c.path).includes(c.value) + '"><span class="cz-opt__txt"><b>' + esc(c.label) + '</b></span><span class="cz-opt__check" aria-hidden="true"><i class="fa-solid fa-check"></i></span></button>').join('') + '</div></div>';
    return '<div class="cz-extra" data-extra' + (show ? '' : ' hidden') + '><div class="cz-fields">' + s.extra.fields.map(fieldHTML).join('') + '</div></div>';
  }
  function optionsHTML(s) {
    const opts = s.options();
    const multi = s.kind === 'multi';
    const sel = v => multi ? (s.path ? LV(s.path).includes(v) : state[s.set].has(v)) : (s.path ? state.fields[s.path] === v : state[s.key] === v);
    const layout = s.layout || 'cards';
    if (layout === 'photos' && PAR) {
      return PAR.photoCardsHTML(opts.map(x => ({ v: x.value, label: x.label || x.value, hint: x.hint || '', img: x.img || '', on: sel(x.value) })), { multi, cls: 'is-' + (s.cols || 2) });
    }
    const cls = ['cz-options', layout === 'pills' ? 'cz-pills' : '', layout === 'tiles' ? 'cz-tiles' : '', layout !== 'pills' && s.cols ? 'cz-cols-' + s.cols : ''].join(' ');
    let html = '<div class="' + cls + '" role="' + (multi ? 'group' : 'radiogroup') + '">' + opts.map(x =>
      '<button type="button" class="cz-opt' + (x.tone ? ' pp-diff-pill' : '') + '" data-value="' + esc(x.value) + '" ' + (multi ? 'aria-pressed="' : 'aria-checked="') + sel(x.value) + '">' +
      (x.tone ? '<i class="pp-diff-dot is-' + esc(x.tone) + '" aria-hidden="true"></i>' : '') +
      (x.icon ? '<span class="cz-opt__ico"><i class="' + x.icon + '" aria-hidden="true"></i></span>' : '') +
      '<span class="cz-opt__txt"><b>' + esc(x.label || x.value) + '</b>' + (x.small ? '<small>' + esc(x.small) + '</small>' : '') + '</span>' +
      '<span class="cz-opt__check" aria-hidden="true"><i class="fa-solid fa-check"></i></span></button>').join('') + '</div>';
    if (s.hasSlots) {
      const sl = state.slots[s.exp] || [];
      html += '<div class="pp-pillgroup pp-slots-block"><span class="pp-glabel">' + esc(t('slotsOptLabel')) + '</span>' +
        '<div class="pp-slots-bar">' +
          '<label class="wl-ring pp-mini-ring pp-slot-in"><input type="time" data-slot-in aria-label="' + esc(t('slotsOptLabel')) + '"></label>' +
          '<button type="button" class="pp-fleet-tab is-add" data-slot-add>' + esc(t('slotsAdd')) + '</button>' +
          sl.map((tm, idx) => '<span class="pp-slot-chip">' + esc(tm) + '<button type="button" data-slot-del="' + idx + '" aria-label="x">&times;</button></span>').join('') +
        '</div></div>';
    }
    return html;
  }
  function actionsHTML(s) {
    return '<div class="cz-actions" data-actions>' +
      (s.optional && (s.kind === 'single' || s.kind === 'multi' || s.kind === 'textarea') ? '<button type="button" class="wl-btn cz-skip" data-skip>' + t('skip') + '</button>' : '') +
      (s.submit ? '<button type="button" class="wl-btn wl-btn--dark" data-partner-send><span class="cz-send-inner"><span class="cz-send-label">' + esc(t('send')) + '</span><i class="wl-spin"></i><i class="fa-solid fa-check cz-send-check" aria-hidden="true"></i></span></button>' : '<span data-action-arrow></span>') +
      '</div>' +
      '<p class="cz-note-center" data-wl-note aria-live="polite"></p>';
  }
  const capTier = n => n <= 4 ? 0 : n <= 12 ? 1 : n <= 25 ? 2 : 3;
  const capText = n => n >= 40 ? t('capMax') : String(n);

  function toggleHTML(tg) {
    return '<label class="cz-check pp-toggle"><input type="checkbox" data-field="' + esc(tg.key) + '" data-rerender' + (state.fields[tg.key] === '1' ? ' checked' : '') + '><span>' + esc(tg.label) + '</span></label>';
  }
  function checkPill(c) {
    return '<button type="button" class="cz-opt" data-check-path="' + esc(c.path) + '" data-value="' + esc(c.value) + '" aria-pressed="' + LV(c.path).includes(c.value) + '"><span class="cz-opt__txt"><b>' + esc(c.label) + '</b></span><span class="cz-opt__check" aria-hidden="true"><i class="fa-solid fa-check"></i></span></button>';
  }
  function pillRow(path, opts, multi) {
    return '<div class="cz-options cz-pills" role="' + (multi ? 'group' : 'radiogroup') + '">' + opts.map(x => {
      const on = multi ? LV(path).includes(x.value) : state.fields[path] === x.value;
      return '<button type="button" class="cz-opt" ' + (multi ? 'data-mpath="' : 'data-spath="') + esc(path) + '" data-value="' + esc(x.value) + '" ' + (multi ? 'aria-pressed="' : 'aria-checked="') + on + '"><span class="cz-opt__txt"><b>' + esc(x.label) + '</b></span><span class="cz-opt__check" aria-hidden="true"><i class="fa-solid fa-check"></i></span></button>';
    }).join('') + '</div>';
  }
  function groupFieldHTML(f) {
    const raw = state.fields[f.key];
    const v = raw == null || raw === '' ? (f.def || '') : raw;
    const input = f.area
      ? '<textarea data-field="' + esc(f.key) + '" rows="2" placeholder="' + esc(f.placeholder || '') + '" aria-label="' + esc(f.label) + '">' + esc(v) + '</textarea>'
      : '<input data-field="' + esc(f.key) + '"' + (f.comune ? ' data-comune="1"' : '') + ' type="' + (f.type === 'number' ? 'number' : (f.type || 'text')) + '"' + (f.inputmode ? ' inputmode="' + f.inputmode + '"' : '') + (f.type === 'number' ? ' min="0"' : '') + ' placeholder="' + esc(f.placeholder || '') + '" value="' + esc(v) + '" aria-label="' + esc(f.label) + '" autocomplete="off">';
    return '<div class="cz-field' + (f.full ? ' cz-field--full' : '') + (f.area ? ' pp-area' : '') + '"><span>' + esc(f.label) + '</span><label class="wl-ring' + (f.money ? ' pp-money' : '') + '" data-ring-for="' + esc(f.key) + '">' +
      (f.money ? '<span aria-hidden="true">€</span>' : '') + input + '</label></div>';
  }
  const MAX_PHOTOS = 10, MIN_PHOTOS = 1, PHOTO_MAX_EDGE = 1920, PHOTO_QUALITY = 0.8, PHOTO_MAX_BYTES = Math.round(1.5 * 1024 * 1024);
  function photosHTML(i) {
    const ph = state.photos[i] || [], n = ph.length;
    const input = '<input type="file" accept="image/jpeg,.jpg,.jpeg" multiple hidden data-photo-input>';
    const spec = '<p class="pp-photo-spec">' + esc(t('phSpec')) + '</p>';
    const err = state.photoErr ? '<p class="wl-note wl-error pp-photo-err">' + esc(state.photoErr) + '</p>' : '';
    if (!n) return '<div class="pp-drop" data-drop tabindex="0" role="button" aria-label="' + esc(t('pBrowse')) + '"><span class="pp-drop-badge" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5h3l1.5-2.5h7L17 8.5h3a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13.5" r="3.2"/></svg></span>' +
      '<b>' + esc(t('pDrop')) + '</b><small>' + esc(t('pDropD')) + '</small><span class="pp-browse">' + esc(t('pBrowse')) + '</span>' + input + '</div>' + spec + err;
    return '<div class="pp-up-status"><span>' + esc(t('pCount').replace('{n}', String(n))) + '</span><span class="pp-meter">' + [0,1,2].map(k => '<i' + (k < n ? ' class="is-on"' : '') + '></i>').join('') + '</span></div>' +
      '<div class="pp-ups" data-drop>' + ph.map((p, k) => '<div class="pp-up' + (k === 0 ? ' is-cover' : '') + '"><img src="' + esc(p.src) + '" alt="">' +
        (k === 0 ? '<span class="pp-up-tag">' + esc(t('pCover')) + '</span>' : '<button type="button" class="pp-up-cover" data-cover="' + k + '">' + esc(t('pSetCover')) + '</button>') +
        '<button type="button" class="pp-up-x" data-remove="' + k + '" aria-label="' + esc(t('pRemove')) + '"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>').join('') +
      (n < MAX_PHOTOS ? '<button type="button" class="pp-up-add" data-browse><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg><span>' + esc(t('pAdd')) + '</span></button>' : '') + input + '</div>' + spec + err;
  }
  function jpegBytes(dataUrl) { const k = dataUrl.indexOf(','); return Math.ceil((dataUrl.length - k - 1) * 3 / 4); }
  function compressJpeg(file) {
    return new Promise(res => {
      const r = new FileReader();
      r.onload = () => {
        const img = new Image();
        img.onload = () => {
          const k = Math.min(1, PHOTO_MAX_EDGE / Math.max(img.width, img.height)), cv = document.createElement('canvas');
          cv.width = Math.max(1, Math.round(img.width * k)); cv.height = Math.max(1, Math.round(img.height * k));
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
          let q = PHOTO_QUALITY;
          const finish = () => {
            const src = cv.toDataURL('image/jpeg', q);
            if (jpegBytes(src) > PHOTO_MAX_BYTES && q > 0.5) { q = Math.round((q - 0.1) * 10) / 10; return finish(); }
            res(jpegBytes(src) > PHOTO_MAX_BYTES ? null : { src, name: String(file.name || 'photo').replace(/\.\w+$/i, '') + '.jpg', sample: false });
          };
          finish();
        };
        img.onerror = () => res(null); img.src = r.result;
      };
      r.onerror = () => res(null); r.readAsDataURL(file);
    });
  }
  function rerenderSame() {
    const s = current();
    if (screen) { screen.remove(); }
    const el = renderScreen(s);
    el.dataset.stepId = s.id;
    body.append(el); screen = el;
    wire(el, s);
    chrome();
  }
  async function addPhotoFiles(i, files) {
    const ph = state.photos[i] || (state.photos[i] = []);
    const list = Array.from(files);
    const imgs = list.filter(f => f.type === 'image/jpeg' || /\.jpe?g$/i.test(f.name || ''));
    state.photoErr = imgs.length < list.length ? t('tType') : '';
    const room = MAX_PHOTOS - ph.length;
    if (imgs.length > room) state.photoErr = t('tMax');
    for (const f of imgs.slice(0, Math.max(0, room))) { const pic = await compressJpeg(f); if (!pic) { state.photoErr = t('tPhoto'); continue; } ph.push(pic); }
    if (current().kind === 'photos') rerenderSame();
  }

  function renderScreen(s) {
    let el;
    if (s.kind === 'done') return renderDone(s);
    if (s.kind === 'text') {
      const v = state.fields[s.field] || '';
      el = make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in>' +
        '<div class="wl-row" data-wl-row><div class="wl-grow"><label class="wl-ring"><input data-wl-input type="' + (s.type || 'text') + '" autocomplete="' + (s.autocomplete || 'off') + '" aria-label="' + esc(s.title) + '" placeholder="' + esc(s.placeholder || '') + '" value="' + esc(v) + '"></label></div><div class="wl-spacer"></div><div class="wl-send" data-wl-send></div></div>' +
        '<div data-wl-note aria-live="polite">' + (s.hint ? '<p class="wl-note">' + esc(s.hint) + '</p>' : '') + '</div>' +
        (s.optional ? '<button type="button" class="wl-btn wl-skip" data-wl-skip>' + t('skip') + '</button>' : '') + '</div></div></form>');
    } else if (s.kind === 'textarea') {
      const v = state.fields[s.field] || '';
      el = make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in>' +
        '<div class="wl-row cz-area-row" data-wl-row><div class="wl-grow wl-area"><label class="wl-ring"><textarea data-wl-input rows="4" aria-label="' + esc(s.title) + '" placeholder="' + esc(s.placeholder || '') + '">' + esc(v) + '</textarea></label></div><div class="wl-spacer"></div><div class="wl-send" data-wl-send></div></div>' +
        '<div data-wl-note aria-live="polite"></div>' + (s.optional ? '<button type="button" class="wl-btn wl-skip" data-wl-skip>' + t('skip') + '</button>' : '') + '</div></div></form>');
    } else if (s.kind === 'capacity') {
      const val = Number(state.capacity) || 8;
      el = make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in><div class="cz-budget" data-wl-row>' +
        '<span class="cz-budget__label">' + esc(t('capLabel')) + '</span><output class="cz-budget__value" data-cap-output>' + capText(val) + '</output>' +
        '<input class="cz-range" type="range" min="1" max="40" step="1" value="' + val + '" aria-label="' + esc(t('capLabel')) + '">' +
        '<div class="cz-scale"><span>1</span><span>' + esc(t('capMax')) + '</span></div>' +
        '<div class="cz-tiers">' + t('capTiers').map((x, i) => '<span data-tier="' + i + '">' + esc(x) + '</span>').join('') + '</div>' +
        '<p class="cz-budget__note" data-cap-note></p>' +
        '</div>' + actionsHTML(s) + '</div></div></form>');
    } else if (s.kind === 'consent' && s.id === 'auth') {
      el = make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in><div class="cz-checks" data-wl-row>' +
        '<label class="cz-check"><input type="checkbox" data-field="auth" required' + (state.fields.auth === '1' ? ' checked' : '') + '><span>' + esc(t('authDecl')) + ' *</span></label>' +
        '</div><p class="cz-infonote" style="margin-top:14px"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i> ' + esc(t('authNote')) + '</p>' +
        actionsHTML(s) + '</div></div></form>');
    } else if (s.kind === 'consent') {
      el = make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in><div class="cz-checks" data-wl-row>' +
        '<label class="cz-check"><input type="checkbox" data-field="privacy" required' + (state.fields.privacy === '1' ? ' checked' : '') + '><span>' + t('privacy') + ' *</span></label>' +
        '<label class="cz-check"><input type="checkbox" data-field="evaluation" required' + (state.fields.evaluation === '1' ? ' checked' : '') + '><span>' + esc(t('evaluation')) + ' *</span></label>' +
        '<label class="cz-check"><input type="checkbox" data-field="partnerTerms" required' + (state.fields.partnerTerms === '1' ? ' checked' : '') + '><span>' + t('partnerTerms') + ' *</span></label>' +
        '</div><p class="cz-infonote" style="margin-top:14px"><i class="fa-solid fa-lock" aria-hidden="true"></i> ' + esc(t('privacyNote')) + '</p>' +
        actionsHTML(s) + '</div></div></form>');
    } else if (s.kind === 'fields') {
      const fields = typeof s.fields === 'function' ? s.fields() : (s.fields || []);
      let vizHTML = '', caiHTML = '';
      if (s.viz === 'hike' && GGFX) {
        const i = s.exp, pfx = s.hikePfx || 'hike';
        const p = { cai: EF(i, pfx + '.cai'), km: EF(i, pfx + '.km'), elev: EF(i, pfx + '.elev'), dur: EF(i, pfx + '.dur'), alt: EF(i, pfx + '.alt') };
        const modeBadge = s.hikeKey && s.hikeKey !== 'solo'
          ? '<div class="pp-mode-badge"><i class="pp-diff-dot is-' + HIKE_TONE[s.hikeKey] + '"></i><span>' + esc(t('hk_' + s.hikeKey)) + ' (' + (s.hikeIdx + 1) + '/' + s.hikeTot + ')</span></div>' : '';
        vizHTML = modeBadge + GGFX.hikeVizHTML(p, lang, t);
        caiHTML = '<div class="pp-cai-row" role="radiogroup" aria-label="' + esc(t('hkCaiLabel')) + '">' +
          GGFX.CAI_CODES.map(c => '<button type="button" class="pp-cai-btn" role="radio" data-cai="' + c + '" aria-checked="' + (p.cai === c) + '"><i aria-hidden="true"></i><span>' + esc(t('cai_' + c + '_code')) + '</span></button>').join('') + '</div>';
      } else if (s.orKey && s.orKey !== 'solo') {
        vizHTML = '<div class="pp-mode-badge"><i class="pp-diff-dot is-' + HIKE_TONE[s.orKey] + '"></i><span>' + esc(t('hk_' + s.orKey)) + ' (' + (s.orIdx + 1) + '/' + s.orTot + ')</span></div>';
      }
      el = make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in>' +
        '<div class="cz-group pp-fields" data-wl-row>' +
        vizHTML + caiHTML +
        (s.toggle ? toggleHTML(s.toggle) : '') +
        (s.pills ? '<div class="pp-pillgroup"><span class="pp-glabel">' + esc(s.pills.label) + '</span>' + pillRow(s.pills.path, s.pills.options(), false) + '</div>' : '') +
        (s.pills2 ? '<div class="pp-pillgroup"><span class="pp-glabel">' + esc(s.pills2.label) + '</span>' + pillRow(s.pills2.path, s.pills2.options(), false) + '</div>' : '') +
        (fields.length ? '<div class="cz-fields">' + fields.map(groupFieldHTML).join('') + '</div>' : '') +
        (s.checks ? '<div class="cz-options cz-pills pp-checks">' + s.checks.map(c => checkPill(c)).join('') + '</div>' : '') +
        '</div>' + actionsHTML(s) + '</div></div></form>');
    } else if (s.kind === 'btfleet') {
      const fl = ensureFleet(s.exp), aIdx = state.activeBoat[s.exp] || 0, ab = fl[aIdx] || fl[0];
      const bar = '<div class="pp-fleet-bar">' +
        fl.map((b, k) => '<button type="button" class="pp-fleet-tab' + (k === aIdx ? ' is-on' : '') + '" data-fleet-sel="' + k + '">' +
          esc(b.name || t('fleetBoatN').replace('{n}', String(k + 1))) +
          (fl.length > 1 ? '<span class="pp-fleet-del" data-fleet-del="' + k + '">&times;</span>' : '') + '</button>').join('') +
        (fl.length < 6 ? '<button type="button" class="pp-fleet-tab is-add" data-fleet-add="1">' + esc(t('fleetAdd')) + '</button>' : '') +
      '</div>';
      const stg = GGFX ? GGFX.boatStageHTML(ab.type || 'barca_vela', t) : '';
      const types = ['barca_motore', 'barca_vela', 'catamarano', 'yacht'];
      const cards = '<div class="cz-options cz-cols-2" role="radiogroup">' + types.map(tp => {
        const on = ab.type === tp;
        const wire = PAR ? PAR.boatWire(tp, { cls: 'is-sm' }) : '';
        return '<button type="button" class="cz-opt" data-boat-type="' + tp + '" role="radio" aria-checked="' + on + '">' +
          '<span class="pp-boat-card-wire">' + wire + '<span class="cz-opt__txt"><b>' + esc(cl(tp)) + '</b></span></span>' +
          '<span class="cz-opt__check" aria-hidden="true"><i class="fa-solid fa-check"></i></span></button>';
      }).join('') + '</div>';
      el = make('<form novalidate class="wl-screen pp-has-viz"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' + bar + stg + cards + actionsHTML(s) + '</div></div></form>');
    } else if (s.kind === 'btboat') {
      const fl = ensureFleet(s.exp), aIdx = state.activeBoat[s.exp] || 0, ab = fl[aIdx] || fl[0];
      const bar = fl.length > 1 ? '<div class="pp-fleet-bar">' + fl.map((b, k) =>
        '<button type="button" class="pp-fleet-tab' + (k === aIdx ? ' is-on' : '') + '" data-fleet-sel="' + k + '">' + esc(b.name || t('fleetBoatN').replace('{n}', String(k + 1))) + '</button>').join('') + '</div>' : '';
      const wireRow = PAR ? '<div class="pp-btprice-head">' + PAR.boatWire(ab.type, { cls: 'is-sm' }) + '<b class="pp-btprice-name">' + esc(cl(ab.type)) + '</b></div>' : '';
      const flds = [
        ['name', t('fBoatName'), 'text', ''], ['brand', t('fBoatBrand'), 'text', ''],
        ['length', t('fBoatLen'), 'text', 'decimal'], ['width', t('fBoatWid'), 'text', 'decimal'],
        ['cap', t('fBoatCap'), 'text', 'numeric'], ['crew', t('fBoatCrew'), 'text', 'numeric'],
      ];
      const grid = '<div class="cz-group pp-fields" data-wl-row>' + flds.map(([k, lab, tp, im]) =>
        '<div class="cz-field"><span>' + esc(lab) + '</span><label class="wl-ring"><input data-bfield="' + k + '" type="' + tp + '"' + (im ? ' inputmode="' + im + '"' : '') + ' value="' + esc(ab[k] || '') + '" autocomplete="off"></label></div>'
      ).join('') + '</div>';
      el = make('<form novalidate class="wl-screen"><div class="wl-form cz-wide pp-fields-form">' + headHTML(s) + '<div data-wl-in class="cz-body">' + bar + wireRow + grid + actionsHTML(s) + '</div></div></form>');
    } else if (s.kind === 'btboat2') {
      const fl = ensureFleet(s.exp), aIdx = state.activeBoat[s.exp] || 0, ab = fl[aIdx] || fl[0];
      const bar = fl.length > 1 ? '<div class="pp-fleet-bar">' + fl.map((b, k) =>
        '<button type="button" class="pp-fleet-tab' + (k === aIdx ? ' is-on' : '') + '" data-fleet-sel="' + k + '">' + esc(b.name || t('fleetBoatN').replace('{n}', String(k + 1))) + '</button>').join('') + '</div>' : '';
      const flds = [['home', t('fBoatHome')], ['sell', t('fBoatSell')], ['gear', t('fBoatGear')]];
      const grid = '<div class="cz-group pp-fields" data-wl-row>' + flds.map(([k, lab]) =>
        '<div class="cz-field cz-field--full"><span>' + esc(lab) + '</span><label class="wl-ring"><input data-bfield="' + k + '" type="text" value="' + esc(ab[k] || '') + '" autocomplete="off"></label></div>'
      ).join('') + '</div>';
      el = make('<form novalidate class="wl-screen"><div class="wl-form cz-wide pp-fields-form">' + headHTML(s) + '<div data-wl-in class="cz-body">' + bar + grid + actionsHTML(s) + '</div></div></form>');
    } else if (s.kind === 'btmap' && GGFX) {
      const sel = LV(s.path), port = FV(s.portKey), ops = ensureOps(s.exp);
      const areaOpts = [...new Set([...sel, 'maddalena','tavolara','alghero','baunei','asinara','corsica','carloforte','cagliari','villasimius'])];
      const portChips = ops.length ? '<div class="pp-slots-bar" style="margin-top:6px;justify-content:center">' +
        ops.map((op, idx) => '<span class="pp-slot-chip">' + esc(cl(op.area) + ': ' + op.port) + '<button type="button" data-op-del="' + idx + '" aria-label="x">&times;</button></span>').join('') + '</div>' : '';
      const addBar = '<div class="pp-slots-bar" style="margin-top:6px;justify-content:center">' +
        '<label class="wl-ring pp-mini-ring pp-op-area"><select data-op-area>' +
          areaOpts.map(a => '<option value="' + esc(a) + '">' + esc(cl(a)) + '</option>').join('') +
        '</select></label>' +
        '<label class="wl-ring pp-mini-ring pp-op-port"><input type="text" data-op-port placeholder="' + esc(t('btPortPh')) + '" autocomplete="off"></label>' +
        '<button type="button" class="pp-fleet-tab is-add" data-op-add="1">' + esc(t('btAddPort')) + '</button>' +
      '</div>';
      el = make('<form novalidate class="wl-screen pp-has-viz"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' +
        '<div class="cz-group" data-wl-row>' + GGFX.mareMapHTML(sel, port, cl, t) + addBar + portChips + '</div>' + actionsHTML(s) + '</div></div></form>');
    } else if (s.kind === 'btlink') {
      const ops = ensureOps(s.exp), fl = ensureFleet(s.exp);
      const pIdx = state.activePort[s.exp] || 0, op = ops[pIdx] || ops[0];
      let inner = '';
      if (!op) inner = '<p class="wl-note">' + esc(t('btPortHint')) + '</p>';
      else {
        const tabs = ops.length > 1 ? '<div class="pp-fleet-bar">' + ops.map((o, k) =>
          '<button type="button" class="pp-fleet-tab' + (k === pIdx ? ' is-on' : '') + '" data-port-sel="' + k + '">' + esc(o.port + ' (' + cl(o.area) + ')') + '</button>').join('') + '</div>' : '<div class="pp-mode-badge">' + esc(op.port + ' (' + cl(op.area) + ')') + '</div>';
        const meetPills = '<div class="pp-pillgroup"><span class="pp-glabel">' + esc(t('btMeetTitle')) + '</span><div class="cz-options cz-pills">' +
          ['same', 'diff'].map(v => '<button type="button" class="cz-opt" data-op-meet="' + v + '" aria-checked="' + (op.meetSame === v) + '"><span class="cz-opt__txt"><b>' + esc(cl(v)) + '</b></span></button>').join('') + '</div></div>';
        const meetInp = op.meetSame === 'diff' ? '<div class="cz-field cz-field--full" style="margin-top:6px"><span>' + esc(t('btMeetAddrTitle')) + '</span><label class="wl-ring"><input data-op-meetaddr type="text" value="' + esc(op.meet || '') + '"></label></div>' : '';
        const bandPills = '<div class="pp-pillgroup"><span class="pp-glabel">' + esc(t('btBandTitle')) + '</span><div class="cz-options cz-pills">' +
          ['full', 'half', 'sunset'].map(v => '<button type="button" class="cz-opt" data-op-band="' + v + '" aria-pressed="' + op.bands.includes(v) + '"><span class="cz-opt__txt"><b>' + esc(cl(v)) + '</b></span></button>').join('') + '</div></div>';
        const boatPills = '<div class="pp-pillgroup"><span class="pp-glabel">' + esc(t('btLinkBoats')) + '</span><div class="cz-options cz-pills">' +
          fl.map((b, k) => '<button type="button" class="cz-opt" data-op-boat="' + esc(b.id) + '" aria-pressed="' + op.boatIds.includes(b.id) + '"><span class="cz-opt__txt"><b>' + esc(b.name || t('fleetBoatN').replace('{n}', String(k + 1))) + '</b></span></button>').join('') + '</div></div>';
        inner = tabs + meetPills + meetInp + bandPills + boatPills;
      }
      el = make('<form novalidate class="wl-screen"><div class="wl-form cz-wide pp-fields-form">' + headHTML(s) + '<div data-wl-in class="cz-body"><div class="cz-group pp-fields" data-wl-row>' + inner + '</div>' + actionsHTML(s) + '</div></div></form>');
    } else if (s.kind === 'btprice') {
      const fl = ensureFleet(s.exp), ops = ensureOps(s.exp);
      const bIdx = state.activePriceBoat[s.exp] || 0, ab = fl[bIdx] || fl[0];
      const op0 = ops[0] || blankOp('maddalena', '');
      const of = ensureBoatOffer(op0, ab.id);
      const bar = fl.length > 1 ? '<div class="pp-fleet-bar">' + fl.map((b, k) => '<button type="button" class="pp-fleet-tab' + (k === bIdx ? ' is-on' : '') + '" data-pboat-sel="' + k + '">' + esc(b.name || t('fleetBoatN').replace('{n}', String(k + 1))) + '</button>').join('') + '</div>' : '';
      const wire = PAR ? PAR.boatWire(ab, { size: 'sm' }) : '';
      const head = '<div class="pp-btprice-head">' + wire + '<strong class="pp-btprice-name">' + esc((ab.name || t('fleetBoatN').replace('{n}', String(bIdx + 1))) + ' (' + cl(ab.type || 'barca_vela') + ')') + '</strong></div>';
      const mkIn = (side, seas, lab) => '<div class="cz-field"><span>' + esc(lab) + '</span><label class="wl-ring pp-money"><span aria-hidden="true">€</span><input data-btprice="' + side + '.' + seas + '" inputmode="decimal" placeholder="0" value="' + esc(of[side][seas] || '') + '"></label></div>';
      const itL = lang !== 'en';
      const grid = '<div class="pp-btprice-grid">' +
        mkIn('shared', 'low', itL ? 'Condivisa, bassa stagione' : 'Shared, low season') + mkIn('priv', 'low', itL ? 'Privata, bassa stagione' : 'Private, low season') +
        mkIn('shared', 'mid', itL ? 'Condivisa, media stagione' : 'Shared, mid season') + mkIn('priv', 'mid', itL ? 'Privata, media stagione' : 'Private, mid season') +
        mkIn('shared', 'high', itL ? 'Condivisa, alta stagione' : 'Shared, high season') + mkIn('priv', 'high', itL ? 'Privata, alta stagione' : 'Private, high season') +
      '</div>';
      el = make('<form novalidate class="wl-screen"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' +
        '<div class="cz-group pp-fields" data-wl-row>' + bar + head + grid + '</div>' + actionsHTML(s) + '</div></div></form>');
    } else if (s.kind === 'guidelang') {
      const i = s.exp, ls = EL(i, 'langs');
      const codes = ['it','en','fr','de','es','nl','sc'];
      const lvls = [['base', lang === 'en' ? 'Basic' : 'Base'], ['intermedio', lang === 'en' ? 'Intermediate' : 'Intermedio'], ['avanzato', lang === 'en' ? 'Advanced' : 'Avanzato']];
      const pills = '<div class="pp-lang-pills" role="group">' + codes.map(c => {
        const on = ls.includes(c);
        return '<button type="button" class="pp-lang-pill' + (on ? ' is-on' : '') + '" data-gl-tog="' + c + '" aria-pressed="' + on + '">' + esc(cl('lang_' + c)) + '</button>';
      }).join('') + '</div>';
      const rows = ls.length ? '<div class="pp-lang-rows">' + ls.map(c => {
        const curL = EF(i, 'langLevel.' + c) || 'intermedio';
        return '<div class="pp-lang-row is-on"><span class="pp-lang-name">' + esc(cl('lang_' + c)) + '</span>' +
          '<span class="pp-seg pp-lang-lvls" role="radiogroup" aria-label="' + esc(cl('lang_' + c)) + '">' + lvls.map(([lv, lab]) => '<button type="button" role="radio" aria-checked="' + (curL === lv) + '" data-gl-lvl="' + c + ':' + lv + '">' + esc(lab) + '</button>').join('') + '</span></div>';
      }).join('') + '</div>' : '';
      const trad = specOf(i) === 'traduttore'
        ? '<div class="pp-pillgroup" style="margin-top:8px"><span class="pp-glabel">' + esc(t('gdStudent')) + '</span>' + pillRow(EK(i, 'student'), [{ value: 'yes', label: cl('yes') }, { value: 'no', label: cl('no') }], false) + '</div>' +
          '<div class="pp-pillgroup" style="margin-top:6px"><span class="pp-glabel">' + esc(t('gdNative')) + '</span>' + pillRow(EK(i, 'native'), [{ value: 'yes', label: cl('yes') }, { value: 'no', label: cl('no') }], false) + '</div>'
        : '';
      el = make('<form novalidate class="wl-screen"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' +
        pills + '<div class="cz-group pp-fields" data-wl-row>' + rows + trad + '</div>' + actionsHTML(s) + '</div></div></form>');
    } else if (s.kind === 'review') {
      const payload = buildPayload();
      const exps = payload.experiences || [];
      const curE = exps[state.reviewExp] || exps[0] || null;
      const expTabs = exps.length > 1 ? '<div class="pp-fleet-bar">' + exps.map((ex, k) =>
        '<button type="button" class="pp-fleet-tab' + (k === state.reviewExp ? ' is-on' : '') + '" data-rev-exp="' + k + '">' + esc(ex.name || ('Esperienza ' + (k + 1))) + '</button>').join('') + '</div>' : '';
      const pvTile = curE && PAR ? PAR.previewTileHTML(curE, state.reviewExp, lang, cl(curE.sector)) : '';
      const rows = [
        [t('groups')[1], payload.organization.name + (payload.organization.vat ? ' (P.IVA ' + payload.organization.vat + ')' : '')],
        [t('groups')[2], [payload.organization.comune, payload.organization.prov].filter(Boolean).join(' ') + (payload.organization.email ? ' | ' + payload.organization.email : '')],
        [t('groups')[4], [payload.contact.first, payload.contact.last].filter(Boolean).join(' ') + (payload.contact.email ? ' | ' + payload.contact.email : '')],
      ];
      if (payload.agreement) rows.push([t('convH'), cl(payload.agreement.type) + (payload.agreement.sameBooking ? '' : ' (' + payload.agreement.bookName + ')')]);
      const dl = '<dl class="pp-pvm-dl pp-rev-dl">' +
        rows.map(([k, v]) => '<div><dt>' + esc(k) + '</dt><dd>' + esc(v || '-') + '</dd></div>').join('') + '</dl>';
      el = make('<form novalidate class="wl-screen"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' + expTabs + pvTile + dl + actionsHTML(s) + '</div></div></form>');
    } else if (s.kind === 'checks') {
      el = make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in class="cz-body">' +
        '<div class="cz-checks" data-wl-row>' + s.checks.map(c => '<label class="cz-check"><input type="checkbox" data-field="' + esc(c.key) + '"' + (state.fields[c.key] === '1' ? ' checked' : '') + '><span>' + esc(c.label) + '</span></label>').join('') + '</div>' +
        actionsHTML(s) + '</div></div></form>');
    } else if (s.kind === 'sq') {
      const i = s.exp;
      el = make('<form novalidate class="wl-screen"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' +
        '<div class="cz-group pp-sq" data-wl-row>' + s.qs.map(q => '<div class="pp-pillgroup"><span class="pp-glabel">' + esc(t('q_' + q.k)) + (q.req ? '' : ' ' + esc(t('opt'))) + '</span>' + pillRow(EK(i, 'sq.' + q.k), copts(q.o), q.t === 'multi') + '</div>').join('') +
        (s.checks.length ? '<div class="cz-checks pp-sqchecks">' + s.checks.map(c => '<label class="cz-check"><input type="checkbox" data-field="' + esc(c.key) + '"' + (state.fields[c.key] === '1' ? ' checked' : '') + '><span>' + esc(c.label) + '</span></label>').join('') + '</div>' : '') +
        '</div>' + actionsHTML(s) + '</div></div></form>');
    } else if (s.kind === 'inclmode') {
      const i = s.exp;
      el = make('<form novalidate class="wl-screen"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' +
        '<div class="cz-group pp-incl" data-wl-row>' + EL(i, s.mare ? 'mareIncl' : 'inclSel').map(c => {
          const m = EF(i, 'inclmode.' + c) || 'inc';
          return '<div class="pp-incl-row"><span class="pp-incl-name">' + esc(cl(c)) + '</span><span class="pp-seg" role="radiogroup">' +
            ['inc','sup'].map(x => '<button type="button" role="radio" aria-checked="' + (m === x) + '" data-inclmode="' + esc(c) + '" data-value="' + x + '">' + esc(t(x === 'inc' ? 'incLabel' : 'supLabel')) + '</button>').join('') + '</span>' +
            (m === 'sup' ? '<label class="wl-ring pp-money pp-incl-price"><span aria-hidden="true">€</span><input data-field="' + esc(EK(i, 'inclprice.' + c)) + '" inputmode="decimal" placeholder="0" value="' + esc(EF(i, 'inclprice.' + c)) + '" aria-label="' + esc(t('supPrice')) + '"></label>' : '') + '</div>';
        }).join('') + '</div>' + actionsHTML(s) + '</div></div></form>');
    } else if (s.kind === 'cond') {
      const i = s.exp;
      el = make('<form novalidate class="wl-screen"><div class="wl-form">' + headHTML(s) + '<div data-wl-in class="cz-body">' +
        '<div class="cz-group" data-wl-row><div class="cz-checks">' +
        '<label class="cz-check"><input type="checkbox" data-field="' + esc(EK(i, 'termsAccepted')) + '"' + (EF(i, 'termsAccepted') === '1' ? ' checked' : '') + '><span>' + t('termAccept') + ' *</span></label></div>' +
        '<label class="cz-check pp-toggle"><input type="checkbox" data-field="' + esc(EK(i, 'exclusive')) + '"' + (EF(i, 'exclusive') === '1' ? ' checked' : '') + '><span>' + esc(t('exclusive')) + '</span></label>' +
        '<div class="pp-pillgroup"><span class="pp-glabel">' + esc(t('billing')) + '</span>' + pillRow(EK(i, 'billing'), copts(['bill_einv','bill_agree']), false) + '</div>' +
        '</div>' + actionsHTML(s) + '</div></div></form>');
    } else if (s.kind === 'photos') {
      el = make('<form novalidate class="wl-screen"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' +
        '<div class="cz-group pp-photos" data-wl-row>' + photosHTML(s.exp) + '</div>' + actionsHTML(s) + '</div></div></form>');
    } else { /* single / multi */
      const many = s.options().length > 8;
      const boatViz = (s.viz === 'boat3d' && GGFX) ? GGFX.boatStageHTML(EF(s.exp, 'boat.type') || 'barca_vela', t) : '';
      el = make('<form novalidate class="wl-screen' + (many ? ' cz-top' : '') + (boatViz ? ' pp-has-viz' : '') + '"><div class="wl-form cz-wide">' + headHTML(s) + '<div data-wl-in class="cz-body">' +
        '<div class="cz-group' + (many ? ' cz-scroll' : '') + (boatViz ? ' pp-fields' : '') + '" data-wl-row>' + boatViz + optionsHTML(s) + extraHTML(s) + '</div>' + actionsHTML(s) + '</div></div></form>');
    }
    return el;
  }

  const WA_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
  const GM_ICON = '<svg width="22" height="17" viewBox="52 42 88 66" aria-hidden="true" focusable="false"><path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6"/><path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15"/><path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2"/><path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92"/><path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2"/></svg>';
  const PDF_ICON = '<svg class="cz-pdf-ico" width="20" height="22" viewBox="0 0 24 26" aria-hidden="true" focusable="false"><path fill="#fff" d="M3 0h12l6 6v17a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3z"/><path fill="#f4b4b6" d="M15 0l6 6h-4.5A1.5 1.5 0 0 1 15 4.5V0z"/><rect x="2" y="13" width="20" height="8.5" rx="1.6" fill="#B3121A"/><text x="12" y="19.4" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="6.2" fill="#fff" letter-spacing=".3">PDF</text></svg>';

  function renderDone(s) {
    const first = F('refFirst') || F('refName').split(' ')[0] || '';
    const p1 = first ? esc(first) + ', ' + esc(t('doneP1')) : esc(t('doneP1NoName'));
    const code = lastResult && lastResult.code ? '<p class="pp-code" style="margin-inline:auto!important">' + esc(t('doneCode')) + ': <b>' + esc(lastResult.code) + '</b></p>' : '';
    return make('<div class="wl-screen wl-done wl-contact-done">' +
      '<div data-wl-in><svg class="wl-check" width="48" height="48" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12.8 10 17.8 19.2 6.8" pathLength="1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1"/></svg></div>' +
      '<div data-wl-in><h3 class="wl-title" id="cm-title">' + esc(s.title) + '</h3></div>' +
      '<div data-wl-in><p class="wl-first" style="margin-inline:auto!important">' + p1 + '</p>' + code +
      '<p style="margin-inline:auto!important">' + esc(t('doneP2')) + '</p>' +
      (PREVIEW ? '<p class="pp-preview-note" style="margin-inline:auto!important">' + esc(t('previewNote')) + '</p>' : '') + '</div>' +
      '<div class="wl-alt" data-wl-in>' +
      '<a class="wl-btn wl-btn--primary wl-btn--whatsapp" href="' + WHATSAPP + '" target="_blank" rel="noopener">' + WA_ICON + '<span>' + esc(t('wa')) + '</span></a>' +
      '<a class="wl-btn wl-btn--email" href="mailto:' + MAIL + '">' + GM_ICON + '<span>' + esc(t('mail')) + '</span></a>' +
      '</div>' +
      '<div data-wl-in><button type="button" class="wl-btn wl-close-link" data-wl-next>' + esc(t('exit')) + '</button></div>' +
      '</div>');
  }

  /* ---------------- render ---------------- */
  function render() {
    const s = current();
    if (GGFX) GGFX.stopBoat3D();
    if (screen) leave(screen);
    const el = renderScreen(s);
    el.dataset.stepId = s.id;
    body.append(el); screen = el;
    wire(el, s);
    el.querySelectorAll('.wl-title span').forEach((w, i) => enter(w, { wait: i * .025, blur: 4 }));
    const blocks = el.querySelectorAll('[data-wl-in]');
    if (s.kind === 'done') {
      blocks.forEach((b, i) => enter(b, { wait: i * .1, blur: i === 1 || i === 2 ? 10 : 8 }));
      const svg = el.querySelector('.wl-check'), p = el.querySelector('.wl-check path');
      if (svg) anim(svg, { scale: [.82, 1] }, { duration: 280, delay: 100, easing: 'cubic-bezier(.34,1.56,.64,1)' });
      if (p) {
        anim(p, { strokeDashoffset: [1, 0] }, { duration: 440, delay: 220, easing: 'ease-out' });
        anim(p, { opacity: [0, 1] }, { duration: 140, delay: 220 });
      }
    } else blocks.forEach(b => enter(b, { wait: .1, move: SETTLE }));
    const ic = el.querySelector('[data-wl-step-icon] svg');
    if (ic) {
      anim(ic, { scale: [.84, 1] }, { duration: 240, delay: 80, easing: 'cubic-bezier(.34,1.56,.64,1)' });
      ic.querySelectorAll('path, circle, rect').forEach(pth => {
        anim(pth, { strokeDashoffset: [1, 0] }, { duration: 420, delay: 180, easing: 'ease-out' });
        anim(pth, { opacity: [0, 1] }, { duration: 140, delay: 180 });
      });
    }
    chrome();
    if (dialog.open) focusStep();
  }
  function focusStep() {
    const f = screen && (screen.querySelector('[data-wl-input]') || screen.querySelector('input:not([type=checkbox]):not([type=range]), textarea, .cz-opt'));
    (f || popup).focus({ preventScroll: true });
  }

  /* arrow shown under non-text steps */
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

  function wireFields(el) {
    if (PAR) {
      PAR.wireComuneAutocomplete(el, (inp, hit) => {
        const k = inp.dataset.field;
        if (k) state.fields[k] = hit.n;
        if (k === 'org.comune') {
          state.fields['org.prov'] = hit.p;
          const provInp = el.querySelector('input[data-field="org.prov"]');
          if (provInp) provInp.value = hit.p;
        }
        const sc = current();
        if (sc) syncActionArrow(el, sc, true);
      });
    }
    el.querySelectorAll('[data-field]').forEach(inp => {
      const key = inp.dataset.field;
      const handler = () => {
        state.fields[key] = inp.type === 'checkbox' ? (inp.checked ? '1' : '') : inp.value;
        const ring = inp.closest('.wl-ring');
        if (ring) { ring.removeAttribute('data-invalid'); if (inp.value.trim() && (!inp.required)) ring.toggleAttribute('data-valid', inp.type !== 'email' || hasEmail(inp.value)); }
      };
      inp.addEventListener('input', handler);
      inp.addEventListener('change', handler);
    });
  }

  function wire(el, s) {
    const q = x => el.querySelector(x);
    if (s.kind === 'done') { q('[data-wl-next]').onclick = () => close(); return; }
    wireFields(el);
    const note = q('[data-wl-note]');

    if (s.kind === 'text' || s.kind === 'textarea') {
      const row = q('[data-wl-row]'), ring = q('.wl-ring'), sendEl = q('[data-wl-send]'), input = q('[data-wl-input]');
      const hintHTML = s.hint ? '<p class="wl-note">' + esc(s.hint) + '</p>' : '';
      const getV = () => state.fields[s.field] || '';
      const okNow = () => { const v = getV(); if (s.kind === 'textarea') return s.optional || Boolean(v.trim()); if (s.optional) return !s.validate || !s.validate(v); return v.trim() !== '' && (!s.validate || !s.validate(v)); };
      const sync = (animate = true) => {
        const ok = okNow(), had = row.hasAttribute('data-ready');
        row.toggleAttribute('data-ready', ok);
        ring.toggleAttribute('data-valid', ok && Boolean(getV().trim()) && !(s.type === 'email' && !hasEmail(getV())));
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
        state.fields[s.field] = input.value;
        ring.removeAttribute('data-invalid'); if (note) note.innerHTML = hintHTML;
        sync(); chrome();
      });
      const skip = q('[data-wl-skip]');
      if (skip) skip.onclick = () => { state.fields[s.field] = ''; input.value = ''; advance(); };
      const fail = msg => {
        ring.setAttribute('data-invalid', '');
        shake(row);
        note.innerHTML = '<p class="wl-note wl-error">' + esc(msg) + '</p>';
        enter(note.firstChild, { wait: .1 });
      };
      el.onsubmit = e => { e.preventDefault(); const err = s.validate ? s.validate(input.value) : null; if (err && !(s.optional && !input.value.trim())) return fail(err); advance(); };
      el.wlValidate = () => { const err = s.validate ? s.validate(input.value) : null; if (err && !(s.optional && !input.value.trim())) { fail(err); return false; } return true; };
      if (s.kind === 'textarea') input.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); advance(); } });
      sync(false);
      return;
    }

    /* choice / slider / consent */
    const row = q('[data-wl-row]');
    const fail = msg => {
      if (row) { row.setAttribute('data-invalid', ''); shake(row); }
      if (note) { note.textContent = msg; note.classList.add('wl-error'); enter(note, { wait: .1 }); }
    };
    const clearErr = () => { if (row) row.removeAttribute('data-invalid'); if (note && note.classList.contains('wl-error')) { note.classList.remove('wl-error'); note.textContent = ''; } };
    el.wlValidate = () => { if (stepValid(s)) return true; fail(errorFor(s)); return false; };
    const changed = () => { clearErr(); syncActionArrow(el, s); chrome(); };

    if (s.kind === 'single' || s.kind === 'multi') {
      el.querySelector('[data-slot-add]')?.addEventListener('click', () => {
        const inp = el.querySelector('[data-slot-in]');
        const val = inp && inp.value.trim();
        if (val) { state.slots[s.exp] = state.slots[s.exp] || []; if (!state.slots[s.exp].includes(val)) state.slots[s.exp].push(val); rerenderSame(); }
      });
      el.querySelectorAll('[data-slot-del]').forEach(btn => btn.addEventListener('click', () => {
        if (state.slots[s.exp]) state.slots[s.exp].splice(Number(btn.dataset.slotDel), 1);
        rerenderSame();
      }));
      el.querySelectorAll('.cz-opt, .pp-photo-card').forEach(btn => btn.onclick = () => {
        const v = btn.dataset.value || btn.dataset.pcard, multi = s.kind === 'multi';
        if (s.path && multi) { const arr = LV(s.path).slice(); const k = arr.indexOf(v); if (k >= 0) arr.splice(k, 1); else arr.push(v); state.lists[s.path] = arr; }
        else if (s.path) state.fields[s.path] = state.fields[s.path] === v && !s.more ? '' : v;
        else if (multi) { const set = state[s.set]; if (set.has(v)) set.delete(v); else set.add(v); }
        else state[s.key] = state[s.key] === v ? '' : v;
        if (s.specSingle != null) state.lists[EK(s.specSingle, 'spec')] = state.fields[s.path] ? [state.fields[s.path]] : [];
        el.querySelectorAll('.cz-opt:not([data-check-path]), .pp-photo-card').forEach(b => {
          const bv = b.dataset.value || b.dataset.pcard;
          const on = multi ? (s.path ? LV(s.path).includes(bv) : state[s.set].has(bv)) : (s.path ? state.fields[s.path] === bv : state[s.key] === bv);
          b.classList.toggle('is-on', on);
          b.setAttribute(multi ? 'aria-pressed' : 'aria-checked', String(on));
        });
        const extra = el.querySelector('[data-extra]');
        if (extra && s.extra) {
          const show = s.extra.when();
          if (show && extra.hidden) { extra.hidden = false; enter(extra, { wait: 0, y: 8 }); const f = extra.querySelector('input'); if (f && !multi) later(() => f.focus({ preventScroll: true }), 50); }
          else if (!show) extra.hidden = true;
        }
        if (s.viz === 'boat3d' && GGFX) {
          const stg = el.querySelector('[data-bt3d]');
          if (stg) GGFX.mountBoat3D(stg, EF(s.exp, 'boat.type') || 'barca_vela');
        }
        changed();
      });
      if (s.viz === 'boat3d' && GGFX) {
        const stg = el.querySelector('[data-bt3d]');
        if (stg) later(() => GGFX.mountBoat3D(stg, EF(s.exp, 'boat.type') || 'barca_vela'), 260);
      }
    }
    if (s.kind === 'capacity') {
      const range = q('.cz-range'), out = q('[data-cap-output]'), noteC = q('[data-cap-note]');
      const paint = () => {
        const v = Number(range.value), p = (v - 1) / (40 - 1) * 100;
        range.style.setProperty('--p', p + '%');
        out.textContent = capText(v);
        range.setAttribute('aria-valuetext', capText(v) + ' ' + (v === 1 ? t('capUnitOne') : t('capUnit')));
        const tier = capTier(v);
        el.querySelectorAll('[data-tier]').forEach(x => x.toggleAttribute('data-on', Number(x.dataset.tier) === tier));
        if (noteC) noteC.textContent = t('capNote')[tier];
      };
      range.addEventListener('input', () => { state.capacity = Number(range.value); state.capacityTouched = true; paint(); changed(); });
      paint();
    }
    if (s.kind === 'consent') {
      el.addEventListener('input', () => { changed(); });
      el.addEventListener('change', () => { changed(); });
      const sendB = q('[data-partner-send]');
      if (sendB) sendB.onclick = () => { if (!el.wlValidate()) return; send(); };
    }
    el.querySelectorAll('[data-check-path]').forEach(btn => btn.onclick = () => {
      const p = btn.dataset.checkPath, v = btn.dataset.value, arr = LV(p).slice(), k = arr.indexOf(v);
      if (k >= 0) arr.splice(k, 1); else arr.push(v);
      state.lists[p] = arr;
      btn.setAttribute('aria-pressed', String(arr.includes(v)));
      changed();
    });
    el.querySelectorAll('[data-spath]').forEach(btn => btn.onclick = () => {
      const p = btn.dataset.spath, v = btn.dataset.value;
      state.fields[p] = state.fields[p] === v ? '' : v;
      el.querySelectorAll('[data-spath]').forEach(b => { if (b.dataset.spath === p) b.setAttribute('aria-checked', String(state.fields[p] === b.dataset.value)); });
      changed();
    });
    el.querySelectorAll('[data-mpath]').forEach(btn => btn.onclick = () => {
      const p = btn.dataset.mpath, v = btn.dataset.value, arr = LV(p).slice(), k = arr.indexOf(v);
      if (k >= 0) arr.splice(k, 1); else arr.push(v);
      state.lists[p] = arr;
      btn.setAttribute('aria-pressed', String(arr.includes(v)));
      changed();
    });
    el.querySelectorAll('[data-inclmode]').forEach(btn => btn.onclick = () => {
      state.fields[EK(s.exp, 'inclmode.' + btn.dataset.inclmode)] = btn.dataset.value;
      rerenderSame();
    });
    el.querySelectorAll('[data-rerender]').forEach(inp => inp.addEventListener('change', () => {
      if (inp.dataset.field === 'org.useContact' && inp.checked) {
        if (state.email) state.fields['org.email'] = state.email;
        if (state.phone) state.fields['org.phone'] = state.phone;
      }
      rerenderSame();
    }));
    if (PAR) PAR.wireComuneAutocomplete(el, (comune, prov, inputEl) => {
      const key = inputEl.dataset.field;
      if (key) state.fields[key] = comune;
      if (prov && (key === 'org.comune' || key === 'org.opComune')) {
        state.fields['org.prov'] = prov;
        const provInp = el.querySelector('[data-field="org.prov"]');
        if (provInp) provInp.value = prov;
      }
      changed();
    });
    if (s.kind === 'fields') {
      const fields = typeof s.fields === 'function' ? s.fields() : (s.fields || []);
      fields.forEach(f => { if (f.def && (state.fields[f.key] == null || state.fields[f.key] === '')) state.fields[f.key] = f.def; });
      el.addEventListener('input', () => { clearErr(); syncActionArrow(el, s); chrome(); });
    }
    if (s.kind === 'photos') {
      const i = s.exp, inp = q('[data-photo-input]'), drop = q('[data-drop]');
      const browse = () => inp && inp.click();
      if (drop) {
        drop.addEventListener('click', e => { if (e.target.closest('[data-remove],[data-cover]')) return; browse(); });
        drop.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); browse(); } });
        drop.addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('is-over'); });
        drop.addEventListener('dragleave', () => drop.classList.remove('is-over'));
        drop.addEventListener('drop', e => { e.preventDefault(); drop.classList.remove('is-over'); addPhotoFiles(i, e.dataTransfer.files); });
      }
      if (inp) inp.addEventListener('change', () => { addPhotoFiles(i, inp.files); });
      el.querySelectorAll('[data-remove]').forEach(b => b.onclick = e => { e.stopPropagation(); state.photos[i].splice(Number(b.dataset.remove), 1); state.photoErr = ''; rerenderSame(); });
      el.querySelectorAll('[data-cover]').forEach(b => b.onclick = e => { e.stopPropagation(); const k = Number(b.dataset.cover), ph = state.photos[i]; const [p] = ph.splice(k, 1); ph.unshift(p); rerenderSame(); });
    }
    if (s.kind === 'cond' || s.kind === 'checks' || s.kind === 'sq' || s.kind === 'inclmode') {
      el.addEventListener('change', () => {
        if (s.kind === 'cond') {
          const k = EK(s.exp, 'termsAccepted');
          if (state.fields[k] === '1') { if (!state.fields[EK(s.exp, 'termsAcceptedAt')]) state.fields[EK(s.exp, 'termsAcceptedAt')] = new Date().toISOString(); }
          else state.fields[EK(s.exp, 'termsAcceptedAt')] = '';
        }
        changed();
      });
      el.addEventListener('input', () => changed());
    }
    const skip = q('[data-skip]');
    if (skip) skip.onclick = () => advance();
    if (el.tagName === 'FORM') el.onsubmit = e => { e.preventDefault(); if (s.submit) { if (el.wlValidate()) send(); return; } tryAdvance(); };
    if (s.viz === 'hike' && GGFX) {
      const i = s.exp, pfx = s.hikePfx || 'hike', vz = el.querySelector('[data-hk-viz]');
      const paintHike = () => GGFX.updateHikeViz(vz, { cai: EF(i, pfx + '.cai'), km: EF(i, pfx + '.km'), elev: EF(i, pfx + '.elev'), dur: EF(i, pfx + '.dur'), alt: EF(i, pfx + '.alt') }, lang, t);
      el.querySelectorAll('.pp-cai-btn').forEach(btn => btn.onclick = () => {
        const c = btn.dataset.cai, k = EK(i, pfx + '.cai');
        state.fields[k] = state.fields[k] === c ? '' : c;
        el.querySelectorAll('.pp-cai-btn').forEach(b => b.setAttribute('aria-checked', String(state.fields[k] === b.dataset.cai)));
        paintHike(); changed();
      });
      el.addEventListener('input', () => paintHike());
    }
    if (s.id && s.id.endsWith('_hike_car')) {
      el.querySelectorAll('[data-spath]').forEach(b => b.addEventListener('click', () => later(rerenderSame, 10)));
    }
    if (s.viz === 'scuba' && GGFX) {
      const i = s.exp, vz = el.querySelector('[data-sc-viz]');
      const ctrl = GGFX.wireScubaViz(vz, () => ({ depth: EF(i, 'scuba.depth'), pressure: EF(i, 'scuba.pressure'), seabed: EF(i, 'scuba.seabed') }), () => lang);
      el.addEventListener('input', () => ctrl.update());
    }
    if (s.kind === 'btmap' && GGFX) {
      const wrap = el.querySelector('[data-mare-map]');
      const repaint = () => {
        const sel = LV(s.path), port = FV(s.portKey);
        const frame = wrap.querySelector('[data-map-frame]');
        if (frame) frame.innerHTML = GGFX.mareMapSvgHTML(sel, port, cl, t);
        const tags = wrap.querySelector('[data-map-tags]');
        if (tags) {
          tags.innerHTML = sel.length
            ? sel.map((k, idx) => '<span class="pp-map-tag"><b>' + (idx + 1) + '</b>' + esc(k === 'altro' ? cl('area_altro') : cl(k)) + '<button type="button" data-map-area="' + k + '" aria-label="Remove">&times;</button></span>').join('')
            : '<span class="pp-map-none">' + esc(t('btMapEmpty')) + '</span>';
        }
        changed();
      };
      const toggleArea = area => {
        if (!area) return;
        const arr = LV(s.path).slice(), idx = arr.indexOf(area);
        if (idx >= 0) arr.splice(idx, 1); else arr.push(area);
        state.lists[s.path] = arr;
        repaint();
      };
      wrap.addEventListener('click', e => {
        const hit = e.target.closest('[data-map-area]');
        if (hit) toggleArea(hit.dataset.mapArea);
      });
      wrap.addEventListener('keydown', e => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const hit = e.target.closest('[data-map-area]');
        if (hit) { e.preventDefault(); toggleArea(hit.dataset.mapArea); }
      });
      const portIn = wrap.querySelector('[data-map-port]');
      if (portIn) portIn.addEventListener('input', () => {
        state.fields[s.portKey] = portIn.value;
        const val = portIn.value.trim(), ops = ensureOps(s.exp);
        if (!ops.length && val.length >= 2) {
          const op = blankOp(LV(s.path)[0] || 'maddalena', val);
          op.boatIds = ensureFleet(s.exp).map(b => b.id);
          ops.push(op);
        } else if (ops.length === 1) {
          ops[0].port = val;
        }
        repaint();
      });
      const addOp = () => {
        const pInp = el.querySelector('[data-op-port]');
        const aSel = el.querySelector('[data-op-area]');
        const pName = pInp && pInp.value.trim();
        if (!pName) return;
        const area = (aSel && aSel.value) || LV(s.path)[0] || 'maddalena';
        const curAreas = LV(s.path).slice();
        if (!curAreas.includes(area)) { curAreas.push(area); state.lists[s.path] = curAreas; }
        const op = blankOp(area, pName);
        op.boatIds = ensureFleet(s.exp).map(b => b.id);
        ensureOps(s.exp).push(op);
        if (!FV(s.portKey)) state.fields[s.portKey] = pName;
        rerenderSame();
      };
      el.querySelector('[data-op-add]')?.addEventListener('click', addOp);
      el.querySelector('[data-op-port]')?.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addOp(); } });
      el.querySelectorAll('[data-op-del]').forEach(btn => btn.addEventListener('click', () => {
        ensureOps(s.exp).splice(Number(btn.dataset.opDel), 1);
        rerenderSame();
      }));
    }
    if (s.kind === 'btfleet') {
      const fl = ensureFleet(s.exp), aIdx = state.activeBoat[s.exp] || 0, ab = fl[aIdx] || fl[0];
      el.addEventListener('click', e => {
        const del = e.target.closest('[data-fleet-del]');
        if (del) {
          e.stopPropagation();
          const k = Number(del.dataset.fleetDel);
          if (fl.length > 1) { fl.splice(k, 1); state.activeBoat[s.exp] = Math.max(0, Math.min(state.activeBoat[s.exp], fl.length - 1)); rerenderSame(); }
          return;
        }
        const sel = e.target.closest('[data-fleet-sel]');
        if (sel) { state.activeBoat[s.exp] = Number(sel.dataset.fleetSel); rerenderSame(); return; }
        if (e.target.closest('[data-fleet-add]')) {
          fl.push(blankBoat(fl.length));
          state.activeBoat[s.exp] = fl.length - 1;
          rerenderSame(); return;
        }
        const tp = e.target.closest('[data-boat-type]');
        if (tp) {
          ab.type = tp.dataset.boatType;
          state.fields[EK(s.exp, 'boat.type')] = ab.type;
          el.querySelectorAll('[data-boat-type]').forEach(b => b.setAttribute('aria-checked', String(b === tp)));
          if (GGFX) { const stg = el.querySelector('[data-bt3d]'); if (stg) GGFX.mountBoat3D(stg, ab.type); }
          changed();
        }
      });
      if (GGFX) { const stg = el.querySelector('[data-bt3d]'); if (stg) later(() => GGFX.mountBoat3D(stg, ab.type || 'barca_vela'), 260); }
    }
    if (s.kind === 'btboat' || s.kind === 'btboat2') {
      const fl = ensureFleet(s.exp), aIdx = state.activeBoat[s.exp] || 0, ab = fl[aIdx] || fl[0];
      el.querySelectorAll('[data-fleet-sel]').forEach(btn => btn.addEventListener('click', () => {
        state.activeBoat[s.exp] = Number(btn.dataset.fleetSel); rerenderSame();
      }));
      el.querySelectorAll('[data-bfield]').forEach(inp => inp.addEventListener('input', () => {
        ab[inp.dataset.bfield] = inp.value;
        changed();
      }));
    }
    if (s.kind === 'btlink') {
      const ops = ensureOps(s.exp), pIdx = state.activePort[s.exp] || 0, op = ops[pIdx] || ops[0];
      if (op) {
        el.querySelectorAll('[data-port-sel]').forEach(b => b.addEventListener('click', () => { state.activePort[s.exp] = Number(b.dataset.portSel); rerenderSame(); }));
        el.querySelectorAll('[data-op-meet]').forEach(b => b.addEventListener('click', () => { op.meetSame = b.dataset.opMeet; rerenderSame(); }));
        el.querySelector('[data-op-meetaddr]')?.addEventListener('input', e => { op.meet = e.target.value; changed(); });
        el.querySelectorAll('[data-op-band]').forEach(b => b.addEventListener('click', () => {
          const v = b.dataset.opBand, idx = op.bands.indexOf(v);
          if (idx >= 0) op.bands.splice(idx, 1); else op.bands.push(v);
          b.setAttribute('aria-pressed', String(op.bands.includes(v))); changed();
        }));
        el.querySelectorAll('[data-op-boat]').forEach(b => b.addEventListener('click', () => {
          const v = b.dataset.opBoat, idx = op.boatIds.indexOf(v);
          if (idx >= 0) op.boatIds.splice(idx, 1); else op.boatIds.push(v);
          b.setAttribute('aria-pressed', String(op.boatIds.includes(v))); changed();
        }));
      }
    }
    if (s.kind === 'btprice') {
      const fl = ensureFleet(s.exp), ops = ensureOps(s.exp);
      const bIdx = state.activePriceBoat[s.exp] || 0, ab = fl[bIdx] || fl[0];
      const op0 = ops[0] || blankOp('maddalena', '');
      const of = ensureBoatOffer(op0, ab.id);
      el.querySelectorAll('[data-pboat-sel]').forEach(b => b.addEventListener('click', () => { state.activePriceBoat[s.exp] = Number(b.dataset.pboatSel); rerenderSame(); }));
      el.querySelectorAll('[data-btprice]').forEach(inp => inp.addEventListener('input', () => {
        const [side, seas] = inp.dataset.btprice.split('.');
        of[side][seas] = inp.value;
        ops.forEach(o => { const oo = ensureBoatOffer(o, ab.id); oo[side][seas] = inp.value; });
        changed();
      }));
    }
    if (s.kind === 'guidelang') {
      el.querySelectorAll('[data-gl-tog]').forEach(b => b.addEventListener('click', () => {
        const c = b.dataset.glTog, ls = EL(s.exp, 'langs').slice(), idx = ls.indexOf(c);
        if (idx >= 0) { ls.splice(idx, 1); delete state.fields[EK(s.exp, 'langLevel.' + c)]; }
        else { ls.push(c); state.fields[EK(s.exp, 'langLevel.' + c)] = 'intermedio'; }
        state.lists[EK(s.exp, 'langs')] = ls;
        rerenderSame();
      }));
      el.querySelectorAll('[data-gl-lvl]').forEach(b => b.addEventListener('click', () => {
        const [c, lv] = b.dataset.glLvl.split(':');
        state.fields[EK(s.exp, 'langLevel.' + c)] = lv;
        rerenderSame();
      }));
    }
    if (s.kind === 'review') {
      el.querySelectorAll('[data-rev-exp]').forEach(b => b.addEventListener('click', () => { state.reviewExp = Number(b.dataset.revExp); rerenderSame(); }));
      el.querySelectorAll('[data-pv-open]').forEach(tile => tile.addEventListener('click', () => {
        const payload = buildPayload();
        const ex = (payload.experiences || [])[Number(tile.dataset.pvOpen) || 0];
        if (ex && PAR) PAR.openPreviewModal(ex, lang);
      }));
    }
    syncActionArrow(el, s, false);
  }
  function errorFor(s) {
    if (s.error) return s.error;
    if (s.kind === 'consent') return s.id === 'auth' ? t('authErr') : (state.fields.privacy !== '1' ? t('privacyErr') : t('termsErr'));
    if (s.kind === 'fields' || s.kind === 'sq') return s.check() || t('genericErr');
    if (s.kind === 'photos') return t('photoErr');
    if (s.kind === 'cond') return t('condErr');
    if (s.kind === 'inclmode') return t('supErr');
    return t('genericErr');
  }

  /* ---------------- header + footer ---------------- */
  const MARK = '<span class="wl-mark" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke-width="1.5"><circle class="wl-track" cx="12" cy="12" r="9"/><circle class="wl-prog" cx="12" cy="12" r="9" pathLength="1" stroke-linecap="round" transform="rotate(-90 12 12)" style="stroke-dashoffset:1;opacity:0"/></svg><svg class="wl-full" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="currentColor"/><path d="M7.75 12.46 10.56 15.25 15.25 8.75" pathLength="1" stroke="#fff" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span></span>';
  function chrome() {
    const s = current();
    const G = GROUPS();
    const DONE = steps.length - 1;
    back.disabled = index === 0 || index === DONE;
    forward.disabled = index >= DONE - 1 || index + 1 > reachedIndex();
    const who = F('orgName') || F('refName');
    asLabel.textContent = t('asLabel');
    asName.textContent = who;
    const show = index > 0 && index !== DONE && !!who;
    if (show && asBox.hidden) { asBox.hidden = false; anim(asBox, { opacity: [0, 1], filter: ['blur(4px)', 'blur(0px)'] }, { duration: 530, easing: easeSpring }); }
    else if (!show) asBox.hidden = true;

    const group = s.group, last = G.length - 1;
    const info = G.map((lbl, g) => {
      if (g === last) return index === DONE ? { label: lbl, complete: true, on: true } : { label: lbl };
      if (index === DONE || g < group) return { label: lbl, complete: true, on: true };
      if (g > group) return { label: lbl };
      const members = steps.map((x, i) => x.group === g ? i : -1).filter(i => i >= 0);
      const pos = members.indexOf(index);
      return { label: lbl, progress: (pos + 1) / (members.length + 1), on: true };
    });
    if (foot.children.length !== G.length) foot.innerHTML = G.map(() => '<li>' + MARK + '</li>').join('');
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
    if (s.kind === 'done' || s.submit) return;
    const next = index + 1;
    if (next >= steps.length) return;
    const from = screen;
    setBusy(true);
    await new Promise(r => later(r, delay));
    busy = false;
    if (from !== screen) return;
    refresh();
    go(Math.min(index + 1, steps.length - 1));
  }

  /* ---------------- payload: same shape as buildPayload() of public/partner-form/index.html ---------------- */
  const digits = v => String(v || '').replace(/\D/g, '');
  function splitName(full) {
    const parts = String(full || '').trim().split(/\s+/).filter(Boolean);
    return { first: parts[0] || '', last: parts.slice(1).join(' ') };
  }
  function phoneParts(v) {
    const raw = String(v || '').trim();
    const m = /^(\+\d{1,3})\s*(.*)$/.exec(raw);
    if (m) return { prefix: m[1], phone: m[2] };
    return { prefix: '+39', phone: raw };
  }
  function buildPayload() {
    const hasA = wantsExp(), hasB = state.collab.has('B');
    const ph = phoneParts(F('phone'));
    const sectors = Array.from(state.types);
    const bool = k => state.fields[k] === '1';
    const orgForm = FV('org.form');
    const experiences = hasA ? Array.from({ length: state.expCount }, (_, i) => expPayload(i)) : [];
    let conv = null;
    if (hasB) {
      const type = FV('conv.type');
      const sameBk = FV('conv.sameBooking') === '1';
      conv = { type, stars: FV('conv.stars'), units: FV('conv.units'), beds: FV('conv.beds'), cin: FV('conv.cin'), services: LV('conv.services').slice(), opening: FV('conv.opening'),
        months: LV('conv.months').map(Number), groups: FV('conv.groups') === '1',
        cuisine: LV('conv.cuisine').slice(), seatsIn: FV('conv.seatsIn'), seatsOut: FV('conv.seatsOut'), groupMax: FV('conv.groupMax') || FV('conv.maxGuests'),
        groupMenu: FV('conv.groupMenu') === '1', diets: LV('conv.diets').slice(), closing: FV('conv.closing'),
        maxGuests: FV('conv.maxGuests'), area: FV('conv.area'), otherDesc: FV('conv.otherDesc'), interests: LV('conv.interests').slice(), channels: LV('conv.channels').slice(), response: FV('conv.response'),
        sameBooking: sameBk, bookName: sameBk ? '' : FV('conv.bookName'), bookEmail: sameBk ? '' : FV('conv.bookEmail').toLowerCase(), notes: FV('conv.notes'), group: CAT.STRUCT_GROUP[type] || 'altro' };
    }
    return {
      schema_version: 3, ui_language: lang,
      contact: { first: FV('refFirst'), last: FV('refLast'), role: FV('contact.role'), email: F('email').toLowerCase(), prefix: ph.prefix, phone: ph.phone, lang: FV('contact.lang'), auth: state.fields.auth === '1',
        phone_e164: F('phone') ? (ph.prefix + digits(ph.phone)) : '', preferred_contact: state.pref },
      organization: { form: orgForm, socForm: orgForm === 'societa' ? FV('org.socForm') : '', profession: orgForm === 'lib_prof_iva' ? FV('org.profession') : '', albo: orgForm === 'lib_prof_iva' ? FV('org.albo') : '',
        abil: orgForm === 'lib_prof_iva' ? FV('org.abil') : '', assocType: orgForm === 'associazione' ? FV('org.assocType') : '', runts: orgForm === 'associazione' ? FV('org.runts') : '', legalRep: orgForm === 'associazione' ? FV('org.legalRep') : '',
        coopType: orgForm === 'cooperativa' ? FV('org.coopType') : '', office: orgForm === 'ente_pubblico' ? FV('org.office') : '', opRef: orgForm === 'ente_pubblico' ? FV('org.opRef') : '',
        otherForm: orgForm === 'altra_forma' ? FV('org.otherForm') : '', otherNotes: orgForm === 'altra_forma' ? FV('org.otherNotes') : '',
        name: F('orgName'), brand: FV('org.brand'), vat: F('vat').replace(/\s/g, ''), cf: FV('org.cf').replace(/\s/g, '').toUpperCase(),
        addr: FV('org.addr'), comune: FV('org.comune'), prov: FV('org.prov'), region: FV('org.region'), cap: FV('org.cap'), country: FV('org.country'),
        sameOp: FV('org.sameOp') !== '0', opAddr: FV('org.sameOp') === '0' ? FV('org.opAddr') : '', opComune: FV('org.sameOp') === '0' ? FV('org.opComune') : '',
        useContact: FV('org.useContact') === '1', email: (FV('org.useContact') === '1' ? (F('email') || FV('org.email')) : FV('org.email')).toLowerCase(), phone: FV('org.useContact') === '1' ? (F('phone') || FV('org.phone')) : FV('org.phone'), website: F('website'), manual_review: orgForm === 'altra_forma',
        zones: Array.from(state.zones), activity_types: sectors },
      collaboration: { experiences: hasA, agreement: hasB, paths: Array.from(state.collab) },
      experiences,
      agreement: conv,
      consents: { privacy: state.fields.privacy === '1', evaluation: state.fields.evaluation === '1', partnerTerms: state.fields.partnerTerms === '1', at: new Date().toISOString() },
      help_requests: [],
      submitted_at: new Date().toISOString(),
    };
  }
  const money = v => { const s = String(v == null ? '' : v).trim().replace(',', '.'); return s === '' ? '' : (Number.isFinite(Number(s)) ? Math.round(Number(s) * 100) / 100 : s); };
  function expPayload(i) {
    const sec = sectorOf(i);
    const g = f => EF(i, f), gl = f => EL(i, f).slice();
    const nOr = (f, d) => { const v = g(f); return v === '' ? d : (Number.isFinite(num(v)) ? num(v) : v); };
    const e = {
      position: i + 1, sector: sec, spec: gl('spec'), specOther: g('specOther'), vehicle: g('vehicle'), type: gl('type'),
      name: g('name'), desc: g('desc'), comune: g('comune'), address: g('address'), localita: g('localita'), meet: g('meet'), end: g('end'),
      meetDifferent: g('meetDifferent') === '1', meetAddress: g('meetAddress'), activityAddress: g('activityAddress'),
      durH: nOr('durH', 2), durM: nOr('durM', 0), min: nOr('min', 2), max: nOr('max', 8), minAge: nOr('minAge', 0), langs: gl('langs'),
      langLevel: Object.fromEntries(gl('langs').filter(c => g('langLevel.' + c)).map(c => [c, g('langLevel.' + c)])),
      student: g('student'), native: g('native'), access: gl('access'),
      mode: g('mode'), incl: {}, equipProvided: g('equipProvided') === '1', bring: gl('bring'), bringNote: g('bringNote'),
      difficulty: showsDifficulty(i) ? g('difficulty') : undefined, prevExp: g('prevExp') === '1', limits: g('limits'), safety: g('safety'), sq: {},
      period: g('period'), months: gl('months').map(Number), days: gl('days'), bands: gl('bands'), slots: (state.slots[i] || []).slice(), notice: g('notice'),
      priceMode: g('priceMode'), priceUnit: g('priceUnit'), handover: g('handover'),
      exclusive: g('exclusive') === '1', billing: g('billing'), termsAccepted: g('termsAccepted') === '1', termsAcceptedAt: g('termsAcceptedAt'),
    };
    if (e.min < 2) e.min = 2;
    const sq = {};
    Object.keys(state.fields).forEach(k => { const m = k.match(new RegExp('^e' + i + '\\.sq\\.(.+)$')); if (m) sq[m[1]] = /^(takehome|can_buy|allergens|site_booking|licensed_guide|insurance|child_seats)$/.test(m[1]) ? state.fields[k] === '1' : state.fields[k]; });
    Object.keys(state.lists).forEach(k => { const m = k.match(new RegExp('^e' + i + '\\.sq\\.(.+)$')); if (m) sq[m[1]] = state.lists[k].slice(); });
    e.sq = sq;
    if (sec !== 'mare') {
      gl('inclSel').forEach(c => { const mode = g('inclmode.' + c) === 'sup' ? 'sup' : 'inc'; e.incl[c] = { mode, price: mode === 'sup' ? money(g('inclprice.' + c)) : '' }; });
    }
    const bl = blocksOf(i);
    e.prices = Object.fromEntries(bl.map(b => { const p = { base: money(g('price.' + b + '.base')), incl: nOr('price.' + b + '.incl', 1) }; if (sec === 'artigianato') p.incl = 1; return [b, p]; }));
    if (sec === 'artigianato') e.priceMode = 'pm_persona';
    e.photos = (state.photos[i] || []).map((p, k) => ({ name: p.name, sample: !!p.sample, src: p.src, cover: k === 0 }));
    if (isWater(i)) e.scuba = { depth: g('scuba.depth'), pressure: g('scuba.pressure'), seabed: g('scuba.seabed') };
    if (isHike(i) || isSportGuided(i)) {
      const ways = g('hike.ways') || 'one';
      const modes = ways === 'multi' ? gl('hike.modes') : [];
      const keys = ways === 'multi' && modes.length ? modes : ['solo'];
      const profiles = {};
      keys.forEach(mk => {
        const pfx = mk === 'solo' ? 'hike' : ('hike.' + mk);
        profiles[mk] = { cai: g(pfx + '.cai'), distanceKm: g(pfx + '.km'), elevationM: g(pfx + '.elev'), duration: g(pfx + '.dur'), altitudeMaxM: g(pfx + '.alt') };
      });
      e.hike = { ways, modes, profiles, car: g('hike.car'), ...(g('hike.car') === 'yes' ? { carFrom: g('hike.carFrom'), carDuration: g('hike.carDur'), carKind: gl('hike.carKind') } : {}) };
    }
    if (isOffroad(i)) {
      const ways = g('offroad.ways') || 'one';
      const modes = ways === 'multi' ? gl('offroad.modes') : [];
      const keys = ways === 'multi' && modes.length ? modes : ['solo'];
      const profiles = {};
      keys.forEach(mk => {
        const pfx = mk === 'solo' ? 'offroad' : ('offroad.' + mk);
        profiles[mk] = { km: g(pfx + '.km'), dur: g(pfx + '.dur'), terrain: gl(pfx + '.terrain'), obstacles: g(pfx + '.obstacles') === '1' ? 'yes' : 'no', obstacleNote: g(pfx + '.obstacles') === '1' ? g(pfx + '.obstacleNote') : '' };
      });
      e.offroad = { ways, modes, profiles, driver: g('offroad.driver'), experience: g('offroad.experience') };
    }
    if (sec === 'mare') {
      const fleet = ensureFleet(i).map(b => ({ ...b }));
      const areas = gl('mare.areas');
      const ops = ensureOps(i).map(op => {
        const offer = {};
        fleet.forEach(b => {
          const of = ensureBoatOffer(op, b.id);
          const hasP = pos(of.priv.low), hasS = pos(of.shared.low);
          offer[b.id] = {
            modes: hasP && hasS ? 'both' : (hasP ? 'priv' : (hasS ? 'shared' : '')),
            gear: b.gear || '',
            shared: { unit: 'persona', low: money(of.shared.low), mid: money(of.shared.mid), high: money(of.shared.high), min: Math.max(2, e.min), max: Math.max(2, e.max), minAge: e.minAge },
            priv: { unit: 'gruppo', low: money(of.priv.low), mid: money(of.priv.mid), high: money(of.priv.high), min: Math.max(2, e.min), max: Math.max(2, e.max), minAge: e.minAge },
          };
        });
        return { area: op.area, port: op.port, meetSame: op.meetSame, meet: op.meetSame === 'diff' ? op.meet : '', bands: op.bands.slice(), boatIds: op.boatIds.length ? op.boatIds.slice() : fleet.map(b => b.id), offer };
      });
      const incl = {};
      ['skipper','gear','aperitivo','lunch','beverage','transport','fuel','insurance','photos'].forEach(k => {
        const on = gl('mareIncl').includes(k);
        const mode = on ? (g('inclmode.' + k) === 'sup' ? 'sup' : 'inc') : '';
        incl[k] = { mode, price: mode === 'sup' ? money(g('inclprice.' + k)) : '' };
      });
      e.mare = { areas, areaOther: '', fleet, ops, incl, games: gl('mareGames') };
      e.prices = {};
    }
    if (sec === 'artigianato') { delete e.equipProvided; delete e.bringNote; delete e.bring; delete e.limits; delete e.safety; delete e.localita; delete e.meet; delete e.end; }
    if (sec === 'mare') { delete e.address; delete e.meetAddress; delete e.activityAddress; delete e.meetDifferent; }
    else { delete e.localita; delete e.meet; delete e.end; if (!e.meetDifferent) { delete e.meetAddress; delete e.activityAddress; } }
    if (sec === 'enogastronomia') { delete e.limits; delete e.safety; delete e.prevExp; delete e.difficulty; }
    if (sec === 'cultura') { delete e.equipProvided; delete e.bringNote; delete e.bring; }
    return e;
  }

  let lastResult = null;
  function applicationCode() {
    return 'SDT-' + new Date().getFullYear() + '-' + String(Math.floor(Math.random() * 90000) + 10000);
  }
  async function submitApplication(payload) {
    const body = Object.assign({}, payload, { page_url: location.href, website_hp: '' });
    window.__SDT_PARTNER_LAST__ = body;
    const endpoint = partnerEndpoint();
    if (!endpoint) {
      await new Promise(r => later(r, 450));
      return { ok: true, code: applicationCode() };
    }
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Idempotency-Key': state.draftId },
      body: JSON.stringify(body),
    });
    if (!response.ok) throw new Error('submit failed');
    let data = {};
    try { data = await response.json(); } catch (e) { data = {}; }
    return { ok: true, code: data.code || applicationCode() };
  }

  async function send() {
    if (busy) return;
    const btn = screen.querySelector('[data-partner-send]');
    busy = true;
    if (btn) btn.setAttribute('data-send-state', 'busy');
    const payload = buildPayload();
    try {
      lastResult = await submitApplication(payload);
    } catch (e) {
      busy = false;
      if (btn) btn.removeAttribute('data-send-state');
      return;
    }
    if (btn) btn.setAttribute('data-send-state', 'done');
    await new Promise(r => later(r, reduced.matches ? 0 : 550));
    busy = false;
    go(steps.length - 1);
    sweep();
  }

  /* ---------------- open / close ---------------- */
  let closing = 0, opener = null, savedOverflow = '';
  function open(trigger) {
    clearTimeout(closing);
    opener = trigger || null;
    if (current() && current().kind === 'done') { state = freshState(); steps = buildSteps(); index = 0; reachedId = null; lastResult = null; }
    if (!dialog.open) {
      dialog.showModal();
      savedOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
      if (screen) { screen.remove(); screen = null; }
      body.textContent = '';
      render();
    }
    void dialog.offsetWidth;
    dialog.setAttribute('data-shown', '');
    focusStep();
  }
  function close() {
    if (GGFX) GGFX.stopBoat3D();
    if (!dialog.open) return;
    dialog.removeAttribute('data-shown');
    closing = later(() => {
      dialog.close();
      document.documentElement.style.overflow = savedOverflow;
      busy = false; stopSweep();
      if (opener) opener.focus({ preventScroll: true });
    }, reduced.matches ? 0 : 150);
  }
  /* colour sweep over the backdrop (WebGL) — same shader as contact-modal.js */
  const canvas = $('[data-wl-sweep]');
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
  let program, loc = {}, raf = 0;
  if (gl) {
    const shaders = [];
    const compile = (type, src) => { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); shaders.push(sh); return sh; };
    program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, 'precision mediump float;\nuniform vec2 res; uniform float time, progress, alpha; uniform vec3 from, to;\nvoid main(){\n  vec2 uv = gl_FragCoord.xy / res;\n  float pos = -.2 + progress * 1.4;\n  float wave = sin(uv.y*6. + time*1.3)*.020 + sin(uv.y*13. - time*.9 + 1.4)*.012 + sin(uv.y*21. + time*1.7 + 2.6)*.006;\n  float d = uv.x - pos - wave;\n  float band = exp(-d*d*14.);\n  vec3 n = normalize(vec3(2.*d*14.*band*.18, 0., 1.));\n  float trail = pow(clamp(.5 - d*1.3, 0., 1.), 2.5) * .30;\n  float body = max(band*.95, trail);\n  float edge = smoothstep(0., .015, uv.y) * smoothstep(1., .985, uv.y);\n  float t = n.x*.45 + uv.x*1.4 + uv.y*.35 + time*.04;\n  vec3 col = (from + to)*.5 + (from - to)*.5*cos(3.14159265*t);\n  float spec = pow(clamp(dot(n, normalize(normalize(vec3(.35,.55,.9)) + vec3(0.,0.,1.))), 0., 1.), 80.);\n  float fres = pow(1. - clamp(n.z, 0., 1.), 3.);\n  float fade = mix(.2, 1., 4.*progress*(1. - progress));\n  float a = body*edge*alpha*fade;\n  float hi = band*edge*alpha*fade*.55;\n  gl_FragColor = vec4(col*a + (col*fres*.55 + vec3(spec)*1.1)*hi, min(a + (fres*.4 + spec*.9)*hi, 1.));\n}'));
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

  document.querySelectorAll('[data-consult-start]').forEach(b => b.addEventListener('click', e => open(e.currentTarget)));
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


  /* language toggle (IT default) */
  const PAGE = {
    it: { eyebrow: 'Programma partner', title: 'Diventa partner di Sardinia Discovery', sub: 'Progettiamo viaggi su misura intorno alle persone e ai luoghi del territorio. Raccontaci la tua realtà e cosa vorresti proporre: il nostro team valuta ogni candidatura personalmente.', cta: 'Diventa partner', note: 'Anteprima del nuovo pop-up partner. Nessun dato viene inviato.', preview: 'Anteprima, non pubblicata' },
    en: { eyebrow: 'Partner programme', title: 'Become a Sardinia Discovery partner', sub: 'We design tailor-made trips around local people and places. Tell us about your organisation and what you would like to offer: our team reviews every application personally.', cta: 'Become a partner', note: 'Preview of the new partner pop-up. No data is sent.', preview: 'Preview, not published' },
  };
  function applyLangChrome() {
    back.setAttribute('aria-label', t('back')); forward.setAttribute('aria-label', t('forward'));
    $('[data-wl-close]').setAttribute('aria-label', t('close'));
    const ex = $('.wl-exit-label'); if (ex) ex.textContent = t('exit');
    foot.setAttribute('aria-label', t('progress'));
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    document.querySelectorAll('[data-consult-modal] [data-i18n]').forEach(el => { const v = PAGE[lang][el.dataset.i18n]; if (v) el.textContent = v; });
  }
  function setLang(l) {
    lang = l === 'en' ? 'en' : 'it';
    applyLangChrome();
    steps = buildSteps();
    if (dialog.open && screen) { screen.remove(); screen = null; body.textContent = ''; render(); }
  }
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  applyLangChrome();

  /* debug/testing hook */
  window.PartnerFlow = { steps: () => steps.map(s => ({ id: s.id, kind: s.kind, group: s.group })), index: () => index, state: () => state, open, close,
    goTo: id => { const i = indexOfId(id); if (i >= 0) { reachedId = steps[steps.length - 2].id; go(i); } },
    payload: buildPayload, setLang, lang: () => lang };
  window.SDTPartnerPopup = {
    mount(opts) {
      const next = opts && opts.lang === 'it' ? 'it' : 'en';
      setLang(next);
      if (!opts || opts.autoOpen !== false) open(opts && opts.trigger ? opts.trigger : null);
    },
  };
})();
