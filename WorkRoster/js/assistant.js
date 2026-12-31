/* WorkRoster – on-device assistant.
   Understands short Arabic / English requests with rules and keywords. No network, no AI service, no cost.
   It only understands the request: every date and shift comes from the app's own functions (passed in as `api`),
   so answers always match the calendar. Anything that changes data comes back as an `action` that the UI
   asks the user to confirm before applying. */
(function () {
  'use strict';

  /* ---------------- text ---------------- */
  function normalize(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[٠-٩]/g, c => String(c.charCodeAt(0) - 0x0660))
      .replace(/[۰-۹]/g, c => String(c.charCodeAt(0) - 0x06f0))
      .replace(/[\u064B-\u0652\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/[؟?!،,]/g, ' ')
      .replace(/\.(?!\d)/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  const has = (t, ...w) => w.some(x => t.includes(x));

  const NUM_WORDS = [
    [/^(واحد|وحده|one|a)$/, 1], [/^(اثنين|اثنان|ثنين|two)$/, 2], [/^(ثلاث|ثلاثه|three)$/, 3],
    [/^(اربع|اربعه|four)$/, 4], [/^(خمس|خمسه|five)$/, 5], [/^(ست|سته|six)$/, 6], [/^(سبع|سبعه|seven)$/, 7],
    [/^(ثمان|ثماني|ثمانيه|eight)$/, 8], [/^(تسع|تسعه|nine)$/, 9], [/^(عشر|عشره|ten)$/, 10],
    [/^(eleven)$/, 11], [/^(twelve)$/, 12], [/^(fourteen)$/, 14],
  ];
  function wordNum(w) {
    if (/^\d+$/.test(w)) return Number(w);
    for (const [re, n] of NUM_WORDS) if (re.test(w)) return n;
    return null;
  }

  const AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'ابريل', 'مايو', 'يونيو', 'يوليو', 'اغسطس', 'سبتمبر', 'اكتوبر', 'نوفمبر', 'ديسمبر'];
  const EN_MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const AR_DAYS = ['الاحد', 'الاثنين', 'الثلاثاء', 'الاربعاء', 'الخميس', 'الجمعه', 'السبت'];
  const EN_DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

  function create(api) {
    const { K, P, DN, addD, dow } = api;
    const dim = (y, m1) => new Date(Date.UTC(y, m1, 0)).getUTCDate(); // m1 = 1..12
    const iso = (y, m1, d) => K(y, m1 - 1, d);

    /* A day/month with no year: this year, or next year if it passed more than a week ago. */
    function upcoming(today, mo, d) {
      const ty = P(today).y;
      const c = iso(ty, mo, Math.min(d, dim(ty, mo)));
      return DN(today) - DN(c) > 7 ? iso(ty + 1, mo, Math.min(d, dim(ty + 1, mo))) : c;
    }
    function monthIndex(w) { const a = AR_MONTHS.indexOf(w); return a >= 0 ? a : EN_MONTHS.findIndex(p => w.startsWith(p)); }
    function nextWeekday(today, wd, t, at) {
      let delta = (wd - dow(today) + 7) % 7;
      if (delta === 0 && /(الجاي|القادم|الياي|next)/.test(t.slice(at, at + 30))) delta = 7;
      return addD(today, delta);
    }

    /* Every date mentioned in a normalised text, in reading order. */
    function findDates(t, today) {
      const out = [];
      const add = (date, at, len) => { if (!out.some(o => at < o.at + o.len && o.at < at + len)) out.push({ date, at, len }); };
      const tp = P(today); const ty = tp.y, tm = tp.m + 1, td = tp.d;
      let m;
      const reNum = /(\d{1,2})[\/\-.](\d{1,2})(?:[\/\-.](\d{2,4}))?/g;
      while ((m = reNum.exec(t))) {
        const d = +m[1], mo = +m[2]; let y = m[3] ? +m[3] : ty; if (y < 100) y += 2000;
        if (mo >= 1 && mo <= 12 && d >= 1 && d <= dim(y, mo)) add(m[3] ? iso(y, mo, d) : upcoming(today, mo, d), m.index, m[0].length);
      }
      const enAlt = EN_MONTHS.map(x => x + '[a-z]*').join('|');
      const reDM = new RegExp(`(\\d{1,2})\\s*(${[...AR_MONTHS, enAlt].join('|')})(?:\\s*(\\d{4}))?`, 'g');
      while ((m = reDM.exec(t))) {
        const mi = monthIndex(m[2]); const y = m[3] ? +m[3] : ty; const d = +m[1];
        if (mi >= 0 && d >= 1 && d <= dim(y, mi + 1)) add(m[3] ? iso(y, mi + 1, d) : upcoming(today, mi + 1, d), m.index, m[0].length);
      }
      const reMD = new RegExp(`(${enAlt})\\s+(\\d{1,2})(?:\\s*(\\d{4}))?`, 'g');
      while ((m = reMD.exec(t))) {
        const mi = monthIndex(m[1]); const y = m[3] ? +m[3] : ty; const d = +m[2];
        if (mi >= 0 && d >= 1 && d <= dim(y, mi + 1)) add(m[3] ? iso(y, mi + 1, d) : upcoming(today, mi + 1, d), m.index, m[0].length);
      }
      const rel = [
        [/بعد بكره|بعد بكرا|بعد غدا|day after tomorrow/g, 2],
        [/بكره|بكرا|غدا|tomorrow/g, 1],
        [/اليوم|today/g, 0],
        [/امس|البارحه|yesterday/g, -1],
      ];
      for (const [re, n] of rel) while ((m = re.exec(t))) add(addD(today, n), m.index, m[0].length);
      const reAfter = /(?:بعد|in)\s+(\S+)\s*(يوم|ايام|days?|اسبوع|اسابيع|weeks?)?/g;
      while ((m = reAfter.exec(t))) {
        let n;
        if (/^(اسبوع|week)$/.test(m[1])) n = 7;
        else if (m[1] === 'اسبوعين') n = 14;
        else if (m[1] === 'يومين') n = 2;
        else {
          n = wordNum(m[1]);
          if (n != null && m[2] && /اسبوع|اسابيع|week/.test(m[2])) n *= 7;
          if (n != null && !m[2]) n = null;
        }
        if (n != null) add(addD(today, n), m.index, m[0].length);
      }
      const scan = (w, fn) => { let i = t.indexOf(w); while (i >= 0) { fn(i); i = t.indexOf(w, i + w.length); } };
      AR_DAYS.forEach((w, wd) => scan(w, at => add(nextWeekday(today, wd, t, at), at, w.length)));
      EN_DAYS.forEach((w, wd) => scan(w, at => add(nextWeekday(today, wd, t, at), at, w.length)));
      const reDay = /(?:يوم|on the|the)\s+(\d{1,2})(?:st|nd|rd|th)?(?![\/\-.\d])/g;
      while ((m = reDay.exec(t))) {
        const d = +m[1]; let y = ty, mo = tm;
        if (d < td) { mo++; if (mo > 12) { mo = 1; y++; } }
        if (d >= 1 && d <= dim(y, mo)) add(iso(y, mo, d), m.index, m[0].length);
      }
      return out.sort((a, b) => a.at - b.at);
    }

    /* ---------------- work cycle ---------------- */
    const WORK_WORDS = [
      [/^(صباحي|صباح|صبح|morning|mornings|am)$/, 'M'],
      [/^(مسائي|مساء|عصر|evening|evenings|pm)$/, 'E'],
      [/^(ليلي|ليل|night|nights)$/, 'N'],
      [/^(عمل|دوام|شغل|work|on)$/, 'W'],
      [/^(راحه|اجازه|off|rest)$/, 'R'],
    ];
    /* "9 عمل و4 راحة", "اسبوعين عمل واسبوعين راحه", "4 on 4 off", "2 صباحي 2 ليلي 4 راحه" */
    function findPattern(t) {
      const tokens = t.replace(/(^|\s)و(?=\S)/g, '$1و ').split(' ')
        .map(w => w.replace(/^و(?=\d|\S{3,})/, '')).filter(Boolean);
      const segs = [];
      for (let i = 0; i < tokens.length; i++) {
        let n = null, j = i; const w = tokens[i];
        if (w === 'اسبوعين') { n = 14; j = i + 1; }
        else if (w === 'اسبوع' || w === 'week') { n = 7; j = i + 1; }
        else if (w === 'يومين') { n = 2; j = i + 1; }
        else {
          n = wordNum(w); if (n == null) continue; j = i + 1;
          if (tokens[j] && /^(اسابيع|اسبوع|weeks?)$/.test(tokens[j])) { n *= 7; j++; }
        }
        while (tokens[j] && /^(ايام|يوم|days?|of)$/.test(tokens[j])) j++;
        const hit = tokens[j] && WORK_WORDS.find(([re]) => re.test(tokens[j]));
        if (hit && n > 0 && n <= 60) { segs.push({ count: n, type: hit[1] }); i = j; }
      }
      return segs;
    }
    const buildCycle = (segs, defWork) => segs.map(s => (s.type === 'W' ? defWork : s.type).repeat(s.count)).join('').slice(0, 400);

    /* ---------------- time & note text ---------------- */
    function findTime(t) {
      const m = t.match(/(?:الساعه|ساعه|at)\s*(\d{1,2})(?::(\d{2}))?\s*(ص|م|صباحا|مساء|المساء|الصبح|am|pm)?/) ||
                t.match(/(?:^|\s)(\d{1,2}):(\d{2})\s*(am|pm|ص|م)?/);
      if (!m) return undefined;
      let h = +m[1]; const mi = m[2] ? +m[2] : 0; const ap = m[3] || '';
      if (/^(م|مساء|المساء|pm)$/.test(ap) && h < 12) h += 12;
      if (/^(ص|صباحا|الصبح|am)$/.test(ap) && h === 12) h = 0;
      if (h > 23 || mi > 59) return undefined;
      return `${String(h).padStart(2, '0')}:${String(mi).padStart(2, '0')}`;
    }
    const NOTE_STOP = new Set(['اضف', 'ضيف', 'اكتب', 'سجل', 'حط', 'ملاحظه', 'ذكرني', 'نبهني', 'تذكير', 'في', 'يوم', 'عن', 'ان', 'الساعه', 'ساعه',
      'ص', 'م', 'صباحا', 'مساء', 'المساء', 'الصبح', 'add', 'a', 'note', 'remind', 'me', 'on', 'about', 'to', 'that', 'at', 'am', 'pm', 'reminder', 'the']);
    function noteText(raw, t, dates) {
      const colon = raw.search(/[:：]/);
      if (colon >= 0 && !/\d:\d/.test(raw.slice(Math.max(0, colon - 1), colon + 2))) return raw.slice(colon + 1).trim();
      const dateWords = new Set(dates.flatMap(d => t.slice(d.at, d.at + d.len).split(' ')));
      const kept = raw.split(/\s+/).filter(w => {
        const n = normalize(w);
        if (!n || NOTE_STOP.has(n) || dateWords.has(n)) return false;
        return !/^\d{1,2}(:\d{2})?$/.test(n);
      });
      if (kept.length && /^بال/.test(kept[0])) kept[0] = kept[0].slice(1);
      return kept.join(' ').trim().slice(0, 200);
    }
    function vacName(raw, fallback) {
      const m = raw.match(/(?:اسمها|اسمه|باسم|بعنوان|called|named)\s+(.+)$/i) || raw.match(/[:：]\s*(.+)$/);
      return m ? m[1].trim().slice(0, 60) : fallback;
    }

    /* ---------------- replies ---------------- */
    const dd = n => (n === 1 ? 'يوم واحد' : n === 2 ? 'يومين' : n >= 3 && n <= 10 ? `${n} أيام` : `${n} يوم`);
    const TX = {
      ar: {
        noWork: 'لم تضبط نظام عملك بعد. قل مثلًا: «غيّر نظامي إلى 9 عمل و4 راحة».',
        help: 'أقدر أساعدك في:\n• «وش دوامي بكرة؟» أو «دوامي يوم الخميس»\n• «متى إجازتي القادمة؟»\n• «متى أرجع الدوام؟»\n• «كم يوم اشتغلت هذا الشهر؟»\n• «غيّر نظامي إلى 9 عمل و4 راحة من اليوم»\n• «أضف ملاحظة يوم 15: موعد طبيب»\n• «ذكرني بكرة الساعة 7 م بالاجتماع»\n• «أضف إجازة من 5/1 إلى 10/1 اسمها سفر»',
        unknown: 'ما فهمت طلبك تمامًا 🙂 جرّب مثلًا: «وش دوامي بكرة؟» أو «متى إجازتي القادمة؟». اكتب «مساعدة» لترى كل ما أقدر عليه.',
        noVac: 'ما عندك إجازات قادمة مسجّلة. تقدر تقول: «أضف إجازة من 5/1 إلى 10/1».',
        vacNow: (n, d) => (d > 0 ? `أنت الآن في إجازة «${n}»، باقي ${dd(d)}. استمتع! 🌴` : `اليوم آخر يوم في إجازة «${n}».`),
        nextVac: (n, d, date) => `إجازتك القادمة «${n}» بعد ${dd(d)} (${date}).`,
        nextHol: (n, d, date) => `أقرب إجازة رسمية «${n}» بعد ${dd(d)} (${date}).`,
        back: d => `ترجع للدوام بعد ${dd(d)}.`,
        nextRest: d => `أنت في فترة العمل الآن، وراحتك القادمة بعد ${dd(d)}.`,
        shiftChange: (s, d) => `الشفت يتغيّر إلى ${s} بعد ${dd(d)}.`,
        noChange: 'نظامك فيه نوع شفت واحد، فما يتغيّر الشفت.',
        worked: (n, left) => `اشتغلت ${dd(n)} هذا الشهر` + (left > 0 ? `، وباقي ${dd(left)} عمل حتى نهاية الشهر.` : '.'),
        today: ' (اليوم)', tomorrow: ' (بكرة)',
        inVac: n => ` — ضمن إجازة «${n}»`, inHol: n => ` — إجازة رسمية «${n}»`,
        confirmWork: (p, len, start) => `سأغيّر نظامك إلى: ${p} (دورة ${len} يوم) تبدأ من ${start}. أأكّد؟`,
        confirmNote: (date, text) => `سأضيف ملاحظة يوم ${date}: «${text}». أأكّد؟`,
        confirmRem: (date, text, time) => `سأضيف تذكير يوم ${date} الساعة ${time}: «${text}». أأكّد؟`,
        confirmVac: (n, a, b) => `سأضيف إجازة «${n}» من ${a} إلى ${b}. أأكّد؟`,
        needNoteText: 'وش نص الملاحظة؟ اكتب مثلًا: «أضف ملاحظة يوم 15: موعد طبيب».',
        needVacDates: 'حدد تاريخ البداية والنهاية، مثلًا: «أضف إجازة من 5/1 إلى 10/1 اسمها سفر».',
        needPattern: 'وضّح النظام، مثلًا: «9 عمل و4 راحة» أو «أسبوعين عمل وأسبوعين راحة».',
        vacation: 'إجازة', sep: ' + ',
      },
      en: {
        noWork: "You haven't set up your work system yet. Try: \"change my system to 9 work 4 off\".",
        help: 'I can help with:\n• "What\'s my shift tomorrow?" or "my shift on Thursday"\n• "When is my next vacation?"\n• "When do I go back to work?"\n• "How many days have I worked this month?"\n• "Change my system to 9 work 4 off from today"\n• "Add a note on the 15th: doctor appointment"\n• "Remind me tomorrow at 7 pm about the meeting"\n• "Add vacation from 5/1 to 10/1 called Trip"',
        unknown: 'I didn\'t quite get that 🙂 Try "What\'s my shift tomorrow?" or "When is my next vacation?". Type "help" to see everything I can do.',
        noVac: 'No upcoming vacations saved. You can say: "add vacation from 5/1 to 10/1".',
        vacNow: (n, d) => (d > 0 ? `You're on "${n}" right now, ${d} days left. Enjoy! 🌴` : `Today is the last day of "${n}".`),
        nextVac: (n, d, date) => `Your next vacation "${n}" is in ${d} days (${date}).`,
        nextHol: (n, d, date) => `The next public holiday "${n}" is in ${d} days (${date}).`,
        back: d => `You're back to work in ${d} days.`,
        nextRest: d => `You're in a work stretch now; next day off in ${d} days.`,
        shiftChange: (s, d) => `Your shift changes to ${s} in ${d} days.`,
        noChange: 'Your system has a single shift type, so it never changes.',
        worked: (n, left) => `You've worked ${n} days this month` + (left > 0 ? `, with ${left} work days left.` : '.'),
        today: ' (today)', tomorrow: ' (tomorrow)',
        inVac: n => ` — part of "${n}"`, inHol: n => ` — public holiday "${n}"`,
        confirmWork: (p, len, start) => `I'll change your system to: ${p} (${len}-day cycle) starting ${start}. Confirm?`,
        confirmNote: (date, text) => `I'll add a note on ${date}: "${text}". Confirm?`,
        confirmRem: (date, text, time) => `I'll add a reminder on ${date} at ${time}: "${text}". Confirm?`,
        confirmVac: (n, a, b) => `I'll add the vacation "${n}" from ${a} to ${b}. Confirm?`,
        needNoteText: 'What should the note say? e.g. "Add a note on the 15th: doctor appointment".',
        needVacDates: 'Give a start and end date, e.g. "add vacation from 5/1 to 10/1 called Trip".',
        needPattern: 'Describe the cycle, e.g. "9 work 4 off" or "two weeks on two weeks off".',
        vacation: 'Vacation', sep: ' + ',
      },
    };

    function describe(cycle, lang) {
      const g = [];
      for (const s of cycle) { const l = g[g.length - 1]; if (l && l.s === s) l.n++; else g.push({ s, n: 1 }); }
      return g.map(x => `${x.n} ${api.shiftName(x.s)}`).join(TX[lang].sep);
    }

    function reply(raw) {
      const lang = api.lang(); const L = TX[lang];
      const t = normalize(raw); const today = api.today();
      const dates = findDates(t, today);
      const work = api.work(); const cycle = work.cycle || '';
      const fmt = k => api.fmtDate(k, true, true);
      const fmtS = k => api.fmtDate(k, false, false);

      if (!t) return { text: L.help };
      if (has(t, 'مساعده', 'ساعدني', 'وش تقدر', 'ماذا تستطيع', 'help', 'what can you')) return { text: L.help };

      // change the work system
      const segs = findPattern(t);
      const wantsChange = has(t, 'غير', 'عدل', 'اضبط', 'نظام', 'دورتي', 'دوره', 'change', 'set', 'switch', 'make my', 'system', 'cycle');
      const hasWork = segs.some(s => s.type !== 'R'), hasOff = segs.some(s => s.type === 'R');
      if ((wantsChange && segs.length >= 1) || (segs.length >= 2 && hasWork && hasOff)) {
        if (!(hasWork && hasOff)) return { text: L.needPattern };
        const defWork = cycle.split('').find(api.isWork) || 'M';
        const next = buildCycle(segs, defWork);
        const start = dates[0] ? dates[0].date : today;
        return { text: L.confirmWork(describe(next, lang), next.length, fmt(start)), action: { type: 'setWork', start, cycle: next } };
      }

      // add a vacation
      if (has(t, 'اضف', 'ضيف', 'سجل', 'حط', 'add', 'book') && has(t, 'اجازه', 'vacation', 'holiday', 'leave')) {
        if (!dates.length) return { text: L.needVacDates };
        const a = dates[0].date, b = dates[1] ? dates[1].date : a;
        const [from, to] = a <= b ? [a, b] : [b, a];
        const name = vacName(raw, L.vacation);
        return { text: L.confirmVac(name, fmtS(from), fmtS(to)), action: { type: 'addVacation', name, from, to } };
      }

      // add a note or a reminder
      const isRem = has(t, 'ذكرني', 'نبهني', 'remind me', 'reminder', 'تذكير');
      if (isRem || (has(t, 'ملاحظه', 'note') && has(t, 'اضف', 'ضيف', 'اكتب', 'سجل', 'حط', 'add', 'write', 'make'))) {
        const date = dates[0] ? dates[0].date : today;
        const text = noteText(raw, t, dates);
        const time = findTime(t) || (isRem ? '09:00' : undefined);
        if (!text) return { text: L.needNoteText };
        if (time) return { text: L.confirmRem(fmt(date), text, time), action: { type: 'addReminder', date, time, text } };
        return { text: L.confirmNote(fmt(date), text), action: { type: 'addNote', date, text } };
      }

      // next vacation (works without a work system)
      if (has(t, 'اجازه', 'اجازتي', 'vacation', 'holiday', 'leave') && !dates.length) {
        const lines = [];
        const cur = api.vacOf(today);
        if (cur) lines.push(L.vacNow(cur.name, DN(cur.to) - DN(today)));
        const nv = api.vacations().filter(v => v.from > today).sort((a, b) => a.from < b.from ? -1 : 1)[0];
        if (nv) lines.push(L.nextVac(nv.name, DN(nv.from) - DN(today), fmtS(nv.from)));
        const nh = api.holidays().filter(h => h.from > today).sort((a, b) => a.from < b.from ? -1 : 1)[0];
        if (nh && (!nv || nh.from < nv.from)) lines.push(L.nextHol(api.nm(nh.name), DN(nh.from) - DN(today), fmtS(nh.from)));
        return { text: lines.length ? lines.join('\n') : L.noVac };
      }

      if (!cycle) return { text: L.noWork };

      // back to work / next rest
      if (has(t, 'ارجع', 'رجوعي', 'العوده', 'اعود', 'الدوام الجاي', 'دوامي الجاي', 'دوامي القادم', 'back to work', 'return to work', 'next shift')) {
        if (api.isOff(today)) { for (let i = 1; i < 400; i++) if (!api.isOff(addD(today, i))) return { text: L.back(i) }; }
        else { for (let i = 1; i < 400; i++) if (api.isOff(addD(today, i))) return { text: L.nextRest(i) }; }
      }

      // next shift-type change
      if (has(t, 'يتغير', 'تغيير', 'يتبدل', 'change')) {
        const kinds = new Set(cycle.split('').filter(api.isWork));
        if (kinds.size < 2) return { text: L.noChange };
        let cur = api.shiftOf(today);
        if (!api.isWork(cur)) for (let i = 1; i <= cycle.length; i++) { const s = api.shiftOf(addD(today, -i)); if (api.isWork(s)) { cur = s; break; } }
        for (let i = 1; i <= cycle.length * 2; i++) { const s = api.shiftOf(addD(today, i)); if (api.isWork(s) && s !== cur) return { text: L.shiftChange(api.shiftName(s), i) }; }
      }

      // work days this month
      if (has(t, 'كم يوم', 'كم ايام', 'اشتغلت', 'ايام العمل', 'worked', 'how many')) {
        const p = P(today); const last = dim(p.y, p.m + 1); let done = 0, left = 0;
        for (let d = 1; d <= last; d++) {
          const k = K(p.y, p.m, d); const w = api.isWork(api.shiftOf(k)) && !api.vacOf(k);
          if (w) { if (d <= p.d) done++; else left++; }
        }
        return { text: L.worked(done, left) };
      }

      // shift on a day (any mentioned date, or today)
      if (dates.length || has(t, 'دوام', 'شفت', 'مناوبه', 'shift', 'working', 'work')) {
        const list = (dates.length ? dates.map(d => d.date) : [today]).slice(0, 7);
        return {
          text: list.map(k => {
            const s = api.shiftOf(k); const tm = api.isWork(s) && work.times[s] ? ` (${work.times[s][0]}–${work.times[s][1]})` : '';
            const rel = k === today ? L.today : k === addD(today, 1) ? L.tomorrow : '';
            const v = api.vacOf(k), h = api.holOf(k);
            return `${fmt(k)}${rel}: ${api.shiftName(s)}${tm}` + (v ? L.inVac(v.name) : h ? L.inHol(api.nm(h.name)) : '');
          }).join('\n'),
        };
      }

      return { text: L.unknown };
    }

    const SUGGESTIONS = {
      ar: ['وش دوامي بكرة؟', 'متى إجازتي القادمة؟', 'متى أرجع الدوام؟', 'كم يوم اشتغلت هذا الشهر؟'],
      en: ["What's my shift tomorrow?", 'When is my next vacation?', 'When do I go back to work?', 'How many days have I worked?'],
    };
    return { reply, findDates, findPattern, findTime, normalize, suggestions: () => SUGGESTIONS[api.lang()] };
  }

  window.WRAssistant = { create, normalize };
})();
