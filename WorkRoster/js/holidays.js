/* WorkRoster – public holiday presets.
   Islamic dates are computed from the Umm al-Qura calendar via Intl, so any year works.
   Actual official dates depend on moon sighting and may shift by a day. */
(function () {
  const pad = n => String(n).padStart(2, '0');
  const key = d => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
  let fmt = null;
  try {
    fmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { timeZone: 'UTC', day: 'numeric', month: 'numeric', year: 'numeric' });
  } catch (e) { fmt = null; }

  function hijriParts(date) {
    if (!fmt) return null;
    const p = {};
    fmt.formatToParts(date).forEach(x => { if (x.type === 'day' || x.type === 'month' || x.type === 'year') p[x.type] = parseInt(x.value, 10); });
    return p;
  }

  // Find Gregorian date(s) in `year` that fall on Hijri month/day
  function findHijri(year, hm, hd) {
    const out = [];
    for (let t = Date.UTC(year, 0, 1); t < Date.UTC(year + 1, 0, 1); t += 864e5) {
      const p = hijriParts(new Date(t));
      if (p && p.month === hm && p.day === hd) out.push(key(new Date(t)));
    }
    return out;
  }
  const addDays = (k, n) => { const [y, m, d] = k.split('-').map(Number); return key(new Date(Date.UTC(y, m - 1, d + n))); };

  const N = {
    fitr: { ar: 'عيد الفطر', en: 'Eid al-Fitr' },
    adha: { ar: 'عيد الأضحى', en: 'Eid al-Adha' },
    arafah: { ar: 'يوم عرفة', en: 'Arafah Day' },
    hijriNY: { ar: 'رأس السنة الهجرية', en: 'Islamic New Year' },
    mawlid: { ar: 'المولد النبوي', en: 'Prophet\'s Birthday' },
    isra: { ar: 'الإسراء والمعراج', en: 'Isra and Mi\'raj' },
    ny: { ar: 'رأس السنة الميلادية', en: 'New Year\'s Day' },
  };

  // country definitions: fixed gregorian holidays + which islamic ones
  const COUNTRIES = {
    SA: { ar: 'السعودية', en: 'Saudi Arabia', fixed: [['02-22', 1, { ar: 'يوم التأسيس', en: 'Founding Day' }], ['09-23', 1, { ar: 'اليوم الوطني', en: 'National Day' }]], islamic: { fitr: 4, adha: 4 } },
    AE: { ar: 'الإمارات', en: 'UAE', fixed: [['01-01', 1, N.ny], ['12-02', 2, { ar: 'عيد الاتحاد', en: 'Eid Al Etihad' }]], islamic: { fitr: 3, adha: 3, hijriNY: 1, mawlid: 1 } },
    KW: { ar: 'الكويت', en: 'Kuwait', fixed: [['01-01', 1, N.ny], ['02-25', 1, { ar: 'العيد الوطني', en: 'National Day' }], ['02-26', 1, { ar: 'عيد التحرير', en: 'Liberation Day' }]], islamic: { fitr: 3, adha: 3, hijriNY: 1, mawlid: 1, isra: 1 } },
    QA: { ar: 'قطر', en: 'Qatar', fixed: [['12-18', 1, { ar: 'اليوم الوطني', en: 'National Day' }]], islamic: { fitr: 3, adha: 3 } },
    BH: { ar: 'البحرين', en: 'Bahrain', fixed: [['01-01', 1, N.ny], ['05-01', 1, { ar: 'عيد العمال', en: 'Labour Day' }], ['12-16', 2, { ar: 'العيد الوطني', en: 'National Day' }]], islamic: { fitr: 3, adha: 3, hijriNY: 1, mawlid: 1 } },
    OM: { ar: 'عُمان', en: 'Oman', fixed: [], islamic: { fitr: 3, adha: 4, hijriNY: 1, mawlid: 1, isra: 1 } },
    EG: { ar: 'مصر', en: 'Egypt', fixed: [['01-07', 1, { ar: 'عيد الميلاد المجيد', en: 'Coptic Christmas' }], ['01-25', 1, { ar: 'عيد الثورة', en: 'Revolution Day' }], ['04-25', 1, { ar: 'عيد تحرير سيناء', en: 'Sinai Liberation Day' }], ['05-01', 1, { ar: 'عيد العمال', en: 'Labour Day' }], ['06-30', 1, { ar: 'ذكرى 30 يونيو', en: 'June 30 Revolution' }], ['07-23', 1, { ar: 'عيد ثورة 23 يوليو', en: 'July 23 Revolution' }], ['10-06', 1, { ar: 'عيد القوات المسلحة', en: 'Armed Forces Day' }]], islamic: { fitr: 3, adha: 4, hijriNY: 1, mawlid: 1 } },
    ISL: { ar: 'مناسبات إسلامية فقط', en: 'Islamic occasions only', fixed: [], islamic: { fitr: 3, adha: 4, hijriNY: 1, mawlid: 1 } },
  };

  // Officially announced lists override the computed dates for that country and year.
  // Oman 2027: Council of Ministers decision via Oman News Agency, announced Dec 2026.
  const OFFICIAL = {
    OM: {
      2027: [
        ['2027-01-13', '2027-01-13', N.isra],
        ['2027-01-14', '2027-01-14', { ar: 'يوم تولي السلطان مقاليد الحكم', en: 'Accession Day' }],
        ['2027-03-08', '2027-03-12', N.fitr],
        ['2027-05-16', '2027-05-19', N.adha],
        ['2027-06-06', '2027-06-06', N.hijriNY],
        ['2027-08-15', '2027-08-15', N.mawlid],
        ['2027-11-24', '2027-11-25', { ar: 'اليوم الوطني', en: 'National Day' }],
        ['2027-12-26', '2027-12-26', N.isra],
      ],
    },
  };
  const isOfficial = (code, year) => !!(OFFICIAL[code] && OFFICIAL[code][year]);

  function build(code, year) {
    const c = COUNTRIES[code]; if (!c) return [];
    if (isOfficial(code, year)) return OFFICIAL[code][year].map(([from, to, name]) => ({ name, from, to }));
    const list = [];
    c.fixed.forEach(([md, len, name]) => {
      const from = `${year}-${md}`;
      list.push({ name, from, to: addDays(from, len - 1) });
    });
    const I = c.islamic;
    const push = (dates, len, name, offset = 0) => dates.forEach(d => { const from = addDays(d, offset); list.push({ name, from, to: addDays(from, len - 1) }); });
    if (fmt) {
      if (I.fitr) push(findHijri(year, 10, 1), I.fitr, N.fitr);
      if (I.adha) { push(findHijri(year, 12, 9), 1, N.arafah); push(findHijri(year, 12, 10), I.adha, N.adha); }
      if (I.hijriNY) push(findHijri(year, 1, 1), I.hijriNY, N.hijriNY);
      if (I.mawlid) push(findHijri(year, 3, 12), I.mawlid, N.mawlid);
      if (I.isra) push(findHijri(year, 7, 27), I.isra, N.isra);
    }
    return list.sort((a, b) => a.from < b.from ? -1 : 1);
  }

  function hijriLabel(k, lang) {
    if (!fmt) return '';
    const [y, m, d] = k.split('-').map(Number);
    try {
      return new Intl.DateTimeFormat((lang === 'ar' ? 'ar-SA' : 'en') + '-u-ca-islamic-umalqura-nu-latn', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(Date.UTC(y, m - 1, d)));
    } catch (e) { return ''; }
  }

  window.HOLIDAYS = { COUNTRIES, build, hijriLabel, isOfficial, supported: !!fmt };
})();
