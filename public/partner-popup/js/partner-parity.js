/* =====================================================================
   Sardinia Discovery Travels: Full-Parity UI Helpers (Preview Only)
   - Comune autocomplete + province autofill (COMUNI_SARDEGNA)
   - Animated 2D boatWire drawings (bt-wire / bt-yaw)
   - Light SDT photo cards (sectors + collaboration paths)
   - Public listing preview tile + interactive modal (Itinerary / Inclusions / Gallery)
   ===================================================================== */
(function () {
  'use strict';

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // Resolve bundled images against this script's folder, so they also load when
  // the pop-up is embedded in another page (real-site preview).
  const PP_BASE = (() => {
    try {
      const s = document.currentScript && document.currentScript.src;
      const i = s ? s.indexOf('/js/partner-parity.js') : -1;
      return i >= 0 ? s.slice(0, i + 1) : '';
    } catch (e) { return ''; }
  })();
  const assetUrl = p => (PP_BASE && typeof p === 'string' && p.indexOf('assets/') === 0) ? PP_BASE + p : p;

  const SECTOR_IMG = {
    artigianato: 'assets/partner-img/cat-artisan.webp',
    enogastronomia: 'assets/partner-img/cat-wine.webp',
    cooking_class: 'assets/partner-img/cat-cooking.webp',
    cultura: 'assets/partner-img/cat-culture.webp',
    natura: 'assets/partner-img/cat-hiking.webp',
    mare: 'assets/partner-img/cat-boat.webp',
    guide: 'assets/partner-img/cat-guide.webp',
    trasporti: 'assets/partner-img/cat-transport.webp',
    sport: 'assets/partner-img/cat-hiking.webp',
    benessere: 'assets/partner-img/cat-stay.webp',
    altro: 'assets/partner-img/cat-other.webp',
  };

  const COLLAB_IMG = {
    A: 'assets/partner-img/cat-boat.webp',
    B: 'assets/partner-img/path-b.webp',
  };

  const SAMPLE_PHOTOS = [
    'assets/partner-img/demo-food-pasta.webp',
    'assets/partner-img/demo-food-cheese.webp',
    'assets/partner-img/demo-food-bread.webp',
    'assets/partner-img/demo-food-wine.webp',
  ].map(assetUrl);

  /* ---------- 1. Animated 2D boatWire drawings ---------- */
  function boatWire(boat, opts) {
    const type = typeof boat === 'string' ? boat : (boat && boat.type);
    const hull = type === 'yacht'
      ? '<path d="M18 86 L48 58 L128 62 L138 78 L120 100 L40 108 Z"/><path d="M48 58 V72 L128 76 V62"/><path d="M62 58 L78 42 H108 L118 58"/><path d="M78 42 V32 H100 V42"/><path d="M84 32 V24 H96 V32"/>'
      : type === 'catamarano'
      ? '<path d="M18 70 L44 56 L54 64 L28 78 Z"/><path d="M18 70 V90 L44 106 L54 86 V64"/><path d="M44 56 V72"/><path d="M96 64 L122 50 L132 58 L106 72 Z"/><path d="M96 64 V84 L122 100 L132 80 V58"/><path d="M122 50 V66"/><path d="M46 66 L104 58 L112 68 L54 76 Z"/><path d="M54 76 V84 L112 76 V68"/><path d="M70 58 L86 50 L98 58 L82 66 Z"/><path d="M86 50 V42 L98 50 V58"/>'
      : type === 'barca_vela'
      ? '<path d="M28 92 L70 74 L118 86 L108 98 L42 112 Z"/><path d="M28 92 V104 L42 120 L108 108 V98"/><path d="M70 74 V88"/><path d="M74 96 V16"/><path d="M74 22 L118 78 H74"/><path d="M74 36 L36 86 H74"/>'
      : '<path d="M16 82 L62 52 L136 70 L124 88 L36 110 Z"/><path d="M16 82 V100 L36 122 L124 102 V88"/><path d="M62 52 V68"/><path d="M48 74 L78 58 L108 70 L78 86 Z"/><path d="M78 58 V44 L108 56 V70"/><path d="M78 86 V96 L108 80 V70"/><path d="M86 44 L98 40 L108 48"/>';
    const kind = type === 'yacht' ? 'yacht' : type === 'catamarano' ? 'catamarano' : (type === 'barca_vela' ? 'vela' : 'motore');
    const cls = (opts && opts.cls) ? ' ' + opts.cls : '';
    return '<span class="bt-wire bt-wire-' + kind + cls + '" aria-hidden="true"><svg viewBox="0 0 150 128"><g fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round">' + hull + '<path d="M12 124 H140" stroke-dasharray="3 3" opacity="0.45"/></g></svg></span>';
  }

  /* ---------- 2. Comune autocomplete + province autofill ---------- */
  function foldName(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }
  function comuneHit(name) {
    const q = foldName(name);
    if (!q || !Array.isArray(window.COMUNI_SARDEGNA)) return null;
    return window.COMUNI_SARDEGNA.find(c => foldName(c.n) === q) || null;
  }
  function wireComuneAutocomplete(root, onPick) {
    if (!root || !Array.isArray(window.COMUNI_SARDEGNA)) return;
    root.querySelectorAll('input[data-comune="1"]').forEach(inp => {
      if (inp.dataset.comuneWired) return;
      inp.dataset.comuneWired = '1';
      const wrap = inp.closest('.pp-comune-wrap') || inp.parentElement;
      if (!wrap) return;
      wrap.classList.add('pp-comune-wrap');
      let box = wrap.querySelector('.pp-sugg');
      if (!box) {
        box = document.createElement('div');
        box.className = 'pp-sugg';
        box.setAttribute('role', 'listbox');
        wrap.appendChild(box);
      }
      let hl = -1;
      const close = () => { box.classList.remove('is-open'); box.innerHTML = ''; hl = -1; };
      const renderList = () => {
        const q = foldName(inp.value);
        if (!q) { close(); return; }
        const exact = window.COMUNI_SARDEGNA.find(c => foldName(c.n) === q);
        if (exact) {
          if (onPick) onPick(inp, exact);
          close();
          return;
        }
        const list = window.COMUNI_SARDEGNA
          .filter(c => foldName(c.n).includes(q))
          .sort((a, b) => (foldName(b.n).startsWith(q) - foldName(a.n).startsWith(q)) || a.n.localeCompare(b.n, 'it'))
          .slice(0, 5);
        if (!list.length) { close(); return; }
        hl = -1;
        box.innerHTML = list.map((c, idx) =>
          '<button type="button" class="pp-sugg-item" role="option" data-idx="' + idx + '" data-name="' + esc(c.n) + '" data-prov="' + esc(c.p) + '">' +
            '<span class="pp-sugg-name">' + esc(c.n) + '</span>' +
            '<span class="pp-sugg-prov">' + esc(c.p) + '</span>' +
          '</button>'
        ).join('');
        box.classList.add('is-open');
        box.querySelectorAll('.pp-sugg-item').forEach(btn => {
          btn.addEventListener('mousedown', ev => {
            ev.preventDefault();
            const hit = { n: btn.dataset.name, p: btn.dataset.prov };
            inp.value = hit.n;
            if (onPick) onPick(inp, hit);
            close();
            inp.dispatchEvent(new Event('input', { bubbles: true }));
          });
        });
      };
      inp.addEventListener('input', renderList);
      inp.addEventListener('focus', () => { if (inp.value.trim()) renderList(); });
      inp.addEventListener('blur', () => setTimeout(close, 160));
      inp.addEventListener('keydown', ev => {
        const items = box.querySelectorAll('.pp-sugg-item');
        if (!box.classList.contains('is-open') || !items.length) return;
        if (ev.key === 'ArrowDown') { ev.preventDefault(); hl = (hl + 1) % items.length; items.forEach((b, k) => b.classList.toggle('is-hl', k === hl)); }
        else if (ev.key === 'ArrowUp') { ev.preventDefault(); hl = (hl - 1 + items.length) % items.length; items.forEach((b, k) => b.classList.toggle('is-hl', k === hl)); }
        else if (ev.key === 'Enter' && hl >= 0) {
          ev.preventDefault();
          items[hl].dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
        } else if (ev.key === 'Escape') { close(); }
      });
    });
  }

  /* ---------- 3. Light SDT Photo Cards ---------- */
  function photoCardsHTML(items, opts) {
    const o = opts || {};
    const cls = o.cls || '';
    const multi = !!o.multi;
    return '<div class="pp-photo-grid ' + esc(cls) + '" role="' + (multi ? 'group' : 'radiogroup') + '">' +
      items.map(it => {
        const on = !!it.on;
        const img = assetUrl(it.img || SECTOR_IMG[it.v] || COLLAB_IMG[it.v] || '');
        return '<button type="button" class="pp-photo-card' + (on ? ' is-on' : '') + '" role="' + (multi ? 'checkbox' : 'radio') + '" aria-checked="' + on + '" data-pcard="' + esc(it.v) + '">' +
          '<span class="pp-photo-media">' +
            (img ? '<img src="' + esc(img) + '" alt="" loading="lazy" decoding="async">' : '') +
            '<span class="pp-photo-check" aria-hidden="true"><svg viewBox="0 0 16 16" width="12" height="12"><path d="M3.2 8.4L6.4 11.4L12.8 4.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
          '</span>' +
          '<span class="pp-photo-body">' +
            '<span class="pp-photo-title">' + esc(it.label) + '</span>' +
            (it.hint ? '<span class="pp-photo-hint">' + esc(it.hint) + '</span>' : '') +
          '</span>' +
        '</button>';
      }).join('') +
    '</div>';
  }

  /* ---------- 4. Public Listing Preview (Closed Tile + Modal) ---------- */
  let PV_STATE = { exp: null, lang: 'it', tab: 'itinerary', lb: -1 };

  function fmtPrice(exp, lang) {
    if (!exp) return '';
    if (exp.sector === 'mare' && exp.mare && exp.mare.ops && exp.mare.ops.length) {
      let minP = Infinity;
      exp.mare.ops.forEach(op => {
        Object.values(op.offer || {}).forEach(of => {
          ['shared', 'priv'].forEach(k => {
            ['low', 'mid', 'high'].forEach(s => {
              const v = Number(of && of[k] && of[k][s]);
              if (Number.isFinite(v) && v > 0 && v < minP) minP = v;
            });
          });
        });
      });
      if (Number.isFinite(minP)) return (lang === 'en' ? 'From €' : 'Da €') + minP;
    }
    if (exp.prices) {
      let minP = Infinity;
      Object.values(exp.prices).forEach(p => {
        const v = Number(p && p.base);
        if (Number.isFinite(v) && v > 0 && v < minP) minP = v;
      });
      if (Number.isFinite(minP)) return (lang === 'en' ? 'From €' : 'Da €') + minP;
    }
    return lang === 'en' ? 'Price on request' : 'Prezzo su richiesta';
  }

  // Public listing preview: only photos the partner uploaded. Demo samples are ignored.
  function ownPhotos(exp) {
    if (!exp || !Array.isArray(exp.photos)) return [];
    return exp.photos.filter(p => p && p.src && !p.sample).map(p => p.src);
  }
  const neutralTile = (it, cls) => '<span class="pp-pv-empty ' + cls + '">' + esc(it ? 'Nessuna foto caricata' : 'No photo uploaded') + '</span>';

  function coverFor(exp) {
    const own = exp && Array.isArray(exp.photos) ? exp.photos.filter(p => p && p.src && !p.sample) : [];
    if (own.length) {
      const cov = own.find(p => p.cover) || own[0];
      if (cov && cov.src) return cov.src;
    }
    return '';
  }

  function previewTileHTML(exp, idx, lang, sectorLabel) {
    const it = lang !== 'en';
    const title = (exp && exp.name) || (it ? 'La tua esperienza' : 'Your experience');
    const loc = (exp && (exp.comune || (exp.mare && exp.mare.ops && exp.mare.ops[0] && exp.mare.ops[0].port))) || 'Sardegna';
    const dur = exp && exp.durH ? (exp.durH + ' h' + (exp.durM ? ' ' + exp.durM + ' min' : '')) : '';
    const price = fmtPrice(exp, lang);
    const img = coverFor(exp);
    return '<div class="pp-pv-tile" data-pv-open="' + idx + '" role="button" tabindex="0">' +
      '<div class="pp-pv-thumb' + (img ? '' : ' is-empty') + '">' +
        (img ? '<img src="' + esc(img) + '" alt="">' : neutralTile(it, 'is-thumb')) +
        '<span class="pp-pv-badge">' + esc(sectorLabel || (exp && exp.sector) || '') + '</span>' +
      '</div>' +
      '<div class="pp-pv-meta">' +
        '<div class="pp-pv-kicker">' + esc(it ? 'Anteprima scheda pubblica' : 'Public listing preview') + '</div>' +
        '<div class="pp-pv-title">' + esc(title) + '</div>' +
        '<div class="pp-pv-sub">' + esc([loc, dur, price].filter(Boolean).join(', ')) + '</div>' +
      '</div>' +
      '<span class="pp-pv-cta">' + esc(it ? 'Apri' : 'Open') + '</span>' +
    '</div>';
  }

  function ensureModalRoot() {
    let m = document.getElementById('pvModal');
    const host = document.querySelector('dialog[open]') || document.body;
    if (m && m.parentNode !== host) host.appendChild(m);
    if (!m) {
      m = document.createElement('div');
      m.id = 'pvModal';
      m.className = 'pp-pv-modal';
      m.setAttribute('role', 'dialog');
      m.setAttribute('aria-modal', 'true');
      m.setAttribute('aria-hidden', 'true');
      (document.querySelector('dialog[open]') || document.body).appendChild(m);
    }
    return m;
  }

  function renderPreviewModal() {
    const m = ensureModalRoot();
    const exp = PV_STATE.exp;
    if (!exp) { m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true'); return; }
    const it = PV_STATE.lang !== 'en';
    const photos = ownPhotos(exp);
    const loc = exp.comune || (exp.mare && exp.mare.ops && exp.mare.ops[0] && exp.mare.ops[0].port) || 'Sardegna';
    const dur = exp.durH ? (exp.durH + ' h' + (exp.durM ? ' ' + exp.durM + ' min' : '')) : '';
    const price = fmtPrice(exp, PV_STATE.lang);

    // Tab 1: Itinerary
    let itinBody = '<p class="pp-pvm-desc">' + esc(exp.desc || (it ? 'Nessuna descrizione inserita.' : 'No description entered.')) + '</p>';
    const facts = [
      [it ? 'Localita' : 'Location', loc],
      [it ? 'Durata' : 'Duration', dur],
      [it ? 'Partecipanti' : 'Guests', (exp.min || exp.max) ? [exp.min, exp.max].filter(Boolean).join(' - ') : ''],
      [it ? 'Lingue' : 'Languages', (exp.langs || []).join(', ').toUpperCase()],
      [it ? 'Orari' : 'Time slots', (exp.slots && exp.slots.length) ? exp.slots.join(', ') : (exp.bands || []).join(', ')],
    ].filter(r => r[1]);
    itinBody += '<dl class="pp-pvm-dl">' + facts.map(([k, v]) => '<div><dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd></div>').join('') + '</dl>';
    if (exp.mare && exp.mare.fleet && exp.mare.fleet.length) {
      itinBody += '<div class="pp-pvm-subhead">' + esc(it ? 'Flotta' : 'Fleet') + ' (' + exp.mare.fleet.length + ')</div><div class="pp-pvm-chips">' +
        exp.mare.fleet.map((b, k) => '<span class="pp-pvm-chip">' + esc((b.name && String(b.name).trim()) || ((it ? 'Barca ' : 'Boat ') + (k + 1))) + (b.cap ? ' (' + b.cap + ' pax)' : '') + '</span>').join('') + '</div>';
    }
    if (exp.hike && exp.hike.profiles) {
      const pKeys = Object.keys(exp.hike.profiles);
      itinBody += '<div class="pp-pvm-subhead">' + esc(it ? 'Profili percorso' : 'Route profiles') + '</div><div class="pp-pvm-chips">' +
        pKeys.map(k => {
          const p = exp.hike.profiles[k];
          return '<span class="pp-pvm-chip">' + esc((k === 'solo' ? '' : k + ': ') + (p.cai ? p.cai.toUpperCase() + ' ' : '') + (p.distanceKm || p.km || '') + ' km') + '</span>';
        }).join('') + '</div>';
    }

    // Tab 2: Inclusions
    const incList = [];
    const supList = [];
    const rawIncl = (exp.sector === 'mare' && exp.mare && exp.mare.incl) ? exp.mare.incl : (exp.incl || {});
    Object.keys(rawIncl).forEach(k => {
      const item = rawIncl[k];
      if (!item || !item.mode) return;
      if (item.mode === 'sup') supList.push(k + (item.price ? ' (+€' + item.price + ')' : ''));
      else incList.push(k);
    });
    let inclBody = '<div class="pp-pvm-subhead">' + esc(it ? 'Incluso nella quota' : 'Included') + '</div>';
    inclBody += incList.length
      ? '<div class="pp-pvm-chips">' + incList.map(c => '<span class="pp-pvm-chip is-inc">' + esc(c.replace(/^inc_/, '')) + '</span>').join('') + '</div>'
      : '<p class="pp-pvm-muted">' + esc(it ? 'Nessuna voce extra selezionata.' : 'No extra items selected.') + '</p>';
    if (supList.length) {
      inclBody += '<div class="pp-pvm-subhead">' + esc(it ? 'Su richiesta / supplemento' : 'Optional supplements') + '</div><div class="pp-pvm-chips">' +
        supList.map(c => '<span class="pp-pvm-chip">' + esc(c.replace(/^inc_/, '')) + '</span>').join('') + '</div>';
    }
    if ((exp.bring && exp.bring.length) || exp.bringNote) {
      inclBody += '<div class="pp-pvm-subhead">' + esc(it ? 'Cosa portare' : 'What to bring') + '</div><p class="pp-pvm-desc">' +
        esc([].concat(exp.bring || [], exp.bringNote ? [exp.bringNote] : []).join(', ')) + '</p>';
    }

    // Tab 3: Gallery
    const galBody = photos.length ? '<div class="pp-pvm-gal">' + photos.map((src, idx) =>
      '<button type="button" class="pp-pvm-gitem" data-pv-lb="' + idx + '"><img src="' + esc(src) + '" alt=""></button>'
    ).join('') + '</div>' : neutralTile(it, 'is-gal');

    const tabContent = PV_STATE.tab === 'inclusions' ? inclBody : PV_STATE.tab === 'gallery' ? galBody : itinBody;
    const lbHtml = PV_STATE.lb >= 0 && photos[PV_STATE.lb]
      ? '<div class="pp-pvm-lb" data-pv-lb-close="1"><img src="' + esc(photos[PV_STATE.lb]) + '" alt=""><span class="pp-pvm-lb-count">' + (PV_STATE.lb + 1) + ' / ' + photos.length + '</span></div>'
      : '';

    m.innerHTML =
      '<div class="pp-pvm-backdrop" data-pv-close="1"></div>' +
      '<div class="pp-pvm-card">' +
        '<div class="pp-pvm-hero">' +
          (photos[0] ? '<img src="' + esc(photos[0]) + '" alt="">' : neutralTile(it, 'is-hero')) +
          '<button type="button" class="pp-pvm-close" data-pv-close="1" aria-label="' + esc(it ? 'Chiudi' : 'Close') + '">&times;</button>' +
          '<div class="pp-pvm-hero-cap">' +
            '<div class="pp-pvm-hero-title">' + esc(exp.name || (it ? 'La tua esperienza' : 'Your experience')) + '</div>' +
            '<div class="pp-pvm-hero-sub">' + esc([loc, dur, price].filter(Boolean).join(', ')) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="pp-pvm-tabs" role="tablist">' +
          [['itinerary', it ? 'Itinerario' : 'Itinerary'], ['inclusions', it ? 'Incluso' : 'Inclusions'], ['gallery', it ? 'Galleria' : 'Gallery']].map(([k, lab]) =>
            '<button type="button" role="tab" aria-selected="' + (PV_STATE.tab === k) + '" class="pp-pvm-tab' + (PV_STATE.tab === k ? ' is-on' : '') + '" data-pv-tab="' + k + '">' + esc(lab) + '</button>'
          ).join('') +
        '</div>' +
        '<div class="pp-pvm-body">' + tabContent + '</div>' +
        lbHtml +
      '</div>';

    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');

    m.querySelectorAll('[data-pv-close]').forEach(el => el.addEventListener('click', closePreviewModal));
    m.querySelectorAll('[data-pv-tab]').forEach(el => el.addEventListener('click', () => {
      PV_STATE.tab = el.dataset.pvTab;
      PV_STATE.lb = -1;
      renderPreviewModal();
    }));
    m.querySelectorAll('[data-pv-lb]').forEach(el => el.addEventListener('click', () => {
      PV_STATE.lb = Number(el.dataset.pvLb);
      renderPreviewModal();
    }));
    m.querySelectorAll('[data-pv-lb-close]').forEach(el => el.addEventListener('click', () => {
      PV_STATE.lb = -1;
      renderPreviewModal();
    }));
  }

  function openPreviewModal(exp, lang) {
    PV_STATE = { exp, lang: lang || 'it', tab: 'itinerary', lb: -1 };
    renderPreviewModal();
  }
  function closePreviewModal() {
    PV_STATE.exp = null;
    const m = document.getElementById('pvModal');
    if (m) { m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true'); }
  }

  window.SDT_PARITY = {
    SECTOR_IMG,
    COLLAB_IMG,
    SAMPLE_PHOTOS,
    assetUrl,
    boatWire,
    foldName,
    comuneHit,
    wireComuneAutocomplete,
    photoCardsHTML,
    previewTileHTML,
    openPreviewModal,
    closePreviewModal,
  };
})();
