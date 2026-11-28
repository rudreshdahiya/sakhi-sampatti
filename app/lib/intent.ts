// "Bas boliye": turns what she says (or types) into a place on the site.
// Prototype: plain keyword matching across English, Hinglish, Hindi and Marathi, so the demo runs with
// no model. Production: the chat model gets the same destinations as tools (open_path, set_language…).
import type { Lang, Section } from "./copy";

const PATHS: [Section, RegExp][] = [
  ["private", /\b(aif|private|privacy|crore|accredited|family (wealth|office)|large)\b|निजी|करोड़|खाजगी|कोटी/i],
  ["talk", /\b(pms|manage|managed|advisor|adviser|sambhal\w*|time nahi|no time|trust)\b|संभाल|सलाहकार|सांभाळ|सल्लागार/i],
  ["check", /\b(sip|sips|check|portfolio|funds?|working|review|already invest\w*)\b|जाँच|चल रहे|तपास|चालू/i],
  ["watch", /\b(new|never|first time|start|begin|pehli|shuru|kabhi)\b|नया|पहली|कभी|शुरू|नवी|कधीच|सुरुवात/i],
];
const LANGS: [Lang, RegExp][] = [
  ["mr", /\bmarathi\b|मराठी/i],
  ["hi", /\bhindi\b|हिंदी/i],
  ["hg", /\bhinglish\b/i],
  ["en", /\benglish\b|अंग्रेज़ी|इंग्रजी/i],
];

export type Intent = { section: Section | null; lang: Lang | null };

export function readIntent(text: string): Intent {
  const section = PATHS.find(([, re]) => re.test(text))?.[0] ?? null;
  const lang = LANGS.find(([, re]) => re.test(text))?.[0] ?? null;
  return { section, lang };
}
