/* Graphics module for SDT Partner Pop-up Preview (light SDT theme). */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* 1. HIKING ELEVATION PROFILE */
  const HK_COLOR = { t: '#1f9d55', e: '#15803d', ee: '#d97706', eea: '#dc2626', sand: '#1d6e78' };
  const CAI_CODES = ['t', 'e', 'ee', 'eea'];
  function hkFormat(n, lang) {
    const v = Math.round(n * 10) / 10;
    const s = Number.isInteger(v) ? String(v) : v.toFixed(1);
    return lang === 'en' ? s : s.replace('.', ',');
  }
  function hkNum(v) {
    const n = Number(String(v == null ? '' : v).replace(',', '.').trim());
    return Number.isFinite(n) && n > 0 ? n : 0;
  }
  function hkMetric(p, k, lang) {
    if (k === 'dur') { const s = String(p && p.dur || '').trim(); return s ? { text: s, empty: false } : { text: '-', empty: true }; }
    const n = hkNum(p && p[k]);
    if (!n) return { text: '-', empty: true };
    if (k === 'km') return { text: hkFormat(n, lang) + ' km', empty: false };
    if (k === 'elev') return { text: '+' + hkFormat(n, lang) + ' m', empty: false };
    return { text: hkFormat(n, lang) + ' m', empty: false };
  }
  function hikeAxis(p, lang) {
    const alt = hkNum(p && p.alt), elev = hkNum(p && p.elev);
    if (alt > 0 && elev > 0) { const lo = Math.max(0, Math.round(alt - elev)); return [hkFormat(alt, lang), hkFormat(Math.round((alt + lo) / 2), lang), hkFormat(lo, lang)]; }
    if (alt > 0) return [hkFormat(alt, lang), hkFormat(Math.round(alt / 2), lang), '0'];
    if (elev > 0) return ['+' + hkFormat(elev, lang), '+' + hkFormat(Math.round(elev / 2), lang), '0'];
    return ['', '', ''];
  }
  function profileYs(p) {
    const elev = hkNum(p && p.elev), alt = hkNum(p && p.alt), km = hkNum(p && p.km), n = 24;
    const gain = elev || (alt ? Math.min(alt, Math.max(80, alt * 0.22)) : 0);
    const amp = gain ? Math.max(24, Math.min(72, 16 + gain / 12.5)) : 14;
    const peakAt = km > 0 && elev ? Math.max(0.38, Math.min(0.74, 0.4 + elev / (km * 800))) : 0.62;
    const ys = [];
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const y = t <= peakAt ? Math.pow(t / peakAt, 1.28) : Math.pow(1 - (t - peakAt) / (1 - peakAt), 0.7) * 0.9;
      const wobble = Math.sin(t * 17.4 + km * 0.13) * 0.05 + Math.sin(t * 8.1 + elev * 0.002) * 0.035 + Math.sin(t * 29 + alt * 0.001) * 0.02;
      let h = y;
      if (i !== 0 && i !== n - 1 && Math.abs(t - peakAt) > 0.05) h += wobble;
      ys.push(Math.max(0.04, Math.min(1, h)) * amp);
    }
    ys[0] = amp * 0.05; ys[n - 1] = amp * 0.1;
    const pi = Math.round(peakAt * (n - 1)); ys[pi] = amp;
    return { ys, peak: pi };
  }
  function smoothPath(pts) {
    let d = 'M' + pts[0].x + ' ' + pts[0].y;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1x = (p1.x + (p2.x - p0.x) / 6).toFixed(1), c1y = (p1.y + (p2.y - p0.y) / 6).toFixed(1);
      const c2x = (p2.x - (p3.x - p1.x) / 6).toFixed(1), c2y = (p2.y - (p3.y - p1.y) / 6).toFixed(1);
      d += 'C' + c1x + ' ' + c1y + ' ' + c2x + ' ' + c2y + ' ' + p2.x + ' ' + p2.y;
    }
    return d;
  }
  function hikeGeometry(p, lang) {
    const { ys, peak } = profileYs(p || {});
    const L = 36, R = 10, base = 92, step = (320 - L - R) / (ys.length - 1);
    const pts = ys.map((h, i) => ({ x: +(L + i * step).toFixed(1), y: +(base - h).toFixed(1) }));
    const line = smoothPath(pts);
    return { line, area: line + 'L' + pts[pts.length - 1].x + ' ' + base + 'L' + pts[0].x + ' ' + base + 'Z', peak: pts[peak], axis: hikeAxis(p, lang) };
  }
  function hikeTone(cai) { return (cai && HK_COLOR[cai]) ? cai : 'sand'; }
  function hikePillLabel(cai, t) {
    if (!cai || !CAI_CODES.includes(cai)) return '';
    return t('cai_' + cai + '_code') + ': ' + t('cai_' + cai + '_name');
  }
  function hikeVizHTML(profile, lang, t) {
    const tone = hikeTone(profile && profile.cai);
    const color = HK_COLOR[tone];
    const g = hikeGeometry(profile, lang);
    const pill = hikePillLabel(profile && profile.cai, t);
    const ax = g.axis.map((txt, i) => '<text data-hk-ax="' + i + '" x="2" y="' + [24, 58, 95][i] + '">' + esc(txt) + '</text>').join('');
    const gradId = 'ppHkGrad_' + Math.random().toString(36).slice(2, 7);
    const metrics = ['km', 'elev', 'dur', 'alt'].map(k => {
      const m = hkMetric(profile, k, lang);
      return '<li><b class="' + (m.empty ? 'is-empty' : '') + '" data-hk-m="' + k + '">' + esc(m.text) + '</b><span>' + esc(t('hk_ml_' + k)) + '</span></li>';
    }).join('');
    return '<div class="pp-viz pp-hk-viz" data-hk-viz data-tone="' + tone + '" style="--hk:' + color + '">' +
      '<div class="pp-hk-head">' +
        '<span class="pp-hk-pill" data-hk-pill' + (pill ? '' : ' hidden') + '>' + esc(pill) + '</span>' +
        '<span class="pp-hk-hint" data-hk-hint' + (pill ? ' hidden' : '') + '>' + esc(t('hkVizHint')) + '</span>' +
      '</div>' +
      '<div class="pp-hk-scene"><svg viewBox="0 0 320 104" class="pp-hk-svg" aria-hidden="true"><defs>' +
        '<linearGradient id="' + gradId + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--hk)" stop-opacity="0.28"/><stop offset="1" stop-color="var(--hk)" stop-opacity="0.02"/></linearGradient>' +
      '</defs>' +
      '<g class="pp-hk-grid"><line x1="36" y1="20" x2="310" y2="20"/><line x1="36" y1="56" x2="310" y2="56"/><line x1="36" y1="92" x2="310" y2="92" class="is-base"/></g>' +
      '<g class="pp-hk-axis">' + ax + '</g>' +
      '<path class="pp-hk-area" d="' + g.area + '" style="d:path(\'' + g.area + '\')" fill="url(#' + gradId + ')"/>' +
      '<path class="pp-hk-line" pathLength="1" d="' + g.line + '" style="d:path(\'' + g.line + '\')"/>' +
      '<circle class="pp-hk-halo" cx="' + g.peak.x + '" cy="' + g.peak.y + '" r="8" fill="var(--hk)" opacity=".22"/>' +
      '<circle class="pp-hk-summit" cx="' + g.peak.x + '" cy="' + g.peak.y + '" r="3.4" fill="var(--hk)"/>' +
      '</svg></div>' +
      '<ul class="pp-hk-metrics">' + metrics + '</ul>' +
    '</div>';
  }
  function updateHikeViz(root, profile, lang, t) {
    if (!root) return;
    const tone = hikeTone(profile && profile.cai);
    root.dataset.tone = tone;
    root.style.setProperty('--hk', HK_COLOR[tone]);
    const g = hikeGeometry(profile, lang);
    const line = root.querySelector('.pp-hk-line'), area = root.querySelector('.pp-hk-area');
    if (line) { line.setAttribute('d', g.line); line.style.d = "path('" + g.line + "')"; }
    if (area) { area.setAttribute('d', g.area); area.style.d = "path('" + g.area + "')"; }
    root.querySelectorAll('.pp-hk-halo, .pp-hk-summit').forEach(el => { el.setAttribute('cx', g.peak.x); el.setAttribute('cy', g.peak.y); });
    g.axis.forEach((txt, i) => { const el = root.querySelector('[data-hk-ax="' + i + '"]'); if (el) el.textContent = txt; });
    ['km', 'elev', 'dur', 'alt'].forEach(k => {
      const el = root.querySelector('[data-hk-m="' + k + '"]');
      if (!el) return;
      const m = hkMetric(profile, k, lang);
      el.textContent = m.text;
      el.classList.toggle('is-empty', m.empty);
    });
    const pill = root.querySelector('[data-hk-pill]'), hint = root.querySelector('[data-hk-hint]');
    const label = hikePillLabel(profile && profile.cai, t);
    if (pill) { pill.hidden = !label; pill.textContent = label || ''; }
    if (hint) hint.hidden = !!label;
  }

  /* 2. DIVING DEPTH PROFILE */
  const SC_W = 640, SC_H = 220, SC_L = 44, SC_R = 16, SC_T = 22, SC_B = 14;
  function scNum(v) { const n = Number(String(v == null ? '' : v).replace(',', '.').trim()); return Number.isFinite(n) && n > 0 ? n : 0; }
  function scFmt(n, lang) { const v = Math.round(n * 10) / 10; const s = Number.isInteger(v) ? String(v) : v.toFixed(1); return (lang === 'en' ? s : s.replace('.', ',')) + ' m'; }
  function scAxis(depth) {
    const step = depth <= 12 ? 3 : depth <= 25 ? 5 : depth <= 50 ? 10 : 20;
    const yMax = Math.max(step, Math.ceil((depth * 1.12) / step) * step);
    const ticks = []; for (let d = 0; d <= yMax + 0.001; d += step) ticks.push(Math.round(d * 10) / 10);
    return { yMax, ticks };
  }
  function scSamples(depth) {
    const D = depth, stop = D > 10, stopD = Math.min(5, D), n = 96, pts = [];
    for (let i = 0; i <= n; i++) {
      const x = i / n; let y = 0;
      if (x <= 0.2) { const t = x / 0.2, e = t * t * (3 - 2 * t); y = e * D; }
      else if (x <= 0.58) { const t = (x - 0.2) / 0.38; y = D + Math.sin(t * Math.PI * 4) * Math.min(0.45, D * 0.012); }
      else if (stop && x <= 0.74) { const t = (x - 0.58) / 0.16, e = t * t * (3 - 2 * t); y = D + (stopD - D) * e; }
      else if (stop && x <= 0.86) y = stopD;
      else if (stop) { const t = (x - 0.86) / 0.14, e = t * t * (3 - 2 * t); y = stopD * (1 - e); }
      else { const t = (x - 0.58) / 0.42, e = t * t * (3 - 2 * t); y = D * (1 - e); }
      pts.push({ x, depth: Math.max(0, y) });
    }
    return pts;
  }
  function scubaFigure(s) {
    const depth = scNum(s && s.depth);
    const plotW = SC_W - SC_L - SC_R, plotH = SC_H - SC_T - SC_B;
    const xAt = t => SC_L + t * plotW;
    const yAt = (d, yMax) => SC_T + (d / yMax) * plotH;
    let grid = '', labels = '', shape = '', stopBadge = '', model = null;
    if (!depth) {
      for (let i = 0; i <= 4; i++) {
        const y = (SC_T + (plotH * i) / 4).toFixed(1), x = xAt(i / 4).toFixed(1);
        grid += '<line x1="' + SC_L + '" y1="' + y + '" x2="' + (SC_W - SC_R) + '" y2="' + y + '"/><line x1="' + x + '" y1="' + SC_T + '" x2="' + x + '" y2="' + (SC_T + plotH) + '"/>';
      }
    } else {
      const { yMax, ticks } = scAxis(depth);
      ticks.forEach(d => {
        const y = yAt(d, yMax).toFixed(1);
        grid += '<line x1="' + SC_L + '" y1="' + y + '" x2="' + (SC_W - SC_R) + '" y2="' + y + '"/>';
        labels += '<text x="' + (SC_L - 8) + '" y="' + y + '" text-anchor="end" dominant-baseline="middle">' + esc(String(d)) + '</text>';
      });
      for (let i = 0; i <= 4; i++) { const x = xAt(i / 4).toFixed(1); grid += '<line x1="' + x + '" y1="' + SC_T + '" x2="' + x + '" y2="' + (SC_T + plotH).toFixed(1) + '"/>'; }
      const pts = scSamples(depth).map(p => ({ x: xAt(p.x), y: yAt(p.depth, yMax), depth: p.depth }));
      const dLine = pts.map((p, i) => (i ? 'L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join('');
      shape = '<path class="pp-sc-area" d="' + dLine + ' L' + pts[pts.length - 1].x.toFixed(1) + ' ' + SC_T + ' L' + pts[0].x.toFixed(1) + ' ' + SC_T + ' Z" fill="url(#ppScFill)"/>' +
        '<path class="pp-sc-line" pathLength="1" d="' + dLine + '"/>';
      if (depth > 10) { stopBadge = '<text class="pp-sc-stop" x="' + xAt(0.80).toFixed(1) + '" y="' + (yAt(5, yMax) - 7).toFixed(1) + '" text-anchor="middle">5 m</text>'; }
      model = { pts };
    }
    const svg = '<svg viewBox="0 0 ' + SC_W + ' ' + SC_H + '" class="pp-sc-svg" aria-hidden="true">' +
      '<defs><linearGradient id="ppScFill" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#11b6bb" stop-opacity="0.14"/>' +
        '<stop offset="0.55" stop-color="#1d6e78" stop-opacity="0.30"/>' +
        '<stop offset="1" stop-color="#0f3f46" stop-opacity="0.46"/>' +
      '</linearGradient></defs>' +
      '<g class="pp-sc-grid">' + grid + '</g>' + shape + stopBadge + '<g class="pp-sc-labels">' + labels + '</g></svg>';
    return { active: !!depth, svg, model };
  }
  function scStat(s, key, lang) {
    if (key === 'depth') { const n = scNum(s && s.depth); return n ? scFmt(n, lang) : '-'; }
    const v = String((s && s[key]) == null ? '' : s[key]).trim(); return v || '-';
  }
  function scubaVizHTML(s, lang, t) {
    const drawn = scubaFigure(s);
    return '<div class="pp-viz pp-sc-viz" data-sc-viz>' +
      '<div class="pp-sc-chart' + (drawn.active ? '' : ' is-empty') + '" data-sc-chart>' + drawn.svg +
        '<div class="pp-sc-empty" data-sc-empty' + (drawn.active ? ' hidden' : '') + '>' + esc(t('scVizEmpty')) + '</div>' +
        '<div class="pp-sc-scrub" data-sc-scrub hidden><div class="pp-sc-tip"></div><div class="pp-sc-vline"></div><div class="pp-sc-dot"></div></div>' +
      '</div>' +
      '<div class="pp-sc-stats">' +
        '<p class="pp-sc-stat"><span>' + esc(t('scStatDepth')) + '</span><b data-sc="depth">' + esc(scStat(s, 'depth', lang)) + '</b></p>' +
        '<p class="pp-sc-stat"><span>' + esc(t('scStatPress')) + '</span><b data-sc="pressure">' + esc(scStat(s, 'pressure', lang)) + '</b></p>' +
        '<p class="pp-sc-stat"><span>' + esc(t('scStatBed')) + '</span><b data-sc="seabed">' + esc(scStat(s, 'seabed', lang)) + '</b></p>' +
      '</div>' +
    '</div>';
  }
  function wireScubaViz(root, getScuba, getLang) {
    if (!root) return { update: function () {} };
    let model = scubaFigure(getScuba()).model, holdId = null;
    const chart = root.querySelector('[data-sc-chart]'), scrub = root.querySelector('[data-sc-scrub]');
    function showAt(e) {
      if (!chart || !scrub || !model || !model.pts || !model.pts.length) return;
      const svg = chart.querySelector('svg'); if (!svg) return;
      const rect = svg.getBoundingClientRect(); if (!rect.width || !rect.height) return;
      const x = ((e.clientX - rect.left) / rect.width) * SC_W, y = ((e.clientY - rect.top) / rect.height) * SC_H;
      const holding = holdId != null && e.pointerId === holdId;
      const inside = x >= SC_L && x <= SC_W - SC_R && y >= 0 && y <= SC_H;
      if (!inside && !holding) { scrub.hidden = true; return; }
      let best = model.pts[0], bestD = Infinity;
      for (const p of model.pts) { const d = Math.abs(p.x - x); if (d < bestD) { best = p; bestD = d; } }
      scrub.hidden = false;
      const left = (best.x / SC_W) * 100;
      const tip = scrub.querySelector('.pp-sc-tip'); tip.textContent = scFmt(best.depth, getLang()); tip.style.left = Math.min(86, Math.max(14, left)) + '%'; tip.style.top = (SC_T / SC_H * 100) + '%';
      const line = scrub.querySelector('.pp-sc-vline'); line.style.left = left + '%'; line.style.top = (SC_T / SC_H * 100) + '%'; line.style.height = ((SC_H - SC_T - SC_B) / SC_H * 100) + '%';
      const dot = scrub.querySelector('.pp-sc-dot'); dot.style.left = left + '%'; dot.style.top = (best.y / SC_H * 100) + '%';
    }
    if (chart) {
      chart.addEventListener('pointerdown', e => { holdId = e.pointerId; chart.setPointerCapture && chart.setPointerCapture(e.pointerId); showAt(e); });
      chart.addEventListener('pointermove', e => { if (e.pointerType !== 'touch' || holdId === e.pointerId) showAt(e); });
      chart.addEventListener('pointerup', e => { if (holdId === e.pointerId) holdId = null; });
      chart.addEventListener('pointercancel', () => { holdId = null; if (scrub) scrub.hidden = true; });
      chart.addEventListener('pointerleave', () => { if (holdId == null && scrub) scrub.hidden = true; });
    }
    function update() {
      const s = getScuba(), lang = getLang(), drawn = scubaFigure(s); model = drawn.model;
      if (chart) {
        chart.classList.toggle('is-empty', !drawn.active);
        const old = chart.querySelector('svg'); if (old) old.remove();
        chart.insertAdjacentHTML('afterbegin', drawn.svg);
        const emp = chart.querySelector('[data-sc-empty]'); if (emp) emp.hidden = drawn.active;
      }
      if (scrub) scrub.hidden = true;
      ['depth', 'pressure', 'seabed'].forEach(k => { const el = root.querySelector('[data-sc="' + k + '"]'); if (el) el.textContent = scStat(s, k, lang); });
    }
    return { update };
  }

  /* 3. 3D DOTTED BOAT PREVIEW */

function boatWire(boat){
  const type = typeof boat === 'string' ? boat : boat?.type;
  const hull = type === 'yacht'
    ? '<path d="M18 86 L48 58 L128 62 L138 78 L120 100 L40 108 Z"/><path d="M48 58 V72 L128 76 V62"/><path d="M62 58 L78 42 H108 L118 58"/><path d="M78 42 V32 H100 V42"/><path d="M84 32 V24 H96 V32"/>'
    : type === 'catamarano'
    ? '<path d="M18 70 L44 56 L54 64 L28 78 Z"/><path d="M18 70 V90 L44 106 L54 86 V64"/><path d="M44 56 V72"/><path d="M96 64 L122 50 L132 58 L106 72 Z"/><path d="M96 64 V84 L122 100 L132 80 V58"/><path d="M122 50 V66"/><path d="M46 66 L104 58 L112 68 L54 76 Z"/><path d="M54 76 V84 L112 76 V68"/><path d="M70 58 L86 50 L98 58 L82 66 Z"/><path d="M86 50 V42 L98 50 V58"/>'
    : type === 'barca_vela'
    ? '<path d="M28 92 L70 74 L118 86 L108 98 L42 112 Z"/><path d="M28 92 V104 L42 120 L108 108 V98"/><path d="M70 74 V88"/><path d="M74 96 V16"/><path d="M74 22 L118 78 H74"/><path d="M74 36 L36 86 H74"/>'
    : '<path d="M16 82 L62 52 L136 70 L124 88 L36 110 Z"/><path d="M16 82 V100 L36 122 L124 102 V88"/><path d="M62 52 V68"/><path d="M48 74 L78 58 L108 70 L78 86 Z"/><path d="M78 58 V44 L108 56 V70"/><path d="M78 86 V96 L108 80 V70"/><path d="M86 44 L98 40 L108 48"/>';
  const kind = type === 'yacht' ? 'yacht' : type === 'catamarano' ? 'catamarano' : (type === 'barca_vela' ? 'vela' : 'motore');
  return `<span class="bt-wire bt-wire-${kind}" aria-hidden="true"><svg viewBox="0 0 150 128"><g fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round">${hull}<path d="M12 124 H140" stroke-dasharray="3 3"/></g></svg></span>`;
}

  const MARE_ANIM = {
    barca_motore: [{ name: 'Motore_Prop', type: 'spin', speed: 180, axis: 'z' }],
    barca_vela: [
      { name: 'Vela_Wind_Vane', type: 'spin', speed: 80, axis: 'y' },
      { name: 'Vela_Sail_Main', type: 'sway', speed: 0.55, amplitude: 5, axis: 'z' },
      { name: 'Vela_Sail_Jib', type: 'sway', speed: 0.7, amplitude: 4, axis: 'z' }
    ],
    catamarano: [{ name: 'Catamarano_Radar_Scanner', type: 'spin', speed: 65, axis: 'y' }],
    yacht: [{ name: 'Yacht_Radar_Scanner', type: 'spin', speed: 65, axis: 'y' }]
  };
  const PRE = { spin: true, theta: 2.2, phi: 1.13, radius: 8, home: null, target: null, drag: null, raf: 0, last: 0, type: '', token: 0, parts: [], THREE: null, renderer: null, scene: null, camera: null, model: null, view: null, dotMat: null, dotStep: 0.5, dotSpan: 1, boatCenter: null, telem: null };
  function mareWebGL() { try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; } }
  function marePointMaterial(THREE) {
    return new THREE.ShaderMaterial({
      uniforms: { uSize: { value: 5 }, uDpr: { value: 1 }, uSoft: { value: 1 }, uFarShade: { value: 0.40 }, uNear: { value: 8 }, uFar: { value: 40 } },
      vertexShader: [
        'uniform float uSize; uniform float uNear; uniform float uFar; uniform float uFarShade;',
        'attribute float aScale; varying float vShade; varying float vScale;',
        'void main(){',
        '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
        '  gl_Position = projectionMatrix * mv;',
        '  vScale = clamp(aScale, 0.7, 1.35);',
        '  gl_PointSize = uSize * vScale;',
        '  float t = clamp(((-mv.z) - uNear) / max(uFar - uNear, 0.001), 0.0, 1.0);',
        '  vShade = mix(1.0, uFarShade, t) * clamp(aScale, 0.55, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uSize; uniform float uDpr; uniform float uSoft; varying float vShade; varying float vScale;',
        'void main(){',
        '  vec2 p = gl_PointCoord - vec2(0.5); float r = length(p) * 2.0; if(r > 1.0) discard;',
        '  float aa = clamp((2.0 * uDpr * uSoft) / max(uSize * vScale, 1.0), 0.02, 0.85);',
        '  float alpha = 1.0 - smoothstep(1.0 - aa, 1.0, r); if(alpha < 0.04) discard;',
        '  gl_FragColor = vec4(vec3(0.082, 0.388, 0.431), alpha * vShade);',
        '}'
      ].join('\n'),
      transparent: true, depthTest: true, depthWrite: true, blending: THREE.NormalBlending
    });
  }

function mareBag(step){
  return { step, q: step * 0.34, seen: new Set(), pos: [], edge: [], scale: [] };
}
function mareKeep(bag, x, y, z, rim, scale){
  const k = Math.round(x / bag.q) + ',' + Math.round(y / bag.q) + ',' + Math.round(z / bag.q);
  if(bag.seen.has(k)) return;
  bag.seen.add(k);
  bag.pos.push(x, y, z);
  bag.edge.push(rim ? 1 : 0);
  bag.scale.push(scale == null ? 1 : scale);
}
function mareDist(a, b){ return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); }
function mareLerp(a, b, t){ return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
function mareLine(bag, a, b, rim, step, scale){
  const n = Math.max(2, Math.round(mareDist(a, b) / (step || bag.step)));
  for(let i = 0; i <= n; i++){
    const p = mareLerp(a, b, i / n);
    mareKeep(bag, p[0], p[1], p[2], rim || i === 0 || i === n, scale);
  }
}
function mareBary(bag, A, B, C){
  const n = Math.max(1, Math.round(Math.max(mareDist(A, B), mareDist(A, C), mareDist(B, C)) / bag.step));
  for(let i = 1; i < n; i++){
    for(let j = 1; j < n - i; j++){
      const u = i / n, v = j / n, w = 1 - u - v;
      mareKeep(bag, A[0] * w + B[0] * u + C[0] * v, A[1] * w + B[1] * u + C[1] * v, A[2] * w + B[2] * u + C[2] * v, false);
    }
  }
  mareLine(bag, A, B, true, bag.step * 0.5);
  mareLine(bag, B, C, true, bag.step * 0.5);
  mareLine(bag, C, A, true, bag.step * 0.5);
}
function mareTrisOf(THREE, mesh, toRoot){
  const pos = mesh.geometry.attributes.position;
  const index = mesh.geometry.index;
  const n = index ? index.count : pos.count;
  const v = new THREE.Vector3();
  const at = i => {
    const k = index ? index.getX(i) : i;
    v.fromBufferAttribute(pos, k).applyMatrix4(toRoot);
    return [v.x, v.y, v.z];
  };
  const tris = [];
  for(let i = 0; i < n; i += 3) tris.push([at(i), at(i + 1), at(i + 2)]);
  return tris;
}
function mareSailCorners(tris){
  let head = tris[0][0], foot = tris[0][0];
  tris.forEach(t => t.forEach(p => { if(p[1] > head[1]) head = p; if(p[1] < foot[1]) foot = p; }));
  const ab = [foot[0] - head[0], foot[1] - head[1], foot[2] - head[2]];
  const ab2 = ab[0] * ab[0] + ab[1] * ab[1] + ab[2] * ab[2] || 1;
  let clew = tris[0][0], best = -1;
  tris.forEach(t => t.forEach(p => {
    const u = ((p[0] - head[0]) * ab[0] + (p[1] - head[1]) * ab[1] + (p[2] - head[2]) * ab[2]) / ab2;
    const d = Math.hypot(p[0] - head[0] - ab[0] * u, p[1] - head[1] - ab[1] * u, p[2] - head[2] - ab[2] * u);
    if(d > best){ best = d; clew = p; }
  }));
  return [head, foot, clew];
}
function mareSections(bag, tris){
  let min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  tris.forEach(t => t.forEach(p => { for(let a = 0; a < 3; a++){ if(p[a] < min[a]) min[a] = p[a]; if(p[a] > max[a]) max[a] = p[a]; } }));
  const ext = [max[0] - min[0], max[1] - min[1], max[2] - min[2]];
  const axis = ext[2] >= ext[0] && ext[2] >= ext[1] ? 2 : (ext[0] >= ext[1] ? 0 : 1);
  if(axis !== 2){ mareFlat(bag, tris); return; }
  const step = bag.step;
  const yStart = Math.ceil(min[1] / step) * step;
  for(let s = min[axis]; s <= max[axis] + 1e-4; s += step){
    const segs = [];
    for(const tri of tris){
      const hits = [];
      for(let e = 0; e < 3; e++){
        const p = tri[e], q = tri[(e + 1) % 3];
        const d0 = p[axis] - s, d1 = q[axis] - s;
        if(Math.abs(d0 - d1) < 1e-8 || d0 * d1 > 1e-5) continue;
        const t = d0 / (d0 - d1);
        if(t < -1e-3 || t > 1 + 1e-3) continue;
        hits.push(mareLerp(p, q, t));
      }
      if(hits.length >= 2) segs.push([hits[0], hits[1]]);
    }
    let top = -Infinity, topLo = 0, topHi = 0;
    for(let y = yStart; y <= max[1] + 1e-4; y += step){
      const xs = [];
      for(const [p, q] of segs){
        if(Math.abs(p[1] - q[1]) < 1e-5){
          if(Math.abs(p[1] - y) <= step * 0.35){ xs.push(p[0], q[0]); }
          continue;
        }
        if((p[1] - y) * (q[1] - y) > 1e-5) continue;
        const t = (y - p[1]) / (q[1] - p[1]);
        if(t < -0.02 || t > 1.02) continue;
        xs.push(p[0] + (q[0] - p[0]) * t);
      }
      if(!xs.length) continue;
      xs.sort((a, b) => a - b);
      const lo = xs[0], hi = xs[xs.length - 1];
      mareKeep(bag, lo, y, s, true);
      if(hi - lo > step * 0.75) mareKeep(bag, hi, y, s, true);
      if(y >= top){ top = y; topLo = lo; topHi = hi; }
    }
    if(top > -Infinity && topHi - topLo > step * 1.4){
      for(let x = Math.ceil(topLo / step) * step; x <= topHi + 1e-4; x += step) mareKeep(bag, x, top, s, false);
    }
  }
}
function mareFlat(bag, tris){
  let min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  tris.forEach(t => t.forEach(p => { for(let a = 0; a < 3; a++){ if(p[a] < min[a]) min[a] = p[a]; if(p[a] > max[a]) max[a] = p[a]; } }));
  const ext = [0, 1, 2].map(a => max[a] - min[a]);
  const thin = ext[1] <= ext[0] && ext[1] <= ext[2] ? 1 : (ext[0] <= ext[2] ? 0 : 2);
  const A = thin === 0 ? 1 : 0, B = thin === 2 ? 1 : 2;
  const step = bag.step;
  const cells = new Map();
  tris.forEach(tri => {
    const pa = tri[0], pb = tri[1], pc = tri[2];
    const aA = pa[A], aB = pa[B], bA = pb[A], bB = pb[B], cA = pc[A], cB = pc[B];
    const denom = (bA - aA) * (cB - aB) - (cA - aA) * (bB - aB);
    if(Math.abs(denom) < 1e-10) return;
    const minA = Math.min(aA, bA, cA), maxA = Math.max(aA, bA, cA);
    const minB = Math.min(aB, bB, cB), maxB = Math.max(aB, bB, cB);
    for(let i = Math.ceil(minA / step - 1e-6); i <= Math.floor(maxA / step + 1e-6); i++){
      for(let j = Math.ceil(minB / step - 1e-6); j <= Math.floor(maxB / step + 1e-6); j++){
        const pA = i * step, pB = j * step;
        const u = ((pA - aA) * (cB - aB) - (cA - aA) * (pB - aB)) / denom;
        const v = ((bA - aA) * (pB - aB) - (pA - aA) * (bB - aB)) / denom;
        if(u < -1e-3 || v < -1e-3 || u + v > 1 + 1e-3) continue;
        const w = 1 - u - v;
        const p = [0, 0, 0];
        for(let a = 0; a < 3; a++) p[a] = pa[a] * w + pb[a] * u + pc[a] * v;
        const key = i + ',' + j;
        const cur = cells.get(key);
        if(!cur || p[thin] > cur[thin]) cells.set(key, p);
      }
    }
  });
  cells.forEach(p => mareKeep(bag, p[0], p[1], p[2], false));
}
function mareWindow(type, x, y, z){
  if(type !== 'catamarano') return false;
  const side = Math.abs(x) > 2.55 && Math.abs(x) < 3.6 && y > 2.2 && y < 3.45 && ((z > -3.8 && z < -1.65) || (z > -1.05 && z < 1.05) || (z > 1.65 && z < 4.05));
  const nose = z < -4.05 && z > -5.2 && y > 2.05 && y < 3.3 && Math.abs(x) < 2.4;
  return side || nose;
}
function mareCatamaran(bag){
  const step = bag.step;
  const yDeck = 1.4, halfL = 6;
  const aMax = 0.6, bMax = 0.7;
  const circ = Math.PI * (3 * (aMax + bMax) - Math.sqrt((3 * aMax + bMax) * (aMax + 3 * bMax)));
  const around = Math.max(8, Math.round(circ / step));
  const taper = u => {
    if(u < 0.2) return Math.sin((u / 0.2) * Math.PI / 2);
    if(u > 0.9) return 0.78 + 0.22 * Math.sin(((1 - u) / 0.1) * Math.PI / 2);
    return 1;
  };
  [-2.5, 2.5].forEach(cx => {
    for(let z = -halfL; z <= halfL + 1e-6; z += step){
      const u = (z + halfL) / (halfL * 2);
      const k = taper(u);
      const a = aMax * k, b = bMax * Math.pow(k, 0.85);
      if(a < 0.04){ mareKeep(bag, cx, bMax, z, true); continue; }
      for(let i = 0; i < around; i++){
        const th = (i / around) * Math.PI * 2;
        mareKeep(bag, cx + a * Math.cos(th), bMax + b * Math.sin(th), z, true);
      }
    }
  });
  for(let z = -3; z <= 3 + 1e-6; z += step){
    for(let x = -3; x <= 3 + 1e-6; x += step) mareKeep(bag, x, yDeck, z, Math.abs(Math.abs(x) - 3) < step * 0.6 || Math.abs(Math.abs(z) - 3) < step * 0.6);
  }
  const y0 = 1.4, y1 = 2.6, x0 = -2, x1 = 2, z0 = -1.5, z1 = 3.5, zTop = -0.7;
  const slopeZ = y => z0 + (zTop - z0) * ((y - y0) / (y1 - y0));
  for(let y = y0; y <= y1 + 1e-6; y += step){
    const zf = slopeZ(y);
    for(let z = zf; z <= z1 + 1e-6; z += step){
      mareKeep(bag, x0, y, z, true);
      mareKeep(bag, x1, y, z, true);
    }
  }
  for(let z = zTop; z <= z1 + 1e-6; z += step){
    for(let x = x0; x <= x1 + 1e-6; x += step) mareKeep(bag, x, y1, z, false);
  }
  for(let x = x0; x <= x1 + 1e-6; x += step){
    for(let y = y0; y <= y1 + 1e-6; y += step) mareKeep(bag, x, y, z1, true);
  }
  const onFront = (x, y) => [x, y, slopeZ(y)];
  [[-1.55, -0.25], [0.25, 1.55]].forEach(([a, b]) => {
    const yb = 1.75, yt = 2.4;
    mareLine(bag, onFront(a, yb), onFront(b, yb), true);
    mareLine(bag, onFront(b, yb), onFront(b, yt), true);
    mareLine(bag, onFront(b, yt), onFront(a, yt), true);
    mareLine(bag, onFront(a, yt), onFront(a, yb), true);
  });
  const foot = [0, yDeck + 1, z0];
  const top = [0, yDeck + 15, z0];
  const clew = [0, yDeck + 1, z0 + 6];
  mareLine(bag, [0, yDeck, z0], top, true, 0.5);
  mareBary(bag, foot, top, clew);
  mareLine(bag, top, [0, 1.1, -6], true, 0.7);
  mareLine(bag, top, [0, yDeck, 6], true, 0.7);
  mareLine(bag, top, [-3, yDeck, z0], true, 0.7);
  mareLine(bag, top, [3, yDeck, z0], true, 0.7);
}
function marePoly(bag, pts, step, scale){
  for(let i = 1; i < pts.length; i++) mareLine(bag, pts[i - 1], pts[i], true, step, scale);
}
function mareMotore(bag){
  const L0 = 7.5, B = 2.4, half = B / 2, L = L0 * 1.25;
  const row = 0.22, edge = 0.16, line = 1.22, fill = 0.86, seatSc = 0.96;
  bag.q = 0.07;
  const sMid = (L - 0.6) / 2;
  const world = (x, y, s) => [x, y, sMid - s];
  const put = (x, y, s, scale) => {
    const p = world(x, y, s);
    mareKeep(bag, p[0], p[1], p[2], scale > 1.2, scale);
  };
  const poly = (pts, step, scale) => marePoly(bag, pts.map(p => world(p[0], p[1], p[2])), step, scale);
  const aftEnd = 0.42 * L0;
  const beam = x => {
    const s = Math.min(L, Math.max(0, x));
    if(s >= L) return 0;
    if(s > aftEnd){
      const t = (s - aftEnd) / (L - aftEnd);
      return half * Math.pow(Math.max(0, 1 - t), 1.35);
    }
    const t = s / aftEnd;
    return half * (0.9 + 0.1 * Math.sin(t * Math.PI / 2));
  };
  const sheerY = x => {
    const u = Math.min(1, Math.max(0, x / L));
    return 1 + 0.68 * Math.pow(u, 1.55);
  };
  const keelDepth = x => {
    const u = Math.min(1, Math.max(0, x / L));
    if(u <= 0.72) return 0.45 + 0.45 * Math.sin((u / 0.72) * Math.PI / 2);
    return 0.9 * Math.cos(((u - 0.72) / 0.28) * Math.PI / 2);
  };
  const section = x => {
    const s = Math.min(L, Math.max(0, x));
    const b = beam(s);
    const sheer = sheerY(s);
    const depth = keelDepth(s);
    const keel = sheer - depth / 0.45;
    return { b, sheer, keel, chine: keel + depth };
  };
  const halfAt = (p, y) => {
    if(y >= p.sheer || y <= p.keel) return 0;
    if(y >= p.chine) return p.b;
    return p.b * (y - p.keel) / Math.max(0.001, p.chine - p.keel);
  };
  for(let s = 0; s <= L + 1e-6; s += edge){
    const p = section(Math.min(L, s));
    put(-p.b, p.sheer, s, line);
    put(p.b, p.sheer, s, line);
    put(0, p.keel, s, line);
    if(p.b > 0.05){
      put(-p.b, p.chine, s, line);
      put(p.b, p.chine, s, line);
    }
  }
  for(let s = 0; s <= L + 1e-6; s += row){
    const p = section(Math.min(L, s));
    const topH = p.sheer - p.chine;
    const nTop = Math.max(1, Math.round(topH / row));
    for(let i = 1; i < nTop; i++){
      const y = p.chine + topH * (i / nTop);
      put(-p.b, y, s, fill);
      put(p.b, y, s, fill);
    }
    const bot = Math.hypot(p.b, p.chine - p.keel);
    const nBot = Math.max(1, Math.round(bot / row));
    for(let i = 1; i < nBot; i++){
      const f = i / nBot;
      const y = p.chine + (p.keel - p.chine) * f;
      const x = p.b * (1 - f);
      put(-x, y, s, fill);
      put(x, y, s, fill);
    }
  }
  const stern = section(0);
  const transom = [[-stern.b + 0.18, stern.sheer, 0], [stern.b - 0.18, stern.sheer, 0], [stern.b, stern.sheer - 0.14, 0], [stern.b, stern.chine, 0], [0, stern.keel, 0], [-stern.b, stern.chine, 0], [-stern.b, stern.sheer - 0.14, 0], [-stern.b + 0.18, stern.sheer, 0]];
  poly(transom, edge, line);
  const yP = (stern.keel + stern.chine) * 0.5;
  const plat = [];
  for(let i = 0; i <= 14; i++){
    const a = Math.PI * (1 - i / 14);
    plat.push([Math.cos(a) * stern.b * 0.92, yP, -Math.sin(a) * 0.36]);
  }
  poly(plat, edge, line);
  poly([[-stern.b, stern.chine, 0], [-stern.b * 0.92, yP, 0]], edge, line);
  poly([[stern.b, stern.chine, 0], [stern.b * 0.92, yP, 0]], edge, line);
  for(let s = 0.7 * L0; s < L - 0.35; s += 0.28){
    const p = section(s);
    const inner = p.b - 0.16;
    if(inner < 0.12) continue;
    for(let x = -inner; x <= inner + 1e-6; x += 0.28) put(x, p.sheer - 0.06, s, fill);
  }
  const yGlass = 0.46, rake = Math.tan(32 * Math.PI / 180), nG = 12;
  const glassBase = [], glassTop = [];
  for(let i = 0; i <= nG; i++){
    const u = (i / nG) * 2 - 1;
    const s = 0.6 * L0 - Math.pow(Math.abs(u), 1.35) * 0.42;
    const x = u * beam(0.6 * L0) * 0.8;
    const y0 = sheerY(s) + 0.06;
    const h = yGlass * (1 - 0.16 * u * u);
    glassBase.push([x, y0, s]);
    glassTop.push([x, y0 + h, s - h * rake]);
  }
  poly(glassBase, edge, line);
  poly(glassTop, edge, line);
  poly([glassBase[0], glassTop[0]], edge, line);
  poly([glassBase[nG], glassTop[nG]], edge, line);
  [0.4, 0.72].forEach(f => {
    const band = [];
    for(let i = 0; i <= nG; i += 2){
      const a = glassBase[i], b = glassTop[i];
      band.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]);
    }
    poly(band, 0.24, fill);
  });
  const yPan = sheerY(0.46 * L0) - 0.02;
  const seat = cx => {
    const s0 = 0.46 * L0 - 0.2, s1 = 0.46 * L0 + 0.22;
    const cush = [];
    for(let i = 0; i <= 10; i++){
      const a = (i / 10) * Math.PI * 2;
      cush.push([cx + Math.cos(a) * 0.24, yPan, (s0 + s1) / 2 + Math.sin(a) * 0.2]);
    }
    poly(cush.concat([cush[0]]), edge, seatSc);
    for(let s = s0 + 0.14; s < s1 - 0.04; s += 0.16){
      put(cx - 0.1, yPan, s, seatSc);
      put(cx + 0.1, yPan, s, seatSc);
    }
    const back = [[cx - 0.24, yPan, s0]];
    for(let i = 0; i <= 8; i++){
      const t = i / 8;
      const arch = Math.sin(t * Math.PI);
      back.push([cx - 0.24 + t * 0.48, yPan + 0.16 + arch * 0.56, s0 - 0.02 - arch * 0.1]);
    }
    back.push([cx + 0.24, yPan, s0]);
    poly(back, edge, seatSc);
    for(let i = 1; i <= 7; i += 2){
      const t = i / 8;
      const arch = Math.sin(t * Math.PI);
      put(cx - 0.24 + t * 0.48, yPan + 0.22 + arch * 0.28, s0 - arch * 0.05, seatSc);
    }
  };
  seat(-0.48);
  seat(0.48);
  const dash = [];
  for(let i = 0; i <= 8; i++){
    const t = i / 8;
    const arch = Math.sin(t * Math.PI);
    dash.push([0.18 + t * 0.58, yPan + 0.14, 0.56 * L0 + arch * 0.08]);
  }
  poly(dash, edge, seatSc);
  poly([[0.18, yPan + 0.08, 0.54 * L0], [0.76, yPan + 0.08, 0.54 * L0]], edge, seatSc);
  for(let i = 0; i < 10; i++){
    const a = (i / 10) * Math.PI * 2;
    put(0.48 + Math.cos(a) * 0.15, yPan + 0.32 + Math.sin(a) * 0.15, 0.55 * L0, seatSc);
  }
  const yC = sheerY(0.16 * L0) - 0.18, yBk = yC + 0.34;
  const cush = [], loungeBack = [];
  const sFwd = 0.34 * L0, sAft = 0.07 * L0;
  for(let i = 0; i <= 22; i++){
    const t = i / 22;
    let s, xIn;
    if(t < 0.3){
      const k = t / 0.3;
      s = sFwd - k * (sFwd - sAft);
      xIn = -(beam(s) - 0.38);
    }else if(t > 0.7){
      const k = (t - 0.7) / 0.3;
      s = sAft + k * (sFwd - sAft);
      xIn = beam(s) - 0.38;
    }else{
      const k = (t - 0.3) / 0.4;
      const ang = Math.PI * (1 - k);
      const hw = beam(sAft) - 0.3;
      xIn = Math.cos(ang) * hw;
      s = sAft - Math.sin(ang) * 0.28;
    }
    cush.push([xIn, yC, s]);
    loungeBack.push([xIn * 1.08, yBk, s - 0.05]);
  }
  poly(cush, edge, seatSc);
  poly(loungeBack, edge, seatSc);
}
function mareStyle(THREE, root){
  if(root.userData.mareCloud) return;
  root.userData.mareCloud = true;
  root.updateMatrixWorld(true);
  const step = PRE.type === 'barca_motore' ? 0.25 : 0.5;
  const bag = mareBag(step);
  if(PRE.type === 'catamarano'){
    mareCatamaran(bag);
  }else if(PRE.type === 'barca_motore'){
    mareMotore(bag);
  }else{
    const rootInv = new THREE.Matrix4().copy(root.matrixWorld).invert();
    const toRoot = new THREE.Matrix4();
    root.traverse(mesh => {
      if(!mesh.isMesh) return;
      mesh.visible = false;
      toRoot.multiplyMatrices(rootInv, mesh.matrixWorld);
      const tris = mareTrisOf(THREE, mesh, toRoot);
      if(!tris.length) return;
      let min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
      tris.forEach(t => t.forEach(p => { for(let a = 0; a < 3; a++){ if(p[a] < min[a]) min[a] = p[a]; if(p[a] > max[a]) max[a] = p[a]; } }));
      const ext = [max[0] - min[0], max[1] - min[1], max[2] - min[2]];
      const order = [0, 1, 2].sort((a, b) => ext[b] - ext[a]);
      const sail = /sail/i.test(mesh.name || '') || (order[0] === 1 && ext[order[2]] < ext[order[1]] * 0.35 && ext[order[0]] > step * 4);
      if(sail){
        const [h, f, c] = mareSailCorners(tris);
        mareBary(bag, h, f, c);
      }else if(ext[order[1]] < step * 1.2){
        const L = order[0];
        const c = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2];
        const a = c.slice(), b = c.slice();
        a[L] = min[L]; b[L] = max[L];
        mareLine(bag, a, b, true);
      }else if(ext[1] < step * 1.45){
        mareFlat(bag, tris);
      }else{
        mareSections(bag, tris);
      }
    });
  }
  const pos = bag.pos, edge = bag.edge;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('aEdge', new THREE.Float32BufferAttribute(edge, 1));
  geo.setAttribute('aScale', new THREE.Float32BufferAttribute(bag.scale, 1));
  const mat = marePointMaterial(THREE);
  const pts = new THREE.Points(geo, mat);
  pts.name = 'Mare_Dots';
  pts.frustumCulled = false;
  root.add(pts);
  PRE.dotMat = mat;
  PRE.dotStep = step;
  const box = new THREE.Box3().setFromObject(pts);
  const size = box.getSize(new THREE.Vector3());
  PRE.dotSpan = Math.max(size.x, size.y, size.z);
}
function mareSit(THREE, group){
  group.scale.setScalar(1);
  group.position.set(0, 0, 0);
  group.updateMatrixWorld(true);
  let box = new THREE.Box3().setFromObject(group);
  const size = box.getSize(new THREE.Vector3());
  group.scale.setScalar(3.6 / Math.max(size.x, size.y, size.z, 0.001));
  group.updateMatrixWorld(true);
  box = new THREE.Box3().setFromObject(group);
  const center = box.getCenter(new THREE.Vector3());
  group.position.set(-center.x, -box.min.y - 0.75, -center.z);
  return group;
}
function mareAdd(THREE, parent, geo, x, y, z, accent){
  const mesh = new THREE.Mesh(geo);
  mesh.position.set(x, y, z);
  mesh.userData.accent = !!accent;
  parent.add(mesh);
  return mesh;
}
function mareHull(THREE, profile){
  const geo = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 12);
  geo.rotateX(Math.PI / 2);
  return geo;
}
function mareSail(THREE, w, h){
  const shape = new THREE.Shape();
  shape.moveTo(0, 0); shape.lineTo(0, h); shape.lineTo(w, h * 0.12); shape.closePath();
  return new THREE.ShapeGeometry(shape);
}
function mareBuild(THREE, type){
  const g = new THREE.Group();
  if(type === 'barca_motore'){
    const tube = new THREE.CatmullRomCurve3([
      [-0.85,0.28,1.15],[-1.15,0.3,0.2],[-1.05,0.32,-1.15],[0,0.38,-1.7],[1.05,0.32,-1.15],[1.15,0.3,0.2],[0.85,0.28,1.15]
    ].map(p => new THREE.Vector3(...p)));
    mareAdd(THREE, g, new THREE.TubeGeometry(tube, 28, 0.26, 8, false), 0, 0, 0, true);
    mareAdd(THREE, g, new THREE.BoxGeometry(1.7, 0.08, 2.2), 0, 0.2, 0);
    mareAdd(THREE, g, new THREE.BoxGeometry(0.62, 0.42, 0.42), 0, 0.48, 0.15);
    mareAdd(THREE, g, new THREE.BoxGeometry(0.5, 0.28, 0.06), 0, 0.72, -0.02);
    mareAdd(THREE, g, new THREE.BoxGeometry(0.26, 0.62, 0.32), 0, 0.28, 1.2, true);
    const prop = mareAdd(THREE, g, new THREE.CylinderGeometry(0.12, 0.12, 0.06, 10), 0, 0.02, 1.4, true);
    prop.rotation.x = Math.PI / 2;
  }else if(type === 'barca_vela'){
    mareAdd(THREE, g, mareHull(THREE, [[0.02,-1.7],[0.22,-1.15],[0.48,-0.2],[0.55,0.55],[0.32,1.25],[0.04,1.65]]), 0, 0.15, 0);
    mareAdd(THREE, g, new THREE.CylinderGeometry(0.035, 0.045, 2.5, 8), 0, 1.55, -0.15);
    const main = mareAdd(THREE, g, mareSail(THREE, 1.15, 1.7), 0, 0.55, -0.12);
    main.rotation.y = Math.PI / 2;
    const jib = mareAdd(THREE, g, mareSail(THREE, 0.75, 1.2), 0, 0.85, -0.85);
    jib.rotation.y = -Math.PI / 2;
  }else if(type === 'catamarano'){
    [-0.85, 0.85].forEach(x => mareAdd(THREE, g, mareHull(THREE, [[0.02,-1.55],[0.16,-0.8],[0.22,0.2],[0.16,1.05],[0.03,1.45]]), x, 0.1, 0));
    mareAdd(THREE, g, new THREE.BoxGeometry(1.9, 0.08, 1.7), 0, 0.55, -0.05);
    mareAdd(THREE, g, new THREE.BoxGeometry(0.7, 0.28, 0.55), 0, 0.75, 0.15);
    mareAdd(THREE, g, new THREE.CylinderGeometry(0.03, 0.04, 2.3, 8), 0, 1.85, -0.2);
    const sail = mareAdd(THREE, g, mareSail(THREE, 0.9, 1.4), 0, 0.95, -0.18);
    sail.rotation.y = Math.PI / 2;
  }else{
    mareAdd(THREE, g, mareHull(THREE, [[0.02,-2.2],[0.28,-1.5],[0.48,-0.4],[0.5,0.7],[0.34,1.5],[0.08,2.15]]), 0, 0.2, 0);
    mareAdd(THREE, g, new THREE.BoxGeometry(0.72, 0.32, 1.35), 0, 0.62, 0.15);
    mareAdd(THREE, g, new THREE.BoxGeometry(0.62, 0.28, 0.7), 0, 0.92, -0.15);
    mareAdd(THREE, g, new THREE.BoxGeometry(0.5, 0.22, 0.4), 0, 1.16, -0.55, true);
    mareAdd(THREE, g, new THREE.TorusGeometry(0.16, 0.02, 6, 10), 0, 1.42, -0.55, true);
  }
  return g;
}

  function b64ToBuf(b64) { const bin = atob(b64), len = bin.length, bytes = new Uint8Array(len); for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i); return bytes.buffer; }
  async function mareObject(THREE, GLTFLoader, type) {
    if (type === 'catamarano' || type === 'barca_motore') { const g = new THREE.Group(); g.name = type === 'catamarano' ? 'Catamarano' : 'Motore'; return g; }
    const b64 = window.SDT_BOAT_GLB && window.SDT_BOAT_GLB[type];
    if (b64 && GLTFLoader) {
      try {
        const gltf = await new Promise((res, rej) => new GLTFLoader().parse(b64ToBuf(b64), '', res, rej));
        gltf.scene.traverse(o => { if (o.isMesh) o.visible = false; });
        return gltf.scene;
      } catch (e) {}
    }
    const built = mareSit(THREE, mareBuild(THREE, type));
    built.traverse(o => { if (o.isMesh) o.visible = false; });
    return built;
  }
  function mareBind(root, type) {
    root.rotation.y = 0;
    PRE.parts = (MARE_ANIM[type] || []).map(spec => {
      const obj = root.getObjectByName(spec.name); if (!obj) return null;
      return { ...spec, obj, angle: 0, base: { x: obj.rotation.x, y: obj.rotation.y, z: obj.rotation.z } };
    }).filter(Boolean);
  }
  function mareFrame(THREE) {
    const box = new THREE.Box3().setFromObject(PRE.model), size = box.getSize(new THREE.Vector3()), center = box.getCenter(new THREE.Vector3());
    PRE.target = center;
    const view = PRE.view, w = view && view.clientWidth ? view.clientWidth : 540, h = view && view.clientHeight ? view.clientHeight : 215, aspect = w / Math.max(h, 1);
    PRE.camera.aspect = aspect; PRE.camera.updateProjectionMatrix();
    PRE.theta = 2.2; PRE.phi = (90 - (PRE.type === 'barca_motore' ? 24 : 25)) * Math.PI / 180;
    const dots = PRE.model.getObjectByName('Mare_Dots'), attr = dots && dots.geometry.attributes.position;
    if (attr) { const pbox = new THREE.Box3().setFromObject(dots); center.copy(pbox.getCenter(new THREE.Vector3())); PRE.target = center; }
    PRE.radius = Math.max(size.x, size.y, size.z, 1) * 4; mareCam();
    if (PRE.type === 'barca_motore' && attr) {
      const vFov = PRE.camera.fov * Math.PI / 180, hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
      PRE.boatCenter = center.clone(); PRE.radius = Math.max(size.x, size.y, size.z) / (2 * Math.tan(hFov / 2) * 0.82); mareHold();
    } else if (attr) {
      const span = () => {
        dots.updateWorldMatrix(true, false); const wp = new THREE.Vector3(); let minX = 9, maxX = -9, minY = 9, maxY = -9;
        for (let i = 0; i < attr.count; i++) { wp.fromBufferAttribute(attr, i).applyMatrix4(dots.matrixWorld).project(PRE.camera); if (wp.x < minX) minX = wp.x; if (wp.x > maxX) maxX = wp.x; if (wp.y < minY) minY = wp.y; if (wp.y > maxY) maxY = wp.y; }
        return { minX, maxX, minY, maxY };
      };
      let s = span(), mul = Math.max((s.maxX - s.minX) / 1.56, (s.maxY - s.minY) / 1.76, 0.15);
      PRE.radius *= mul; mareCam(); s = span();
      mul = Math.max((s.maxX - s.minX) / 1.56, (s.maxY - s.minY) / 1.76, 0.15);
      if (Math.abs(mul - 1) > 0.02) { PRE.radius *= mul; mareCam(); s = span(); }
      const midX = (s.minX + s.maxX) / 2, midY = (s.minY + s.maxY) / 2, dist = PRE.camera.position.distanceTo(PRE.target);
      const vFov = PRE.camera.fov * Math.PI / 180, hFov = 2 * Math.atan(Math.tan(vFov / 2) * PRE.camera.aspect);
      const up = new THREE.Vector3(0, 1, 0).applyQuaternion(PRE.camera.quaternion), right = new THREE.Vector3(1, 0, 0).applyQuaternion(PRE.camera.quaternion);
      PRE.target.addScaledVector(right, midX * dist * Math.tan(hFov / 2)); PRE.target.addScaledVector(up, midY * dist * Math.tan(vFov / 2));
    }
    PRE.home = { theta: PRE.theta, phi: PRE.phi, radius: PRE.radius };
    PRE.camera.near = Math.max(0.05, Math.max(size.x, size.y, size.z) / 80); PRE.camera.far = Math.max(200, PRE.radius * 8); PRE.camera.updateProjectionMatrix();
  }
  function mareHold() {
    if (PRE.type !== 'barca_motore' || !PRE.model || !PRE.camera) { mareCam(); return; }
    const dots = PRE.model.getObjectByName('Mare_Dots'), attr = dots && dots.geometry.attributes.position; if (!attr) { mareCam(); return; }
    if (PRE.boatCenter) PRE.target.copy(PRE.boatCenter); PRE.model.updateWorldMatrix(true, true);
    const wp = PRE._hold || (PRE._hold = new PRE.THREE.Vector3()), right = PRE._right || (PRE._right = new PRE.THREE.Vector3()), up = PRE._up || (PRE._up = new PRE.THREE.Vector3());
    const measure = () => {
      mareCam(); let minX = 9, maxX = -9, minY = 9, maxY = -9;
      for (let i = 0; i < attr.count; i++) { wp.fromBufferAttribute(attr, i).applyMatrix4(dots.matrixWorld).project(PRE.camera); if (wp.x < minX) minX = wp.x; if (wp.x > maxX) maxX = wp.x; if (wp.y < minY) minY = wp.y; if (wp.y > maxY) maxY = wp.y; }
      return { minX, maxX, minY, maxY };
    };
    let s = measure(), m = Math.max((s.maxX - s.minX) / 1.60, (s.maxY - s.minY) / 1.68, 0.05);
    if (Math.abs(m - 1) > 0.02) { PRE.radius *= m; s = measure(); }
    const dist = PRE.camera.position.distanceTo(PRE.target), vFov = PRE.camera.fov * Math.PI / 180, hFov = 2 * Math.atan(Math.tan(vFov / 2) * PRE.camera.aspect);
    right.set(1, 0, 0).applyQuaternion(PRE.camera.quaternion); up.set(0, 1, 0).applyQuaternion(PRE.camera.quaternion);
    PRE.target.addScaledVector(right, ((s.minX + s.maxX) / 2) * dist * Math.tan(hFov / 2)); PRE.target.addScaledVector(up, ((s.minY + s.maxY) / 2) * dist * Math.tan(vFov / 2)); mareCam();
  }
  function mareCam() {
    const camera = PRE.camera, radius = PRE.radius, theta = PRE.theta, phi = PRE.phi, tgt = PRE.target || { x: 0, y: 0, z: 0 };
    camera.position.set(tgt.x + radius * Math.sin(phi) * Math.sin(theta), tgt.y + radius * Math.cos(phi), tgt.z + radius * Math.sin(phi) * Math.cos(theta));
    camera.lookAt(tgt.x, tgt.y, tgt.z); mareDotsSync();
  }
  function mareDotsSync() {
    const mat = PRE.dotMat; if (!mat || !PRE.camera || !PRE.view) return;
    const tgt = PRE.target || PRE.camera.position, dist = PRE.camera.position.distanceTo(tgt), h = PRE.view.clientHeight || 215, vFov = PRE.camera.fov * Math.PI / 180;
    const pxPerM = (h * 0.5) / (Math.tan(vFov / 2) * Math.max(dist, 0.001)), dpr = PRE.renderer ? PRE.renderer.getPixelRatio() : 1, motore = PRE.type === 'barca_motore';
    mat.uniforms.uSize.value = (motore ? Math.max(4.0, Math.min(10.5, pxPerM * 0.125)) : 4.5) * dpr; mat.uniforms.uDpr.value = dpr;
    if (mat.uniforms.uSoft) mat.uniforms.uSoft.value = motore ? 0.25 : 0.9; if (mat.uniforms.uFarShade) mat.uniforms.uFarShade.value = motore ? 0.42 : 0.40;
    const dots = PRE.model && PRE.model.getObjectByName('Mare_Dots');
    if (dots && PRE.THREE) {
      const r = Math.max(PRE.dotSpan || 4, 1) * 0.55;
      mat.uniforms.uNear.value = Math.max(0.1, dist - r);
      mat.uniforms.uFar.value = dist + r;
    }
  }
  function mareFit() {
    if (!PRE.renderer || !PRE.view || !PRE.camera) return;
    const w = PRE.view.clientWidth, h = PRE.view.clientHeight; if (!w || !h) return;
    PRE.renderer.setSize(w, h, false); PRE.camera.aspect = w / h; PRE.camera.updateProjectionMatrix();
    if (PRE.type === 'barca_motore') mareHold(); else mareCam();
  }
  function mareLoop(now) {
    PRE.raf = requestAnimationFrame(mareLoop);
    if (!PRE.renderer || !PRE.view || !PRE.view.isConnected) return;
    const t = now || performance.now(), dt = Math.min(0.05, PRE.last ? (t - PRE.last) / 1000 : 0); PRE.last = t;
    if (PRE.spin && !PRE.drag && PRE.model) PRE.model.rotation.y += dt * 10 * Math.PI / 180;
    for (const part of PRE.parts) {
      const ax = part.axis;
      if (part.type === 'sway') { const deg = Math.sin((t / 1000) * part.speed * Math.PI * 2) * part.amplitude; part.obj.rotation[ax] = part.base[ax] + deg * Math.PI / 180; }
      else { part.angle += dt * part.speed; part.obj.rotation[ax] = part.base[ax] + part.angle * Math.PI / 180; }
    }
    if (PRE.telem && PRE.model) { const deg = ((PRE.model.rotation.y * 180 / Math.PI) % 360 + 360) % 360; PRE.telem.textContent = 'YAW ' + deg.toFixed(1).padStart(5, '0') + '\u00b0 / SPIN ' + (PRE.spin ? 'ON' : 'OFF'); }
    if (PRE.type === 'barca_motore') mareHold(); else mareCam();
    PRE.renderer.render(PRE.scene, PRE.camera);
  }
  function stopBoat3D() { PRE.token++; if (PRE.raf) { cancelAnimationFrame(PRE.raf); PRE.raf = 0; } PRE.view = null; PRE.telem = null; PRE.drag = null; }
  function boatStageHTML(type, t) {
    const hull = type || 'barca_vela';
    return '<div class="pp-viz pp-bt3d" data-bt3d data-hull="' + esc(hull) + '">' +
      '<div class="pp-bt3d-view" data-mare-view></div>' +
      '<div class="pp-bt3d-hud">' +
        '<button type="button" class="pp-bt3d-spin is-on" data-mare-hud="spin">' + esc(t('btHudSpin')) + '</button>' +
        '<span class="pp-bt3d-drag">' + esc(t('btHudDrag')) + '</span>' +
        '<span class="pp-bt3d-telem" data-mare-telem></span>' +
      '</div>' +
    '</div>';
  }
  async function mountBoat3D(stage, type) {
    if (!stage) { stopBoat3D(); return; }
    const hull = type || stage.dataset.hull || 'barca_vela'; stage.dataset.hull = hull;
    const view = stage.querySelector('[data-mare-view]'); if (!view) return;
    PRE.telem = stage.querySelector('[data-mare-telem]');
    const spinBtn = stage.querySelector('[data-mare-hud="spin"]');
    if (spinBtn) { spinBtn.classList.toggle('is-on', PRE.spin); spinBtn.onclick = () => { PRE.spin = !PRE.spin; spinBtn.classList.toggle('is-on', PRE.spin); }; }
    if (!mareWebGL() || !window.SDT_THREE || !window.SDT_THREE.THREE) { view.innerHTML = boatWire(hull); return; }
    const { THREE, GLTFLoader } = window.SDT_THREE, token = ++PRE.token; PRE.THREE = THREE;
    if (!PRE.renderer) {
      PRE.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      PRE.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      PRE.renderer.setClearColor(0xf0ede6, 1);
      PRE.scene = new THREE.Scene(); PRE.camera = new THREE.PerspectiveCamera(30, 1, 0.05, 800);
    }
    PRE.view = view;
    if (PRE.renderer.domElement.parentElement !== view) { view.textContent = ''; view.appendChild(PRE.renderer.domElement); }
    if (!view.dataset.dragWired) {
      view.dataset.dragWired = '1';
      view.addEventListener('pointerdown', e => { if (!PRE.renderer) return; PRE.drag = { x: e.clientX, y: e.clientY, theta: PRE.theta, phi: PRE.phi, id: e.pointerId }; view.setPointerCapture && view.setPointerCapture(e.pointerId); });
      view.addEventListener('pointermove', e => { if (!PRE.drag || e.pointerId !== PRE.drag.id) return; PRE.theta = PRE.drag.theta + (e.clientX - PRE.drag.x) * 0.01; PRE.phi = Math.min(1.45, Math.max(0.4, PRE.drag.phi + (e.clientY - PRE.drag.y) * 0.008)); });
      const endDrag = e => { if (PRE.drag && e.pointerId === PRE.drag.id) PRE.drag = null; };
      view.addEventListener('pointerup', endDrag); view.addEventListener('pointercancel', endDrag);
    }
    if (PRE.type !== hull || !PRE.model) {
      if (PRE.model) { PRE.scene.remove(PRE.model); PRE.model.traverse(o => { o.geometry && o.geometry.dispose && o.geometry.dispose(); if (o.isPoints && o.material) o.material.dispose(); }); }
      PRE.type = hull;
      const model = await mareObject(THREE, GLTFLoader, hull); if (token !== PRE.token) return;
      PRE.model = model; PRE.scene.add(model);
      model.traverse(obj => { if (obj.name === 'Mapping_Rig') obj.visible = false; });
      mareBind(model, hull); mareStyle(THREE, model); mareFrame(THREE);
    }
    mareFit(); if (!PRE.raf) { PRE.last = 0; mareLoop(); }
  }
  window.addEventListener('resize', () => { if (PRE.view && PRE.view.isConnected) mareFit(); });

  /* 4. CLICKABLE SARDINIA BOAT MAP */

