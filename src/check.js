// Wording that usually turns a supplement sentence into a disease claim (21 CFR 101.93(g)).
// This is a word list, not a legal reading: it flags text for a person to look at.
const VERBS = 'treat(?:s|ed|ing|ment)?|cur(?:e|es|ed|ing)|prevent(?:s|ed|ing|ion)?|diagnos(?:e|es|ed|ing|is)|heal(?:s|ed|ing)?|revers(?:e|es|ed|ing)|relie(?:f|ve|ves|ved|ving)|fight(?:s|ing)?|combat(?:s|ing)?|mitigat(?:e|es|ed|ing)';
const DISEASES = "cancer|diabetes|arthritis|alzheimer(?:['’]s)?|dementia|depression|anxiety disorder|asthma|eczema|psoriasis|crohn(?:['’]s)?|colitis|ibs|ibd|leaky gut syndrome|hypertension|high blood pressure|heart disease|stroke|osteoporosis|influenza|flu|covid(?:-19)?|infections?|autoimmune disease|hepatitis|ulcers?|autism|adhd";

const RULES = [
  { id: 'verb', re: new RegExp(`\\b(?:${VERBS})\\b`, 'gi'), why: 'Treatment wording. Structure/function copy describes normal function, for example "supports" or "helps maintain".' },
  { id: 'disease', re: new RegExp(`\\b(?:${DISEASES})\\b`, 'gi'), why: 'Names a disease or condition.' },
  { id: 'proof', re: /\b(?:clinically proven|scientifically proven|guaranteed results?|miracle|fda[- ]approved|doctor[- ]recommended|no side effects)\b/gi, why: 'Needs strong proof, or cannot be said about a supplement at all. FDA does not approve supplements.' },
];

// Both sentences of the disclaimer in 21 CFR 101.93(c), singular or plural.
const SENT_1 = /(?:this statement has|these statements have) not been evaluated by the food and drug administration\.?/i;
const SENT_2 = /this product is not intended to diagnose, treat, cure,? or prevent any disease\.?/i;

const decode = (s) => s.replace(/&nbsp;/g, ' ').replace(/&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
export const plain = (text) => decode(String(text ?? '').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

export function check(text) {
  const t = plain(text);
  const disclaimer = SENT_1.test(t) && SENT_2.test(t);
  // The disclaimer itself says "diagnose, treat, cure, or prevent", so it is taken out before the search.
  const body = t.replace(SENT_1, ' ').replace(SENT_2, ' ').replace(/\s+/g, ' ').trim();
  const found = [];
  for (const { id, re, why } of RULES) {
    for (const m of body.matchAll(re)) {
      const from = Math.max(0, m.index - 30);
      const to = Math.min(body.length, m.index + m[0].length + 30);
      found.push({ rule: id, word: m[0], at: m.index, why, before: (from ? '…' : '') + body.slice(from, m.index), after: body.slice(m.index + m[0].length, to) + (to < body.length ? '…' : '') });
    }
  }
  found.sort((a, b) => a.at - b.at);
  return { empty: body === '' && !disclaimer, disclaimer, found };
}
