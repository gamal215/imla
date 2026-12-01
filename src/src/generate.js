// ---------- توليد التدريبات ----------
// generate({ rules, type, count, level, seed })
//   rules: أسر القواعد المطلوبة (افتراضيًا كلها)
//   type: choose | blank | judge | correct | dictation | mixed
//   count: عدد العناصر
//   level: 1..3 (المستوى الأعلى المقبول؛ 3 = كل الكلمات)
//   seed: بذرة العشوائية — نفس البذرة = نفس الورقة

import { BANK } from './bank.js';
import { SENTENCES } from './sentences.js';
import { analyzeEntry } from './analyze.js';
import { RULE_BY_ID } from './rules.js';
import { makeRng } from './rng.js';

// تطابق هدف جملة مع مفتاح بنك: الكلمة كما في الجملة قد يلحقها إعراب
// (حركة أو تنوين في الآخر) وقد يسبقها ال التعريف؛ واللام الشمسية تضيف شدة
// إلى أول حرف من الكلمة. يعيد دالة تبني النسخة الخاطئة كما تظهر في الجملة.
const CASE_ENDING = /^[\u064B-\u0652\u0670]{1,2}$/;
const shaddaFirst = (w) => w.replace(/^(.)/, '$1ّ');
export const matchTarget = (t) => {
  if (t.in === t.key) return { wrong: (w) => w };
  let rest;
  if (t.in.startsWith(t.key) && CASE_ENDING.test((rest = t.in.slice(t.key.length))))
    return { wrong: (w) => w + rest };
  if (t.in.startsWith('ال')) {
    const body = t.in.slice(2);
    if (body === t.key) return { wrong: (w) => 'ال' + w };
    if (body.startsWith(t.key) && CASE_ENDING.test((rest = body.slice(t.key.length))))
      return { wrong: (w) => 'ال' + w + rest };
    const shamsKey = shaddaFirst(t.key);
    if (body === shamsKey) return { wrong: (w) => 'ال' + shaddaFirst(w) };
    if (body.startsWith(shamsKey) && CASE_ENDING.test((rest = body.slice(shamsKey.length))))
      return { wrong: (w) => 'ال' + shaddaFirst(w) + rest };
  }
  return null;
};

// كل التحليلات المحضّرة (تُحسب مرة واحدة)
const PREPARED = BANK.map((e) => ({ entry: e, a: analyzeEntry(e) }));

const TYPES_WORD = ['choose', 'blank', 'judge'];

const pool = (rules, level) =>
  PREPARED.filter(({ entry }) => rules.includes(entry.fam) && entry.level <= level);

const makeChoose = (rng, { entry, a }) => {
  const wrongs = rng.shuffle(a.wrongs).slice(0, 3);
  const choices = rng.shuffle([a.correct, ...wrongs]);
  return {
    type: 'choose', fam: entry.fam, famName: RULE_BY_ID[entry.fam].name,
    prompt: 'اِخْتَرِ الكَلِمَةَ المَكْتُوبَةَ كِتَابَةً صَحِيحَةً',
    choices, answer: choices.indexOf(a.correct),
    answerWord: a.correct, reason: a.reason, level: entry.level,
  };
};

const makeBlank = (rng, { entry, a }) => {
  if (!a.blank) return null;
  return {
    type: 'blank', fam: entry.fam, famName: RULE_BY_ID[entry.fam].name,
    prompt: 'أَكْمِلِ الحَرْفَ النَّاقِصَ فِي الكَلِمَةِ',
    text: a.blank.text, answer: a.blank.answer,
    answerWord: a.correct, reason: a.reason, level: entry.level,
  };
};

const makeJudge = (rng, { entry, a }) => {
  const showCorrect = rng.next() < 0.5;
  const shown = showCorrect ? a.correct : rng.pick(a.wrongs);
  return {
    type: 'judge', fam: entry.fam, famName: RULE_BY_ID[entry.fam].name,
    prompt: 'هَلْ هَذِهِ الكَلِمَةُ مَكْتُوبَةٌ كِتَابَةً صَحِيحَةً؟',
    text: shown, answer: showCorrect ? 'صواب' : 'خطأ',
    answerWord: a.correct, reason: a.reason, level: entry.level,
  };
};