/* Coastline from Natural Earth 10m land. Tavolara from OpenStreetMap.
   Projected once with d3-geo geoTransverseMercator (central meridian 9°E),
   fitted to Sardinia and the southern portion of Corsica. */
const MAP_LAND = "M505.5,354.9L511.3,360.9L512.9,362.9L513,366L510.5,371.1L509.8,374.1L509,380.7L507.4,385.3L502.5,394L498.5,404.7L496.1,408.7L491.1,410.3L487,412.4L484.6,416.4L480.5,425.1L478.1,428.7L472.3,433.3L469.9,437.4L467.5,443.5L467.5,448L468.4,460.7L469.3,463.8L474.3,479L476.8,483L480.2,484.5L482.6,486L487.7,493.6L492.7,497.1L491.9,501.7L483.8,524.6L482.2,534.2L484.7,542.3L486.4,541.3L488,540.3L488.9,540.2L489.7,542.3L488.9,544.8L487.3,545.8L485.6,545.9L484.8,546.4L483.1,550.4L482.3,554L481.5,557.6L483.2,561.1L481.6,561.1L481.6,562.6L483.2,563.6L484.1,564.6L484.9,565.1L484.9,566.7L482.5,570.7L480,576.9L479.3,584.5L478.5,591.6L479.3,595.6L480.2,602.7L480.3,607.3L480.3,610.3L477.8,615.4L477.8,619.5L477,621.5L476.2,623.6L474.6,627.1L474.6,631.2L476.4,644.4L475.6,652.5L469.9,672.3L474.1,677.4L472.5,687L466.8,702.8L464.3,716L463.5,720.6L464.4,725.2L466.1,727.7L472,731.7L472,733.7L465.3,736.3L459.5,743L456.2,751.6L457.9,758.7L456.3,761.7L456.3,763.3L458,764.8L459.6,766.8L458.8,769.3L456.3,775.5L456.4,778.5L453.9,781L449.7,783.1L446.3,785.7L445.5,791.8L443,790.8L442.2,789.7L442.2,788.2L443.8,785.7L439.6,783.2L436.2,782.7L432.9,783.7L429.6,785.8L427,785.8L426.2,783.2L424.5,781.7L419.4,779.2L413.5,772.6L411.9,771.6L410.2,770.1L404.3,764.5L402.6,763L400.1,762.5L396.7,761L394.2,759L392.5,757L390.9,759L387.5,757L383.3,756L374.9,755L369.9,757L366.6,761.1L364,765.2L363.2,767.2L356.5,765.2L350.6,760.1L341.4,749L338.9,750.5L337.2,749L335.5,746.4L333,744.9L329.7,743.9L327.1,744.4L327.1,745.4L330.5,746.4L330.5,749L328.8,751.5L330.5,752.5L332.2,753.5L333,755.1L335.5,755.6L341.4,754.5L343.1,756.1L343.1,758.6L342.2,759.6L333,769.8L330.5,773.8L328.8,779.4L328,786.5L328.8,792.1L329.7,797.7L331.4,802.8L333,804.3L334.7,805.8L334.7,808.3L331.4,814.4L328.8,825.1L330.5,825.1L328,826.6L327.2,826.1L325.5,825.1L323,828.6L299.4,853L297.7,853.5L295.2,854L294.3,855L291.8,859.1L290.1,860.1L286.7,859.6L284.2,857L278.3,851.9L278.3,858L275,852.4L269.9,847.3L263.2,844.3L258.1,843.8L253.1,845.8L246.3,850.3L243,855.9L243.8,862L240.4,864L238.7,862L240.4,856.4L238.7,854.9L234.5,854.8L230.3,853.8L230.3,851.8L234.6,846.7L234.6,839.1L231.3,834L226.2,835L224.6,819.3L221.3,806.1L219.6,806.1L217.9,808.1L212.1,805L208.7,804.5L209.6,803L212.1,798.4L208.8,795.8L203.7,798.9L203.7,797.9L202,795.8L201.2,790.7L199.6,787.2L197.1,785.6L194.5,787.6L192.9,784.6L193.8,777L192.9,773.4L191.3,770.9L188.8,769.8L187.1,770.3L187.9,773.4L186.2,772.4L185.4,770.8L184.6,768.8L184.6,765.8L183.8,762.7L182.9,761.7L181.3,761.7L179.6,760.7L178,756.1L178,753.5L178.8,751.5L190.6,737.9L192.4,732.3L188.2,725.7L189.1,721.1L180.8,715L179.1,709.4L180,706.4L184.2,701.8L185,699.3L185.9,694.7L185.9,692.2L182.6,684L181.8,683L181.8,682L183.5,678.5L190.2,670.4L193.6,665.3L197,655.2L199.5,649.6L197.9,647.6L200.4,643.6L199.6,637.5L197.2,625.3L196.4,611.6L195.6,608.5L195.6,606.5L196.5,603.4L195.7,595.8L196.6,593.8L199,594.8L201.5,596.4L208.9,608.1L212.3,612.2L217.2,614.2L223.9,612.7L212.3,608.6L209.8,606.6L209.8,601.5L213.2,596.4L216.5,591.4L219,587.8L217.4,587.8L216.5,589.9L215.7,591.9L214.9,592.9L213.2,593.9L215.7,590.9L218.2,586.3L219.9,580.7L220.8,576.7L221.6,567L220.8,563.5L219.2,559.4L214.2,553.3L207.6,549.2L200.2,548.7L194.3,553.2L196,554.7L196,553.2L197.6,552.7L198.5,553.2L200.1,553.2L197.6,554.7L195.9,557.8L194.2,565.4L192.6,562.8L194.3,559.8L192.6,557.2L190.2,555.2L186.9,551.6L186,551.6L185.2,551.1L184.4,548.6L184.4,546.5L185.2,544.5L186.1,542.5L186.1,540.4L184.5,529.3L184.5,526.2L187.9,519.6L187.9,516.1L184.6,511.5L181.3,513.5L180.5,512.5L183,510L186.3,507.5L187.1,507.5L193.8,507.5L197.9,506L199.6,505.5L202.1,504L204.6,500.5L206.3,495.9L207.1,491.3L205.5,487.3L202.2,479.1L200.6,473.5L199.9,457.8L204.1,443.6L204.1,435L200.9,427.9L196,422.8L190.2,418.7L188.6,421.2L183.6,416.6L182.8,411L185.4,395.3L184.6,389.7L182.2,381.6L179,374.4L175.7,371.4L171.6,368.8L170,362.7L168.4,355.6L166.9,348.5L162.8,343.4L157,343.8L145.5,350.8L140.6,348.2L143.1,342.7L145.6,338.1L139.8,336.6L136.5,340.1L134,345.6L133.1,352.7L130.7,348.7L129.9,343.6L128.3,335.9L128.4,334.4L132.5,331.9L135.8,329.4L138.3,324.9L139.2,317.8L140,317.8L140.8,316.3L141.7,314.3L140.1,313.7L136.8,313.2L136,312.7L134.3,311.1L131.1,306L129.5,304L127,302.9L144.6,262L146.3,257.5L146.3,251.9L144.8,247.3L140.7,245.7L137.4,243.2L138.3,238.1L140.8,232.5L143.3,229L144.9,229L145.7,232.6L147.3,233.1L149,233.1L150.6,235.2L150.6,237.7L149.7,241.2L148.9,245.3L149.6,248.9L160.2,262.1L167.5,266.8L192.8,270.5L205.1,274.1L210.8,274.7L214.9,274.2L233,266.7L237.1,262.6L241.2,258.1L242.8,253.5L258.4,246.5L264.1,246L267.4,246.5L270.7,248.5L283.8,238.4L287.9,233.9L296,220.2L298.5,217.6L298.5,216.6L298.5,216.1L296.9,215.6L304.2,212.6L306.7,211.6L308.3,209.5L310.8,203.9L312.4,202.9L314.8,201.4L318.9,197.9L322.2,193.3L325.4,185.7L329.5,183.6L345,181.6L348.3,180.6L354.8,174.5L356.4,176.5L359.6,171.9L361.3,166.9L361.2,154.7L362.9,149.6L366.9,147.1L371.8,145.5L376.7,143.5L376.7,146L378.3,147.5L379.9,148L382.4,147.5L384.8,151.1L384.9,161.7L387.3,163.8L386.5,162.2L385.7,160.7L386.5,158.7L387.3,155.6L388.9,155.6L389.7,159.7L389.7,160.7L388.9,161.7L388.9,163.7L392.2,163.2L393,162.7L394.6,161.7L395.4,163.2L399.5,165.7L400.3,158.6L403.6,160.1L411.8,168.2L411.7,165.7L414.2,167.2L415.8,167.7L417.5,168.2L419.9,168.2L419.9,169.7L418.3,170.7L418.3,171.8L417.5,172.8L416.7,174.3L419.1,175.3L420.8,177.3L422.4,179.9L424,182.4L423.2,184.4L423.2,187.5L424.1,194.6L427.3,188.5L428.1,185.9L430.6,184.4L429.7,182.9L429.7,181.8L428.9,180.8L427.3,179.8L430.5,178.3L433,178.3L436.2,179.3L439.5,179.8L440.3,179.2L441.1,177.2L442.8,177.2L444.4,179.7L442.8,182.3L445.2,183.8L446.9,185.3L447.7,185.8L449.3,184.3L450.9,184.3L450.9,185.3L451.8,185.8L452.6,186.3L451.8,189.8L451.8,192.9L450.2,195.9L447.8,199L447.8,197.5L446.9,196L446.1,194.4L442.1,212.7L440.5,217.3L444.6,217.3L443,212.7L447,211.2L449.5,211.7L450.3,214.7L449.5,219.3L450.4,219.3L451.2,218.8L451.2,217.7L451.2,217.2L452.8,218.8L452.8,219.3L454.4,219.2L457.7,215.7L464.2,216.1L469.9,218.6L474.9,221.1L471.6,224.7L468.3,224.2L465.1,222.2L461,221.2L457.7,223.3L456.1,227.9L455.3,233.5L452.9,237.5L453.8,241.6L450.5,242.6L440.7,241.7L439.9,243.2L440.7,243.7L439.1,244.2L440.7,247.8L442.4,247.7L444,246.2L446.4,246.2L448.9,247.2L453,249.7L454.6,250.2L458.7,249.2L462,246.6L465.2,245.1L470.1,246L468.5,248.6L467.7,250.6L466.1,251.6L463.6,252.2L463.7,254.2L471.9,258.2L473.5,259.2L473.5,262.8L475.2,264.3L476.8,264.3L479.3,262.2L480.9,265.2L483.4,266.7L485.9,267.7L489.1,268.2L481,271.3L479.3,272.9L481,276.9L481,278.9L477.7,278L474.5,279.5L473.7,282L476.2,285.1L477,281.5L477.8,285.6L484.4,294.1L486.1,298.2L487,303.8L493.6,317.9L494.5,322L496.3,340.2L497.1,343.3L498,345.8L499.6,346.8L502.9,347.3L503.8,349.3L503.8,351.8L505.5,354.9ZM402.2,36L402.3,36.3L401.6,36L390.1,36L390.1,36.9L387.7,39.9L386.9,42.5L390.2,44.5L397.4,41.4L401.5,40.9L403.9,43.4L403.1,47.5L400.7,51L397.5,53.6L393.4,54.6L391.8,56.2L390.2,59.2L387.8,62.3L383.7,62.8L384.6,64.8L384.6,66.8L384.6,69.4L383.8,71.4L386.2,72.4L387,74.4L386.2,77.5L383.8,79.5L385.4,81.5L381.4,83.1L375.7,87.2L371.7,87.7L371.7,89.7L374.1,91.7L374.9,93.8L374.1,96.3L371.7,98.3L371.7,99.9L374.1,98.8L378.2,95.3L380.6,93.7L379.8,98.3L378.2,103.4L375.8,108L374.1,110.5L370.9,112.5L367.7,111.5L362,106.5L358.7,105L351.4,104L345.7,101.4L348.1,93.3L349.8,92.3L351.4,91.8L348.1,88.7L342.5,86.2L339.2,83.7L342.5,79.6L342.5,77.6L339.2,78.6L332.7,83.7L331.1,81.6L331.9,81.1L331.9,80.6L332.7,80.6L332.7,79.6L330.3,80.1L329.5,80.6L328.7,81.6L327.1,79.6L324.6,77.1L318.9,75.6L313.3,74.5L310,75.6L307.6,73.5L305.2,71.5L303.6,70L297.9,68.9L297.1,67.9L297.1,66.4L295.5,65.4L293.8,64.4L292.2,64.4L289.8,64.4L288.2,62.8L291.4,60.8L291.4,58.8L288.2,57.8L286.6,56.7L284.9,57.2L281.7,56.2L278.5,55.2L277.7,53.7L278.5,48.1L277.7,46.1L274.5,44.5L276.1,40.5L277.3,36.1L402.2,36ZM197,800.9L197.8,802.9L198.6,803.4L200.3,803.4L202,802.4L202,801.9L202.8,801.4L203.7,802.4L199.5,805.9L197.8,808L198.6,810.5L196.9,814.6L195.1,824.7L192.6,832.8L191.7,834.3L189.2,834.8L186.7,834.8L185,833.3L185,830.7L184.2,828.7L175.9,814.4L172.6,804.2L173.5,798.2L173.5,795.6L171.8,795.6L171.8,793.6L175.2,787.5L181.1,791.6L188.6,791.2L194.5,792.2L197,800.9ZM159.8,204.8L154.1,208.8L154,216.9L153.1,223.5L145,222.9L146.6,220.4L147.5,217.4L148.3,214.3L148.3,211.8L149.2,209.3L152.5,206.2L156.6,202.2L159.9,200.7L160.7,197.2L159.9,193.1L160.8,190.1L162.4,189.6L166.5,190.1L167.3,189.1L167.3,187.6L168.9,186.1L171.4,184.1L171.4,186.1L172.2,188.1L173,190.2L175.4,192.7L175.4,195.8L175.4,199.8L172.9,202.4L159.8,204.8ZM162.8,764.6L162.7,774.7L163.5,786.9L162.6,791.5L158.4,793L154.2,792.9L150,790.9L150.9,787.3L150.9,785.3L145.1,779.7L143.4,775.6L145.1,771L148.5,768.5L158.6,766.1L162.8,764.6ZM421.5,154.5L422.3,156L422.3,157L413.3,159.1L409.3,158.1L408.4,155.6L408.4,153L409.2,152L410.9,151L412.5,150L414.1,147.9L414.1,145.4L414.9,144.9L416.5,144.9L418.1,143.3L419.8,143.8L420.6,145.9L421.4,148.4L421.4,150.9L421.5,153.5L421.5,154.5ZM431.2,151.4L432,153.4L432.9,154.9L432.9,157L430.5,165.1L431.3,166.6L431.3,168.1L430.5,170.7L428.9,170.2L427.2,168.2L425.6,166.6L424,167.2L423.1,166.1L425.6,160.6L424.7,158.5L424.7,156L427.1,151.9L427.9,149.4L429.6,149.9L431.2,151.4ZM488.3,247L491.6,243.5L490.1,246L492,245.7L492.5,248.5L487.4,250.5L481.7,255.5L479.5,253.7L477.4,254.8L488.2,247L488.3,247Z";
const MAP_ZONE = {"asinara":"M159.8,204.8L154.1,208.8L154,216.9L153.1,223.5L145,222.9L146.6,220.4L147.5,217.4L148.3,214.3L148.3,211.8L149.2,209.3L152.5,206.2L156.6,202.2L159.9,200.7L160.7,197.2L159.9,193.1L160.8,190.1L162.4,189.6L166.5,190.1L167.3,189.1L167.3,187.6L168.9,186.1L171.4,184.1L171.4,186.1L172.2,188.1L173,190.2L175.4,192.7L175.4,195.8L175.4,199.8L172.9,202.4L159.8,204.8Z","maddalena":"M421.5,154.5L422.3,156L422.3,157L413.3,159.1L409.3,158.1L408.4,155.6L408.4,153L409.2,152L410.9,151L412.5,150L414.1,147.9L414.1,145.4L414.9,144.9L416.5,144.9L418.1,143.3L419.8,143.8L420.6,145.9L421.4,148.4L421.4,150.9L421.5,153.5L421.5,154.5ZM431.2,151.4L432,153.4L432.9,154.9L432.9,157L430.5,165.1L431.3,166.6L431.3,168.1L430.5,170.7L428.9,170.2L427.2,168.2L425.6,166.6L424,167.2L423.1,166.1L425.6,160.6L424.7,158.5L424.7,156L427.1,151.9L427.9,149.4L429.6,149.9L431.2,151.4Z","baunei":"M468.9,462.4L469.3,463.8L474.3,479L476.8,483L480.2,484.5L482.6,486L487.7,493.6L492.7,497.1L491.9,501.7L483.8,524.6L483.1,528.4L450.9,528.6L450.4,462.5L468.9,462.4Z","corsica":"M402.2,36L402.3,36.3L401.6,36L390.1,36L390.1,36.9L387.7,39.9L386.9,42.5L390.2,44.5L397.4,41.4L401.5,40.9L403.9,43.4L403.1,47.5L400.7,51L397.5,53.6L393.4,54.6L391.8,56.2L390.2,59.2L387.8,62.3L383.7,62.8L384.6,64.8L384.6,66.8L384.6,69.4L383.8,71.4L386.2,72.4L387,74.4L386.2,77.5L383.8,79.5L385.4,81.5L381.4,83.1L375.7,87.2L371.7,87.7L371.7,89.7L374.1,91.7L374.9,93.8L374.1,96.3L371.7,98.3L371.7,99.9L374.1,98.8L378.2,95.3L380.6,93.7L379.8,98.3L378.2,103.4L375.8,108L374.1,110.5L370.9,112.5L367.7,111.5L362,106.5L358.7,105L351.4,104L345.7,101.4L348.1,93.3L349.8,92.3L351.4,91.8L348.1,88.7L342.5,86.2L339.2,83.7L342.5,79.6L342.5,77.6L339.2,78.6L332.7,83.7L331.1,81.6L331.9,81.1L331.9,80.6L332.7,80.6L332.7,79.6L330.3,80.1L329.5,80.6L328.7,81.6L327.1,79.6L324.6,77.1L318.9,75.6L313.3,74.5L310,75.6L307.6,73.5L305.2,71.5L303.6,70L297.9,68.9L297.1,67.9L297.1,66.4L295.5,65.4L293.8,64.4L292.2,64.4L289.8,64.4L288.2,62.8L291.4,60.8L291.4,58.8L288.2,57.8L286.6,56.7L284.9,57.2L281.7,56.2L278.5,55.2L277.7,53.7L278.5,48.1L277.7,46.1L274.5,44.5L276.1,40.5L277.3,36.1L402.2,36Z"};
const MARE_ANCHOR = {"tavolara":[486.1,250.1],"alghero":[168.7,354.7],"carloforte":[162.4,779.4],"cagliari":[352.6,756.2],"villasimius":[445.4,780.5],"altro":[328.8,487],"sassari":[224,304.6],"olbia":[437.1,245.3],"nuoro":[399.8,426.4],"oristano":[230.1,551.7],"iglesias":[216.5,729.2],"asinara":[161.9,202.3],"maddalena":[415.9,152.3],"corsica":[343.5,61.8],"baunei":[485.1,492.3]};
const MAP_CITIES = [["Sassari",[224,304.6]],["Olbia",[437.1,245.3]],["Nuoro",[399.8,426.4]],["Oristano",[230.1,551.7]],["Iglesias",[216.5,729.2]]];

  const MARE_AREAS = ['corsica', 'maddalena', 'asinara', 'tavolara', 'alghero', 'baunei', 'carloforte', 'cagliari', 'villasimius', 'altro'];
  function areaLabel(key, cl) { return key === 'altro' ? cl('area_altro') : cl(key); }
  function mareMapSvgHTML(selectedAreas, port, cl, t) {
    const on = key => selectedAreas.includes(key);
    const zoneLabel = { asinara: [-16, 4, 'end', ['Asinara']], maddalena: [0, -18, 'middle', ['Maddalena']], baunei: [16, -6, 'start', ['Costa di', 'Baunei']], corsica: [0, 4, 'middle', ['Corsica']] };
    const pinLabel = { tavolara: [14, -10, 'start'], alghero: [-12, 4, 'end'], carloforte: [-12, 12, 'end'], cagliari: [0, -16, 'middle'], villasimius: [12, 4, 'start'], altro: [14, 4, 'start'] };
    const cityLabel = { Sassari: [8, 4, 'start'], Olbia: [-8, 4, 'end'], Nuoro: [8, 4, 'start'], Oristano: [8, 4, 'start'], Iglesias: [8, -10, 'start'] };
    const linesOf = (x, y, anchor, lines) => '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '">' + lines.map((line, n) => '<tspan x="' + x + '" dy="' + (n ? '1.2em' : 0) + '">' + esc(line) + '</tspan>').join('') + '</text>';
    const zone = key => { const [x, y] = MARE_ANCHOR[key], off = zoneLabel[key]; return '<g class="pp-map-zone' + (on(key) ? ' is-on' : '') + '" role="button" tabindex="0" aria-pressed="' + on(key) + '" data-map-area="' + key + '"><path d="' + MAP_ZONE[key] + '"/><circle class="pp-map-hit" cx="' + x + '" cy="' + y + '" r="30"/>' + linesOf(x + off[0], y + off[1], off[2], off[3]) + '<title>' + esc(areaLabel(key, cl)) + '</title></g>'; };
    const pin = key => { const [x, y] = MARE_ANCHOR[key], off = pinLabel[key], txt = key === 'altro' ? cl('area_altro') : cl(key); return '<g class="pp-map-pin' + (on(key) ? ' is-on' : '') + '" role="button" tabindex="0" aria-pressed="' + on(key) + '" data-map-area="' + key + '"><circle class="pp-map-hit" cx="' + x + '" cy="' + y + '" r="30"/><circle class="pp-map-dot" cx="' + x + '" cy="' + y + '" r="8.5"/>' + linesOf(x + off[0], y + off[1], off[2], [txt]) + '</g>'; };
    const cities = MAP_CITIES.map(([name, xy]) => { const off = cityLabel[name]; return '<g class="pp-map-city"><circle cx="' + xy[0] + '" cy="' + xy[1] + '" r="3.4"/>' + linesOf(xy[0] + off[0], xy[1] + off[1], off[2], [name]) + '</g>'; }).join('');
    const hasPort = String(port || '').trim().length >= 2;
    const badges = selectedAreas.map((key, idx) => {
      const p = MARE_ANCHOR[key]; if (!p) return '';
      const [x, y] = p, dx = x - 8, dy = y + 26;
      const conn = hasPort ? '<line class="pp-map-dash" x1="' + dx + '" y1="' + dy + '" x2="' + x + '" y2="' + y + '"/><circle class="pp-map-pdot" cx="' + dx + '" cy="' + dy + '" r="4.8"/>' : '';
      return conn + '<g class="pp-map-badge"><circle cx="' + (x + 18) + '" cy="' + (y - 14) + '" r="10"/><text x="' + (x + 18) + '" y="' + (y - 10) + '" text-anchor="middle">' + (idx + 1) + '</text></g>';
    }).join('');
    return '<svg class="pp-map-svg" viewBox="0 0 670 900" role="group" aria-label="' + esc(t('btAreasTitle')) + '">' +
      '<path class="pp-map-land" d="' + MAP_LAND + '"/>' +
      zone('corsica') + zone('asinara') + zone('maddalena') + zone('baunei') + cities +
      pin('tavolara') + pin('alghero') + pin('carloforte') + pin('cagliari') + pin('villasimius') + pin('altro') + badges + '</svg>';
  }
  function mareMapHTML(selectedAreas, port, cl, t) {
    const selList = selectedAreas.length
      ? selectedAreas.map((k, idx) => '<span class="pp-map-tag"><b>' + (idx + 1) + '</b>' + esc(areaLabel(k, cl)) + '<button type="button" data-map-area="' + k + '" aria-label="Remove">&times;</button></span>').join('')
      : '<span class="pp-map-none">' + esc(t('btMapEmpty')) + '</span>';
    return '<div class="pp-map-wrap" data-mare-map>' +
      '<div class="pp-map-frame" data-map-frame>' + mareMapSvgHTML(selectedAreas, port, cl, t) + '</div>' +
      '<div class="pp-map-side">' +
        '<p class="pp-map-lead">' + esc(t('btMapHint')) + '</p>' +
        '<div class="pp-map-tags" data-map-tags>' + selList + '</div>' +
        '<div class="pp-map-port">' +
          '<label class="pp-map-plabel" for="pp-map-port-in">' + esc(t('btMapPortLabel')) + '</label>' +
          '<label class="wl-ring"><input id="pp-map-port-in" type="text" data-map-port placeholder="' + esc(t('btMapPortPh')) + '" value="' + esc(port || '') + '" autocomplete="off"></label>' +
        '</div>' +
      '</div>' +
    '</div>';
  }
  window.SDT_PARTNER_GRAPHICS = { CAI_CODES, MARE_AREAS, hikeVizHTML, updateHikeViz, scubaVizHTML, wireScubaViz, boatStageHTML, mountBoat3D, stopBoat3D, mareMapHTML, mareMapSvgHTML };
})();
