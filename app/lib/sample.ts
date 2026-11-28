// Sample portfolios for the prototype. Nothing here is fetched from a real registrar.
// Wording rules (PRD § 10): analysis, never a personalised "sell this fund"; and a holdings
// statement cannot know her goals, so goal lines depend only on what she tells us.
import type { Lang } from "./copy";

export const DEMO_OTP = "123456";
export const PAN_RE = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
export const MOBILE_RE = /^[6-9][0-9]{9}$/;
export const GOALS = ["home", "parents", "business", "retirement", "education", "unsure"] as const;
export type Goal = (typeof GOALS)[number] | "";

export type Finding = { title: string; body: string };

export type Report = {
  kind: "attention" | "healthy";
  funds: number;
  places: string;
  value: number;
  lead: Finding;
  overlap?: { fund: string; shared: number }[];
  questions?: string[];
  others: Finding[];
};

const goalLines: Record<Lang, Record<Exclude<Goal, "">, Finding> & { none: Finding }> = {
  en: {
    parents: { title: "Your parents", body: "A statement can’t say which fund is for what. Tell an advisor what support you plan and when, and see how far these funds get you." },
    business: { title: "Your business", body: "A statement can’t say which fund is for what. Tell an advisor what the business needs and when, and see how far these funds get you." },
    home: { title: "Your own home", body: "A statement can’t say which fund is for what. Tell an advisor the amount and the year, and see how far these funds get you." },
    education: { title: "Your children’s education", body: "A statement can’t say which fund is for what. Tell an advisor the amount and the year, and see how far these funds get you." },
    retirement: { title: "Your retirement", body: "A statement can’t say which fund is for what. Tell an advisor when and how much, and see how far these funds get you." },
    unsure: { title: "Your goals", body: "Not sure yet is common. An advisor can help you name one or two, then check these funds against them." },
    none: { title: "Your goals", body: "A statement can’t see your goals. Tell us one, and the check measures your funds against it." },
  },
  hi: {
    parents: { title: "माता-पिता", body: "स्टेटमेंट नहीं बताता कि कौन सा फ़ंड किसके लिए है। सलाहकार को बताएँ आप कितनी मदद और कब सोच रही हैं, और देखें ये फ़ंड कितनी दूर ले जाते हैं।" },
    business: { title: "आपका बिज़नेस", body: "स्टेटमेंट नहीं बताता कि कौन सा फ़ंड किसके लिए है। सलाहकार को बताएँ बिज़नेस को कितना और कब चाहिए, और देखें ये फ़ंड कितनी दूर ले जाते हैं।" },
    home: { title: "अपना घर", body: "स्टेटमेंट नहीं बताता कि कौन सा फ़ंड किसके लिए है। सलाहकार को रक़म और साल बताएँ, और देखें ये फ़ंड कितनी दूर ले जाते हैं।" },
    education: { title: "बच्चों की पढ़ाई", body: "स्टेटमेंट नहीं बताता कि कौन सा फ़ंड किसके लिए है। सलाहकार को रक़म और साल बताएँ, और देखें ये फ़ंड कितनी दूर ले जाते हैं।" },
    retirement: { title: "आपका रिटायरमेंट", body: "स्टेटमेंट नहीं बताता कि कौन सा फ़ंड किसके लिए है। सलाहकार को कब और कितना बताएँ, और देखें ये फ़ंड कितनी दूर ले जाते हैं।" },
    unsure: { title: "आपके लक्ष्य", body: "अभी पक्का न होना आम है। सलाहकार एक-दो लक्ष्य तय करने में मदद कर सकते हैं, फिर इन फ़ंड को उनसे मिलाएँ।" },
    none: { title: "आपके लक्ष्य", body: "स्टेटमेंट आपके लक्ष्य नहीं देख सकता। एक लक्ष्य बताइए, जाँच आपके फ़ंड को उससे मापेगी।" },
  },
};

