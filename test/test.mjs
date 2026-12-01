// ---------- الاختبارات ----------
// ١) سلامة البنك: كل إدخال يتحلل، والقاعدة المشتقة تؤكد رسم الكلمة نفسه.
// ٢) سلامة النسخ الخاطئة: تخالف الصحيح ويضبطها المحرك (في الهمزة).
// ٣) سلامة بنك الجمل: كل هدف يطابق مفتاحًا ويظهر في الجملة.
// ٤) المولّد: ثبات البذرة، إجابة صحيحة واحدة، أسباب غير فارغة، تغطية كل الأسر.

import { BANK, byFamily, BANK_STATS } from '../src/bank.js';
import { SENTENCES } from '../src/sentences.js';
import { RULES, RULE_BY_ID } from '../src/rules.js';
import { analyzeEntry } from '../src/analyze.js';
import { analyzeHamza } from '../src/hamza.js';
import { parse } from '../src/letters.js';
import { generate, matchTarget } from '../src/generate.js';

let pass = 0, fail = 0;
const failures = [];
const ok = (cond, name) => {
  if (cond) pass++;
  else { fail++; failures.push(name); if (failures.length <= 15) console.error('✗', name); }
};

// ---------- ١) سلامة البنك ----------
const seen = new Set();
for (const e of BANK) {
  const id = e.fam + '|' + e.w;
  ok(!seen.has(id), 'تكرار إدخال: ' + id);
  seen.add(id);
  ok(!!RULE_BY_ID[e.fam], 'أسرة معروفة: ' + e.fam);
  ok([1, 2, 3].includes(e.level), 'مستوى صحيح: ' + e.w);
  let a;
  try { a = analyzeEntry(e); } catch (err) { ok(false, 'فشل تحليل: ' + e.w + ' — ' + err.message); continue; }
  ok(a.correct === e.w, 'الصحيح هو الكلمة: ' + e.w);
  ok(a.reason && a.reason.length > 10, 'سبب غير فارغ: ' + e.w);
  ok(a.wrongs.length >= 1, 'نسخ خاطئة موجودة: ' + e.w);
  for (const w of a.wrongs) {
    ok(w !== a.correct, 'نسخة خاطئة تخالف الصحيح: ' + e.w);
  }
  ok(new Set(a.wrongs).size === a.wrongs.length, 'لا تكرار في النسخ الخاطئة: ' + e.w);
  if (a.blank) {
    ok(a.blank.text.includes('ـ'), 'العرض المفرّغ فيه شرطة: ' + e.w);
    ok(a.blank.answer && a.blank.answer.length > 0, 'إجابة الفراغ موجودة: ' + e.w);
  }
}

// ---------- ٢) المحرك يؤكد رسم كلمات الهمزة ----------
// لكل همزة في كلمة من بنك الهمزة: المقعد الذي تفرضه القاعدة هو المقعد المكتوب فعلًا.
for (const e of [...byFamily('hamza-mid'), ...byFamily('hamza-end')]) {
  const hs = analyzeHamza(e.w);
  ok(hs.length >= 1, 'همزة واحدة على الأقل: ' + e.w);
  for (const h of hs) {
    if (h.family === 'hamza-wasl') continue;
    const actual = parse(e.w)[h.idx].c;
    ok(actual === h.correct, `مقعد ${e.w}: القاعدة تعطي ${h.correct} والكلمة فيها ${actual}`);
  }
}
// وكل نسخة خاطئة من الهمزة يضبطها المحرك: مقعدها يخالف ما تفرضه حركاتها.
for (const e of [...byFamily('hamza-mid'), ...byFamily('hamza-end')]) {
  const a = analyzeEntry(e);
  for (const wrong of a.wrongs) {
    const hs = analyzeHamza(wrong).filter((h) => h.family !== 'hamza-wasl');
    const mismatch = hs.some((h) => parse(wrong)[h.idx].c !== h.correct);
    ok(mismatch, 'النسخة الخاطئة يضبطها المحرك: ' + wrong + ' (من ' + e.w + ')');
  }
}

// ---------- ٣) سلامة بنك الجمل ----------
const bankWords = new Set(BANK.map((e) => e.w));
for (const s of SENTENCES) {
  ok([1, 2, 3].includes(s.level), 'مستوى جملة صحيح: ' + s.t);
  ok(s.targets.length >= 1, 'جملة بلا أهداف: ' + s.t);
  for (const t of s.targets) {
    ok(bankWords.has(t.key), 'مفتاح في البنك: ' + t.key);
    ok(s.t.includes(t.in), 'الهدف يظهر في الجملة: ' + t.in + ' في ' + s.t);
    ok(!!matchTarget(t), 'تطابق الهدف: ' + t.in + ' مع ' + t.key);
  }
}