// «صحّح الخطأ»: جملة من البنك تظهر فيها الكلمة المستهدفة بنسختها الخاطئة.
const makeCorrect = (rng, rules, level) => {
  const candidates = [];
  for (const s of SENTENCES) {
    if (s.level > level) continue;
    for (const t of s.targets) {
      const prep = PREPARED.find(({ entry }) => entry.w === t.key);
      if (!prep || !rules.includes(prep.entry.fam)) continue;
      const m = matchTarget(t);
      if (!m) continue;
      const wrong = rng.pick(prep.a.wrongs);
      candidates.push({
        s, t, prep,
        wrongIn: m.wrong(wrong),
      });
    }
  }
  if (!candidates.length) return null;
  const c = rng.pick(candidates);
  return {
    type: 'correct', fam: c.prep.entry.fam, famName: RULE_BY_ID[c.prep.entry.fam].name,
    prompt: 'فِي هَذِهِ الجُمْلَةِ كَلِمَةٌ مَكْتُوبَةٌ خَطَأً، أَصْلِحْهَا',
    text: c.s.t.replace(c.t.in, c.wrongIn),
    answer: c.t.in, answerWord: c.prep.a.correct,
    reason: c.prep.a.reason, level: c.s.level,
  };
};

// إملاء منصوص: الجملة تُملى، والمفتاح يوضح المواضع المقصودة بأسبابها.
const makeDictation = (rng, rules, level, count) => {
  const items = [];
  const used = new Set();
  const candidates = SENTENCES.filter((s) =>
    s.level <= level &&
    s.targets.some((t) => {
      const prep = PREPARED.find(({ entry }) => entry.w === t.key);
      return prep && rules.includes(prep.entry.fam);
    }));
  for (const s of rng.shuffle(candidates)) {
    if (items.length >= count) break;
    if (used.has(s.t)) continue;
    used.add(s.t);
    const key = s.targets
      .map((t) => {
        const prep = PREPARED.find(({ entry }) => entry.w === t.key);
        return prep ? { word: t.in, fam: prep.entry.fam, famName: RULE_BY_ID[prep.entry.fam].name, reason: prep.a.reason } : null;
      })
      .filter(Boolean);
    items.push({ type: 'dictation', prompt: 'أُمْلِي هَذِهِ الجُمْلَةَ', text: s.t, key, level: s.level });
  }
  return items;
};

export const generate = (opts = {}) => {
  const rules = opts.rules && opts.rules.length ? opts.rules : Object.keys(RULE_BY_ID);
  const type = opts.type || 'mixed';
  const count = opts.count || 10;
  const level = opts.level || 3;
  const rng = makeRng(opts.seed ?? 1);

  for (const r of rules) if (!RULE_BY_ID[r]) throw new Error('أسرة غير معروفة: ' + r);

  if (type === 'dictation') {
    return { type, items: makeDictation(rng, rules, level, count), meta: { rules, type, level, seed: opts.seed ?? 1 } };
  }

  if (type === 'correct') {
    const items = [];
    const used = new Set();
    let guard = 0;
    while (items.length < count && guard++ < count * 30) {
      const it = makeCorrect(rng, rules, level);
      if (it && !used.has(it.text)) { used.add(it.text); items.push(it); }
    }
    return { type, items, meta: { rules, type, level, seed: opts.seed ?? 1 } };
  }

  let p = pool(rules, level);
  if (type === 'blank') p = p.filter(({ a }) => a.blank);
  if (!p.length) throw new Error('لا كلمات تطابق هذا الاختيار (rules/level)');

  const items = [];
  const used = new Set();
  let guard = 0;
  const makers = type === 'mixed' ? [makeChoose, makeBlank, makeJudge] : { choose: makeChoose, blank: makeBlank, judge: makeJudge }[type];
  if (!makers) throw new Error('نوع غير معروف: ' + type);
  while (items.length < count && guard++ < count * 40) {
    const cand = rng.pick(p);
    const maker = Array.isArray(makers) ? rng.pick(makers) : makers;
    const it = maker(rng, cand);
    if (!it) continue;
    const id = it.type + '|' + (it.text || '') + '|' + (it.answerWord || '');
    // في choose يكفي ألا تتكرر نفس الكلمة؛ في blank/judge النص هو المعرف
    const key = it.type === 'choose' ? 'choose|' + it.answerWord : id;
    if (used.has(key)) continue;
    used.add(key);
    items.push(it);
  }
  return { type, items, meta: { rules, type, level, seed: opts.seed ?? 1 } };
};

export const listSentenceBank = () => SENTENCES;
export const listWordBank = () => BANK;
