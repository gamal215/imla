# إملاء — Arabic spelling-exercise generator

![Rule-based Arabic spelling-exercise generator: hamza seats, wasl vs qat, ta marbuta, alif maqsura, alif al-fariqa, sun and moon lam, tanwin alif, with the grammar rule on every answer. Offline. — نسخة تجريبية](assets/screenshot.png)


Rule-based generator of Arabic spelling (إملاء) exercises, with the grammar rule attached to every answer. Nine spelling-rule families, five exercise types, a seeded worksheet generator, and a rulebook written for a teacher to read aloud. No server, no model, no dependencies.

**Version 0.2.0.** Name: إملاء.

## What it does

- **Nine rule families:** الهمزة المتوسطة، الهمزة المتطرفة، همزة الوصل والقطع، التاء المربوطة والمفتوحة، الألف اللينة (مقصورة أم تامة)، الألف الفارقة بعد واو الجماعة، اللام الشمسية والقمرية، ألف التنوين، وحروف تُكتب ولا تُنطق أو تُنطق ولا تُكتب (هذا، لكن، عمرو، مئة...).
- **Five exercise types:**
  - `choose` — اختر الكلمة المكتوبة كتابة صحيحة (correct word + rule-plausible wrong spellings)
  - `blank` — أكمل الحرف الناقص (the drilled letter blanked, its vowel kept)
  - `judge` — صواب أم خطأ
  - `correct` — صحّح الخطأ في الجملة (a sentence with one deliberately misspelled word)
  - `dictation` — إملاء منصوص (sentences to dictate; the key shows every drilled word with its rule)
  - `mixed` — a worksheet mixing the first three
- **A reason for every answer.** The hamza reasons state the vowel comparison explicitly, exactly like صحّح: «الهمزة مكسورة وقبلها الفتحة؛ الكسرة أقوى، فتُكتب على نبرة».
- **A seeded generator.** Same seed, same worksheet — a teacher can reproduce or share a sheet.
- **A rulebook** (`RULES`): one card per family with examples, rendered in the demo.
- **A word bank of 378 entries and a sentence bank of 59 sentences**, hand-written, level-tagged (1 common, 2 medium, 3 less common).

## The hamza rule

The same rule as صحّح, deliberately: vowel strength كسرة > ضمة > فتحة > سكون.

- **المتوسطة:** the hamza's vowel is compared with the vowel before it; the stronger picks the seat. Madd and leen letters count as their matching vowel (alif = fatha, waw = damma, ya = kasra). Two sub-rules: an open hamza after a madd alif or waw goes on the line (قِرَاءَة، مُرُوءَة), and a sakin hamza after a sakin letter goes on alif (مَسْأَلَة).
- **المتطرفة:** the vowel before the hamza alone picks the seat; after a sakin — and a madd letter *is* sakin — the hamza goes on the line (ضَوْء، بَطِيء، مَسَاء).

## Use

```js
import { generate, RULES, BANK, SENTENCES } from 'imla';

const sheet = generate({ rules: ['hamza-mid', 'taa'], type: 'choose', count: 10, level: 2, seed: 42 });
sheet.items[0].choices;      // ['سَئَلَ', 'سَأَلَ', ...]
sheet.items[0].answer;       // index of the correct choice
sheet.items[0].reason;       // 'الهمزة مفتوحة وقبلها الفتحة؛ والحركتان الفتحة، فتُكتب على ألف'

generate({ type: 'dictation', count: 5, level: 1, seed: 7 }).items[0].key;
// [{ word: 'الوَلَدُ', fam: 'lam', famName: 'اللام الشمسية والقمرية', reason: '...' }, ...]
```

Other exports: `analyzeHamza`, `hamzaSeat`, `hamzaReason`, `analyzeEntry`, `parse`, `render`, `strip`, `makeRng`, `RULE_BY_ID`, `byFamily`, `BANK_STATS`.

## What it does not do

These are real limits, not disclaimers:

1. **The bank is the coverage.** Exercises draw from 378 hand-picked bank entries and 59 sentences, not from arbitrary text. Quality scales with the bank.
2. **The wrong spellings are rule-plausible, not corpus-collected.** The generator produces the spellings a pupil produces when applying the *wrong* seat or the *other* letter; it does not model which specific error a given class makes most.
3. **No grading of free text.** `blank` and `correct` know the one right answer; they do not judge near-misses.
4. **Fusha school spelling only.** No dialect, no Quranic rasm, no poetry licenses.
5. **Words are fully voweled.** The bank carries tashkeel because the hamza rule needs vowels; the demo shows voweled words.

## Accuracy, measured

Two kinds of checks, both in the repo:

1. **Rule-vs-bank verification (intrinsic).** For every hamza word in the bank, the rule engine derives the seat from the vowels and the test asserts it equals the seat actually written. For every generated wrong spelling, the test asserts the engine flags it as wrong. For non-hamza families, the test asserts the wrong variant differs from the correct word and matches the family's rule in reverse. 8,434 assertions, all passing.
2. **A held-out word list (`test/heldout.mjs`).** 19 fresh words, none in the bank, their expected seats written by hand from the rule before the engine was run on them. **First run: 17/19 — both failures were my own errors in the expectation file** (I counted letter positions wrong in مُتَشَائِم and سَيِّئَة; the engine had both seats right). After correcting the two indices: 19/19. The engine itself needed no change.

3. **A second held-out word list (`test/heldout2.mjs`, added in 0.2.0).** 20 fresh words, none in the bank and none in the first set, their expected seats written by hand before the engine was run. **First run: 20/20.** No expectation had to be corrected.

There is also a generator sweep inside the main test: hundreds of seeded worksheets across all types and families, checked for exactly-one-correct-answer, unique choices, non-empty reasons, level filtering and seed reproducibility.

**Disclosure:** the bank words were written by the same person who wrote the rules, so the intrinsic check proves consistency between bank and engine, not correctness against an external authority. The words follow standard schoolbook lists, but no human reviewer has audited the bank yet. That is the next step before classroom use.

## Changes in 0.2.0

- **The bank grew from 207 to 378 words** and the sentence bank from 43 to 59, all hand-written and level-tagged. Every new word went through the same engine checks, which grew from 6,359 to 8,434 assertions.
- **One misclassification fixed.** خَاطِئ had been filed under الهمزة المتوسطة; its hamza is final, so it now sits under المتطرفة where the drill belongs.
- **A second held-out set** (`test/heldout2.mjs`), written before the run: 20/20 on its first and only run.
- The assertion count, the bank counts and the held-out results above are the measured numbers for this version.

## Review status

Gamal Ayman (the author) approved publishing this version. No outside grammarian or teacher has audited the bank or the sentences. The rules are the standard schoolbook rules and every answer carries its rule so a teacher can check it, but that is not the same as an independent review.

## Build and test

```
npm install        # esbuild only, for the browser bundle
npm test           # node test/test.mjs    → 8,434 assertions
node test/heldout.mjs   # 19 held-out seats (0.1.0 set)
node test/heldout2.mjs  # 20 held-out seats (0.2.0 set)
npm run build      # dist/imla.js from src/all.js
```

The demo (`demo/index.html`) loads `dist/imla.js` and runs entirely in the browser. It supports URL parameters: `?type=&count=&level=&seed=&rules=hamza-mid,taa&key=1&auto=1`.

## On review

Every generated answer carries the rule that produced it so a teacher can audit it. No human reviewer has read the bank or the sentences yet. That is the next step before this is used with students.

## Licence

Apache-2.0. See `LICENSE` and `NOTICE`.

Copyright 2026 جمال أيمن (Gamal Ayman).

## الخطوط (الإصدار 0.3.0)

العرض التجريبي فيه منتقي خط: أميري، أميري قرآن، نوتو نسخ، أو خط النظام. الخطوط مجمّعة في `fonts/` فتعمل دون اتصال، وتحت SIL Open Font License 1.1 (انظر `NOTICE` و`fonts/OFL.txt`). الاختيار يُحفظ في المتصفح فقط. لا تغيير في الشيفرة أو النتائج.
