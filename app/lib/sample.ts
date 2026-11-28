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

type Pack = {
  goalTitles: Record<Exclude<Goal, "">, string> & { none: string };
  goalBody: string;
  goalNone: string;
  places: [string, string];
  fund: string;
  attention: { lead: Finding; questions: string[]; others: Finding[] };
  healthy: { lead: Finding; others: Finding[] };
};

const packs: Record<Lang, Pack> = {
  en: {
    goalTitles: { home: "Your own home", parents: "Your parents", business: "Your business", retirement: "Your retirement", education: "Your children’s education", unsure: "Your goals", none: "Your goals" },
    goalBody: "A statement can’t say which fund is for what. Tell an advisor the amount and the year, and see how far these funds get you.",
    goalNone: "A statement can’t see your goals. Tell us one, and the check measures your funds against it.",
    places: ["3 apps and a bank", "1 app"],
    fund: "Large-cap fund",
    attention: {
      lead: { title: "Three of your funds hold mostly the same stocks", body: "Your three large-cap funds share most of their top holdings. You’re paying for three funds but getting about one fund’s spread." },
      questions: ["Do I need all three large-cap funds?", "Could those SIPs go to a goal with nothing set aside yet?"],
      others: [
        { title: "Idle money", body: "A sum has sat in a liquid fund for over a year." },
        { title: "Concentration", body: "Four in ten rupees sit in one sector." },
      ],
    },
    healthy: {
      lead: { title: "Your portfolio is in good shape", body: "Three funds, little overlap, a sensible mix of types. You got the hard part right." },
      others: [
        { title: "Tax", body: "Part of your SIP could count towards your tax saving." },
        { title: "One place", body: "See every fund and SIP on one page." },
      ],
    },
  },
  hg: {
    goalTitles: { home: "Apna ghar", parents: "Aapke maata-pita", business: "Aapka business", retirement: "Aapka retirement", education: "Bachchon ki padhai", unsure: "Aapke goals", none: "Aapke goals" },
    goalBody: "Statement nahin batata ki kaunsa fund kis cheez ke liye hai. Advisor ko rakam aur saal bataiye, aur dekhiye yeh funds kitni door le jaate hain.",
    goalNone: "Statement aapke goals nahin dekh sakta. Ek goal bataiye, check aapke funds ko usse naapega.",
    places: ["3 apps aur ek bank", "1 app"],
    fund: "Large-cap fund",
    attention: {
      lead: { title: "Aapke teen funds mein lagbhag ek jaise stocks hain", body: "Aapke teenon large-cap funds ke zyadatar bade stocks same hain. Aap teen funds ka pay kar rahi hain, par spread lagbhag ek fund jitna hai." },
      questions: ["Kya mujhe teenon large-cap funds chahiye?", "Kya woh SIPs kisi aise goal mein ja sakti hain jiske liye abhi kuch nahin hai?"],
      others: [
        { title: "Khaali pada paisa", body: "Ek rakam ek saal se zyada se liquid fund mein padi hai." },
        { title: "Ek jagah zyada", body: "Har das mein se chaar rupaye ek hi sector mein hain." },
      ],
    },
    healthy: {
      lead: { title: "Aapka portfolio achhi haalat mein hai", body: "Teen funds, kam overlap, alag-alag type ka sahi mel. Mushkil kaam aapne sahi kiya." },
      others: [
        { title: "Tax", body: "Aapki SIP ka kuch hissa tax saving mein gina ja sakta hai." },
        { title: "Ek jagah", body: "Har fund aur SIP ek page par." },
      ],
    },
  },
  hi: {
    goalTitles: { home: "अपना घर", parents: "आपके माता-पिता", business: "आपका बिज़नेस", retirement: "आपका रिटायरमेंट", education: "बच्चों की पढ़ाई", unsure: "आपके लक्ष्य", none: "आपके लक्ष्य" },
    goalBody: "स्टेटमेंट नहीं बताता कि कौन सा फ़ंड किसके लिए है। सलाहकार को रक़म और साल बताएँ, और देखें ये फ़ंड कितनी दूर ले जाते हैं।",
    goalNone: "स्टेटमेंट आपके लक्ष्य नहीं देख सकता। एक लक्ष्य बताइए, जाँच आपके फ़ंड को उससे मापेगी।",
    places: ["3 ऐप और एक बैंक", "1 ऐप"],
    fund: "लार्ज-कैप फ़ंड",
    attention: {
      lead: { title: "आपके तीन फ़ंड में लगभग एक जैसे शेयर हैं", body: "आपके तीनों लार्ज-कैप फ़ंड के ज़्यादातर बड़े शेयर एक ही हैं। आप तीन फ़ंड रखती हैं, पर फैलाव लगभग एक फ़ंड जितना है।" },
      questions: ["क्या मुझे तीनों लार्ज-कैप फ़ंड चाहिए?", "क्या वे SIP किसी ऐसे लक्ष्य में जा सकती हैं जिसके लिए अभी कुछ नहीं है?"],
      others: [
        { title: "खाली पड़ा पैसा", body: "एक रक़म एक साल से ज़्यादा से लिक्विड फ़ंड में पड़ी है।" },
        { title: "एक जगह ज़्यादा", body: "हर दस में से चार रुपये एक ही सेक्टर में हैं।" },
      ],
    },
    healthy: {
      lead: { title: "आपका पोर्टफ़ोलियो अच्छी हालत में है", body: "तीन फ़ंड, कम दोहराव, अलग-अलग तरह का सही मेल। मुश्किल काम आपने सही किया।" },
      others: [
        { title: "टैक्स", body: "आपकी SIP का कुछ हिस्सा टैक्स बचत में गिना जा सकता है।" },
        { title: "एक जगह", body: "हर फ़ंड और SIP एक पेज पर।" },
      ],
    },
  },
  mr: {
    goalTitles: { home: "तुमचं स्वतःचं घर", parents: "तुमचे आई-वडील", business: "तुमचा व्यवसाय", retirement: "तुमची निवृत्ती", education: "मुलांचं शिक्षण", unsure: "तुमची उद्दिष्टं", none: "तुमची उद्दिष्टं" },
    goalBody: "स्टेटमेंट सांगत नाही की कोणता फंड कशासाठी आहे. सल्लागाराला रक्कम आणि वर्ष सांगा, आणि हे फंड किती पुढे नेतात ते पाहा.",
    goalNone: "स्टेटमेंट तुमची उद्दिष्टं पाहू शकत नाही. एक उद्दिष्ट सांगा, तपासणी तुमचे फंड त्यावर मोजेल.",
    places: ["3 अ‍ॅप्स आणि एक बँक", "1 अ‍ॅप"],
    fund: "लार्ज-कॅप फंड",
    attention: {
      lead: { title: "तुमच्या तीन फंडांमध्ये जवळजवळ सारखेच शेअर्स आहेत", body: "तुमच्या तिन्ही लार्ज-कॅप फंडांचे बहुतेक मोठे शेअर्स सारखेच आहेत. तुम्ही तीन फंडांचे पैसे देता, पण विविधता जवळजवळ एका फंडाइतकीच." },
      questions: ["मला तिन्ही लार्ज-कॅप फंड हवेत का?", "त्या SIP ज्या उद्दिष्टासाठी अजून काहीच नाही तिकडे वळवता येतील का?"],
      others: [
        { title: "पडून असलेले पैसे", body: "एक रक्कम वर्षाहून जास्त काळ लिक्विड फंडात पडून आहे." },
        { title: "एकाच ठिकाणी जास्त", body: "दहापैकी चार रुपये एकाच क्षेत्रात आहेत." },
      ],
    },
    healthy: {
      lead: { title: "तुमचा पोर्टफोलिओ चांगल्या स्थितीत आहे", body: "तीन फंड, कमी पुनरावृत्ती, प्रकारांचं योग्य मिश्रण. अवघड भाग तुम्ही बरोबर केलात." },
      others: [
        { title: "कर", body: "तुमच्या SIP चा काही भाग कर बचतीत गणला जाऊ शकतो." },
        { title: "एकाच ठिकाणी", body: "प्रत्येक फंड आणि SIP एका पानावर." },
      ],
    },
  },
};