// ---------- ٤) المولّد ----------
const ALL_RULES = RULES.map((r) => r.id);

// ثبات البذرة
{
  const g1 = generate({ type: 'mixed', count: 20, seed: 7 });
  const g2 = generate({ type: 'mixed', count: 20, seed: 7 });
  ok(JSON.stringify(g1.items) === JSON.stringify(g2.items), 'نفس البذرة = نفس الورقة');
}

// choose: إجابة صحيحة واحدة واختيارات فريدة
for (let seed = 1; seed <= 50; seed++) {
  const g = generate({ type: 'choose', count: 12, seed });
  ok(g.items.length === 12, 'choose: العدد المطلوب (seed ' + seed + ')');
  for (const it of g.items) {
    ok(it.choices[it.answer] === it.answerWord, 'choose: مؤشر الإجابة صحيح');
    ok(new Set(it.choices).size === it.choices.length, 'choose: اختيارات فريدة');
    ok(it.choices.filter((c) => c === it.answerWord).length === 1, 'choose: صحيح واحد');
    ok(it.reason && it.famName, 'choose: سبب واسم أسرة');
  }
}

// blank: شرطة وإجابة، والإجابة تعيد بناء كلمة البنك
for (let seed = 1; seed <= 30; seed++) {
  const g = generate({ type: 'blank', count: 8, seed });
  for (const it of g.items) {
    ok(it.text.includes('ـ'), 'blank: شرطة موجودة');
    ok(it.answer.length > 0, 'blank: إجابة موجودة');
    ok(bankWords.has(it.answerWord), 'blank: الكلمة من البنك');
  }
}

// judge: الإجابة صواب أو خطأ، والمعروض إما الصحيح أو إحدى النسخ الخاطئة
for (let seed = 1; seed <= 30; seed++) {
  const g = generate({ type: 'judge', count: 8, seed });
  for (const it of g.items) {
    ok(it.answer === 'صواب' || it.answer === 'خطأ', 'judge: إجابة مشروعة');
    if (it.answer === 'صواب') ok(it.text === it.answerWord, 'judge: صواب يعرض الصحيح');
    else ok(it.text !== it.answerWord, 'judge: خطأ يعرض غير الصحيح');
  }
}

// correct: الجملة المعروضة فيها النسخة الخاطئة، والإجابة هي الأصل
{
  const g = generate({ type: 'correct', count: 10, seed: 5, level: 3 });
  ok(g.items.length >= 5, 'correct: عدد معقول من العناصر (' + g.items.length + ')');
  for (const it of g.items) {
    ok(!it.text.includes(it.answer), 'correct: الصحيح ليس في المعروض');
    ok(it.answerWord.length > 1, 'correct: كلمة الإجابة');
  }
}

// dictation: مفتاح الإجابة كامل
{
  const g = generate({ type: 'dictation', count: 10, level: 3, seed: 3 });
  ok(g.items.length >= 8, 'dictation: عدد الجمل (' + g.items.length + ')');
  for (const it of g.items) {
    ok(it.key.length >= 1, 'dictation: مفتاح غير فارغ');
    for (const k of it.key) {
      ok(it.text.includes(k.word), 'dictation: الهدف في الجملة');
      ok(k.reason && k.famName, 'dictation: سبب لكل هدف');
    }
  }
}

// تغطية: كل أسرة تنتج تدريبات
for (const r of ALL_RULES) {
  const g = generate({ rules: [r], type: 'choose', count: 5, seed: 11, level: 3 });
  ok(g.items.length >= 2, 'تغطية الأسرة: ' + r + ' (' + g.items.length + ')');
  ok(g.items.every((it) => it.fam === r), 'الأسرة المطلوبة هي المولَّدة: ' + r);
}

// المستويات: المستوى 1 لا يعطي إلا كلمات المستوى 1
{
  const g = generate({ type: 'choose', count: 20, level: 1, seed: 9 });
  ok(g.items.every((it) => it.level === 1), 'المستوى 1 مُلزم');
}

// أخطاء المدخلات
{
  let threw = 0;
  try { generate({ rules: ['nonsense'] }); } catch { threw++; }
  try { generate({ type: 'nonsense' }); } catch { threw++; }
  ok(threw === 2, 'مدخلات خاطئة ترفض برسالة');
}

console.log(`نجح ${pass}، فشل ${fail}`);
if (fail) { console.error('الفاشل:', failures.slice(0, 30)); process.exit(1); }
