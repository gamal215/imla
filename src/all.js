// ---------- الواجهة العامة ----------
export { RULES, RULE_BY_ID } from './rules.js';
export { BANK, byFamily, BANK_STATS } from './bank.js';
export { SENTENCES } from './sentences.js';
export { parse, render, strip } from './letters.js';
export { hamzaSeat, hamzaReason, analyzeHamza } from './hamza.js';
export { analyzeEntry } from './analyze.js';
export { generate, matchTarget, listWordBank, listSentenceBank } from './generate.js';
export { makeRng } from './rng.js';