const reports: Record<Lang, Record<Report["kind"], Report>> = {
  en: {
    attention: {
      kind: "attention",
      funds: 6,
      places: "3 apps and a bank",
      value: 480000,
      lead: {
        title: "Three of your funds hold mostly the same stocks",
        body: "Your three large-cap funds share most of their top holdings. You’re paying for three funds but getting about one fund’s spread.",
      },
      overlap: [
        { fund: "Large-cap fund A", shared: 61 },
        { fund: "Large-cap fund B", shared: 58 },
        { fund: "Large-cap fund C", shared: 55 },
      ],
      questions: [
        "Do I need all three large-cap funds?",
        "Could those SIPs go to a goal with nothing set aside yet?",
      ],
      others: [
        { title: "Idle money", body: "A sum has sat in a liquid fund for over a year." },
        { title: "Concentration", body: "Four in ten rupees sit in one sector." },
      ],
    },
    healthy: {
      kind: "healthy",
      funds: 3,
      places: "1 app",
      value: 320000,
      lead: {
        title: "Your portfolio is in good shape",
        body: "Three funds, little overlap, a sensible mix of types. You got the hard part right.",
      },
      others: [
        { title: "Tax", body: "Part of your SIP could count towards your tax saving." },
        { title: "One place", body: "See every fund and SIP on one page." },
      ],
    },
  },
  hi: {
    attention: {
      kind: "attention",
      funds: 6,
      places: "3 ऐप और एक बैंक",
      value: 480000,
      lead: {
        title: "आपके तीन फ़ंड में लगभग एक जैसे शेयर हैं",
        body: "आपके तीनों लार्ज-कैप फ़ंड के ज़्यादातर बड़े शेयर एक ही हैं। आप तीन फ़ंड रखती हैं, पर फैलाव लगभग एक फ़ंड जितना है।",
      },
      overlap: [
        { fund: "लार्ज-कैप फ़ंड A", shared: 61 },
        { fund: "लार्ज-कैप फ़ंड B", shared: 58 },
        { fund: "लार्ज-कैप फ़ंड C", shared: 55 },
      ],
      questions: ["क्या मुझे तीनों लार्ज-कैप फ़ंड चाहिए?", "क्या वे SIP किसी ऐसे लक्ष्य में जा सकती हैं जिसके लिए अभी कुछ नहीं है?"],
      others: [
        { title: "खाली पड़ा पैसा", body: "एक रक़म एक साल से ज़्यादा से लिक्विड फ़ंड में पड़ी है।" },
        { title: "एक जगह ज़्यादा", body: "हर दस में से चार रुपये एक ही सेक्टर में हैं।" },
      ],
    },
    healthy: {
      kind: "healthy",
      funds: 3,
      places: "1 ऐप",
      value: 320000,
      lead: {
        title: "आपका पोर्टफ़ोलियो अच्छी हालत में है",
        body: "तीन फ़ंड, कम दोहराव, अलग-अलग तरह का सही मेल। मुश्किल काम आपने सही किया।",
      },
      others: [
        { title: "टैक्स", body: "आपकी SIP का कुछ हिस्सा टैक्स बचत में गिना जा सकता है।" },
        { title: "एक जगह", body: "हर फ़ंड और SIP एक पेज पर।" },
      ],
    },
  },
};

export function sampleReport(pan: string, lang: Lang, goal: Goal = ""): Report {
  const base = reports[lang][pan.endsWith("H") ? "healthy" : "attention"];
  const g = goalLines[lang][goal || "none"];
  return { ...base, others: [g, ...base.others] };
}

export function maskMobile(m: string) {
  return "••••••" + m.slice(-4);
}

export function asGoal(v: unknown): Goal {
  return (GOALS as readonly string[]).includes(String(v)) ? (v as Goal) : "";
}

/** Stateless demo token so the flow works across serverless instances. Not a security mechanism. */
export function makeToken(pan: string, mobile: string, goal: Goal, ttlMs = 5 * 60 * 1000) {
  return Buffer.from(JSON.stringify({ pan, mobile, goal, exp: Date.now() + ttlMs })).toString("base64url");
}

export function readToken(token: string): { pan: string; mobile: string; goal: Goal; exp: number } | null {
  try {
    const v = JSON.parse(Buffer.from(token, "base64url").toString("utf8"));
    if (typeof v.pan === "string" && typeof v.mobile === "string" && typeof v.exp === "number") return { ...v, goal: asGoal(v.goal) };
  } catch {}
  return null;
}
