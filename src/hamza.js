// ---------- الهمزة ----------
// القاعدة هي نفس قاعدة «صحّح» عمداً، بلا تغيير:
// قوة الحركات: كسرة > ضمة > فتحة > سكون.
// المتوسطة: حركة الهمزة تقارن بحركة ما قبلها، والأقوى يختار المقعد.
// المتطرفة: حركة ما قبلها وحدها تختار المقعد، وبعد الساكن تُكتب على السطر.

import { parse, render, isHamza, prevVowel } from './letters.js';

const STR = { k: 3, d: 2, f: 1, s: 0 };
const VN = { k: 'الكسرة', d: 'الضمة', f: 'الفتحة', s: 'السكون' };
const VS = { k: 'مكسورة', d: 'مضمومة', f: 'مفتوحة', s: 'ساكنة' };
const SEAT_NAME = { k: 'نبرة', d: 'واو', f: 'ألف', s: 'السطر' };
const SEAT_CHAR = { k: 'ئ', d: 'ؤ', f: 'أ', s: 'ء' };
const onSeat = (v) => (v === 's' ? 'تُكتب على السطر' : 'تُكتب على ' + SEAT_NAME[v]);

export const hamzaSeat = (own, prev, final, opt = {}) => {
  if (final) return prev;
  // همزة مفتوحة بعد ألف أو واو مدية (قِرَاءَة، مُرُوءَة): لا تجلس على ألف ثانية، فتُكتب على السطر.
  if (own === 'f' && opt.madd && (opt.maddLetter === 'ا' || opt.maddLetter === 'و')) return 's';
  // همزة ساكنة بعد ساكن (مَسْأَلَة، نَشْأَة): تُكتب على ألف.
  if (own === 's' && prev === 's') return 'f';
  return STR[own] >= STR[prev] ? own : prev;
};

export const hamzaReason = (own, prev, opt = {}) => {
  const long = opt.long ? ' (حرف مد، فيُعدّ ' + VN[prev] + ')' : '';
  if (opt.final) {
    if (prev === 's') return 'الهمزة متطرفة وقبلها حرف ساكن' + (opt.long ? ' (حرف مد)' : '') + '، فلا حركة قبلها تحملها، فتُكتب على السطر';
    return 'الهمزة متطرفة وقبلها حرف حركته ' + VN[prev] + '، وحركة ما قبلها وحدها تحدد المقعد، ف' + onSeat(prev);
  }
  if (own === 'f' && opt.long && (opt.maddLetter === 'ا' || opt.maddLetter === 'و')) return 'الهمزة مفتوحة بعد حرف مد ساكن، فلا تجلس عليه، فتُكتب على السطر';
  if (own === 's' && prev === 's') return 'الهمزة ساكنة وقبلها حرف ساكن، فتُكتب على ألف';
  const win = hamzaSeat(own, prev, false);
  const cmp = own === prev
    ? 'والحركتان ' + VN[own] + '، ف' + onSeat(win)
    : VN[win] + ' أقوى من ' + VN[win === own ? prev : own] + '، ف' + onSeat(win);
  return 'الهمزة ' + VS[own] + ' وقبلها ' + VN[prev] + long + '؛ ' + cmp;
};

// تحليل همزات كلمة مشكولة: لكل همزة موقعها ونوعها ومقعدها المتوقع والسبب.
// حركة ما قبل الهمزة: الحركة الظاهرة إن وُجدت؛ فإن كان الحرف ساكنًا أو بلا حركة:
// - للمتوسطة: حروف المد واللين (ا و ي) تُعدّ بحركتها المطابقة (ألف فتحة، واو ضمة، ياء كسرة) — قاعدة صحّح نفسها.
// - للمتطرفة: حرف المد ساكن، فتُكتب الهمزة على السطر (مَسَاء، بَطِيء، ضَوْء).
const MADD_VOWEL = { 'ا': 'f', 'و': 'd', 'ي': 'k' };
export const analyzeHamza = (w) => {
  const letters = parse(w);
  const out = [];
  letters.forEach((l, i) => {
    // همزة وصل/قطع في أول الكلمة
    if (i === 0 && l.c === 'ا') {
      out.push({ idx: i, family: 'hamza-wasl', sub: 'wasl', correct: 'ا', reason: 'همزة وصل تُكتب ألفًا من غير همزة، لأنها تسقط في الدرج وتُنطق في الابتداء' });
      return;
    }
    if (i === 0 && (l.c === 'أ' || l.c === 'إ')) {
      out.push({ idx: i, family: 'hamza-wasl', sub: 'qat', correct: l.c, reason: 'همزة قطع تُكتب بهمزة ظاهرة فوق الألف أو تحتها، ولا تسقط أبدًا' });
      return;
    }
    if (!isHamza(l.c)) return;
    const own = l.v || 's';
    const final = i === letters.length - 1;
    const pl = letters[i - 1];
    let prev, madd = false;
    if (!pl) prev = 's';
    else if (pl.v && pl.v !== 's') { prev = pl.v; }
    else if (MADD_VOWEL[pl.c]) { madd = true; prev = final ? 's' : MADD_VOWEL[pl.c]; }
    else prev = 's';
    const seat = hamzaSeat(own, prev, final, { madd, maddLetter: madd ? pl.c : '' });
    out.push({
      idx: i,
      family: final ? 'hamza-end' : 'hamza-mid',
      own, prev, long: madd,
      correct: final && prev === 's' ? 'ء' : SEAT_CHAR[seat],
      reason: hamzaReason(own, prev, { final, long: madd, maddLetter: madd ? pl.c : '' }),
    });
  });
  return out;
};

// استبدال مقعد همزة في كلمة: يعيد كلمة جديدة بنفس الحركات.
export const reseat = (w, idx, seatChar) => {
  const letters = parse(w);
  letters[idx] = { ...letters[idx], c: seatChar };
  return render(letters);
};

// المقاعد الممكنة لخطأ معقول: كل المقاعد غير الصحيحة.
export const wrongSeats = (correct) => ['أ', 'ؤ', 'ئ', 'ء'].filter((c) => c !== correct);
