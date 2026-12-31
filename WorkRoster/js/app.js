/* WorkRoster – Smart Shift Calendar */
(function () {
  'use strict';

  /* ---------------- icons ---------------- */
  const IC = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    chevL: '<path d="M15 18l-6-6 6-6"/>', chevR: '<path d="M9 18l6-6-6-6"/>',
    arrowL: '<path d="M19 12H5M12 19l-7-7 7-7"/>', arrowR: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    palette: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 000 20c.9 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7h2a5.6 5.6 0 005.4-5.6C22 6 17.5 2 12 2z"/>',
    store: '<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9v11h18V9"/><path d="M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0"/><path d="M9 20v-6h6v6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    note: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>',
    bell: '<path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 01-3.4 0"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
    edit: '<path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 013 3L12 15l-4 1 1-4z"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
    download: '<path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    check: '<path d="M20 6L9 17l-5-5"/>', refresh: '<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.5 9a9 9 0 0114.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0020.5 15"/>',
    star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2L7 14.2 2 9.3l6.9-1z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>', list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 010 20 15 15 0 010-20"/>',
    sound: '<path d="M11 5L6 9H2v6h4l5 4zM15.5 8.5a5 5 0 010 7M19 5a10 10 0 010 14"/>',
    ring: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v3M21 12h-3M12 21v-3M3 12h3"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    users: '<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8"/>',
    install: '<path d="M12 3v12M7 10l5 5 5-5"/><rect x="5" y="17" width="14" height="4" rx="1"/>',
    user: '<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    cloud: '<path d="M18 10h-1.3A8 8 0 109 20h9a5 5 0 000-10z"/>',
  };
  const ic = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24">${IC[n] || ''}</svg>`;
  const EMO = { M: '☀️', E: '🌇', N: '🌙', R: '🍃', V: '🏖️', H: '🎉', none: '📅' };

  /* ---------------- dates ---------------- */
  const pad = n => String(n).padStart(2, '0');
  const K = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
  const P = k => { const [y, m, d] = k.split('-').map(Number); return { y, m: m - 1, d }; };
  const DN = k => { const p = P(k); return Math.round(Date.UTC(p.y, p.m, p.d) / 864e5); };
  const FK = dn => { const dt = new Date(dn * 864e5); return K(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate()); };
  const addD = (k, n) => FK(DN(k) + n);
  const todayK = () => { const d = new Date(); return K(d.getFullYear(), d.getMonth(), d.getDate()); };
  const dow = k => new Date(DN(k) * 864e5).getUTCDay();
  const validK = k => /^\d{4}-\d{2}-\d{2}$/.test(k || '') && FK(DN(k)) === k;
  function parseDateInput(s) {
    s = (s || '').trim().replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[.\-\s]/g, '/');
    let m = s.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/), k = null;
    if (m) k = K(+m[1], +m[2] - 1, +m[3]);
    else if ((m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/))) k = K(+m[3], +m[2] - 1, +m[1]);
    return k && validK(k) ? k : null;
  }

  /* ---------------- state ---------------- */
  const DEF_HUES = { M: 28, E: 340, N: 232, R: 135, V: 275 };
  const DEFAULTS = () => ({
    v: 1, lang: 'ar', layout: 'grid', theme: 'ocean', fontSize: 'l', weekStart: 6, sounds: true, welcomed: false,
    ticker: { show: true, vac: true, ret: true, change: true, done: true },
    hues: { ...DEF_HUES },
    work: { start: '', cycle: '', times: { M: ['07:00', '15:00'], E: ['15:00', '23:00'], N: ['23:00', '07:00'] } },
    vacations: [], holidays: [], notes: {}, reminders: [], team: null, overtime: [], remote: {},
  });
  const LS = 'workroster.state.v1';
  let S;
  try { S = Object.assign(DEFAULTS(), JSON.parse(localStorage.getItem(LS) || '{}')); } catch (e) { S = DEFAULTS(); }
  S.ticker = Object.assign(DEFAULTS().ticker, S.ticker); S.hues = Object.assign({ ...DEF_HUES }, S.hues);
  S.work = Object.assign(DEFAULTS().work, S.work);
  if (!Array.isArray(S.overtime)) S.overtime = []; if (!S.remote || typeof S.remote !== 'object') S.remote = {};
  const save = () => { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) { toast('⚠️ storage'); } try { scheduleBackup(); pushWidget(); } catch (e) { } };
  // linked Google / Apple account (kept apart from S so a restore never overwrites the sign-in)
  const ACK = 'workroster.account.v1';
  let ACC = null; try { ACC = JSON.parse(localStorage.getItem(ACK) || 'null'); } catch (e) { }
  const saveAcc = () => { try { if (ACC) localStorage.setItem(ACK, JSON.stringify(ACC)); else localStorage.removeItem(ACK); } catch (e) { } };
  const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);

  const UI = { view: null, sel: todayK(), stack: [], sheetOpen: false, drawerOpen: false };
  { const t = P(todayK()); UI.view = { y: t.y, m: t.m }; }

  const L = () => I18N[S.lang];
  const T = (k, ...a) => { const v = L()[k]; return typeof v === 'function' ? v(...a) : (v ?? k); };
  const nm = n => typeof n === 'string' ? n : (n && (n[S.lang] || n.ar || n.en)) || '';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtDate = (k, withWd = true, withYear = true) => {
    const p = P(k); const l = L();
    const s = `${p.d} ${l.months[p.m]}${withYear ? ' ' + p.y : ''}`;
    return withWd ? `${l.wdays[dow(k)]}${S.lang === 'ar' ? '،' : ','} ${s}` : s;
  };
  const fmtTime = t => {
    if (!t) return '';
    if (S.lang === 'en') return t;
    return t; // 24h is clearest for shift workers in both languages
  };

  /* ---------------- schedule logic ---------------- */
  const cycleArr = () => (S.work.cycle || '').split('').filter(c => 'MENR'.includes(c));
  function shiftOf(k, work = S.work) {
    const c = (work.cycle || ''); if (!c.length || !validK(work.start)) return null;
    const i = (((DN(k) - DN(work.start)) % c.length) + c.length) % c.length; return c[i];
  }
  const vacOf = k => S.vacations.find(v => k >= v.from && k <= v.to);
  const holOf = k => S.holidays.find(h => k >= h.from && k <= (h.to || h.from));
  const isWork = s => s === 'M' || s === 'E' || s === 'N';
  function info(k) {
    const shift = shiftOf(k), vac = vacOf(k), hol = holOf(k);
    return { k, shift, vac, hol, type: vac ? 'V' : shift, note: S.notes[k] || '', rems: S.reminders.filter(r => r.date === k).sort((a, b) => a.time < b.time ? -1 : 1), ot: otOf(k), remote: isRemote(k) };
  }
  /* overtime + remote work */
  const mins = t => { const [h, m] = (t || '0:0').split(':').map(Number); return h * 60 + m; };
  const otHours = o => { let d = mins(o.to) - mins(o.from); if (d <= 0) d += 1440; return Math.round(d / 6) / 10; };
  const otOf = k => S.overtime.filter(o => o.date === k).sort((a, b) => a.from < b.from ? -1 : 1);
  const remoteReq = k => !!(S.team && (S.team.reqs || []).some(r => r.kind === 'remote' && r.status === 'approved' && k >= r.from_date && k <= r.to_date));
  function remoteDefault(k) { return remoteReq(k) || (S.work.remoteDays || []).includes(dow(k)); }
  function isRemote(k) {
    if (!isWork(shiftOf(k)) || vacOf(k)) return false;
    if (Object.prototype.hasOwnProperty.call(S.remote, k)) return !!S.remote[k];
    return remoteDefault(k);
  }
  const fmtH = h => S.lang === 'ar' ? `${h} ${h === 1 ? 'ساعة' : h === 2 ? 'ساعتان' : h >= 3 && h <= 10 && Number.isInteger(h) ? 'ساعات' : 'ساعة'}` : `${h} h`;
  const isOff = k => !!vacOf(k) || !isWork(shiftOf(k));
  const colorOf = t => t ? `var(--c-${t === 'H' ? 'V' : t})` : 'var(--muted)';

  function tickerItems() {
    const out = []; const td = todayK(); const cfg = S.ticker; const H = 400;
    if (!S.work.cycle) out.push(T('tSetup'));
    const todayInfo = info(td);
    const off = isOff(td);
    // 1. next leave countdown (only when working)
    if (cfg.vac && !todayInfo.vac) {
      const nv = S.vacations.filter(v => v.from > td).sort((a, b) => a.from < b.from ? -1 : 1)[0];
      if (nv) out.push(T('tVac', DN(nv.from) - DN(td), nv.name));
      const nh = S.holidays.filter(h => h.from > td).sort((a, b) => a.from < b.from ? -1 : 1)[0];
      if (nh && DN(nh.from) - DN(td) <= 120) out.push(T('tHol', DN(nh.from) - DN(td), nm(nh.name)));
    }
    // 2. back to work / rest countdown
    if (cfg.ret && S.work.cycle) {
      if (off) {
        for (let i = 1; i < H; i++) { const k = addD(td, i); if (!isOff(k)) { out.push(T('tRet', i)); break; } }
      } else {
        for (let i = 1; i < 60; i++) { const k = addD(td, i); if (isOff(k)) { out.push(T('tRest', i)); break; } }
      }
    }
    // 3. next shift-type change
    if (cfg.change && S.work.cycle) {
      const c = cycleArr(); const kinds = new Set(c.filter(isWork));
      if (kinds.size > 1) {
        let cur = shiftOf(td);
        if (!isWork(cur)) for (let i = 1; i <= c.length; i++) { const s = shiftOf(addD(td, -i)); if (isWork(s)) { cur = s; break; } }
        for (let i = 1; i <= c.length * 2; i++) { const s = shiftOf(addD(td, i)); if (isWork(s) && s !== cur) { out.push(T('tChange', i, L().plural[s])); break; } }
      }
    }
    // 4. work days done this month
    if (cfg.done && S.work.cycle) {
      const p = P(td); let n = 0;
      for (let d = 1; d <= p.d; d++) { const k = K(p.y, p.m, d); if (isWork(shiftOf(k)) && !vacOf(k)) n++; }
      out.push(T('tDone', n));
    }
    return out;
  }

  /* ---------------- theme ---------------- */
  const THEMES = {
    ocean: { n: { ar: 'نيل المحيط', en: 'Ocean' }, dark: false, v: { bg: '#e4f6fa', bg2: '#d2eff5', card: 'rgba(255,255,255,.62)', card2: '#c9edf4', solid: '#ffffff', text: '#12343b', muted: '#5d7f86', accent: '#0fa3b1', border: 'rgba(15,163,177,.18)', fri: '#3b82c4', sat: '#e19a1c' } },
    snow: { n: { ar: 'ثلجي نقي', en: 'Pure Snow' }, dark: false, v: { bg: '#fbfcfe', bg2: '#f1f4f9', card: '#ffffff', card2: '#eef2f8', solid: '#ffffff', text: '#1b2433', muted: '#6b778a', accent: '#2563eb', border: 'rgba(37,99,235,.14)', fri: '#2563eb', sat: '#f08c00' } },
    rose: { n: { ar: 'وردية دافئة', en: 'Warm Rose' }, dark: false, v: { bg: '#fff3f7', bg2: '#ffe6ef', card: 'rgba(255,255,255,.7)', card2: '#ffdce8', solid: '#ffffff', text: '#4a1730', muted: '#9a6078', accent: '#e0427d', border: 'rgba(224,66,125,.18)', fri: '#c0347a', sat: '#e98a1a' } },
    lavender: { n: { ar: 'حلم بنفسجي', en: 'Lavender Dream' }, dark: false, v: { bg: '#f6f2ff', bg2: '#ece4ff', card: 'rgba(255,255,255,.7)', card2: '#e4d9ff', solid: '#ffffff', text: '#2c1d55', muted: '#7466a0', accent: '#7c4ddb', border: 'rgba(124,77,219,.18)', fri: '#5b5bd6', sat: '#e0902a' } },
    mint: { n: { ar: 'نعناع منعش', en: 'Fresh Mint' }, dark: false, v: { bg: '#eefcf5', bg2: '#ddf7ea', card: 'rgba(255,255,255,.7)', card2: '#cdf2df', solid: '#ffffff', text: '#11392a', muted: '#5a8572', accent: '#0e9f6e', border: 'rgba(14,159,110,.18)', fri: '#2f80c0', sat: '#e3921f' } },
    space: { n: { ar: 'فضاء عميق', en: 'Deep Space' }, dark: true, v: { bg: '#0d1526', bg2: '#111c33', card: 'rgba(255,255,255,.04)', card2: '#1a2640', solid: '#16213a', text: '#e6edf8', muted: '#8ea0bd', accent: '#38bdf8', border: 'rgba(148,163,184,.16)', fri: '#60a5fa', sat: '#fbbf24' } },
    gold: { n: { ar: 'ذهبي فاخر', en: 'Luxury Gold' }, dark: true, v: { bg: '#0d0c0a', bg2: '#15130f', card: 'rgba(255,255,255,.035)', card2: '#1f1c15', solid: '#1a1813', text: '#f3e7c9', muted: '#a8997a', accent: '#d4a537', border: 'rgba(212,165,55,.2)', fri: '#e3c26a', sat: '#f59e0b' } },
    classic: { n: { ar: 'كلاسيكي داكن', en: 'Classic Dark' }, dark: true, v: { bg: '#121212', bg2: '#161616', card: 'rgba(255,255,255,.04)', card2: '#222222', solid: '#1d1d1d', text: '#ececec', muted: '#9a9a9a', accent: '#22c7d6', border: 'rgba(255,255,255,.1)', fri: '#5fa8ff', sat: '#ffb340' } },
  };
  const FS = { s: 16, m: 19, l: 22, xl: 26 };
  function applyTheme() {
    const th = THEMES[S.theme] || THEMES.ocean; const r = document.documentElement.style;
    Object.entries(th.v).forEach(([k, v]) => r.setProperty('--' + k, v));
    r.setProperty('--accent-ink', '#ffffff');
    const sat = th.dark ? '70%' : '78%', lig = th.dark ? '62%' : '48%';
    Object.entries(S.hues).forEach(([k, h]) => r.setProperty('--c-' + k, `hsl(${h} ${sat} ${lig})`));
    r.setProperty('--num', (FS[S.fontSize] || 22) + 'px');
    r.setProperty('color-scheme', th.dark ? 'dark' : 'light');
    document.documentElement.style.colorScheme = th.dark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name=theme-color]'); if (meta) meta.content = th.v.bg;
  }
  function applyLang() {
    document.documentElement.lang = S.lang; document.documentElement.dir = L().dir;
  }

  /* ---------------- sound ---------------- */
  let actx = null;
  function blip(freq = 660, dur = 0.05) {
    if (!S.sounds) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = 'sine'; o.frequency.value = freq; g.gain.value = 0.05;
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + dur);
      o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + dur);
    } catch (e) { /* ignore */ }
  }

  /* ---------------- toast ---------------- */
  let toastT;
  function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2400); }
  function $(s, r = document) { return r.querySelector(s); }

  /* ---------------- main render ---------------- */
  function renderTop() {
    $('#btnMenu').innerHTML = ic('menu');
    $('#btnToday').innerHTML = ic('cal');
    $('#btnPrev').innerHTML = ic('chevL', 'flip-not');
    $('#btnNext').innerHTML = ic('chevR');
    // in RTL the visual left arrow means "next"
    const rtl = L().dir === 'rtl';
    $('#btnPrev').innerHTML = rtl ? ic('chevR') : ic('chevL');
    $('#btnNext').innerHTML = rtl ? ic('chevL') : ic('chevR');
    $('#weekdays').classList.toggle('hidden', S.layout === 'ring');
    $('#btnLang').textContent = S.lang === 'ar' ? 'EN' : 'ع';
    $('#monthTitle').textContent = `${L().months[UI.view.m]} ${UI.view.y}`;
    const wd = $('#weekdays'); let h = '';
    for (let i = 0; i < 7; i++) { const d = (S.weekStart + i) % 7; h += `<div class="${d === 5 ? 'fri' : d === 6 ? 'sat' : ''}">${S.lang === 'en' ? L().wshort[d] : L().wdays[d]}</div>`; }
    wd.innerHTML = h;
  }

  function renderGrid(anim) {
    if (S.layout === 'ring') return renderRing(anim);
    $('#grid').classList.remove('ring');
    const { y, m } = UI.view; const first = K(y, m, 1); const td = todayK();
    const off = (dow(first) - S.weekStart + 7) % 7; const nd = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    let h = '';
    for (let i = 0; i < off; i++) h += '<div class="cell empty"></div>';
    for (let d = 1; d <= nd; d++) {
      const k = K(y, m, d); const f = info(k); const w = dow(k);
      const cls = ['cell', w === 5 ? 'fri' : '', w === 6 ? 'sat' : '', k === td ? 'today' : '', k === UI.sel ? 'sel' : '', f.vac ? 'vac' : '', f.hol ? 'hol' : ''].join(' ');
      const lbl = f.type ? `<span class="lbl" style="color:${colorOf(f.type)}">${L().short[f.type]}</span>` : '<span class="lbl"></span>';
      const marks = `${f.hol ? '<i class="dot h"></i>' : ''}${f.note ? '<i class="dot n"></i>' : ''}${f.rems.length ? '<i class="dot r"></i>' : ''}${f.ot.length ? '<i class="dot o"></i>' : ''}`;
      h += `<button class="${cls}" data-k="${k}">${f.remote ? '<span class="rm">🏠</span>' : ''}${lbl}<span class="num">${d}</span><span class="marks">${marks}</span></button>`;
    }
    const total = off + nd; const rows = Math.ceil(total / 7);
    for (let i = total; i < rows * 7; i++) h += '<div class="cell empty"></div>';
    const g = $('#grid'); g.innerHTML = h; g.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
    if (anim) { g.classList.remove('anim-next', 'anim-prev'); void g.offsetWidth; g.classList.add('anim-' + anim); }
  }

  /* ---------------- circular dial ---------------- */
  const RC = 190, RO = 170, RI = 116, RK = 104;
  const f1 = n => n.toFixed(1);
  const polar = (r, deg) => { const a = (deg - 90) * Math.PI / 180; return [RC + r * Math.cos(a), RC + r * Math.sin(a)]; };
  function arcPath(a0, a1, ro, ri) {
    const [x0, y0] = polar(ro, a0), [x1, y1] = polar(ro, a1), [x2, y2] = polar(ri, a1), [x3, y3] = polar(ri, a0);
    const big = a1 - a0 > 180 ? 1 : 0;
    return `M${f1(x0)} ${f1(y0)}A${ro} ${ro} 0 ${big} 1 ${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}A${ri} ${ri} 0 ${big} 0 ${f1(x3)} ${f1(y3)}Z`;
  }
  const ringDays = () => { const { y, m } = UI.view; return new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); };
  const inView = k => { const p = P(k); return p.y === UI.view.y && p.m === UI.view.m; };
  function renderRing(anim) {
    const { y, m } = UI.view; const nd = ringDays(); const per = 360 / nd; const gap = Math.min(1.6, per * .14); const td = todayK();
    const g = $('#grid'); g.classList.add('ring'); g.style.gridTemplateRows = '';
    const counts = {}; let segs = '', labs = '', marks = '';
    for (let d = 1; d <= nd; d++) {
      const k = K(y, m, d); const f = info(k); const t = f.type || (f.hol ? 'H' : null); const i = d - 1;
      const a0 = i * per + gap / 2, a1 = (i + 1) * per - gap / 2, mid = (a0 + a1) / 2;
      if (f.type) counts[f.type] = (counts[f.type] || 0) + 1;
      const [tx, ty] = polar(7, mid).map(v => (v - RC).toFixed(2));
      const heavy = isWork(f.type) || f.type === 'V';
      const w = dow(k); const st = `--c:${colorOf(t)};--tx:${tx}px;--ty:${ty}px;--i:${i}`;
      segs += `<path class="seg${heavy ? ' heavy' : ''}${t ? '' : ' none'}${k === td ? ' today' : ''}${k === UI.sel ? ' sel' : ''}" data-k="${k}" d="${arcPath(a0, a1, RO, RI)}" style="${st}"/>`;
      const [nx, ny] = polar(153, mid), [ex, ey] = polar(130, mid);
      labs += `<g class="lab${heavy ? ' heavy' : ''}${k === td ? ' today' : ''}${k === UI.sel ? ' sel' : ''}${w === 5 ? ' fri' : w === 6 ? ' sat' : ''}" data-d="${k}" style="${st}"><text x="${f1(nx)}" y="${f1(ny)}">${d}</text>${t ? `<text class="emo" x="${f1(ex)}" y="${f1(ey)}">${EMO[t]}</text>` : ''}</g>`;
      if (f.hol) { const [hx, hy] = polar(RO + 8, mid); marks += `<circle class="mk h" cx="${f1(hx)}" cy="${f1(hy)}" r="3"/>`; }
      const sm = [f.note ? 'n' : '', f.rems.length ? 'r' : '', f.ot.length ? 'o' : '', f.remote ? 'w' : ''].filter(Boolean).slice(0, 3);
      sm.forEach((c, j) => { const [qx, qy] = polar(RI - 6, mid + (j - (sm.length - 1) / 2) * 2.6); marks += `<circle class="mk ${c}" cx="${f1(qx)}" cy="${f1(qy)}" r="2.6"/>`; });
      if (k === td) { const [p1x, p1y] = polar(RO + 17, mid - 2.8), [p2x, p2y] = polar(RO + 17, mid + 2.8), [p3x, p3y] = polar(RO + 7, mid); marks += `<path class="mk t" d="M${f1(p1x)} ${f1(p1y)}L${f1(p2x)} ${f1(p2y)}L${f1(p3x)} ${f1(p3y)}Z"/>`; }
    }
    // month progress on the inner track (up to today)
    let prog = ''; const tp = P(td);
    if (tp.y === y && tp.m === m) { const [sx, sy] = polar(RK, 0), [ex, ey] = polar(RK, tp.d * per - .01); prog = `<path class="prog" d="M${f1(sx)} ${f1(sy)}A${RK} ${RK} 0 ${tp.d * per > 180 ? 1 : 0} 1 ${f1(ex)} ${f1(ey)}"/>`; }
    else if (y * 12 + m < tp.y * 12 + tp.m) prog = `<circle class="prog" cx="${RC}" cy="${RC}" r="${RK}"/>`;
    // week separators
    let ticks = '';
    for (let d = 2; d <= nd; d++) if (dow(K(y, m, d)) === S.weekStart) { const [x0, y0] = polar(RI - 1, (d - 1) * per), [x1, y1] = polar(RK + 5, (d - 1) * per); ticks += `<line class="wk" x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}"/>`; }
    const order = ['M', 'E', 'N', 'R', 'V'].filter(t => counts[t]);
    const legend = order.map(t => `<span class="lg"><i style="background:${colorOf(t)}"></i>${esc(L().short[t])} <b>${counts[t]}</b></span>`).join('');
    const from = UI.knobDeg ?? 0;
    g.innerHTML = `<div class="ringwrap${anim ? ' anim-' + anim : ''}">
      <svg class="dial" viewBox="0 0 380 380" aria-label="calendar">
        <circle class="track" cx="${RC}" cy="${RC}" r="${RK}"/>${prog}${ticks}
        <g class="segs">${segs}</g><g class="labs">${labs}</g>${marks}
        <g class="knob" style="transform:rotate(${from}deg)"><circle cx="${RC}" cy="${RC - RK}" r="7"/></g>
      </svg>
      <button class="ringcenter" data-act="ringCenter"></button>
    </div><div class="legend">${legend}</div>`;
    ringCenter(); ringKnob();
  }
  function ringKnob() {
    const kn = $('#grid .knob'); if (!kn) return;
    if (!inView(UI.sel)) { kn.style.opacity = 0; return; }
    const target = (P(UI.sel).d - .5) * 360 / ringDays();
    const cur = UI.knobDeg ?? target; const delta = ((target - cur) % 360 + 540) % 360 - 180; // shortest way round
    UI.knobDeg = cur + delta; kn.style.opacity = 1;
    requestAnimationFrame(() => requestAnimationFrame(() => { kn.style.transform = `rotate(${UI.knobDeg}deg)`; }));
  }
  function ringCenter() {
    const c = $('#grid .ringcenter'); if (!c) return;
    if (!inView(UI.sel)) {
      const nd = ringDays(); let w = 0; for (let d = 1; d <= nd; d++) { const k = K(UI.view.y, UI.view.m, d); if (isWork(shiftOf(k)) && !vacOf(k)) w++; }
      c.style.setProperty('--c', 'var(--accent)');
      c.innerHTML = `<span class="c-wd">${esc(L().months[UI.view.m])}</span><span class="c-num">${w}</span><span class="c-sh">${esc(T('workDaysMonth'))}</span>`;
      return;
    }
    const f = info(UI.sel); const t = f.type || (f.hol ? 'H' : null); const diff = DN(UI.sel) - DN(todayK());
    const tm = isWork(f.type) && S.work.times[f.type] ? `<bdi dir="ltr">${S.work.times[f.type][0]}–${S.work.times[f.type][1]}</bdi>` : '';
    c.style.setProperty('--c', colorOf(t));
    c.innerHTML = `<span class="c-wd">${esc(L().wdays[dow(UI.sel)])}</span>
      <span class="c-num">${P(UI.sel).d}</span>
      ${t ? `<span class="c-sh">${EMO[t]} ${esc(L().shift[t])}</span>` : ''}
      ${tm ? `<span class="c-tm">${tm}</span>` : ''}
      <span class="c-df">${esc(T('diff', diff))}</span>`;
    c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
  }
  function ringSelect(k, tick = true) {
    if (k === UI.sel) return; UI.sel = k;
    document.querySelectorAll('#grid .seg.sel, #grid .lab.sel').forEach(e => e.classList.remove('sel'));
    const s = $(`#grid .seg[data-k="${k}"]`), l = $(`#grid .lab[data-d="${k}"]`); if (s) s.classList.add('sel'); if (l) l.classList.add('sel');
    ringKnob(); ringCenter(); renderDayCard();
    if (tick) { blip(880 + P(k).d * 12, .025); if (navigator.vibrate) navigator.vibrate(4); }
  }
  // drag around the ring to scrub through days; mouse wheel steps a day
  let scrub = null;
  function ringHit(e) {
    const svg = $('#grid .dial'); if (!svg) return null;
    const r = svg.getBoundingClientRect(); const sc = 380 / r.width;
    const x = (e.clientX - r.left) * sc - RC, y = (e.clientY - r.top) * sc - RC;
    const ang = (Math.atan2(y, x) * 180 / Math.PI + 90 + 360) % 360; const nd = ringDays();
    return { dist: Math.hypot(x, y), k: K(UI.view.y, UI.view.m, Math.min(nd, Math.floor(ang / (360 / nd)) + 1)) };
  }
  document.addEventListener('pointerdown', e => {
    if (S.layout !== 'ring' || !e.target.closest('#grid .dial')) return;
    const h = ringHit(e); if (!h || h.dist < RK - 16 || h.dist > RO + 26) return;
    scrub = { x: e.clientX, y: e.clientY, moved: false, id: e.pointerId };
  });
  document.addEventListener('pointermove', e => {
    if (!scrub || e.pointerId !== scrub.id) return;
    if (!scrub.moved && Math.hypot(e.clientX - scrub.x, e.clientY - scrub.y) < 8) return;
    if (!scrub.moved) { scrub.moved = true; const w = $('#grid .ringwrap'); if (w) w.classList.add('scrubbing'); }
    const h = ringHit(e); if (h) ringSelect(h.k);
  });
  ['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, () => {
    if (!scrub) return;
    if (scrub.moved) { lpFired = true; touchX = null; setTimeout(() => { lpFired = false; }, 80); }
    const w = $('#grid .ringwrap'); if (w) w.classList.remove('scrubbing'); scrub = null;
  }));
  document.addEventListener('wheel', e => {
    if (S.layout !== 'ring' || !e.target.closest('#grid .ringwrap')) return;
    e.preventDefault(); const base = inView(UI.sel) ? UI.sel : K(UI.view.y, UI.view.m, 1);
    const n = addD(base, e.deltaY > 0 ? 1 : -1); if (inView(n)) ringSelect(n); else selectDay(n);
  }, { passive: false });

  function renderTicker() {
    const el = $('#ticker'); const items = S.ticker.show ? tickerItems() : [];
    el.classList.toggle('hidden', !items.length);
    if (!items.length) return;
    const one = items.map(s => `<span class="item" dir="${L().dir}">${esc(s)}</span><span class="sep">•</span>`).join('');
    const tr = $('#tickerTrack'); tr.innerHTML = one + one;
    requestAnimationFrame(() => { const w = tr.scrollWidth / 2; tr.style.setProperty('--dur', Math.max(12, w / 38) + 's'); });
  }

  function renderDayCard() {
    const f = info(UI.sel); const diff = DN(UI.sel) - DN(todayK());
    const t = f.hol && !f.type ? 'H' : f.type;
    const otH = Math.round(f.ot.reduce((a, o) => a + otHours(o), 0) * 10) / 10;
    const extra = [f.remote ? '🏠 ' + T('remote') : '', otH ? '⏱️ +' + fmtH(otH) + ' ' + T('otShort') : '', f.hol ? '🎉 ' + nm(f.hol.name) : '', f.vac ? '🏖️ ' + f.vac.name : '', f.note ? '📝 ' + f.note : ''].filter(Boolean).join('  ·  ');
    const typeTxt = f.type ? esc(L().shift[f.type]) + (isWork(f.type) && S.work.times[f.type] ? ` <bdi dir="ltr" style="font-weight:500">${S.work.times[f.type][0]}–${S.work.times[f.type][1]}</bdi>` : '') : '';
    $('#daycard').innerHTML = `
      <div class="ico" style="box-shadow:0 0 0 2px ${colorOf(t)} inset">${EMO[t] || EMO.none}</div>
      <div class="txt" data-act="openDay">
        <div class="t1">${fmtDate(UI.sel, true, false)}</div>
        <div class="t2">${T('diff', diff)}${typeTxt ? ` <span style="color:${colorOf(f.type)};font-size:13px">· ${typeTxt}</span>` : ''}</div>
        ${extra ? `<div class="t3">${esc(extra)}</div>` : ''}
      </div>
      <div class="acts">
        <button class="ibtn" data-act="openDay" data-focus="note" aria-label="note">${ic('note')}</button>
        <button class="ibtn" data-act="openDay" data-focus="rem" aria-label="reminder">${ic('bell')}</button>
        <button class="ibtn" data-act="page" data-p="day" data-arg="${UI.sel}" aria-label="details">${L().dir === 'rtl' ? ic('chevL') : ic('chevR')}</button>
      </div>`;
  }

  function renderAll(anim) { applyLang(); applyTheme(); renderTop(); renderGrid(anim); renderTicker(); renderDayCard(); renderDrawer(); }

  function goMonth(delta) {
    let { y, m } = UI.view; m += delta; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; }
    UI.view = { y, m }; blip(520); renderTop(); renderGrid(delta > 0 ? 'next' : 'prev');
  }
  function selectDay(k, jump = true) {
    if (S.layout === 'ring' && inView(k) && $('#grid .dial')) return ringSelect(k, false);
    UI.sel = k; const p = P(k);
    if (jump && (p.y !== UI.view.y || p.m !== UI.view.m)) UI.view = { y: p.y, m: p.m };
    renderTop(); renderGrid(); renderDayCard();
  }

  /* ---------------- drawer ---------------- */
  function renderDrawer() {
    const chev = L().dir === 'rtl' ? ic('chevL') : ic('chevR');
    const it = (p, icon, label) => `<button class="ditem" data-act="page" data-p="${p}">${ic(icon)}<span class="grow">${label}</span>${chev}</button>`;
    $('#drawer').innerHTML = `
      <div class="dhead"><img src="icons/emblem.png" alt=""><button class="ibtn" data-act="closeTop">${ic('x')}</button></div>
      ${it('search', 'search', T('menuSearch'))}${it('customize', 'palette', T('menuCustomize'))}${it('themes', 'store', T('menuThemes'))}${it('team', 'users', T('menuTeam'))}${it('account', 'user', T('menuAccount'))}
      ${it('settings', 'settings', T('menuSettings'))}${it('about', 'info', T('menuAbout'))}`;
  }
  function openDrawer() { UI.drawerOpen = true; $('#drawer').classList.add('on'); $('#scrim').classList.add('on'); pushHist(); blip(600); }
  function closeDrawer() { UI.drawerOpen = false; $('#drawer').classList.remove('on'); syncScrim(); }
  function syncScrim() { $('#scrim').classList.toggle('on', UI.drawerOpen || UI.sheetOpen); }

  /* ---------------- history (Android back button) ---------------- */
  let histDepth = 0, suppressPop = 0;
  function pushHist() { history.pushState({ wr: ++histDepth }, ''); }
  window.addEventListener('popstate', () => {
    if (suppressPop > 0) { suppressPop--; return; }
    histDepth = Math.max(0, histDepth - 1);
    closeTopLayer(true);
  });
  function back() { if (histDepth > 0) history.back(); else closeTopLayer(true); }
  function closeTopLayer() {
    if (UI.sheetOpen) return closeSheet();
    if (UI.drawerOpen) return closeDrawer();
    if (UI.stack.length) return popPage();
  }

  /* ---------------- sheet ---------------- */
  let sheetOnClose = null;
  function openSheet(html, onClose) {
    const sh = $('#sheet'); sh.innerHTML = `<div class="grab"></div>${html}`; sh.scrollTop = 0;
    if (!UI.sheetOpen) pushHist();
    UI.sheetOpen = true; sheetOnClose = onClose || null; sh.classList.add('on'); syncScrim();
  }
  function closeSheet() {
    UI.sheetOpen = false; $('#sheet').classList.remove('on'); syncScrim();
    const cb = sheetOnClose; sheetOnClose = null; if (cb) cb();
  }
  function confirmBox(msg, onYes, danger) {
    openSheet(`<div class="dialog"><div class="dt">${esc(msg)}</div>
      <div class="row mt"><button class="btn ${danger ? 'danger' : ''}" data-act="dlgYes">${T('yes')}</button><button class="btn soft" data-act="back">${T('cancel')}</button></div></div>`);
    UI.dlgYes = onYes;
  }

  /* ---------------- assistant ---------------- */
  const ASSIST = window.WRAssistant ? WRAssistant.create({
    K, P, DN, addD, dow, today: todayK, lang: () => S.lang, work: () => S.work,
    shiftOf: k => shiftOf(k), isWork, isOff, vacOf, holOf, nm,
    vacations: () => S.vacations, holidays: () => S.holidays,
    shiftName: s => L().shift[s] || '—', fmtDate,
  }) : null;
  const AT = () => S.lang === 'ar'
    ? { title: 'المساعد الذكي', ph: 'اسأل عن دوامك أو إجازتك…', hi: 'هلا! أقدر أجاوبك عن دوامك وإجازاتك، وأضيف ملاحظات وتذكيرات، وأغيّر نظام عملك. كل شي يشتغل على جوالك بدون إنترنت.', yes: 'تأكيد', no: 'إلغاء', done: 'تم ✅', cancelled: 'تم الإلغاء.', send: 'إرسال' }
    : { title: 'Smart assistant', ph: 'Ask about your shift or vacation…', hi: 'Hi! I can answer questions about your shifts and vacations, add notes and reminders, and change your work system. Everything runs on your phone, offline.', yes: 'Confirm', no: 'Cancel', done: 'Done ✅', cancelled: 'Cancelled.', send: 'Send' };
  function openAssistant() {
    if (!UI.chat || UI.chatLang !== S.lang) { UI.chat = [{ me: false, text: AT().hi }]; UI.chatLang = S.lang; }
    renderAssistant(true);
  }
  function renderAssistant(focus) {
    const a = AT(); const last = UI.chat[UI.chat.length - 1];
    const msgs = UI.chat.map((m, i) => `<div class="msg ${m.me ? 'me' : 'bot'}">${esc(m.text).replace(/\n/g, '<br>')}${
      !m.me && m.action && i === UI.chat.length - 1 ? `<div class="row mt"><button class="btn sm" data-act="assistYes">${ic('check')} ${a.yes}</button><button class="btn soft sm" data-act="assistNo">${a.no}</button></div>` : ''}</div>`).join('');
    const chips = !last.action ? `<div class="aichips">${ASSIST.suggestions().map(s => `<button class="aichip" data-act="assistChip" data-v="${esc(s)}">${esc(s)}</button>`).join('')}</div>` : '';
    openSheet(`<div class="aihead"><span class="aistar">✨</span><b>${a.title}</b><button class="ibtn sm" data-act="back" aria-label="close">${ic('x')}</button></div>
      <div class="chat" id="chatLog">${msgs}</div>${chips}
      <div class="aiin"><input class="field" id="chatIn" placeholder="${a.ph}" autocomplete="off" enterkeyhint="send"><button class="btn" data-act="assistSend" aria-label="${a.send}">${L().dir === 'rtl' ? ic('arrowL') : ic('arrowR')}</button></div>`);
    const log = $('#chatLog'); if (log) log.scrollTop = log.scrollHeight;
    const inp = $('#chatIn');
    if (inp) {
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); assistAsk(inp.value); } });
      if (focus && !NATIVE) inp.focus();
    }
  }
  function assistAsk(text) {
    text = String(text || '').trim().slice(0, 300); if (!text) return;
    const last = UI.chat[UI.chat.length - 1]; if (last && last.action) delete last.action; // a new question drops a pending confirmation
    UI.chat.push({ me: true, text });
    let r; try { r = ASSIST.reply(text); } catch (e) { r = { text: S.lang === 'ar' ? 'صار خطأ، جرّب صياغة ثانية.' : 'Something went wrong, try rephrasing.' }; }
    UI.chat.push({ me: false, text: r.text, action: r.action });
    if (UI.chat.length > 60) UI.chat.splice(1, UI.chat.length - 60);
    blip(720, .04); renderAssistant(true);
  }
  function assistApply(act) {
    if (act.type === 'setWork') { S.work.start = act.start; S.work.cycle = act.cycle; }
    else if (act.type === 'addVacation') { if (!S.vacations.some(v => v.from === act.from && v.to === act.to && v.name === act.name)) S.vacations.push({ id: uid(), name: act.name, from: act.from, to: act.to }); }
    else if (act.type === 'addNote') { const old = S.notes[act.date]; S.notes[act.date] = (old ? old + '\n' : '') + act.text; S.notes[act.date] = S.notes[act.date].slice(0, 2000); }
    else if (act.type === 'addReminder') {
      const now = new Date(); const hm = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
      const fired = act.date < todayK() || (act.date === todayK() && act.time <= hm);
      const rem = { id: uid(), date: act.date, time: act.time, text: act.text, fired }; ensureNid(rem);
      S.reminders.push(rem);
      if (NATIVE) scheduleNative([rem]);
      else if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => { });
    }
    save(); renderMain();
  }

  /* ---------------- day sheet ---------------- */
  function dayHead(k, withClose = true) {
    const f = info(k); const t = f.type || (f.hol ? 'H' : null);
    const badge = t ? `<span class="badge" style="background:color-mix(in srgb, ${colorOf(t)} 16%, transparent);color:${colorOf(t)}"><span class="pill-dot" style="background:${colorOf(t)}"></span>${L().shift[t]}</span>` : `<span class="badge" style="color:var(--muted)">${T('noShift')}</span>`;
    return `<div class="shead"><div class="ico">${EMO[t] || EMO.none}</div><div class="grow"><div class="st">${fmtDate(k)}</div>${badge}</div>${withClose ? `<button class="xbtn" data-act="back">${ic('x')}</button>` : ''}</div>`;
  }
  function openDaySheet(k, focus) {
    const f = info(k);
    const chev = `<span class="chev">${L().dir === 'rtl' ? ic('chevL') : ic('chevR')}</span>`;
    const rems = f.rems.map(r => `<div class="lrow"><span>${ic('clock')}</span><div class="grow"><div class="l1">${esc(r.text || T('reminderNow'))}</div><div class="l2">${r.time}${r.fired ? ' ✓' : ''}</div></div><button class="ibtn sm" data-act="delRem" data-id="${r.id}">${ic('trash')}</button></div>`).join('');
    openSheet(`${dayHead(k)}
      <div class="acc ${!focus || focus === 'note' ? 'open' : ''}" id="accNote"><button data-act="acc">${chev}<div class="grow"><div class="a1">${T('addNote')}</div><div class="a2">${T('addNoteSub')}</div></div><span class="aic" style="background:#7c4ddb">${ic('note')}</span></button>
        <div class="abody"><textarea class="field" id="noteTxt" placeholder="${T('notePh')}">${esc(f.note)}</textarea></div></div>
      <div class="acc ${focus === 'rem' ? 'open' : ''}"><button data-act="acc">${chev}<div class="grow"><div class="a1">${T('setReminder')}</div><div class="a2">${T('setReminderSub')}</div></div><span class="aic" style="background:#2f6fe0">${ic('bell')}</span></button>
        <div class="abody">${rems}
          <div class="row mt"><input type="time" class="field" id="remTime" value="${isWork(f.shift) && S.work.times[f.shift] ? S.work.times[f.shift][0] : '09:00'}" style="flex:0 0 110px"><input class="field" id="remTxt" placeholder="${T('reminderPh')}"></div>
          <button class="btn soft block mt" data-act="addRem" data-k="${k}">${ic('plus')} ${T('add')}</button></div></div>
      ${isWork(f.shift) && !f.vac ? `<div class="acc ${focus === 'place' ? 'open' : ''}"><button data-act="acc">${chev}<div class="grow"><div class="a1">${T('workPlace')}</div><div class="a2">${f.remote ? '🏠 ' + T('remote') : '🏢 ' + T('office')}</div></div><span class="aic" style="background:#0e9f6e">🏠</span></button>
        <div class="abody"><div class="seg"><button class="${!f.remote ? 'on' : ''}" data-act="setRemote" data-k="${k}" data-v="0">🏢 ${T('office')}</button><button class="${f.remote ? 'on' : ''}" data-act="setRemote" data-k="${k}" data-v="1">🏠 ${T('remote')}</button></div></div></div>` : ''}
      <div class="acc ${focus === 'ot' ? 'open' : ''}"><button data-act="acc">${chev}<div class="grow"><div class="a1">${T('overtime')}</div><div class="a2">${f.ot.length ? '⏱️ ' + fmtH(Math.round(f.ot.reduce((a, o) => a + otHours(o), 0) * 10) / 10) : T('otSub')}</div></div><span class="aic" style="background:#e0662b">⏱️</span></button>
        <div class="abody">${f.ot.map(o => otRow(o)).join('')}${otForm(k)}</div></div>
      <div class="acc"><button data-act="page" data-p="day" data-arg="${k}">${chev}<div class="grow"><div class="a1">${T('viewDay')}</div><div class="a2">${T('viewDaySub')}</div></div><span class="aic" style="background:#10a59a">${ic('cal')}</span></button></div>
      <button class="btn block mt" data-act="saveNote" data-k="${k}">${ic('check')} ${T('save')}</button>`);
    if (focus === 'note') setTimeout(() => $('#noteTxt') && $('#noteTxt').focus(), 280);
    if (focus === 'ot' || focus === 'place') setTimeout(() => { const a = $('#sheet .acc.open'); if (a) a.scrollIntoView({ block: 'nearest' }); }, 60);
  }
  function openQuick(k) {
    const f = info(k); blip(880, .07);
    const times = isWork(f.shift) && S.work.times[f.shift] ? `<div class="lrow"><span>${ic('clock')}</span><div class="grow"><div class="l2">${T('shiftTime')}</div><div class="l1" dir="ltr" style="text-align:start">${S.work.times[f.shift][0]} – ${S.work.times[f.shift][1]}</div></div></div>` : '';
    const hij = HOLIDAYS.hijriLabel(k, S.lang);
    openSheet(`${dayHead(k)}<div class="card">${times}
      ${f.shift && f.vac ? `<div class="lrow"><span class="pill-dot" style="background:${colorOf(f.shift)}"></span><div class="grow"><div class="l2">${T('cycle')}</div><div class="l1">${L().shift[f.shift]}</div></div></div>` : ''}
      ${f.vac ? `<div class="lrow"><span>🏖️</span><div class="grow"><div class="l2">${T('vacation')}</div><div class="l1">${esc(f.vac.name)}</div></div></div>` : ''}
      ${f.hol ? `<div class="lrow"><span>🎉</span><div class="grow"><div class="l2">${T('holiday')}</div><div class="l1">${esc(nm(f.hol.name))}</div></div></div>` : ''}
      ${hij ? `<div class="lrow"><span>🌙</span><div class="grow"><div class="l2">${T('hijri')}</div><div class="l1">${esc(hij)}</div></div></div>` : ''}
      <div class="lrow"><span>⏳</span><div class="grow"><div class="l1">${T('diff', DN(k) - DN(todayK()))}</div></div></div></div>
      <button class="btn block" data-act="openDay" data-k="${k}">${ic('note')} ${T('addNote')} / ${T('setReminder')}</button>`);
  }

  /* ---------------- pages ---------------- */
  const PAGES = {};
  function openPage(name, arg) {
    if (UI.drawerOpen) { UI.drawerOpen = false; $('#drawer').classList.remove('on'); syncScrim(); }
    else pushHist();
    if (UI.sheetOpen) { UI.sheetOpen = false; $('#sheet').classList.remove('on'); syncScrim(); }
    UI.stack.push({ name, arg, st: {} }); renderPage(); blip(600);
  }
  function popPage() {
    const top = UI.stack[UI.stack.length - 1];
    if (top && top.name === 'work' && top.st.dirty) {
      pushHist(); // stay; re-arm back
      confirmBox(T('unsaved'), () => { top.st.dirty = false; closeSheet(); back(); });
      return;
    }
    UI.stack.pop(); const el = $('#pages').lastElementChild; if (el) el.remove();
    renderMain();
  }
  function renderMain() { renderTop(); renderGrid(); renderTicker(); renderDayCard(); }
  function renderPage(keepScroll) {
    const top = UI.stack[UI.stack.length - 1]; if (!top) return;
    const def = PAGES[top.name]; const wrap = $('#pages');
    let el = wrap.children[UI.stack.length - 1];
    const scroll = el && keepScroll ? el.querySelector('.pbody').scrollTop : 0;
    const backIco = L().dir === 'rtl' ? ic('arrowR') : ic('arrowL');
    const html = `<div class="phead"><button class="ibtn" data-act="back">${backIco}</button><h1>${def.title(top)}</h1><div class="spacer"></div></div><div class="pbody">${def.body(top)}</div>`;
    if (!el) { el = document.createElement('div'); el.className = 'page'; wrap.appendChild(el); }
    else el.style.animation = 'none';
    el.innerHTML = html;
    if (keepScroll) el.querySelector('.pbody').scrollTop = scroll;
    if (def.after) def.after(top, el);
  }
  const rerender = () => renderPage(true);
  const topPage = () => UI.stack[UI.stack.length - 1];
  const chevEnd = () => L().dir === 'rtl' ? ic('chevL') : ic('chevR');

  function dateStepper(id, k, extra = '') {
    return `<div class="dstep"><button class="cbtn" data-act="dstep" data-id="${id}" data-d="-1">${ic('minus')}</button>
      <div class="dval">${fmtDate(k, false)}</div><button class="cbtn" data-act="dstep" data-id="${id}" data-d="1">${ic('plus')}</button></div>
      <div class="row mt"><input class="field" data-dinput="${id}" placeholder="${T('datePh')}" inputmode="numeric" ${extra}><label class="dp">${ic('cal')}<input type="date" data-dpick="${id}" value="${k}"></label></div>`;
  }

  /* ---- day page ---- */
  PAGES.day = {
    title: () => T('dayDetails'),
    body: ({ arg: k }) => {
      const f = info(k); const hij = HOLIDAYS.hijriLabel(k, S.lang);
      const row = (icon, l2, l1) => `<div class="lrow"><span>${icon}</span><div class="grow"><div class="l2">${l2}</div><div class="l1">${l1}</div></div></div>`;
      const nav = `<div class="row" style="margin-bottom:12px"><button class="btn soft sm" data-act="dayNav" data-d="-1">${L().dir === 'rtl' ? ic('chevR') : ic('chevL')}</button><button class="btn soft sm" data-act="dayGo" data-k="${k}">${ic('cal')} ${T('showInCal')}</button><button class="btn soft sm" data-act="dayNav" data-d="1">${L().dir === 'rtl' ? ic('chevL') : ic('chevR')}</button></div>`;
      let week = '';
      for (let i = -3; i <= 3; i++) { const kk = addD(k, i); const s = info(kk).type; week += `<div class="sd" style="${i === 0 ? 'outline:2px solid var(--accent)' : ''}"><span>${L().wshort[dow(kk)]}</span><b>${P(kk).d}</b><i style="color:${colorOf(s)}">${s ? L().short[s] : '–'}</i></div>`; }
      return `${nav}${dayHead(k, false)}
        <div class="card">
          ${f.shift ? row(EMO[f.shift], T('cycle'), L().shift[f.shift]) : row('⚙️', T('cycle'), T('noShift'))}
          ${isWork(f.shift) && S.work.times[f.shift] ? row('🕒', T('shiftTime'), `<span dir="ltr">${S.work.times[f.shift][0]} – ${S.work.times[f.shift][1]}</span>`) : ''}
          ${f.vac ? row('🏖️', T('vacation'), esc(f.vac.name) + ` <span class="l2">(${fmtDate(f.vac.from, false, false)} – ${fmtDate(f.vac.to, false, false)})</span>`) : ''}
          ${f.hol ? row('🎉', T('holiday'), esc(nm(f.hol.name))) : ''}
          ${hij ? row('🌙', T('hijri'), esc(hij)) : ''}
          ${row('⏳', '', T('diff', DN(k) - DN(todayK())))}
        </div>
        <div class="card"><div class="strip" style="justify-content:space-between">${week}</div></div>
        <div class="card"><h3>📝 ${T('note')}</h3><textarea class="field" id="noteTxt" placeholder="${T('notePh')}">${esc(f.note)}</textarea>
          <button class="btn block mt" data-act="saveNote" data-k="${k}" data-stay="1">${ic('check')} ${T('save')}</button></div>
        <div class="card"><h3>🔔 ${T('reminders')}</h3>
          ${f.rems.length ? f.rems.map(r => `<div class="lrow"><span>${ic('clock')}</span><div class="grow"><div class="l1">${esc(r.text || T('reminderNow'))}</div><div class="l2">${r.time}${r.fired ? ' ✓' : ''}</div></div><button class="ibtn sm" data-act="delRem" data-id="${r.id}">${ic('trash')}</button></div>`).join('') : `<div class="empty" style="padding:8px">${T('noReminders')}</div>`}
          <div class="row mt"><input type="time" class="field" id="remTime" value="09:00" style="flex:0 0 110px"><input class="field" id="remTxt" placeholder="${T('reminderPh')}"></div>
          <button class="btn soft block mt" data-act="addRem" data-k="${k}">${ic('plus')} ${T('add')}</button></div>`;
    },
  };

  /* ---- search ---- */
  PAGES.search = {
    title: () => T('search'),
    body: (pg) => {
      const st = pg.st; st.tab = st.tab || 'date'; st.d1 = st.d1 || UI.sel; st.r1 = st.r1 || todayK(); st.r2 = st.r2 || addD(todayK(), 13);
      const tab = (id, icon, label) => `<button class="${st.tab === id ? 'on' : ''}" data-act="stab" data-t="${id}">${ic(icon)}${label}</button>`;
      let body = '';
      if (st.tab === 'date') {
        const f = info(st.d1); const t = f.type || (f.hol ? 'H' : null);
        body = `<div class="card"><label class="lab" style="text-align:center">${T('chooseDate')}</label>${dateStepper('d1', st.d1)}</div>
          <div class="rcard"><div class="rh" style="background:${t ? colorOf(t) : 'var(--muted)'}">${EMO[t] || EMO.none} ${t ? L().shift[t] : T('noShift')}</div>
          <div class="rb"><div class="w">${L().wdays[dow(st.d1)]}</div><div class="d">${fmtDate(st.d1, false)}</div>
          ${isWork(f.shift) && S.work.times[f.shift] ? `<div class="x" dir="ltr">🕒 ${S.work.times[f.shift][0]} – ${S.work.times[f.shift][1]}</div>` : ''}
          ${f.vac && f.shift ? `<div class="x">${T('cycle')}: <b style="color:${colorOf(f.shift)}">${L().shift[f.shift]}</b></div>` : ''}
          ${f.vac ? `<div class="x">🏖️ ${esc(f.vac.name)}</div>` : ''}${f.hol ? `<div class="x">🎉 ${esc(nm(f.hol.name))}</div>` : ''}
          ${f.note ? `<div class="x">📝 ${esc(f.note)}</div>` : ''}
          <div class="x" style="color:var(--accent);font-weight:700">${T('diff', DN(st.d1) - DN(todayK()))}</div>
          <button class="btn block mt" data-act="dayGo" data-k="${st.d1}">${ic('cal')} ${T('showInCal')}</button></div></div>`;
      } else if (st.tab === 'range') {
        let a = st.r1, b = st.r2; if (b < a) [a, b] = [b, a];
        const n = Math.min(DN(b) - DN(a) + 1, 366); const counts = {}; let rows = '';
        for (let i = 0; i < n; i++) {
          const k = addD(a, i); const f = info(k); const t = f.type || (f.hol ? 'H' : null);
          if (t) counts[t] = (counts[t] || 0) + 1;
          rows += `<div class="lrow" data-act="dayGo" data-k="${k}" style="cursor:pointer"><span class="pill-dot" style="background:${colorOf(t)}"></span><div class="grow"><div class="l1">${L().wdays[dow(k)]}</div><div class="l2">${fmtDate(k, false)}${f.hol ? ' · 🎉 ' + esc(nm(f.hol.name)) : ''}</div></div><span class="tag" style="color:${colorOf(t)}">${t ? L().shift[t] : '–'}</span>${chevEnd()}</div>`;
        }
        body = `<div class="card"><label class="lab" style="text-align:center">${T('from')}</label>${dateStepper('r1', st.r1)}
          <div style="height:14px"></div><label class="lab" style="text-align:center">${T('to')}</label>${dateStepper('r2', st.r2)}</div>
          <div class="sec-title">${T('summary')} · ${T('dayCount', n)}</div>
          <div class="counts">${Object.entries(counts).map(([t, c]) => `<span style="--c:${colorOf(t)}">${L().shift[t]}: ${c}</span>`).join('')}</div>
          <div class="card" style="padding:4px 12px">${rows}</div>`;
      } else {
        const td = todayK();
        const all = [...S.holidays.map(h => ({ ...h, kind: 'H', label: nm(h.name) })), ...S.vacations.map(v => ({ ...v, kind: 'V', label: v.name }))]
          .sort((a, b) => a.from < b.from ? -1 : 1);
        const up = all.filter(x => (x.to || x.from) >= td), past = all.filter(x => (x.to || x.from) < td).reverse();
        const r = x => { const d = DN(x.from) - DN(td); return `<div class="lrow" data-act="dayGo" data-k="${x.from}" style="cursor:pointer"><span>${EMO[x.kind]}</span><div class="grow"><div class="l1">${esc(x.label)}</div><div class="l2">${fmtDate(x.from, true)}${x.to && x.to !== x.from ? ' – ' + fmtDate(x.to, false) : ''}</div></div><span class="tag" style="color:var(--accent)">${T('diff', d)}</span></div>`; };
        body = all.length ? `${up.length ? `<div class="sec-title">${T('upcoming')}</div><div class="card" style="padding:4px 12px">${up.map(r).join('')}</div>` : ''}
          ${past.length ? `<div class="sec-title">${T('past')}</div><div class="card" style="padding:4px 12px">${past.map(r).join('')}</div>` : ''}`
          : `<div class="empty">${T('noHolidays')}</div><button class="btn soft block" data-act="page" data-p="share">${ic('download')} ${T('official')}</button>`;
      }
      return `<div class="seg tabs" style="margin-bottom:14px">${tab('date', 'cal', T('tabDate'))}${tab('range', 'list', T('tabRange'))}${tab('hol', 'star', T('tabHol'))}</div>${body}`;
    },
  };

  /* ---- customize hub ---- */
  PAGES.customize = {
    title: () => T('customize'),
    body: () => {
      const c = (p, emo, bg, t1, t2) => `<button class="mcard" data-act="page" data-p="${p}"><div class="big" style="background:${bg}">${emo}</div><div class="grow"><div class="mt1">${t1}</div><div class="mt2">${t2}</div></div>${chevEnd()}</button>`;
      return `<p class="sub">${T('customizeSub')}</p>
        ${c('work', '🗓️', '#e3edff', T('cWork'), T('cWorkSub'))}
        ${c('vacations', '🌴', '#fff4dc', T('cVac'), T('cVacSub'))}
        ${c('overtime', '⏱️', '#ffe6d9', T('overtime'), T('cOTSub'))}
        ${c('share', '🔁', '#efe6ff', T('cShare'), T('cShareSub'))}`;
    },
  };

  /* ---- work system ---- */
  const PRESETS = {
    p2w2: f => f.repeat(14) + 'R'.repeat(14), p2w1: f => f.repeat(14) + 'R'.repeat(7),
    p777: () => 'M'.repeat(7) + 'N'.repeat(7) + 'R'.repeat(7), p3333: () => 'MMMEEENNNRRR',
    p94: f => f.repeat(9) + 'R'.repeat(4), p44: f => f.repeat(4) + 'R'.repeat(4),
  };
  PAGES.work = {
    title: () => T('workSystem'),
    body: (pg) => {
      const st = pg.st;
      if (!st.draft) st.draft = JSON.parse(JSON.stringify(S.work)), st.first = 'M', st.count = 1;
      const d = st.draft; if (!validK(d.start)) d.start = todayK();
      const p = P(d.start);
      const types = ['M', 'E', 'N', 'R'];
      const times = ['M', 'E', 'N'].map(t => `<div class="tl"><span>${EMO[t]}</span>${L().shift[t]}</div>
        <div><label class="lab">${T('from')}</label><input type="time" class="field" data-time="${t}" data-i="0" value="${d.times[t][0]}"></div>
        <div><label class="lab">${T('to')}</label><input type="time" class="field" data-time="${t}" data-i="1" value="${d.times[t][1]}"></div>`).join('');
      const chips = d.cycle.split('').map((c, i) => `<span class="chip" style="--c:${colorOf(c)}">${i + 1}. ${L().short[c]}<button data-act="cdel" data-i="${i}">×</button></span>`).join('');
      let prev = '';
      for (let i = 0; i < 21; i++) { const k = addD(todayK(), i); const s = shiftOf(k, d); prev += `<div class="sd"><span>${L().wshort[dow(k)]}</span><b>${P(k).d}</b><i style="color:${colorOf(s)}">${s ? L().short[s] : '–'}</i></div>`; }
      return `
        <div class="card"><h3>${T('cycle')}</h3><p class="hint">${T('firstType')}</p>
          <div class="typepick">${types.map(t => `<button class="${st.first === t ? 'on' : ''}" style="--c:${colorOf(t)}" data-act="first" data-t="${t}"><span class="e">${EMO[t]}</span>${L().shift[t]}</button>`).join('')}</div>
          <p class="hint mt" style="margin-top:12px">${T('cycleHint')}</p>
          <div class="chips">${chips || `<span class="l2" style="color:var(--muted)">${T('emptyCycle')}</span>`}</div>
          <div class="row" style="margin-bottom:10px"><label class="lab" style="margin:0">${T('addCount')}</label>
            <div class="dstep" style="flex:0 0 140px"><button class="cbtn" data-act="cnt" data-d="-1">${ic('minus')}</button><div class="dval">${st.count}</div><button class="cbtn" data-act="cnt" data-d="1">${ic('plus')}</button></div></div>
          <div class="addrow">${types.map(t => `<button style="--c:${colorOf(t)}" data-act="cadd" data-t="${t}">+ ${L().short[t]}</button>`).join('')}</div>
          <div class="row mt"><span class="l2" style="color:var(--muted);font-size:13px">${T('cycleLen', d.cycle.length)}</span>${d.cycle ? `<button class="btn danger sm" style="flex:0 0 auto" data-act="cclear">${ic('trash')} ${T('clearCycle')}</button>` : ''}</div>
        </div>
        <div class="sec-title">${T('quick')}</div>
        ${Object.keys(PRESETS).map(k => `<button class="preset" data-act="preset" data-p="${k}">${ic('zap')} ${T(k)}</button>`).join('')}
        <div class="sec-title">${T('cycleStart')}</div>
        <div class="card"><div class="dstep"><button class="cbtn" data-act="wstart" data-d="-1">${ic('minus')}</button><div class="dval">${fmtDate(d.start, true)}</div><button class="cbtn" data-act="wstart" data-d="1">${ic('plus')}</button></div>
          <div class="ymd"><div><label class="lab">${T('day')}</label><input class="field" data-ymd="d" inputmode="numeric" value="${p.d}"></div><div><label class="lab">${T('month')}</label><input class="field" data-ymd="m" inputmode="numeric" value="${p.m + 1}"></div><div><label class="lab">${T('year')}</label><input class="field" data-ymd="y" inputmode="numeric" value="${p.y}"></div></div></div>
        <div class="sec-title">🏠 ${T('remoteWork')}</div>
        <div class="card"><p class="hint">${T('remoteDaysHint')}</p><div class="wdpick">${[0, 1, 2, 3, 4, 5, 6].map(i => (S.weekStart + i) % 7).map(n => `<button class="${(d.remoteDays || []).includes(n) ? 'on' : ''}" data-act="rday" data-v="${n}">${L().wshort[n]}</button>`).join('')}</div><p class="hint" style="margin:10px 0 0">${T('remoteMore')}</p></div>
        <div class="sec-title">${T('shiftTimes')}</div>
        <div class="card"><div class="times">${times}</div></div>
        <div class="sec-title">${T('preview')}</div>
        <div class="card"><div class="strip">${prev}</div></div>
        <div class="stickybar"><button class="btn block" data-act="saveWork">${ic('check')} ${T('saveWork')}</button></div>`;
    },
  };

  /* ---- overtime ---- */
  function otKind(k) { const s = shiftOf(k); return isWork(s) && !vacOf(k) && !holOf(k) ? 'after' : 'off'; }
  function otForm(k) {
    const kind = otKind(k); const s = shiftOf(k);
    const from = kind === 'after' && S.work.times[s] ? S.work.times[s][1] : '08:00';
    const to = (kind === 'after' ? (() => { const m = (mins(from) + 180) % 1440; return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`; })() : '16:00');
    return `<div class="otkind ${kind}">${kind === 'after' ? '🕔 ' + T('otAfter') + (s ? ` · ${L().shift[s]}` : '') : '🌴 ' + T('otOff') + (holOf(k) ? ` · ${esc(nm(holOf(k).name))}` : vacOf(k) ? ` · ${esc(vacOf(k).name)}` : '')}</div>
      <div class="row mt"><div><label class="lab">${T('from')}</label><input type="time" class="field" id="otFrom" value="${from}"></div><div><label class="lab">${T('to')}</label><input type="time" class="field" id="otTo" value="${to}"></div></div>
      <input class="field mt" id="otNote" maxlength="120" placeholder="${T('otNotePh')}">
      <button class="btn soft block mt" data-act="otAdd" data-k="${k}">${ic('plus')} ${T('otAdd')}</button>`;
  }
  const otRow = (o, withDate) => `<div class="lrow"><span style="font-size:20px">${o.kind === 'after' ? '🕔' : '🌴'}</span><div class="grow">
      <div class="l1">${withDate ? fmtDate(o.date, true, false) + ' · ' : ''}${fmtH(otHours(o))}</div>
      <div class="l2"><bdi dir="ltr">${o.from} – ${o.to}</bdi> · ${o.kind === 'after' ? T('otAfter') : T('otOff')}${o.note ? ' · ' + esc(o.note) : ''}</div></div>
      <button class="ibtn sm" data-act="otDel" data-id="${o.id}">${ic('trash')}</button></div>`;
  PAGES.overtime = {
    title: () => T('overtime'),
    body: (pg) => {
      const st = pg.st; st.d = st.d || UI.sel; if (!st.ym) { const p = P(UI.sel); st.ym = [p.y, p.m]; }
      const [y, m] = st.ym; const pre = `${y}-${pad(m + 1)}`;
      const list = S.overtime.filter(o => o.date.startsWith(pre)).sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.from < b.from ? -1 : 1);
      const sum = k => Math.round(list.filter(o => !k || o.kind === k).reduce((a, o) => a + otHours(o), 0) * 10) / 10;
      const rtl = L().dir === 'rtl';
      return `<div class="card"><h3>${T('otAdd')}</h3>${dateStepper('d', st.d)}<div style="height:10px"></div>${otForm(st.d)}</div>
        <div class="row" style="margin:16px 0 8px"><button class="btn soft sm" style="flex:0 0 auto" data-act="otMon" data-d="-1">${rtl ? ic('chevR') : ic('chevL')}</button>
          <div style="text-align:center;font-weight:800">${L().months[m]} ${y}</div><button class="btn soft sm" style="flex:0 0 auto" data-act="otMon" data-d="1">${rtl ? ic('chevL') : ic('chevR')}</button></div>
        <div class="otsum"><div><b>${fmtH(sum('after'))}</b><span>${T('otAfter')}</span></div><div><b>${fmtH(sum('off'))}</b><span>${T('otOff')}</span></div><div class="tot"><b>${fmtH(sum())}</b><span>${T('otTotal')}</span></div></div>
        <div class="card" style="padding:4px 12px">${list.length ? list.map(o => otRow(o, true)).join('') : `<div class="empty" style="padding:12px">${T('otNone')}</div>`}</div>`;
    },
  };

  /* ---- vacations ---- */
  PAGES.vacations = {
    title: () => T('vacations'),
    body: () => {
      const list = [...S.vacations].sort((a, b) => a.from < b.from ? -1 : 1);
      const rows = list.map(v => {
        const n = DN(v.to) - DN(v.from) + 1; let ret = '';
        if (S.work.cycle) for (let i = 1; i < 400; i++) { const k = addD(v.to, i); if (!isOff(k)) { ret = T('returnOn', fmtDate(k, true, false)); break; } }
        return `<div class="lrow"><span style="font-size:22px">🏖️</span><div class="grow" data-act="dayGo" data-k="${v.from}" style="cursor:pointer"><div class="l1">${esc(v.name)}</div><div class="l2">${fmtDate(v.from, false)} – ${fmtDate(v.to, false)} · ${T('nDays', n)}</div>${ret ? `<div class="l2" style="color:var(--accent)">${ret}</div>` : ''}</div>
          ${String(v.id).startsWith('rq_') ? `<span class="tag appr">✅ ${T('approvedByLeader')}</span>` : `<button class="ibtn sm" data-act="editVac" data-id="${v.id}">${ic('edit')}</button><button class="ibtn sm" data-act="delVac" data-id="${v.id}">${ic('trash')}</button>`}</div>`;
      }).join('');
      return `<button class="btn block" data-act="editVac" style="margin-bottom:14px">${ic('plus')} ${T('addVac')}</button>
        ${list.length ? `<div class="card" style="padding:4px 12px">${rows}</div>` : `<div class="empty">🌴<br>${T('noVac')}</div>`}`;
    },
    after: () => teamSync(),
  };
  function openVacForm(id) {
    const v = S.vacations.find(x => x.id === id) || { name: '', from: UI.sel, to: addD(UI.sel, 6) };
    openSheet(`<div class="dialog"><div class="dt">${id ? T('editVac') : T('addVac')}</div>
      <label class="lab">${T('vacName')}</label><input class="field" id="vName" placeholder="${T('vacNamePh')}" value="${esc(v.name)}">
      <div class="row mt"><div><label class="lab">${T('start')}</label><input type="date" class="field" id="vFrom" value="${v.from}"></div><div><label class="lab">${T('end')}</label><input type="date" class="field" id="vTo" value="${v.to}"></div></div>
      <button class="btn block mt" data-act="saveVac" data-id="${id || ''}">${ic('check')} ${T('save')}</button></div>`);
  }

  /* ---- share / import ---- */
  const b64e = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const b64d = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
  const rle = s => (s.match(/(.)\1*/g) || []).map(r => r.length + r[0]).join('');
  const unrle = s => (s.match(/\d+[MENR]/g) || []).map(x => x.slice(-1).repeat(Math.min(+x.slice(0, -1), 400))).join('');
  function workCode() {
    if (!S.work.cycle) return '';
    const t = S.work.times; return 'WRS1.' + b64e(JSON.stringify({ s: S.work.start, c: rle(S.work.cycle), t: [t.M, t.E, t.N].map(x => x.join('-')).join(',') }));
  }
  function parseWorkCode(code) {
    const m = (code || '').trim().match(/WRS1\.([A-Za-z0-9_-]+)/); if (!m) return null;
    try {
      const o = JSON.parse(b64d(m[1])); const cyc = unrle(o.c || '');
      if (!cyc || !validK(o.s)) return null;
      const tt = (o.t || '').split(',').map(x => x.split('-')); const ok = x => x && x.length === 2 && x.every(v => /^\d{2}:\d{2}$/.test(v));
      return { start: o.s, cycle: cyc, times: { M: ok(tt[0]) ? tt[0] : S.work.times.M, E: ok(tt[1]) ? tt[1] : S.work.times.E, N: ok(tt[2]) ? tt[2] : S.work.times.N } };
    } catch (e) { return null; }
  }
  function holCode() {
    const arr = [...S.holidays.map(h => ['H', nm(h.name), h.from, h.to || h.from]), ...S.vacations.map(v => ['V', v.name, v.from, v.to])];
    return arr.length ? 'WRH1.' + b64e(JSON.stringify(arr)) : '';
  }
  function importHolCode(code) {
    const m = (code || '').trim().match(/WRH1\.([A-Za-z0-9_-]+)/); if (!m) return -1;
    try {
      const arr = JSON.parse(b64d(m[1])); let n = 0;
      arr.forEach(([kind, name, from, to]) => {
        if (!validK(from) || !validK(to) || typeof name !== 'string') return;
        if (kind === 'V') { if (!S.vacations.some(v => v.from === from && v.to === to && v.name === name)) { S.vacations.push({ id: uid(), name: name.slice(0, 80), from, to }); n++; } }
        else if (!S.holidays.some(h => h.from === from && nm(h.name) === name)) { S.holidays.push({ id: uid(), name: name.slice(0, 80), from, to }); n++; }
      });
      return n;
    } catch (e) { return -1; }
  }
  PAGES.share = {
    title: () => T('share'),
    body: (pg) => {
      const st = pg.st; st.country = st.country || 'SA'; st.year = st.year || P(todayK()).y;
      const code = workCode(); const hc = st.showHol ? holCode() : '';
      const C = HOLIDAYS.COUNTRIES; const y0 = P(todayK()).y;
      const hols = [...S.holidays].sort((a, b) => a.from < b.from ? -1 : 1);
      return `
        <div class="card"><h3>📤 ${T('myCode')}</h3><p class="hint">${T('myCodeSub')}</p>
          ${code ? `<code class="code" id="myCode">${code}</code><div class="row mt"><button class="btn soft sm" data-act="copy" data-v="${code}">${ic('copy')} ${T('copy')}</button><button class="btn soft sm" data-act="shareTxt" data-v="${code}">${ic('share')} ${T('shareBtn')}</button></div>`
          : `<div class="empty" style="padding:6px">${T('emptyCycle')}</div>`}</div>
        <div class="card"><h3>📥 ${T('importWork')}</h3><textarea class="field" id="impWork" placeholder="${T('importPh')}" style="min-height:70px;direction:ltr"></textarea>
          <button class="btn block mt" data-act="impWork">${ic('download')} ${T('importBtn')}</button></div>
        <div class="card"><h3>🎉 ${T('official')}</h3><p class="hint">${T('officialSub')}</p>
          <div class="row"><div><label class="lab">${T('country')}</label><select class="field" data-bind="country">${Object.entries(C).map(([k, c]) => `<option value="${k}" ${st.country === k ? 'selected' : ''}>${c[S.lang]}</option>`).join('')}</select></div>
          <div style="flex:0 0 110px"><label class="lab">${T('year')}</label><select class="field" data-bind="year">${[y0 - 1, y0, y0 + 1, y0 + 2].map(y => `<option ${st.year == y ? 'selected' : ''}>${y}</option>`).join('')}</select></div></div>
          <button class="btn block mt" data-act="addPreset">${ic('plus')} ${T('addPreset')}</button>
          <div class="sec-title">${T('customHol')}</div>
          <input class="field" id="hName" placeholder="${T('holName')}"><div class="row mt"><input type="date" class="field" id="hFrom" value="${UI.sel}"><input type="date" class="field" id="hTo" value="${UI.sel}"></div>
          <button class="btn soft block mt" data-act="addHol">${ic('plus')} ${T('add')}</button>
          <div class="mt">${hols.length ? hols.map(h => `<div class="lrow"><span>🎉</span><div class="grow" data-act="dayGo" data-k="${h.from}" style="cursor:pointer"><div class="l1">${esc(nm(h.name))}</div><div class="l2">${fmtDate(h.from, true)}${h.to && h.to !== h.from ? ' – ' + fmtDate(h.to, false) : ''}</div></div><button class="ibtn sm" data-act="delHol" data-id="${h.id}">${ic('trash')}</button></div>`).join('') + `<button class="btn danger sm block mt" data-act="clearHol">${ic('trash')} ${T('clearOfficial')}</button>` : `<div class="empty" style="padding:8px">${T('noOfficial')}</div>`}</div></div>
        <div class="card"><h3>🔁 ${T('holCode')}</h3><p class="hint">${T('holCodeSub')}</p>
          ${hc ? `<code class="code">${hc}</code><div class="row mt"><button class="btn soft sm" data-act="copy" data-v="${hc}">${ic('copy')} ${T('copy')}</button><button class="btn soft sm" data-act="shareTxt" data-v="${hc}">${ic('share')} ${T('shareBtn')}</button></div>`
          : `<button class="btn soft block" data-act="genHol">${ic('upload')} ${T('exportHol')}</button>`}
          <textarea class="field mt" id="impHol" placeholder="${T('importPh')}" style="min-height:64px;direction:ltr"></textarea>
          <button class="btn block mt" data-act="impHol">${ic('download')} ${T('importHol')}</button></div>
        <div class="card"><h3>💾 ${T('backup')}</h3><p class="hint">${T('backupSub')}</p>
          <div class="row"><button class="btn soft sm" data-act="exportFile">${ic('upload')} ${T('exportFile')}</button><label class="btn soft sm" style="cursor:pointer">${ic('download')} ${T('importFile')}<input type="file" accept="application/json,.json" id="impFile" hidden></label></div></div>`;
    },
  };

  /* ---- my team (cloud) ---- */
  const KINDS = ['annual', 'sick', 'emergency', 'remote', 'other'];
  const ST_COL = { pending: 'var(--sat)', approved: 'var(--c-R)', rejected: 'var(--hol)' };
  PAGES.team = {
    title: () => T('menuTeam'),
    body: (pg) => {
      const st = pg.st;
      if (!S.team) {
        return `<div class="card" style="text-align:center"><div style="font-size:46px">👥</div><h3>${T('teamJoinT')}</h3><p class="hint">${T('teamIntro')}</p></div>
          <div class="card"><label class="lab">${T('teamCode')}</label><input class="field" id="tmCode" maxlength="6" autocapitalize="characters" dir="ltr" style="text-align:center;letter-spacing:6px;font-weight:800;font-size:20px" placeholder="ABC123">
            <label class="lab mt" style="margin-top:12px">${T('yourName')}</label><input class="field" id="tmName" maxlength="60" value="${esc(st.name || '')}">
            <button class="btn block mt" data-act="teamJoin">${ic('users')} ${T('teamJoin')}</button></div>
          <p class="hint" style="text-align:center">${T('teamPrivacy')}</p>`;
      }
      st.r1 = st.r1 || addD(todayK(), 7); st.r2 = st.r2 || addD(st.r1, 4); st.kind = st.kind || 'annual';
      if (st.r2 < st.r1) st.r2 = st.r1;
      const reqs = S.team.reqs || [];
      const rq = r => `<div class="lrow"><span class="pill-dot" style="background:${ST_COL[r.status]}"></span><div class="grow">
          <div class="l1">${T('k_' + r.kind)} · ${fmtDate(r.from_date, false, false)}${r.to_date !== r.from_date ? ' – ' + fmtDate(r.to_date, false, false) : ''}</div>
          <div class="l2">${T('dayCount', DN(r.to_date) - DN(r.from_date) + 1)}${r.note ? ' · ' + esc(r.note) : ''}${r.files && r.files.length ? ` · 📎 ${r.files.length}` : ''}</div>
          ${r.status === 'approved' ? `<div class="l2" style="color:var(--c-R)">${r.kind === 'remote' ? '🏠 ' + T('remoteAdded') : '🏖️ ' + T('addedToVac')}</div>` : ''}
          ${r.reply ? `<div class="l2">💬 ${T('leaderReply')}: ${esc(r.reply)}</div>` : ''}</div>
          <span class="tag" style="color:${ST_COL[r.status]}">${T('st_' + r.status)}</span>
          ${r.status === 'pending' ? `<button class="ibtn sm" data-act="teamCancel" data-id="${r.id}">${ic('x')}</button>` : ''}</div>`;
      const last = S.team.lastSync ? new Date(S.team.lastSync).toLocaleTimeString(S.lang === 'ar' ? 'ar' : 'en', { hour: '2-digit', minute: '2-digit' }) : '–';
      return `<div class="card"><div class="lrow"><span style="font-size:26px">👥</span><div class="grow"><div class="l1">${esc(S.team.teamName || '')}</div><div class="l2">${esc(S.team.name || '')} · ${T('lastSync')} ${last}</div></div>
          <button class="btn soft sm" style="flex:0 0 auto" data-act="teamSync">${ic('refresh')}</button></div></div>
        <div class="sec-title">${T('requestLeave')}</div>
        <div class="card"><div class="seg" style="margin-bottom:12px">${KINDS.map(k => `<button class="${st.kind === k ? 'on' : ''}" data-act="teamKind" data-v="${k}">${T('k_' + k)}</button>`).join('')}</div>
          <label class="lab" style="text-align:center">${T('from')}</label>${dateStepper('r1', st.r1)}
          <div style="height:12px"></div><label class="lab" style="text-align:center">${T('to')}</label>${dateStepper('r2', st.r2)}
          <p class="hint" style="text-align:center;margin-top:10px">${T('dayCount', DN(st.r2) - DN(st.r1) + 1)}</p>
          <textarea class="field" id="tmNote" maxlength="300" placeholder="${T('notePh2')}" style="min-height:64px">${esc(st.note || '')}</textarea>
          ${st.kind !== 'remote' ? `<label class="attach mt">${ic('upload')}<span class="grow">${st.file ? '📎 ' + esc(st.file.name) : T('attachProof')}</span>${st.file ? `<button class="ibtn sm" data-act="clearFile">${ic('x')}</button>` : ''}<input type="file" id="tmFile" accept="image/*,application/pdf" hidden></label>` : ''}
          <button class="btn block mt" data-act="teamRequest">${ic('upload')} ${T('sendRequest')}</button></div>
        <div class="sec-title">${T('myRequests')}</div>
        <div class="card" style="padding:4px 12px">${reqs.length ? reqs.map(rq).join('') : `<div class="empty" style="padding:10px">${T('noRequests')}</div>`}</div>
        <button class="btn danger block mt" data-act="teamLeave">${ic('trash')} ${T('leaveTeam')}</button>`;
    },
  };

  /* proof attachments: images are downscaled to JPEG, PDFs are sent as-is (max 3 MB) */
  const fileB64 = blob => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(blob); });
  async function prepFile(file) {
    if (file.type === 'application/pdf') { if (file.size > 3e6) throw 'big'; return { name: file.name, mime: 'application/pdf', b64: await fileB64(file) }; }
    if (!/^image\//.test(file.type)) throw 'type';
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
      const sc = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * sc); c.height = Math.round(img.naturalHeight * sc);
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      const blob = await new Promise(res => c.toBlob(res, 'image/jpeg', 0.82));
      if (blob.size > 3e6) throw 'big';
      return { name: file.name.replace(/\.[^.]+$/, '') + '.jpg', mime: 'image/jpeg', b64: await fileB64(blob) };
    } catch (e) { if (e === 'big') throw e; throw 'type'; } finally { URL.revokeObjectURL(url); }
  }

  /* team sync: pushes my schedule/leaves, pulls request decisions and leader edits */
  const workPayload = () => ({ start: S.work.start, cycle: S.work.cycle, times: S.work.times, remoteDays: S.work.remoteDays || [] });
  const otPayload = () => S.overtime.filter(o => o.date >= addD(todayK(), -400)).map(o => ({ date: o.date, kind: o.kind, from: o.from, to: o.to, h: otHours(o), note: o.note || '' }));
  const vacPayload = () => S.vacations.filter(v => !String(v.id).startsWith('rq_')).map(v => ({ name: v.name, from: v.from, to: v.to }));
  let syncing = false;
  async function teamSync(opts = {}) {
    if (!S.team || !window.CLOUD || syncing) return;
    syncing = true;
    try {
      const d = await CLOUD.rpc('wr_sync', { p_token: S.team.token, p_work: opts.pushWork ? workPayload() : null, p_vacations: vacPayload(), p_overtime: otPayload(), p_remote: S.remote });
      const before = {}; (S.team.reqs || []).forEach(r => { before[r.id] = r.status; });
      let changed = false;
      d.requests.forEach(r => {
        if (before[r.id] && before[r.id] !== r.status && r.status !== 'pending') {
          const msg = T(r.status === 'approved' ? (r.kind === 'remote' ? 'remApproved' : 'reqApproved') : 'reqRejected', `${fmtDate(r.from_date, false, false)}${r.to_date !== r.from_date ? ' – ' + fmtDate(r.to_date, false, false) : ''}`);
          toast(msg); pingNow(msg);
        }
      });
      // approved requests appear as private vacations in the calendar
      const appr = d.requests.filter(r => r.status === 'approved' && r.kind !== 'remote');
      const keep = new Set(appr.map(r => 'rq_' + r.id));
      const nv = S.vacations.filter(v => !String(v.id).startsWith('rq_') || keep.has(v.id));
      appr.forEach(r => { const id = 'rq_' + r.id; const name = T('vacOfKind', T('k_' + r.kind)); const ex = nv.find(v => v.id === id);
        if (!ex) nv.push({ id, name, from: r.from_date, to: r.to_date }); else Object.assign(ex, { name, from: r.from_date, to: r.to_date }); });
      if (JSON.stringify(nv) !== JSON.stringify(S.vacations)) { S.vacations = nv; changed = true; }
      // schedule edited by the team leader
      const m = d.member;
      if (m.work_by === 'leader' && m.work && m.work.cycle && (!S.team.appliedAt || m.work_at > S.team.appliedAt)) {
        S.work = { start: m.work.start, cycle: m.work.cycle, times: Object.assign({}, S.work.times, m.work.times || {}), remoteDays: m.work.remoteDays || S.work.remoteDays || [] };
        changed = true; toast('🗓️ ' + T('schedUpdated')); pingNow(T('schedUpdated'));
      }
      S.team.appliedAt = m.work_at;
      const remSig = x => JSON.stringify((x || []).filter(r => r.kind === 'remote' && r.status === 'approved').map(r => [r.from_date, r.to_date]));
      if (remSig(S.team.reqs) !== remSig(d.requests)) changed = true;
      S.team.teamName = d.team_name; S.team.reqs = d.requests; S.team.lastSync = Date.now();
      save();
      if (changed) renderMain();
      if (topPage() && ['team', 'vacations'].includes(topPage().name)) rerender();
      if (opts.manual) toast('✅ ' + T('synced'));
    } catch (e) {
      if (e.code === 'bad_member') { S.team = null; save(); toast(T('removedFromTeam')); if (topPage() && topPage().name === 'team') rerender(); }
      else if (opts.manual) toast(e.code === 'offline' ? T('offline') : '⚠️ ' + e.message);
    } finally { syncing = false; }
  }

  /* ---- themes ---- */
  PAGES.themes = {
    title: () => T('themes'),
    body: () => {
      const mini = v => { let s = ''; const cs = ['M', 'M', 'N', 'N', 'R', 'R', 'E']; for (let i = 0; i < 21; i++) s += `<i style="background:var(--c-${cs[(i + Math.floor(i / 7)) % 7]});opacity:.85"></i>`; return `<div class="mini" style="background:${v.card2}">${s}</div>`; };
      const cards = Object.entries(THEMES).map(([id, th]) => `<button class="tcard ${S.theme === id ? 'on' : ''}" data-act="theme" data-id="${id}" style="background:linear-gradient(180deg, ${th.v.bg}, ${th.v.bg2});color:${th.v.text};${S.theme === id ? `border-color:${th.v.accent}` : ''}">
          <div class="tn">${th.n[S.lang]}</div>${mini(th.v)}
          <div class="tf"><span class="sw"><i style="background:${th.v.accent}"></i><i style="background:${th.v.fri}"></i><i style="background:${th.v.sat}"></i></span>
          <span class="ab" style="background:${S.theme === id ? th.v.accent : th.v.card2};color:${S.theme === id ? '#fff' : th.v.text}">${S.theme === id ? '✓ ' + T('applied') : T('apply')}</span></div></button>`).join('');
      const hue = t => `<div class="huelab">${EMO[t]} ${L().shift[t]}</div><div class="hue" style="--c:var(--c-${t})"><input type="range" min="0" max="360" value="${S.hues[t]}" data-hue="${t}"><span class="sw"></span></div>`;
      const lay = (id, prev, label, tag = '') => `<button class="tcard lay ${S.layout === id ? 'on' : ''}" data-act="setLayout" data-v="${id}">
          <div class="tn">${label}${tag ? ` <em class="newtag">${tag}</em>` : ''}</div><div class="lprev">${prev}</div>
          <div class="tf"><span></span><span class="ab" style="background:${S.layout === id ? 'var(--accent)' : 'var(--card2)'};color:${S.layout === id ? '#fff' : 'var(--text)'}">${S.layout === id ? '✓ ' + T('applied') : T('apply')}</span></div></button>`;
      const gridPrev = () => { let s = ''; const cs = ['M', 'M', 'N', 'N', 'R', 'R', 'E']; for (let i = 0; i < 21; i++) s += `<i style="background:var(--c-${cs[(i + Math.floor(i / 7)) % 7]})"></i>`; return `<div class="mini">${s}</div>`; };
      const ringPrev = () => { const cs = ['M', 'M', 'M', 'N', 'N', 'N', 'R', 'R', 'R', 'M', 'M', 'M', 'N', 'N', 'N', 'R', 'R', 'R']; const n = cs.length; let p = '';
        cs.forEach((c, i) => { const a0 = i * 360 / n + 2, a1 = (i + 1) * 360 / n - 2; const pt = (r, a) => { const t = (a - 90) * Math.PI / 180; return `${(50 + r * Math.cos(t)).toFixed(1)} ${(50 + r * Math.sin(t)).toFixed(1)}`; };
          p += `<path d="M${pt(46, a0)}A46 46 0 0 1 ${pt(46, a1)}L${pt(30, a1)}A30 30 0 0 0 ${pt(30, a0)}Z" fill="var(--c-${c})" opacity="${c === 'R' ? .35 : .9}"/>`; });
        return `<svg viewBox="0 0 100 100" class="rprev">${p}<circle cx="50" cy="50" r="22" fill="var(--solid)"/><text x="50" y="55" text-anchor="middle" font-size="16" font-weight="800" fill="var(--accent)">23</text></svg>`; };
      return `<div class="sec-title">${T('calStyle')}</div><div class="tgrid">${lay('grid', gridPrev(), T('styleGrid'))}${lay('ring', ringPrev(), T('styleRing'), T('newTag'))}</div>
        <div class="sec-title">${T('themes')}</div><div class="tgrid">${cards}</div>
        <div class="card"><h3 style="text-align:center">${T('shiftColors')}</h3>${['M', 'E', 'N', 'R', 'V'].map(hue).join('')}
          <button class="btn ghost block" data-act="resetHues">${ic('refresh')} ${T('resetDefault')}</button></div>`;
    },
  };

  /* ---- settings ---- */
  PAGES.settings = {
    title: () => T('settings'),
    body: () => {
      const dark = THEMES[S.theme].dark;
      const seg = (items) => `<div class="seg">${items.map(([on, act, label, extra = '']) => `<button class="${on ? 'on' : ''}" data-act="${act}" ${extra}>${label}</button>`).join('')}</div>`;
      const sw = (key, label, icon) => `<div class="lrow"><span style="color:var(--accent)">${icon}</span><div class="grow"><div class="l1">${label}</div></div><label class="switch"><input type="checkbox" data-tk="${key}" ${S.ticker[key] ? 'checked' : ''}><span></span></label></div>`;
      const np = NATIVE ? (UI.nativePerm === 'granted' ? 'granted' : UI.nativePerm === 'denied' ? 'denied' : 'default') : ('Notification' in window) ? Notification.permission : 'na';
      return `
        <div class="sec-title">${T('account')}</div>
        <button class="card lrow accrow" data-act="page" data-p="account"><span style="color:var(--accent)">${ic(ACC ? 'cloud' : 'user')}</span><div class="grow"><div class="l1">${ACC ? esc(ACC.email || ACC.name || T('linked')) : T('linkAccount')}</div><div class="l2">${ACC ? T('autoBackupOn') : T('linkAccountSub')}</div></div>${L().dir === 'rtl' ? ic('chevL') : ic('chevR')}</button>
        <div class="sec-title">${T('language')}</div>${seg([[S.lang === 'en', 'setLang', 'English', 'data-v="en"'], [S.lang === 'ar', 'setLang', 'العربية', 'data-v="ar"']])}
        <div class="sec-title">${T('appearance')}</div>${seg([[dark, 'setMode', '🌙 ' + T('dark'), 'data-v="dark"'], [!dark, 'setMode', '☀️ ' + T('light'), 'data-v="light"']])}
        <div class="sec-title">${T('weekStart')}</div>${seg([[S.weekStart === 1, 'setWs', L().wdays[1], 'data-v="1"'], [S.weekStart === 0, 'setWs', L().wdays[0], 'data-v="0"'], [S.weekStart === 6, 'setWs', L().wdays[6], 'data-v="6"']])}
        <div class="sec-title">${T('fontSize')}</div>
        <div class="fsgrid">${[['xl', 'fsXL'], ['l', 'fsL'], ['m', 'fsM'], ['s', 'fsS']].map(([k, l]) => `<button class="${S.fontSize === k ? 'on' : ''}" data-act="setFs" data-v="${k}" style="font-size:${FS[k] - 4}px">15<small>${T(l)}</small></button>`).join('')}</div>
        <div class="sec-title">${T('ticker')}</div>
        <div class="card" style="padding:2px 12px">${sw('show', T('showTicker'), '📰')}${sw('vac', T('tkVac'), '🏖️')}${sw('ret', T('tkRet'), '💼')}${sw('change', T('tkChange'), '🔄')}${sw('done', T('tkDone'), '📊')}</div>
        <div class="sec-title">${T('sounds')}</div>
        <div class="card" style="padding:2px 12px"><div class="lrow"><span style="color:var(--accent)">${ic('sound')}</span><div class="grow"><div class="l1">${T('soundsOn')}</div></div><label class="switch"><input type="checkbox" data-set="sounds" ${S.sounds ? 'checked' : ''}><span></span></label></div></div>
        <div class="sec-title">${T('notifications')}</div>
        <div class="card">${np === 'granted' ? `<div class="l1">✅ ${T('notifOn')}</div>` : np === 'denied' ? `<div class="l2">⛔ ${T('notifDenied')}</div>` : np === 'na' ? `<div class="l2">${T('notifNA')}</div>` : `<button class="btn soft block" data-act="notif">${ic('bell')} ${T('enableNotif')}</button>`}</div>
        <div class="sec-title">${T('data')}</div>
        <button class="btn danger block" data-act="resetAll">${ic('trash')} ${T('resetAll')}</button>`;
    },
  };

  /* ---- about ---- */
  PAGES.about = {
    title: () => T('about'),
    body: () => `<img class="about-logo" src="icons/emblem.png" alt="WorkRoster"><div class="brand"><span class="w">Work</span><span class="r">Roster</span></div>
      <p class="sub">Smart Shift Calendar</p>
      <div class="card"><div class="lrow"><span>📅</span><div class="grow"><div class="l1">WorkRoster</div><div class="l2">${T('aboutText')}</div></div></div>
      <div class="lrow"><span>🏷️</span><div class="grow"><div class="l2">${T('version')}</div><div class="l1">1.5</div></div></div></div>
      ${deferredInstall ? `<button class="btn block" data-act="install">${ic('install')} ${T('install')}</button>` : ''}
      <p class="sub" style="margin-top:22px;font-style:italic">${T('tagline')}</p>`,
  };

  /* ---------------- welcome ---------------- */
  function showWelcome() {
    openSheet(`<div class="dialog"><img src="icons/emblem.png" alt="" style="width:110px;display:block;margin:6px auto"><div class="brand" style="font-size:26px"><span class="w">Work</span><span class="r">Roster</span></div>
      <div class="dt">${T('welcome')}</div><div class="dm">${T('welcomeSub')}</div>
      <button class="btn block" data-act="welcomeSetup">${ic('settings')} ${T('setupNow')}</button>
      <button class="btn soft block mt" data-act="welcomeTry">${ic('zap')} ${T('tryExample')}</button>
      <button class="btn ghost block mt" data-act="welcomeAcc">${ic('cloud')} ${T('haveAccount')}</button>
      <div class="row mt"><button class="btn ghost sm" data-act="setLangW" data-v="${S.lang === 'ar' ? 'en' : 'ar'}">${ic('globe')} ${S.lang === 'ar' ? 'English' : 'العربية'}</button></div></div>`,
      () => { S.welcomed = true; save(); });
  }

  /* ---------------- reminders ---------------- */
  // Native (Android APK via Capacitor): schedule real OS notifications that fire even when the app is closed
  const CAP = window.Capacitor;
  const NATIVE = !!(CAP && CAP.isNativePlatform && CAP.isNativePlatform());
  const LN = NATIVE && CAP.Plugins && CAP.Plugins.LocalNotifications;

  /* ---------------- home-screen widget (Android) ---------------- */
  // the widget works out each day itself from these rules, so it stays right without the app open
  let wgT = null;
  const hslHex = (h, sPct, lPct) => {
    const s = sPct / 100, l = lPct / 100, a = s * Math.min(l, 1 - l);
    const f = n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); };
    return '#' + f(0) + f(8) + f(4);
  };
  function widgetData() {
    const th = THEMES[S.theme] || THEMES.ocean, dark = th.dark, sat = dark ? 70 : 78, lig = dark ? 62 : 48;
    const colors = {}; Object.entries(S.hues).forEach(([k, h]) => { colors[k] = hslHex(h, sat, lig); }); colors.H = colors.V;
    const bg = dark ? th.v.solid : th.v.bg;
    return {
      v: 1, lang: S.lang, dir: L().dir, weekStart: S.weekStart, cycle: S.work.cycle || '', start: S.work.start || '', times: S.work.times,
      vac: S.vacations.map(v => [v.from, v.to]), hol: S.holidays.map(h => [h.from, h.to || h.from]),
      colors, theme: { dark, bg, text: th.v.text, muted: th.v.muted, accent: th.v.accent, fri: th.v.fri, sat: th.v.sat },
      months: L().months, wshort: L().wshort, shift: L().shift, labels: { today: T('today'), setup: T('widgetSetup') },
    };
  }
  function pushWidget(now) {
    if (!NATIVE) return;
    clearTimeout(wgT);
    wgT = setTimeout(() => {
      try { const W = CAP.registerPlugin ? CAP.registerPlugin('RosterWidget') : CAP.Plugins.RosterWidget; W && W.update({ data: JSON.stringify(widgetData()) }).catch(() => { }); } catch (e) { }
    }, now ? 0 : 800);
  }

  /* ---------------- account: Google / Apple sign-in + cloud backup ---------------- */
  const SCHEME = 'com.workroster.app://';
  const REDIRECT = NATIVE ? SCHEME + 'auth' : location.origin + location.pathname;
  const PEND = 'workroster.app.pending';
  let bkT = null, bkBusy = false, bkBlocked = false;
  const errMsg = e => e && e.code === 'offline' ? T('offline') : e && e.code === 'too_large' ? T('backupTooBig') : '⚠️ ' + ((e && e.message) || 'error');
  async function startAuth(provider) {
    try {
      const on = await CLOUD.providers();
      if (!on[provider]) return toast(T('providerOff', provider === 'google' ? 'Google' : 'Apple'));
      try { localStorage.setItem(PEND, String(Date.now())); } catch (e) { }
      const url = await CLOUD.authUrl(provider, REDIRECT);
      if (NATIVE && CAP.Plugins.Browser) await CAP.Plugins.Browser.open({ url, presentationStyle: 'popover' });
      else location.href = url;
    } catch (e) { toast(errMsg(e)); }
  }
  async function finishAuth(href) {
    const u = new URL(href); const hp = new URLSearchParams(u.hash.replace(/^#/, ''));
    const code = u.searchParams.get('code'); const err = u.searchParams.get('error_description') || hp.get('error_description');
    if (!NATIVE) history.replaceState(null, '', location.pathname);
    if (NATIVE && CAP.Plugins.Browser) CAP.Plugins.Browser.close().catch(() => { });
    try { localStorage.removeItem(PEND); } catch (e) { }
    if (err) return toast('⚠️ ' + err.replace(/\+/g, ' '));
    if (!code) return;
    try {
      const a = await CLOUD.exchange(code);
      const again = ACC && ACC.email && ACC.email === a.email; // same account signing in again after the session expired
      ACC = again ? Object.assign(ACC, a, { expired: false }) : { ...a, lastBackup: null }; saveAcc(); S.welcomed = true; try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) { }
      if (!topPage() || topPage().name !== 'account') openPage('account'); else rerender();
      renderDrawer();
      if (again) { await backupNow(true); rerender(); return toast('✅ ' + T('linkedOk')); }
      const b = await CLOUD.rpc('wr_backup_get', { p_with_data: false }, await jwt());
      if (b) return askWhichData(b);
      await backupNow(true); toast('✅ ' + T('linkedOk'));
    } catch (e) { toast(errMsg(e)); }
  }
  // a fresh access token (refreshing it when needed); null means the user must sign in again
  async function jwt() {
    if (!ACC) return null;
    if (ACC.jwt && ACC.exp > Date.now()) return ACC.jwt;
    if (!ACC.refresh) { ACC.expired = true; saveAcc(); return null; }
    try { const a = await CLOUD.refresh(ACC.refresh); Object.assign(ACC, a, { expired: false }); saveAcc(); return ACC.jwt; }
    catch (e) { if (e.code === 'offline') throw e; ACC.expired = true; saveAcc(); return null; }
  }
  function askWhichData(b) {
    const fresh = !cycleArr().length && !S.vacations.length && !Object.keys(S.notes).length;
    openSheet(`<div class="dialog"><div style="font-size:44px;text-align:center">☁️</div><div class="dt">${T('foundBackup')}</div>
      <div class="dm">${T('foundBackupSub', fmtStamp(b.updated_at), esc(b.device || ''))}</div>
      <button class="btn block" data-act="accUseCloud">${ic('download')} ${T('useCloud')}</button>
      ${fresh ? '' : `<button class="btn soft block mt" data-act="accUseLocal">${ic('upload')} ${T('useLocal')}</button>`}</div>`);
  }
  const fmtStamp = iso => { if (!iso) return '–'; const d = new Date(iso); return `${fmtDate(K(d.getFullYear(), d.getMonth(), d.getDate()), false)} · ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const device = () => NATIVE ? 'Android' : /iPhone|iPad/.test(navigator.userAgent) ? 'iPhone' : /Android/.test(navigator.userAgent) ? 'Android' : 'Web';
  async function backupNow(silent) {
    clearTimeout(bkT); bkT = null;
    if (!ACC || bkBusy || bkBlocked) return;
    bkBusy = true; if (!silent && topPage() && topPage().name === 'account') { UI.bkBusy = true; rerender(); }
    try {
      const t = await jwt(); if (!t) { if (!silent) toast(T('signInAgain')); return; }
      const r = await CLOUD.rpc('wr_backup_put', { p_data: S, p_device: device() }, t);
      ACC.lastBackup = r.updated_at; ACC.dirty = false; saveAcc();
      if (!silent) toast('✅ ' + T('backedUp'));
    } catch (e) { ACC.dirty = true; saveAcc(); if (!silent) toast(errMsg(e)); }
    finally { bkBusy = false; UI.bkBusy = false; if (topPage() && topPage().name === 'account') rerender(); }
  }
  // every change is backed up a little later, so a burst of edits makes one upload
  function scheduleBackup() {
    if (!ACC || ACC.expired || bkBlocked) return;
    ACC.dirty = true; clearTimeout(bkT); bkT = setTimeout(() => backupNow(true), 15000);
  }
  function flushBackup() { if (ACC && ACC.dirty && !bkBlocked) backupNow(true); }
  async function restoreFromCloud(skipAsk) {
    const go = async () => {
      try {
        const t = await jwt(); if (!t) return toast(T('signInAgain'));
        const b = await CLOUD.rpc('wr_backup_get', { p_with_data: true }, t);
        if (!b || !b.data) return toast(T('noBackup'));
        bkBlocked = true; clearTimeout(bkT);
        ACC.lastBackup = b.updated_at; ACC.dirty = false; saveAcc();
        localStorage.setItem(LS, JSON.stringify(Object.assign(b.data, { welcomed: true })));
        location.reload();
      } catch (e) { toast(errMsg(e)); }
    };
    if (skipAsk) { closeSheet(); return go(); }
    confirmBox(T('restoreConfirm'), go);
  }
  async function unlinkAccount() {
    if (ACC && ACC.dirty) await backupNow(true);
    if (ACC && ACC.jwt && ACC.exp > Date.now()) CLOUD.signOutAuth(ACC.jwt);
    ACC = null; saveAcc(); clearTimeout(bkT); renderDrawer(); rerender(); toast(T('unlinked'));
  }
  async function deleteCloud() {
    try {
      const t = await jwt(); if (!t) return toast(T('signInAgain'));
      await CLOUD.rpc('wr_backup_delete', {}, t);
      CLOUD.signOutAuth(t); ACC = null; saveAcc(); clearTimeout(bkT); renderDrawer(); rerender(); toast('✅ ' + T('cloudDeleted'));
    } catch (e) { toast(errMsg(e)); }
  }
  const G_LOGO = '<svg class="plogo" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
  const A_LOGO = '<svg class="plogo" viewBox="0 0 24 24"><path fill="currentColor" d="M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.77-3.32-1.8-1.41-.14-2.76.83-3.47.83-.72 0-1.82-.81-3-.79-1.54.02-2.97.9-3.76 2.28-1.6 2.78-.41 6.9 1.15 9.16.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.4-.92-2.38-3.69zM14.1 5.86c.63-.77 1.06-1.83.94-2.89-.91.04-2.02.61-2.67 1.37-.58.67-1.1 1.76-.96 2.8 1.02.08 2.06-.52 2.69-1.28z"/></svg>';
  PAGES.account = {
    title: () => T('account'),
    body: () => {
      if (!ACC) return `<div class="acchero"><div class="accico">☁️</div><div class="dt">${T('linkAccount')}</div><p class="hint ctr">${T('accIntro')}</p></div>
        <div class="card"><div class="lrow"><span>💾</span><div class="grow"><div class="l2">${T('accP1')}</div></div></div><div class="lrow"><span>📱</span><div class="grow"><div class="l2">${T('accP2')}</div></div></div><div class="lrow"><span>🔒</span><div class="grow"><div class="l2">${T('accP3')}</div></div></div></div>
        <button class="btn block pbtn google" data-act="accLink" data-p="google">${G_LOGO} ${T('contGoogle')}</button>
        <button class="btn block mt pbtn apple" data-act="accLink" data-p="apple">${A_LOGO} ${T('contApple')}</button>`;
      const pv = ACC.provider === 'apple' ? A_LOGO : G_LOGO;
      return `<div class="card"><div class="lrow"><span class="pico">${pv}</span><div class="grow"><div class="l1">${esc(ACC.name || ACC.email || T('linked'))}</div><div class="l2">${esc(ACC.email || '')}</div></div><span class="tag appr">${T('linked')}</span></div></div>
        ${ACC.expired ? `<div class="card"><div class="l1">⚠️ ${T('signInAgain')}</div><button class="btn block mt pbtn ${ACC.provider === 'apple' ? 'apple' : 'google'}" data-act="accLink" data-p="${ACC.provider === 'apple' ? 'apple' : 'google'}">${pv} ${T(ACC.provider === 'apple' ? 'contApple' : 'contGoogle')}</button></div>` : ''}
        <div class="card"><h3>☁️ ${T('cloudBackup')}</h3><p class="hint">${T('autoBackupSub')}</p>
          <div class="lrow"><span>🕒</span><div class="grow"><div class="l2">${T('lastBackup')}</div><div class="l1">${UI.bkBusy ? T('backingUp') : fmtStamp(ACC.lastBackup)}</div></div></div>
          <div class="row mt"><button class="btn sm" data-act="accBackup" ${UI.bkBusy ? 'disabled' : ''}>${ic('upload')} ${T('backupNow')}</button><button class="btn soft sm" data-act="accRestore">${ic('download')} ${T('restoreNow')}</button></div></div>
        <button class="btn ghost block" data-act="accUnlink">${ic('x')} ${T('unlink')}</button>
        <button class="btn danger block mt" data-act="accDelete">${ic('trash')} ${T('deleteCloud')}</button>`;
    },
  };
  const remBody = r => `${r.text || T('reminderNow')} — ${fmtDate(r.date, true, false)} ${r.time}`;
  const remAt = r => { const p = P(r.date); const [h, m] = r.time.split(':').map(Number); return new Date(p.y, p.m, p.d, h, m, 0); };
  const ensureNid = r => { if (!r.nid) r.nid = 1 + Math.floor(Math.random() * 2e9); return r.nid; };
  async function nativePerm(ask) {
    if (!LN) return 'na';
    try { let p = await LN.checkPermissions(); if (p.display !== 'granted' && ask) p = await LN.requestPermissions(); return p.display; } catch (e) { return 'na'; }
  }
  async function scheduleNative(list) {
    if (!LN) return;
    const items = list.filter(r => !r.fired && remAt(r) > new Date());
    if (!items.length) return;
    if (await nativePerm(true) !== 'granted') return;
    try {
      await LN.schedule({ notifications: items.map(r => ({ id: ensureNid(r), title: '🔔 WorkRoster', body: remBody(r), schedule: { at: remAt(r), allowWhileIdle: true } })) });
      save();
    } catch (e) { /* ignore */ }
  }
  function cancelNative(r) { if (LN && r && r.nid) LN.cancel({ notifications: [{ id: r.nid }] }).catch(() => { }); }

  // immediate notification for team events (request decided, schedule changed)
  function pingNow(body) {
    if (LN) { nativePerm(false).then(p => { if (p === 'granted') LN.schedule({ notifications: [{ id: 1 + Math.floor(Math.random() * 2e9), title: '👥 WorkRoster', body, schedule: { at: new Date(Date.now() + 800), allowWhileIdle: true } }] }).catch(() => { }); }); }
    else notify('👥 WorkRoster', body);
  }
  async function notify(title, body) {
    if (NATIVE) return; // the OS notification was already scheduled natively
    try {
      if ('Notification' in window && Notification.permission === 'granted') {
        const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
        if (reg) reg.showNotification(title, { body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'wr-' + Date.now() });
        else new Notification(title, { body, icon: 'icons/icon-192.png' });
      }
    } catch (e) { /* ignore */ }
  }
  function checkReminders() {
    const now = new Date(); const nowK = todayK(); const hm = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    let changed = false;
    S.reminders.forEach(r => {
      if (!r.fired && (r.date < nowK || (r.date === nowK && r.time <= hm))) {
        r.fired = true; changed = true;
        const title = '🔔 WorkRoster'; const body = `${r.text || T('reminderNow')} — ${fmtDate(r.date, true, false)} ${r.time}`;
        toast(body); blip(990, .15); notify(title, body);
      }
    });
    if (changed) { save(); renderGrid(); }
  }

  /* ---------------- events ---------------- */
  let lpTimer = null, lpFired = false, touchX = null, touchY = null;
  const grid = () => $('#grid');
  document.addEventListener('pointerdown', e => {
    const cell = e.target.closest('#grid [data-k]'); if (!cell) return;
    lpFired = false; clearTimeout(lpTimer); lpStart = [e.clientX, e.clientY];
    lpTimer = setTimeout(() => { lpFired = true; selectDay(cell.dataset.k, false); openQuick(cell.dataset.k); if (navigator.vibrate) navigator.vibrate(15); }, 480);
  });
  let lpStart = [0, 0];
  document.addEventListener('pointermove', e => { if (Math.hypot(e.clientX - lpStart[0], e.clientY - lpStart[1]) > 10) clearTimeout(lpTimer); });
  ['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, () => clearTimeout(lpTimer)));
  document.addEventListener('contextmenu', e => { if (e.target.closest('#grid')) e.preventDefault(); });
  // swipe months
  document.addEventListener('touchstart', e => { if (e.target.closest('#grid')) { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; } }, { passive: true });
  document.addEventListener('touchmove', () => clearTimeout(lpTimer), { passive: true });
  document.addEventListener('touchend', e => {
    if (touchX === null) return; const dx = e.changedTouches[0].clientX - touchX, dy = e.changedTouches[0].clientY - touchY; touchX = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) { lpFired = true; const rtl = L().dir === 'rtl'; goMonth((dx < 0) !== rtl ? 1 : -1); }
  });

  document.addEventListener('click', e => {
    const cell = e.target.closest('#grid [data-k]');
    if (cell) { if (lpFired) { lpFired = false; return; } blip(700, .03); if (cell.dataset.k === UI.sel) openDaySheet(cell.dataset.k); else selectDay(cell.dataset.k); return; }
    const el = e.target.closest('[data-act]'); if (!el) return;
    const a = el.dataset.act; const ds = el.dataset; const pg = topPage();
    const H = ACTIONS[a]; if (H) H(el, ds, pg, e);
  });

  const ACTIONS = {
    drawer: () => openDrawer(),
    closeTop: () => back(),
    back: () => back(),
    prevMonth: () => goMonth(-1), nextMonth: () => goMonth(1),
    goToday: () => { blip(); const t = todayK(); const p = P(t); const anim = (p.y * 12 + p.m) > (UI.view.y * 12 + UI.view.m) ? 'next' : 'prev'; UI.view = { y: p.y, m: p.m }; UI.sel = t; renderTop(); renderGrid(anim); renderDayCard(); },
    pickMonth: () => openPage('search'),
    setLayout: (el, ds) => { if (S.layout === ds.v) return; S.layout = ds.v; save(); blip(760); UI.knobDeg = null; renderTop(); renderGrid('zoom'); rerender(); toast('✅ ' + T('applied')); },
    ringCenter: () => { if (lpFired) return; if (inView(UI.sel)) openDaySheet(UI.sel); else selectDay(inView(todayK()) ? todayK() : K(UI.view.y, UI.view.m, 1)); },
    toggleLang: () => { S.lang = S.lang === 'ar' ? 'en' : 'ar'; save(); renderAll(); },
    openDay: (el, ds) => openDaySheet(ds.k || UI.sel, ds.focus),
    acc: el => el.parentElement.classList.toggle('open'),
    page: (el, ds) => openPage(ds.p, ds.arg),
    dlgYes: () => { const f = UI.dlgYes; UI.dlgYes = null; if (f) f(); },
    assistant: () => { if (ASSIST) openAssistant(); },
    assistSend: () => assistAsk(($('#chatIn') || {}).value),
    assistChip: (el, ds) => assistAsk(ds.v),
    assistYes: () => {
      const last = UI.chat[UI.chat.length - 1]; if (!last || !last.action) return;
      const act = last.action; delete last.action; assistApply(act);
      UI.chat.push({ me: false, text: AT().done }); blip(880, .1); renderAssistant();
    },
    assistNo: () => {
      const last = UI.chat[UI.chat.length - 1]; if (last) delete last.action;
      UI.chat.push({ me: false, text: AT().cancelled }); renderAssistant();
    },
    saveNote: (el, ds) => {
      const v = ($('#noteTxt') || {}).value || ''; const k = ds.k;
      if (v.trim()) S.notes[k] = v.trim().slice(0, 2000); else delete S.notes[k];
      save(); toast(T('saved')); blip(880, .08); renderGrid(); renderDayCard();
      if (ds.stay) rerender(); else back();
    },
    addRem: (el, ds) => {
      const time = ($('#remTime') || {}).value || '09:00'; const text = (($('#remTxt') || {}).value || '').trim().slice(0, 200);
      const now = new Date(); const hm = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
      const fired = ds.k < todayK() || (ds.k === todayK() && time <= hm);
      const rem = { id: uid(), date: ds.k, time, text, fired }; ensureNid(rem);
      S.reminders.push(rem); save(); toast('🔔 ' + T('saved'));
      if (NATIVE) scheduleNative([rem]);
      else if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => { });
      renderGrid(); renderDayCard();
      if (UI.sheetOpen) openDaySheet(ds.k, 'rem'); else rerender();
    },
    delRem: (el, ds) => {
      const r = S.reminders.find(x => x.id === ds.id); cancelNative(r); S.reminders = S.reminders.filter(x => x.id !== ds.id); save(); renderGrid(); renderDayCard();
      if (UI.sheetOpen && r) openDaySheet(r.date, 'rem'); else rerender();
    },
    dayGo: (el, ds) => {
      const k = ds.k; while (UI.stack.length) { UI.stack.pop(); const p = $('#pages').lastElementChild; if (p) p.remove(); }
      if (UI.sheetOpen) { UI.sheetOpen = false; $('#sheet').classList.remove('on'); syncScrim(); }
      suppressPop = histDepth; if (histDepth) history.go(-histDepth); histDepth = 0;
      selectDay(k); renderTicker();
    },
    dayNav: (el, ds, pg) => { pg.arg = addD(pg.arg, +ds.d); rerender(); },
    // search
    stab: (el, ds, pg) => { pg.st.tab = ds.t; rerender(); },
    dstep: (el, ds, pg) => { pg.st[ds.id] = addD(pg.st[ds.id], +ds.d); blip(620, .03); rerender(); },
    // work
    first: (el, ds, pg) => { pg.st.first = ds.t; rerender(); },
    cnt: (el, ds, pg) => { pg.st.count = Math.max(1, Math.min(30, pg.st.count + +ds.d)); rerender(); },
    cadd: (el, ds, pg) => { const d = pg.st.draft; if (d.cycle.length >= 400) return; d.cycle += ds.t.repeat(pg.st.count); pg.st.dirty = true; blip(740, .03); rerender(); },
    cdel: (el, ds, pg) => { const d = pg.st.draft; d.cycle = d.cycle.slice(0, +ds.i) + d.cycle.slice(+ds.i + 1); pg.st.dirty = true; rerender(); },
    cclear: (el, ds, pg) => { pg.st.draft.cycle = ''; pg.st.dirty = true; rerender(); },
    preset: (el, ds, pg) => { const f = pg.st.first === 'R' ? 'M' : pg.st.first; pg.st.draft.cycle = PRESETS[ds.p](f); pg.st.dirty = true; blip(); rerender(); },
    wstart: (el, ds, pg) => { pg.st.draft.start = addD(pg.st.draft.start, +ds.d); pg.st.dirty = true; rerender(); },
    saveWork: (el, ds, pg) => {
      const d = pg.st.draft; if (!d.cycle) return toast(T('emptyCycle'));
      S.work = JSON.parse(JSON.stringify(d)); pg.st.dirty = false; save(); toast('✅ ' + T('workSaved')); blip(880, .1);
      renderMain(); back(); teamSync({ pushWork: true });
    },
    // vacations
    editVac: (el, ds) => openVacForm(ds.id),
    saveVac: (el, ds) => {
      const name = $('#vName').value.trim(), from = $('#vFrom').value, to = $('#vTo').value;
      if (!name) return toast(T('nameReq')); if (!validK(from) || !validK(to)) return toast(T('badDate')); if (to < from) return toast(T('endBeforeStart'));
      if (ds.id) Object.assign(S.vacations.find(v => v.id === ds.id), { name: name.slice(0, 80), from, to });
      else S.vacations.push({ id: uid(), name: name.slice(0, 80), from, to });
      save(); toast(T('saved')); back(); setTimeout(() => { rerender(); renderMain(); }, 0);
    },
    delVac: (el, ds) => confirmBox(T('delConfirm'), () => { S.vacations = S.vacations.filter(v => v.id !== ds.id); save(); back(); toast(T('deleted')); setTimeout(() => { rerender(); renderMain(); }, 0); }, true),
    // share
    copy: async (el, ds) => { try { await navigator.clipboard.writeText(ds.v); } catch (e) { const ta = document.createElement('textarea'); ta.value = ds.v; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); } toast(T('copied')); },
    shareTxt: async (el, ds) => {
      const SH = NATIVE && CAP.Plugins.Share;
      if (SH) { try { await SH.share({ title: 'WorkRoster', text: ds.v, dialogTitle: 'WorkRoster' }); } catch (e) { } return; }
      if (navigator.share) { try { await navigator.share({ title: 'WorkRoster', text: ds.v }); } catch (e) { } } else ACTIONS.copy(el, ds); },
    impWork: () => {
      const w = parseWorkCode($('#impWork').value); if (!w) return toast(T('badCode'));
      const doIt = () => { S.work = w; save(); toast('✅ ' + T('imported')); renderMain(); rerender(); };
      if (S.work.cycle) confirmBox(T('replaceWork'), () => { back(); doIt(); }); else doIt();
    },
    addPreset: (el, ds, pg) => {
      const list = HOLIDAYS.build(pg.st.country, +pg.st.year); let n = 0;
      list.forEach(h => { if (!S.holidays.some(x => x.from === h.from && nm(x.name) === nm(h.name))) { S.holidays.push({ id: uid(), ...h }); n++; } });
      save(); toast('✅ ' + T('presetAdded', n)); renderMain(); rerender();
    },
    addHol: () => {
      const name = $('#hName').value.trim(), from = $('#hFrom').value; let to = $('#hTo').value || from;
      if (!name) return toast(T('nameReq')); if (!validK(from) || !validK(to)) return toast(T('badDate')); if (to < from) return toast(T('endBeforeStart'));
      S.holidays.push({ id: uid(), name: name.slice(0, 80), from, to }); save(); toast(T('saved')); renderMain(); rerender();
    },
    delHol: (el, ds) => { S.holidays = S.holidays.filter(h => h.id !== ds.id); save(); renderMain(); rerender(); },
    clearHol: () => confirmBox(T('clearOfficial') + '؟', () => { S.holidays = []; save(); back(); setTimeout(() => { renderMain(); rerender(); }, 0); }, true),
    genHol: (el, ds, pg) => { if (!holCode()) return toast(T('nothing')); pg.st.showHol = true; rerender(); },
    impHol: () => { const n = importHolCode($('#impHol').value); if (n < 0) return toast(T('badCode')); save(); toast('✅ ' + T('presetAdded', n)); renderMain(); rerender(); },
    exportFile: async () => {
      const json = JSON.stringify({ app: 'WorkRoster', v: 1, data: S }, null, 2); const fname = `workroster-backup-${todayK()}.json`;
      const FS = NATIVE && CAP.Plugins.Filesystem, SH = NATIVE && CAP.Plugins.Share;
      if (FS && SH) {
        try {
          const res = await FS.writeFile({ path: fname, data: json, directory: 'CACHE', encoding: 'utf8' });
          await SH.share({ title: fname, files: [res.uri], dialogTitle: T('exportFile') });
        } catch (e) { if (!/cancel/i.test(String(e && e.message))) toast('⚠️ ' + (e && e.message || 'error')); }
        return;
      }
      const blob = new Blob([json], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fname; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    },
    // team
    teamJoin: async (el) => {
      const code = ($('#tmCode').value || '').trim().toUpperCase(), name = ($('#tmName').value || '').trim();
      if (code.length < 6) return toast(T('badCode')); if (!name) return toast(T('nameReq'));
      el.disabled = true;
      try {
        const d = await CLOUD.rpc('wr_join', { p_code: code, p_name: name.slice(0, 60), p_work: workPayload(), p_vacations: vacPayload() });
        S.team = { token: d.member_token, memberId: d.member_id, teamName: d.team_name, name, reqs: [], appliedAt: null };
        save(); toast('✅ ' + T('joined', d.team_name)); blip(880, .1); rerender(); teamSync();
      } catch (e) { el.disabled = false; toast(e.code === 'offline' ? T('offline') : e.code === 'bad_code' ? T('badCode') : '⚠️ ' + e.message); }
    },
    teamSync: () => teamSync({ manual: true }),
    teamKind: (el, ds, pg) => { pg.st.kind = ds.v; pg.st.note = ($('#tmNote') || {}).value; rerender(); },
    teamRequest: async (el, ds, pg) => {
      const st = pg.st; const note = (($('#tmNote') || {}).value || '').trim();
      el.disabled = true;
      try {
        let prep = null;
        if (st.file && st.kind !== 'remote') { try { prep = await prepFile(st.file); } catch (err) { el.disabled = false; return toast(err === 'big' ? T('fileTooBig') : T('fileType')); } }
        const rid = await CLOUD.rpc('wr_request', { p_token: S.team.token, p_kind: st.kind, p_from: st.r1, p_to: st.r2, p_note: note.slice(0, 300) });
        if (prep) { toast(T('uploading')); try { await CLOUD.rpc('wr_attach', { p_token: S.team.token, p_request: rid, p_name: prep.name, p_mime: prep.mime, p_b64: prep.b64 }); } catch (err) { toast('⚠️ ' + T('uploadFail')); } }
        st.note = ''; st.file = null; toast('📨 ' + T('reqSent')); blip(880, .1); await teamSync(); rerender();
      } catch (e) { el.disabled = false; toast(e.code === 'offline' ? T('offline') : e.code === 'too_many' ? T('tooMany') : '⚠️ ' + e.message); }
    },
    teamCancel: (el, ds) => confirmBox(T('cancelReqQ'), async () => {
      back(); try { await CLOUD.rpc('wr_cancel', { p_token: S.team.token, p_request: ds.id }); await teamSync(); } catch (e) { toast(T('offline')); }
    }, true),
    teamLeave: () => confirmBox(T('leaveTeamQ'), async () => {
      back(); try { await CLOUD.rpc('wr_leave', { p_token: S.team.token }); } catch (e) { if (e.code === 'offline') return toast(T('offline')); }
      S.vacations = S.vacations.filter(v => !String(v.id).startsWith('rq_')); S.team = null; save(); renderMain(); rerender();
    }, true),
    // overtime
    otAdd: (el, ds) => {
      const k = ds.k; const from = ($('#otFrom') || {}).value, to = ($('#otTo') || {}).value;
      if (!from || !to || from === to) return toast(T('badTime'));
      S.overtime.push({ id: uid(), date: k, kind: otKind(k), from, to, note: (($('#otNote') || {}).value || '').trim().slice(0, 120) });
      S.overtime = S.overtime.filter(o => o.date >= addD(todayK(), -400));
      save(); toast('✅ ' + T('otSaved')); blip(880, .08); renderGrid(); renderDayCard(); teamSync();
      if (UI.sheetOpen && !UI.stack.length) openDaySheet(k, 'ot'); else rerender();
    },
    otDel: (el, ds) => {
      const o = S.overtime.find(x => x.id === ds.id); S.overtime = S.overtime.filter(x => x.id !== ds.id); save(); renderGrid(); renderDayCard(); teamSync();
      if (UI.sheetOpen && !UI.stack.length && o) openDaySheet(o.date, 'ot'); else rerender();
    },
    otMon: (el, ds, pg) => { let [y, m] = pg.st.ym; m += +ds.d; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } pg.st.ym = [y, m]; rerender(); },
    // remote work
    setRemote: (el, ds) => {
      const k = ds.k; const want = ds.v === '1';
      if (want === remoteDefault(k)) delete S.remote[k]; else S.remote[k] = want;
      save(); blip(760, .04); renderGrid(); renderDayCard(); teamSync(); openDaySheet(k, 'place');
    },
    rday: (el, ds, pg) => { const d = pg.st.draft; const n = +ds.v; d.remoteDays = (d.remoteDays || []).includes(n) ? d.remoteDays.filter(x => x !== n) : [...(d.remoteDays || []), n]; pg.st.dirty = true; rerender(); },
    clearFile: (el, ds, pg, e) => { e.preventDefault(); pg.st.file = null; rerender(); },
    // themes
    theme: (el, ds) => { S.theme = ds.id; save(); applyTheme(); blip(); rerender(); },
    resetHues: () => { S.hues = { ...DEF_HUES }; save(); applyTheme(); rerender(); renderMain(); },
    // settings
    setLang: (el, ds) => { S.lang = ds.v; save(); renderAll(); rerender(); },
    setLangW: (el, ds) => { S.lang = ds.v; save(); renderAll(); showWelcome(); },
    setMode: (el, ds) => { const wantDark = ds.v === 'dark'; if (THEMES[S.theme].dark !== wantDark) S.theme = wantDark ? 'space' : 'ocean'; save(); applyTheme(); rerender(); },
    setWs: (el, ds) => { S.weekStart = +ds.v; save(); renderMain(); rerender(); },
    setFs: (el, ds) => { S.fontSize = ds.v; save(); applyTheme(); rerender(); },
    notif: async () => {
      if (NATIVE) { UI.nativePerm = await nativePerm(true); if (UI.nativePerm === 'granted') scheduleNative(S.reminders); }
      else { try { await Notification.requestPermission(); } catch (e) { } }
      rerender();
    },
    resetAll: () => confirmBox(T('resetConfirm'), () => { localStorage.removeItem(LS); location.reload(); }, true),
    install: async () => { if (deferredInstall) { deferredInstall.prompt(); deferredInstall = null; rerender(); } },
    // welcome
    welcomeAcc: () => { S.welcomed = true; save(); closeSheet(); setTimeout(() => openPage('account'), 50); },
    accLink: (el, ds) => startAuth(ds.p),
    accBackup: () => backupNow(false),
    accRestore: () => restoreFromCloud(),
    accUseCloud: () => restoreFromCloud(true),
    accUseLocal: async () => { closeSheet(); await backupNow(false); },
    accUnlink: () => confirmBox(T('unlinkConfirm'), unlinkAccount),
    accDelete: () => confirmBox(T('deleteCloudConfirm'), deleteCloud, true),
    welcomeSetup: () => { S.welcomed = true; save(); closeSheet(); setTimeout(() => { openPage('work'); }, 50); },
    welcomeTry: () => {
      S.welcomed = true; S.work.cycle = PRESETS.p777(); S.work.start = addD(todayK(), -3); save(); back(); renderMain(); toast('✅ ' + T('workSaved'));
    },
  };

  document.addEventListener('input', e => {
    const el = e.target; const pg = topPage();
    if (el.dataset.hue) { S.hues[el.dataset.hue] = +el.value; applyTheme(); save(); return; }
    if (el.dataset.time && pg) { pg.st.draft.times[el.dataset.time][+el.dataset.i] = el.value; pg.st.dirty = true; return; }
  });
  document.addEventListener('change', e => {
    const el = e.target; const pg = topPage();
    if (el.dataset.hue) { renderMain(); return; }
    if (el.dataset.tk) { S.ticker[el.dataset.tk] = el.checked; save(); renderTicker(); return; }
    if (el.dataset.set) { S[el.dataset.set] = el.checked; save(); blip(); return; }
    if (el.dataset.bind && pg) { pg.st[el.dataset.bind] = el.value; return; }
    if (el.id === 'tmFile' && pg) { const f = el.files && el.files[0]; if (f) { pg.st.file = f; pg.st.note = ($('#tmNote') || {}).value; rerender(); } return; }
    if (el.dataset.dpick && pg) { if (validK(el.value)) { pg.st[el.dataset.dpick] = el.value; rerender(); } return; }
    if (el.dataset.dinput && pg) { const k = parseDateInput(el.value); if (k) { pg.st[el.dataset.dinput] = k; rerender(); } else if (el.value.trim()) toast(T('badDate')); return; }
    if (el.dataset.ymd && pg) {
      const box = el.closest('.ymd'); const v = n => +box.querySelector(`[data-ymd=${n}]`).value.replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c));
      const k = K(v('y'), v('m') - 1, v('d'));
      if (validK(k) && v('y') > 1900) { pg.st.draft.start = k; pg.st.dirty = true; rerender(); } else toast(T('badDate'));
      return;
    }
    if (el.id === 'impFile' && el.files[0]) {
      const r = new FileReader();
      r.onload = () => {
        try {
          const o = JSON.parse(r.result); const d = o && o.app === 'WorkRoster' ? o.data : null; if (!d) throw 0;
          confirmBox(T('restoreConfirm'), () => { localStorage.setItem(LS, JSON.stringify(d)); location.reload(); });
        } catch (er) { toast(T('badCode')); }
      };
      r.readAsText(el.files[0]);
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.dataset && e.target.dataset.dinput) e.target.blur();
    if (e.target.matches('input, textarea, select')) return;
    if (e.key === 'Escape') back();
    if (!UI.stack.length && !UI.sheetOpen) {
      const rtl = L().dir === 'rtl';
      if (e.key === 'ArrowLeft') goMonth(rtl ? 1 : -1);
      if (e.key === 'ArrowRight') goMonth(rtl ? -1 : 1);
    }
  });

  /* ---------------- PWA ---------------- */
  let deferredInstall = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; });
  if (!NATIVE && 'serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
  }

  /* ---------------- day rollover ---------------- */
  let lastDay = todayK();
  setInterval(() => {
    checkReminders();
    const t = todayK(); if (t !== lastDay) { if (UI.sel === lastDay) UI.sel = t; lastDay = t; renderMain(); }
  }, 20000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { checkReminders(); renderTicker(); teamSync(); } });
  setInterval(() => { if (!document.hidden) teamSync(); }, 60000);

  /* ---------------- boot ---------------- */
  renderAll();
  checkReminders();
  if (NATIVE) {
    // keep OS-scheduled reminders in sync (e.g. after restoring a backup); same ids just overwrite
    nativePerm(false).then(p => { UI.nativePerm = p; if (p === 'granted') scheduleNative(S.reminders); });
  }
  if (!NATIVE && /[?&#](code|error_description)=/.test(location.href)) finishAuth(location.href);
  else if (!S.welcomed) setTimeout(showWelcome, 350);
  if (NATIVE && CAP.Plugins.App) CAP.Plugins.App.addListener('appUrlOpen', ev => { if (ev && ev.url && ev.url.startsWith(SCHEME)) finishAuth(ev.url); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) flushBackup(); });
  teamSync();
  pushWidget(true);

  // expose for debugging
  window.WR = { S, info, shiftOf, tickerItems, parseWorkCode, workCode };
})();
