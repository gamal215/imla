// ---------- تحليل الإدخالات إلى تدريبات ----------
// لكل إدخال من البنك: الكلمة الصحيحة، ونسخ خاطئة معقولة (بالقاعدة المقلوبة)،
// وعرض مفرّغ (الحرف المستهدف شرطة)، والسبب.

import { parse, render } from './letters.js';
import { analyzeHamza, reseat, wrongSeats } from './hamza.js';

const BLANK = 'ـ';

// عرض مفرّغ: الحرف المستهدف شرطة تحمل حركته (بلا شدة، فالشدة نفسها مطلوبة أحيانًا).
const blankAt = (w, idx) => {
  const letters = parse(w);
  const l = letters[idx];
  letters[idx] = { c: BLANK, v: l.v, shadda: false, tanwin: l.tanwin };
  return render(letters);
};

const analyzeHamzaEntry = (entry) => {
  const hs = analyzeHamza(entry.w).filter((h) => h.idx > 0 || h.family === 'hamza-wasl');
  // اختر آخر همزة غير أولى الكلمة (في لُؤْلُؤ مثلًا همزتان؛ الأخيرة أدخل في التدريب)
  const target = hs.filter((h) => h.idx > 0).pop() || hs[0];
  if (entry.fam === 'hamza-wasl') {
    const first = analyzeHamza(entry.w).find((h) => h.idx === 0);
    const correct = first.correct; // ا أو أ أو إ
    const wrongChars = ['ا', 'أ', 'إ'].filter((c) => c !== correct);
    const letters = parse(entry.w);
    return {
      fam: entry.fam, sub: first.sub, level: entry.level, w: entry.w,
      correct: entry.w,
      wrongs: wrongChars.map((c) => c + render(letters.slice(1))),
      reason: entry.note || first.reason,
      blank: { text: BLANK + render(letters.slice(1)), answer: correct },
    };
  }
  const wrongs = wrongSeats(target.correct).map((c) => reseat(entry.w, target.idx, c));
  return {
    fam: entry.fam, level: entry.level, w: entry.w,
    correct: entry.w, wrongs,
    reason: entry.note || target.reason,
    blank: { text: blankAt(entry.w, target.idx), answer: target.correct },
  };
};

const TAA_REASON = {
  'ة': 'تاء مربوطة: تُنطق هاءً عند الوقف عليها، وهي علامة تأنيث',
  'ت': 'تاء مفتوحة: تبقى تاءً في الوصل والوقف (حرف أصلي، أو تاء الفاعل، أو تاء جمع المؤنث)',
};

const ALIF_REASON = {
  'ى': 'ألف لينة يائية (مقصورة) تُكتب ى',
  'ا': 'ألف لينة واوية (تامة) تُكتب ا',
};

const TANWIN_REASON = {
  alif: 'تنوين الفتح يلزمه ألف زائدة تُكتب بعد الحرف المنون',
  taa: 'التاء المربوطة تكفي عن ألف التنوين، فلا تُكتب الألف معها',
  maqsura: 'الألف المقصورة تكفي عن ألف التنوين، فلا تُكتب بعدها ألف',
  'hamza-alif': 'الهمزة المقصورة على ألف تكفي عن ألف التنوين، فلا تُكتب بعدها ألف',
};

const FARIQA_REASON = {
  pos: 'واو الجماعة تُلحقها ألف فارقة تُكتب ولا تُنطق',
  neg: 'هذه الواو أصلية من بنية الكلمة، فلا تُلحقها ألف فارقة',
};

const LAM_REASON = {
  shams: 'الحرف بعد ال شمسي: تُدغم اللام فيه ويُكتب عليه شدة',
  qamar: 'الحرف بعد ال قمري: تبقى اللام ظاهرة ولا شدة على الحرف',
};

export const analyzeEntry = (entry) => {
  const letters = parse(entry.w);
  const last = letters.length - 1;

  if (entry.fam.startsWith('hamza')) return analyzeHamzaEntry(entry);

  if (entry.fam === 'taa') {
    const c = letters[last].c; // ة أو ت
    const other = c === 'ة' ? 'ت' : 'ة';
    letters[last] = { ...letters[last], c: other };
    return {
      fam: 'taa', level: entry.level, w: entry.w, correct: entry.w,
      wrongs: [render(letters)],
      reason: entry.note || TAA_REASON[c],
      blank: { text: blankAt(entry.w, last), answer: c },
    };
  }

  if (entry.fam === 'alif-maqsura') {
    const c = letters[last].c; // ى أو ا
    const other = c === 'ى' ? 'ا' : 'ى';
    letters[last] = { ...letters[last], c: other };
    return {
      fam: 'alif-maqsura', level: entry.level, w: entry.w, correct: entry.w,
      wrongs: [render(letters)],
      reason: entry.note || ALIF_REASON[c],
      blank: { text: blankAt(entry.w, last), answer: c },
    };
  }

  if (entry.fam === 'alif-fariqa') {
    if (entry.sub === 'root-waw') {
      return {
        fam: 'alif-fariqa', sub: 'neg', level: entry.level, w: entry.w, correct: entry.w,
        wrongs: [entry.w + 'ا'],
        reason: entry.note || FARIQA_REASON.neg,
        blank: null,
      };
    }
    const wrong = render(letters.slice(0, -1)); // حذف الألف الفارقة
    return {
      fam: 'alif-fariqa', sub: 'pos', level: entry.level, w: entry.w, correct: entry.w,
      wrongs: [wrong],
      reason: entry.note || FARIQA_REASON.pos,
      blank: null,
    };
  }

  if (entry.fam === 'lam') {
    const third = letters[2]; // الحرف بعد ال
    const wrongLetters = parse(entry.w);
    wrongLetters[2] = { ...third, shadda: !third.shadda };
    return {
      fam: 'lam', sub: entry.sub, level: entry.level, w: entry.w, correct: entry.w,
      wrongs: [render(wrongLetters)],
      reason: entry.note || LAM_REASON[entry.sub],
      blank: { text: blankAt(entry.w, 2), answer: entry.sub === 'shams' ? 'شدة' : 'بلا شدة' },
    };
  }

  if (entry.fam === 'tanwin') {
    const withAlif = entry.sub === 'alif';
    const wrong = withAlif
      ? render(letters.slice(0, -1))           // حذف الألف الداعمة
      : entry.w + 'ا';                          // إلحاق ألف لا ينبغي لها
    return {
      fam: 'tanwin', sub: entry.sub, level: entry.level, w: entry.w, correct: entry.w,
      wrongs: [wrong],
      reason: entry.note || TANWIN_REASON[entry.sub],
      blank: null,
    };
  }

  if (entry.fam === 'odd') {
    return {
      fam: 'odd', level: entry.level, w: entry.w, correct: entry.w,
      wrongs: entry.wrongs || [],
      reason: entry.note,
      blank: null,
    };
  }

  throw new Error('أسرة غير معروفة: ' + entry.fam);
};
