// Sample portfolios for the prototype. Nothing here is fetched from a real registrar.
import type { Lang } from "./copy";

export const DEMO_OTP = "123456";
export const PAN_RE = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
export const MOBILE_RE = /^[6-9][0-9]{9}$/;

export type Finding = { title: string; body: string };

export type Report = {
  kind: "attention" | "healthy";
  funds: number;
  places: string;
  value: number;
  lead: Finding;
  overlap?: { fund: string; shared: number }[];
  options?: string[];
  others: Finding[];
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
        body: "Your three large-cap funds share most of their top holdings. You pay three sets of fees for about one fund’s spread.",
      },
      overlap: [
        { fund: "Large-cap fund A", shared: 61 },
        { fund: "Large-cap fund B", shared: 58 },
        { fund: "Large-cap fund C", shared: 55 },
      ],
      options: [
        "Keep one large-cap fund and stop the other two SIPs",
        "Send that money to a goal with nothing set aside yet",
      ],
      others: [
        { title: "Goal gap", body: "Your home goal is about a third short at today’s pace." },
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
        body: "Three funds, little overlap, each tied to a goal. You got the hard part right.",
      },
      others: [
        { title: "An unfunded goal", body: "Your daughter’s education has no SIP yet." },
        { title: "Tax", body: "Part of your SIP could count towards your tax saving." },
        { title: "One place", body: "See every fund, goal and SIP on one page." },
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
        body: "आपके तीनों लार्ज-कैप फ़ंड के ज़्यादातर बड़े शेयर एक ही हैं। आप तीन बार फ़ीस देती हैं, फ़ायदा लगभग एक फ़ंड जितना।",
      },
      overlap: [
        { fund: "लार्ज-कैप फ़ंड A", shared: 61 },
        { fund: "लार्ज-कैप फ़ंड B", shared: 58 },
        { fund: "लार्ज-कैप फ़ंड C", shared: 55 },
      ],
      options: [
        "एक लार्ज-कैप फ़ंड रखें, बाकी दो की SIP रोकें",
        "वह पैसा उस लक्ष्य में लगाएँ जिसके लिए अभी कुछ नहीं है",
      ],
      others: [
        { title: "लक्ष्य में कमी", body: "इसी रफ़्तार से घर का लक्ष्य लगभग एक तिहाई कम रहेगा।" },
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
        body: "तीन फ़ंड, कम दोहराव, हर एक किसी लक्ष्य से जुड़ा। मुश्किल काम आपने सही किया।",
      },
      others: [
        { title: "बिना पैसे का लक्ष्य", body: "बेटी की पढ़ाई के लिए अभी कोई SIP नहीं है।" },
        { title: "टैक्स", body: "आपकी SIP का कुछ हिस्सा टैक्स बचत में गिना जा सकता है।" },
        { title: "एक जगह", body: "हर फ़ंड, लक्ष्य और SIP एक पेज पर।" },
      ],
    },
  },
};

export function sampleReport(pan: string, lang: Lang): Report {
  return reports[lang][pan.endsWith("H") ? "healthy" : "attention"];
}

export function maskMobile(m: string) {
  return "••••••" + m.slice(-4);
}

/** Stateless demo token so the flow works across serverless instances. Not a security mechanism. */
export function makeToken(pan: string, mobile: string, ttlMs = 5 * 60 * 1000) {
  return Buffer.from(JSON.stringify({ pan, mobile, exp: Date.now() + ttlMs })).toString("base64url");
}

export function readToken(token: string): { pan: string; mobile: string; exp: number } | null {
  try {
    const v = JSON.parse(Buffer.from(token, "base64url").toString("utf8"));
    if (typeof v.pan === "string" && typeof v.mobile === "string" && typeof v.exp === "number") return v;
  } catch {}
  return null;
}