export function sampleReport(pan: string, lang: Lang, goal: Goal = ""): Report {
  const p = packs[lang];
  const goalLine: Finding = goal
    ? { title: p.goalTitles[goal], body: goal === "unsure" ? p.goalNone : p.goalBody }
    : { title: p.goalTitles.none, body: p.goalNone };
  if (pan.endsWith("H")) {
    return { kind: "healthy", funds: 3, places: p.places[1], value: 320000, lead: p.healthy.lead, others: [goalLine, ...p.healthy.others] };
  }
  return {
    kind: "attention",
    funds: 6,
    places: p.places[0],
    value: 480000,
    lead: p.attention.lead,
    overlap: [
      { fund: `${p.fund} A`, shared: 61 },
      { fund: `${p.fund} B`, shared: 58 },
      { fund: `${p.fund} C`, shared: 55 },
    ],
    questions: p.attention.questions,
    others: [goalLine, ...p.attention.others],
  };
}

export function maskMobile(m: string) {
  return "••••••" + m.slice(-4);
}

export function asGoal(v: unknown): Goal {
  return (GOALS as readonly string[]).includes(String(v)) ? (v as Goal) : "";
}

export function asLang(v: unknown): Lang {
  return v === "hg" || v === "hi" || v === "mr" ? v : "en";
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
