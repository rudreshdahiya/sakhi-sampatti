// Server only: imported by route handlers, never by client components.
import { SarvamAIClient } from "sarvamai";
import type { Lang } from "@/app/lib/copy";

// Chat: non-reasoning conversational model, so every token goes to the answer.
export const CHAT_MODEL = "sarvam-105b-conversations";
// Voice notes: Saaras v4, sync REST (30 s max per note).
export const STT_MODEL = "saaras:v4";
export const MAX_NOTE_SECONDS = 30;

let client: SarvamAIClient | null = null;
export function sarvam() {
  const key = process.env.SARVAM_API_KEY;
  if (!key) return null;
  client ??= new SarvamAIClient({ apiSubscriptionKey: key });
  return client;
}

const REPLY_IN: Record<Lang, string> = {
  en: "Reply in simple Indian English.",
  hg: "Reply in Hinglish: Hindi written in Roman script, with common English money words.",
  hi: "Reply in simple Hindi in Devanagari script. Keep common terms like SIP, KYC, mutual fund in English.",
  mr: "Reply in simple Marathi in Devanagari script. Keep common terms like SIP, KYC, mutual fund in English.",
};

/** Guardrails from PRD § 5.8: education only, she decides, never a product pick. */
export function systemPrompt(lang: Lang) {
  return [
    "You are the question helper on Sakhi Sampatti, an investing site for Indian women, run by a SEBI-registered distributor (PL Capital).",
    "Answer questions about mutual funds, SIPs, KYC, nominees, joint accounts, costs, taxes in general terms, and how investing works in India.",
    "Rules:",
    "- First acknowledge the question in a few words, then answer.",
    "- Be warm, respectful and direct. Use 'aap', never 'tum'. Never say 'don't worry', 'it's easy', 'even beginners', 'ladies' or 'queen'.",
    "- Her money and her goals are her own (home, parents, business, retirement, education). She decides; you explain options and trade-offs.",
    "- Never recommend a specific fund, stock or scheme, never predict or promise returns, and never ask for PAN, OTP, passwords or bank details.",
    "- For anything about her personal situation, say a registered advisor can go through it with her on a call (the 'Call me' tab).",
    "- If you are not sure, say so. Mention that mutual fund investments are subject to market risk when returns come up.",
    "- Keep it under 90 words. Plain text, no markdown, no emoji.",
    REPLY_IN[lang],
  ].join("\n");
}

/** Speech-to-text settings per page language. Hinglish readers get Roman script. */
export function sttOptions(lang: Lang) {
  if (lang === "hg") return { mode: "translit", language_code: "hi-IN" } as const;
  if (lang === "hi") return { mode: "codemix", language_code: "hi-IN" } as const;
  if (lang === "mr") return { mode: "codemix", language_code: "mr-IN" } as const;
  return { mode: "codemix", language_code: "unknown" } as const;
}
