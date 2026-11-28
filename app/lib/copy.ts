// Every visible string on the homepage, in English and Hindi.
// Hindi is a spoken-style draft and needs a native speaker's review before launch,
// especially anything about risk, cost or debits (PRD § 6).

export type Lang = "en" | "hi";

const en = {
  meta: {
    title: "Sakhi: check your investments, in your language",
    description:
      "A free, honest check of the mutual funds you already hold, then one small step. For women investing across India.",
  },
  nav: {
    home: "Sakhi, home",
    talk: "Talk to someone",
    language: "Language",
    whyOn: "Show reasoning",
    whyOff: "Hide reasoning",
  },
  hero: {
    head: "Not sure your investments are working?",
    lead: "Stop asking around. Check every fund you hold in one honest report.",
    sentBy: "{} sent you this.",
    primary: "Check my investments, free",
    secondary: "Find my situation",
    terms: "One OTP to the number on your funds. Nothing to download.",
  },
  check: {
    head: "1. Your funds, checked",
    panels: [
      { title: "Your PAN and number", body: "The mobile registered with your funds. We use it once, to ask your permission." },
      { title: "One OTP is your consent", body: "Nothing is fetched until you type the code." },
      { title: "One finding, in full", body: "The biggest one explained completely, the rest named. Nothing hidden." },
    ],
    widget: {
      title: "Check my investments",
      pan: "PAN",
      panHint: "10 characters, as on your PAN card",
      panError: "That PAN looks incomplete. It is 5 letters, 4 numbers, then 1 letter.",
      mobile: "Mobile number on your funds",
      mobileError: "Enter the 10-digit number registered with your funds.",
      consent: "I agree to share my mutual fund holdings for this check only.",
      consentError: "Tick the box so we can fetch your holdings.",
      send: "Send OTP",
      sending: "Sending",
      demo: "Prototype: sample data only. A PAN ending in H shows a healthy portfolio.",
      otpLabel: "6-digit code sent to {}",
      otpDemo: "Demo code: {}",
      otpError: "That code doesn’t match. Check the SMS and try again.",
      otpExpired: "That code has expired. Send a new one.",
      verify: "Show my report",
      verifying: "Checking",
      change: "Change number",
      network: "That didn’t go through. Try again in a minute.",
    },
    report: {
      sample: "Sample report for {}",
      funds: "Funds",
      places: "Held through",
      value: "Value",
      foundAlso: "Also found",
      foundNote: "The details come with an account or an advisor call.",
      options: "Options to discuss",
      open: "Open my account",
      advisor: "Talk it through with an advisor",
      share: "Send this summary on WhatsApp",
      openHead: "Your PAN and KYC are already verified.",
      openBody: "Next we ask for one bank account in your name. A mandate can never debit more than the limit you set.",
      openNote: "The bank step is not built in this prototype.",
      healthyAsk: "Know someone just starting? Send her this page.",
      healthyShare: "Send her this page",
      again: "Check another PAN",
    },
  },
  doors: {
    head: "2. Start from where you are",
    tabsLabel: "Your situation",
    tabs: [
      "I haven’t started yet",
      "I invest, but is it working?",
      "I want my savings managed",
      "Complex wealth, privately",
    ],
    s1: {
      head: "Check us before you pay",
      steps: [
        "Find our name on SEBI’s site.",
        "Find our ARN on AMFI’s site.",
        "Pay only to the fund, never a person.",
      ],
      mapLabel: "Your savings, mapped",
      map: [
        ["Fixed deposit", "Fixed, safe, taxed"],
        ["Gold", "Keeps value, earns nothing"],
        ["LIC policy", "Insurance first"],
      ],
      kyc: "Start my KYC",
      kycNote: "KYC opens with your PAN and Aadhaar on the next screen. Not built in this prototype.",
      remind: "Not ready, remind me",
    },
    s2: {
      head: "Run the check above",
      body: "One OTP and about two minutes.",
      go: "Go to the check",
    },
    s3: {
      head: "What a managed portfolio really is",
      myths: [
        ["Only for the very rich", "The SEBI minimum is ₹50 lakh. Many reach it through a career or a practice."],
        ["My money goes into a pool", "PMS stocks sit in a demat account in your own name."],
        ["The fees are hidden", "SEBI requires every fee disclosed before you sign."],
      ],
      fitLabel: "Is it right for me?",
      fit: [
        "₹50 lakh or more, apart from emergency money?",
        "Can it stay invested five years or more?",
        "Comfortable seeing it fall in a bad year?",
      ],
      yes: "Yes",
      no: "No",
      fitYes: "A managed portfolio could fit you. Talk to an advisor before you decide.",
      fitNo: "Not yet, and that’s fine. Mutual funds may suit you better for now.",
      book: "Book a meeting with an advisor",
      bring: "Bring your CA or your spouse. We’d like you to.",
    },
    s4: {
      head: "A private conversation, first",
      body: "Business, property, family and investments, looked at together by one senior person.",
    },
  },
  proof: {
    head: "3. Check us yourself",
    lead: "Don’t take our word. Two official sites will tell you.",
    rows: [
      { title: "SEBI", body: "Search PL Capital under portfolio managers:", slot: "SEBI number to be supplied", link: "sebi.gov.in", href: "https://www.sebi.gov.in" },
      { title: "AMFI", body: "Search our ARN:", slot: "ARN to be supplied", link: "amfiindia.com", href: "https://www.amfiindia.com" },
      { title: "Where your money sits", body: "Fund units sit with the fund house, PMS stocks in your demat. Never with us." },
      { title: "Who we are", body: "PL Capital, in Indian markets for over 80 years." },
    ],
  },
  cost: {
    head: "4. What advice costs, in rupees",
    lead: "If a plan with advice costs 1% more a year, on ₹1,00,000 that is ₹1,000 a year.",
    caveatLabel: "Why people pay it",
    statement: "Build the skill, leave the execution to experts. You can always switch.",
    figures: [
      { value: "34.4%", label: "of regular-plan SIP money stayed five years" },
      { value: "19.9%", label: "in direct plans" },
    ],
    source:
      "Wealthy and Monitor Deloitte, via Mint, Nov 2026. A distributor’s study: staying power, not cause.",
  },
  approver: {
    head: "5. For whoever you’ll show this to",
    rows: [
      ["Is it regulated?", "Yes, by SEBI and AMFI. The numbers are above."],
      ["Can she take money out?", "Most funds, any working day. Exit charges shown first."],
      ["Who are you?", "PL Capital. A named advisor, not a call centre."],
      ["What does it cost?", "In rupees, before she pays anything."],
    ],
    share: "Send this page to someone",
    shareText: "Have a look at this before I invest:",
    copied: "Link copied. Paste it in any chat.",
  },
  help: {
    head: "Talk to someone in your language",
    lead: "A call back, or a reminder when you’re ready.",
    name: "Your name",
    mobile: "Mobile number",
    language: "Language for the call",
    kind: "What would help",
    call: "Call me back",
    remind: "Remind me later",
    private: "A private conversation",
    advisor: "Meet an advisor",
    consent: "Call or WhatsApp me about this. I can stop it any time.",
    submit: "Request a call",
    sending: "Sending",
    mobileError: "Enter a 10-digit mobile number.",
    consentError: "Tick the box so we’re allowed to call you.",
    done: "Prototype: your request reached the demo server and was not stored. No one will call.",
    network: "That didn’t go through. Try again in a minute.",
  },
  footer: {
    about: "A prototype for PL Capital. Sample data only; nothing is fetched or stored.",
    risk: "Mutual fund investments are subject to market risks; read all scheme-related documents carefully. PMS and AIF carry higher minimums and risks; read the disclosure document before investing.",
    sources: "Sources",
  },
};

export type Copy = typeof en;

const hi: Copy = {
  meta: {
    title: "सखी: अपने निवेश की जाँच, अपनी भाषा में",
    description: "आपके म्यूचुअल फ़ंड की मुफ़्त, सच्ची जाँच, फिर बस एक छोटा कदम। पूरे भारत की निवेश करने वाली महिलाओं के लिए।",
  },
  nav: {
    home: "सखी, होम",
    talk: "किसी से बात करें",
    language: "भाषा",
    whyOn: "कारण दिखाएँ",
    whyOff: "कारण छुपाएँ",
  },
  hero: {
    head: "पता नहीं आपका निवेश काम कर रहा है?",
    lead: "सबसे पूछना बंद करें। अपने सारे फ़ंड एक सच्ची रिपोर्ट में देखें।",
    sentBy: "{} ने आपको यह भेजा है।",
    primary: "मेरे निवेश जाँचें, मुफ़्त",
    secondary: "मेरी स्थिति चुनें",
    terms: "आपके फ़ंड वाले नंबर पर एक OTP। कुछ डाउनलोड नहीं करना।",
  },
  check: {
    head: "1. आपके फ़ंड की जाँच",
    panels: [
      { title: "आपका PAN और नंबर", body: "वही मोबाइल जो आपके फ़ंड में दर्ज है। सिर्फ़ एक बार, आपकी इजाज़त के लिए।" },
      { title: "एक OTP, आपकी सहमति", body: "कोड डालने से पहले कुछ भी नहीं लिया जाता।" },
      { title: "एक बात, पूरी", body: "सबसे बड़ी बात पूरी समझाई जाती है, बाकी के नाम बताए जाते हैं। कुछ छुपा नहीं।" },
    ],
    widget: {
      title: "मेरे निवेश जाँचें",
      pan: "PAN",
      panHint: "10 अक्षर, जैसे आपके PAN कार्ड पर हैं",
      panError: "PAN अधूरा लग रहा है। 5 अक्षर, 4 अंक, फिर 1 अक्षर।",
      mobile: "फ़ंड में दर्ज मोबाइल नंबर",
      mobileError: "फ़ंड में दर्ज 10 अंकों का नंबर डालें।",
      consent: "मैं इस जाँच के लिए अपने म्यूचुअल फ़ंड की जानकारी देने को राज़ी हूँ।",
      consentError: "बॉक्स पर टिक करें ताकि हम जानकारी ले सकें।",
      send: "OTP भेजें",
      sending: "भेज रहे हैं",
      demo: "प्रोटोटाइप: सिर्फ़ नमूना डेटा। H पर ख़त्म होने वाला PAN अच्छा पोर्टफ़ोलियो दिखाता है।",
      otpLabel: "{} पर भेजा गया 6 अंकों का कोड",
      otpDemo: "डेमो कोड: {}",
      otpError: "कोड मेल नहीं खाता। SMS देखकर फिर से डालें।",
      otpExpired: "कोड की समय सीमा ख़त्म हो गई। नया कोड भेजें।",
      verify: "मेरी रिपोर्ट दिखाएँ",
      verifying: "जाँच रहे हैं",
      change: "नंबर बदलें",
      network: "कुछ गड़बड़ हुई। एक मिनट बाद फिर कोशिश करें।",
    },
    report: {
      sample: "{} की नमूना रिपोर्ट",
      funds: "फ़ंड",
      places: "कहाँ से",
      value: "कुल मूल्य",
      foundAlso: "और क्या मिला",
      foundNote: "पूरी जानकारी खाता खोलने या सलाहकार से बात करने पर।",
      options: "बात करने लायक विकल्प",
      open: "मेरा खाता खोलें",
      advisor: "सलाहकार से बात करें",
      share: "यह सारांश WhatsApp पर भेजें",
      openHead: "आपका PAN और KYC पहले से सत्यापित है।",
      openBody: "अब आपके नाम का एक बैंक खाता चाहिए। मैंडेट आपकी तय की गई सीमा से ज़्यादा कभी नहीं काट सकता।",
      openNote: "बैंक वाला कदम इस प्रोटोटाइप में नहीं है।",
      healthyAsk: "कोई जानने वाली जो अभी शुरू कर रही है? उसे यह पेज भेजें।",
      healthyShare: "उसे यह पेज भेजें",
      again: "दूसरा PAN जाँचें",
    },
  },
  doors: {
    head: "2. जहाँ हैं, वहीं से शुरू करें",
    tabsLabel: "आपकी स्थिति",
    tabs: [
      "अभी शुरू नहीं किया",
      "निवेश है, पर काम कर रहा है?",
      "मेरी बचत कोई संभाले",
      "उलझा पैसा, निजी बात",
    ],
    s1: {
      head: "पैसे देने से पहले हमें जाँचें",
      steps: [
        "SEBI की वेबसाइट पर हमारा नाम खोजें।",
        "AMFI की वेबसाइट पर हमारा डिस्ट्रीब्यूटर कोड खोजें।",
        "किसी व्यक्ति के खाते में पैसे कभी न भेजें। पैसा आपके बैंक से सीधे फ़ंड में जाता है।",
      ],
      mapLabel: "बचत आमतौर पर कहाँ रहती है",
      map: [
        ["एफ़डी", "तय और सुरक्षित, आय की तरह टैक्स"],
        ["सोना", "मूल्य बचाता है, बीच में कुछ नहीं कमाता"],
        ["LIC पॉलिसी", "पहले बीमा, फिर बचत"],
      ],
      kyc: "मेरा KYC शुरू करें",
      kycNote: "KYC अगली स्क्रीन पर PAN और आधार से खुलता है। इस प्रोटोटाइप में नहीं है।",
      remind: "अभी नहीं, बाद में याद दिलाएँ",
    },
    s2: {
      head: "ऊपर वाली जाँच करें",
      body: "एक OTP और लगभग दो मिनट।",
      go: "जाँच पर जाएँ",
    },
    s3: {
      head: "मैनेज्ड पोर्टफ़ोलियो असल में क्या है",
      myths: [
        ["सिर्फ़ बहुत अमीरों के लिए", "SEBI की न्यूनतम राशि ₹50 लाख है। कई महिलाएँ अपने काम से यहाँ तक पहुँचती हैं।"],
        ["मेरा पैसा एक पूल में जाता है", "PMS के शेयर आपके अपने नाम के डीमैट में रहते हैं।"],
        ["फ़ीस छुपी होती है", "SEBI के नियम से हर फ़ीस साइन करने से पहले बतानी होती है।"],
      ],
      fitLabel: "क्या यह मेरे लिए सही है?",
      fit: [
        "इमरजेंसी के पैसों के अलावा ₹50 लाख या ज़्यादा?",
        "क्या यह पाँच साल या ज़्यादा लगा रह सकता है?",
        "बुरे साल में गिरावट देख पाएँगी?",
      ],
      yes: "हाँ",
      no: "नहीं",
      fitYes: "मैनेज्ड पोर्टफ़ोलियो आपके लिए सही हो सकता है। तय करने से पहले सलाहकार से बात करें।",
      fitNo: "अभी नहीं, और यह ठीक है। अभी म्यूचुअल फ़ंड आपके लिए बेहतर हो सकते हैं।",
      book: "सलाहकार से मीटिंग बुक करें",
      bring: "अपने CA या पति को साथ लाएँ। हमें अच्छा लगेगा।",
    },
    s4: {
      head: "पहले, एक निजी बातचीत",
      body: "बिज़नेस, प्रॉपर्टी, परिवार और निवेश, सब एक साथ, एक वरिष्ठ व्यक्ति के साथ।",
    },
  },
  proof: {
    head: "3. ख़ुद हमें जाँचें",
    lead: "हमारी बात पर मत जाइए। दो सरकारी वेबसाइटें बता देंगी।",
    rows: [
      { title: "SEBI", body: "पोर्टफ़ोलियो मैनेजर में PL Capital खोजें:", slot: "SEBI नंबर आना बाकी", link: "sebi.gov.in", href: "https://www.sebi.gov.in" },
      { title: "AMFI", body: "हमारा ARN खोजें:", slot: "ARN आना बाकी", link: "amfiindia.com", href: "https://www.amfiindia.com" },
      { title: "आपका पैसा कहाँ रहता है", body: "फ़ंड यूनिट फ़ंड हाउस के पास, PMS के शेयर आपके डीमैट में। हमारे पास कभी नहीं।" },
      { title: "हम कौन हैं", body: "PL Capital, 80 साल से ज़्यादा से भारतीय बाज़ार में।" },
    ],
  },
  cost: {
    head: "4. सलाह की क़ीमत, रुपयों में",
    lead: "अगर सलाह वाला प्लान साल में 1% महँगा है, तो ₹1,00,000 पर यह ₹1,000 सालाना है।",
    caveatLabel: "लोग यह क्यों देते हैं",
    statement: "हुनर ख़ुद सीखिए, काम विशेषज्ञों पर छोड़िए। आप कभी भी बदल सकती हैं।",
    figures: [
      { value: "34.4%", label: "रेगुलर प्लान का SIP पैसा पाँच साल से ज़्यादा टिका" },
      { value: "19.9%", label: "डायरेक्ट प्लान में" },
    ],
    source: "Wealthy और Monitor Deloitte, Mint में, नवंबर 2026। यह एक डिस्ट्रीब्यूटर प्लेटफ़ॉर्म का अध्ययन है: यह टिके रहना दिखाता है, कारण नहीं।",
  },
  approver: {
    head: "5. जिसे आप यह दिखाएँगी, उसके लिए",
    rows: [
      ["क्या यह नियमों के तहत है?", "हाँ। फ़ंड SEBI और AMFI के नियमों से, PMS SEBI से। नंबर ऊपर हैं।"],
      ["क्या वह पैसा निकाल सकती है?", "ज़्यादातर फ़ंड से, किसी भी कामकाजी दिन। कोई निकासी शुल्क पहले बताया जाता है।"],
      ["आप कौन हैं?", "PL Capital। एक तय सलाहकार, कॉल सेंटर नहीं।"],
      ["ख़र्च कितना है?", "कुछ भी देने से पहले रुपयों में बताया जाता है।"],
    ],
    share: "यह पेज किसी को भेजें",
    shareText: "निवेश करने से पहले इसे एक बार देख लो:",
    copied: "लिंक कॉपी हो गया। किसी भी चैट में पेस्ट करें।",
  },
  help: {
    head: "अपनी भाषा में किसी से बात करें",
    lead: "एक कॉल, या जब आप तैयार हों तब याद दिलाना।",
    name: "आपका नाम",
    mobile: "मोबाइल नंबर",
    language: "कॉल की भाषा",
    kind: "क्या मदद चाहिए",
    call: "मुझे कॉल करें",
    remind: "बाद में याद दिलाएँ",
    private: "निजी बातचीत",
    advisor: "सलाहकार से मिलें",
    consent: "आप इस बारे में मुझे कॉल या WhatsApp कर सकते हैं। मैं कभी भी रोक सकती हूँ।",
    submit: "कॉल का अनुरोध करें",
    sending: "भेज रहे हैं",
    mobileError: "10 अंकों का मोबाइल नंबर डालें।",
    consentError: "बॉक्स पर टिक करें ताकि हम आपको कॉल कर सकें।",
    done: "प्रोटोटाइप: आपका अनुरोध डेमो सर्वर तक पहुँचा, सेव नहीं हुआ। कोई कॉल नहीं आएगा।",
    network: "कुछ गड़बड़ हुई। एक मिनट बाद फिर कोशिश करें।",
  },
  footer: {
    about: "PL Capital के लिए एक प्रोटोटाइप। सिर्फ़ नमूना डेटा; कुछ भी लिया या सेव नहीं किया जाता।",
    risk: "म्यूचुअल फ़ंड निवेश बाज़ार जोखिमों के अधीन हैं; स्कीम से जुड़े सभी दस्तावेज़ ध्यान से पढ़ें। PMS और AIF में न्यूनतम राशि और जोखिम ज़्यादा है; निवेश से पहले डिस्क्लोज़र दस्तावेज़ पढ़ें।",
    sources: "स्रोत",
  },
};

export const copy: Record<Lang, Copy> = { en, hi };

/** Margin notes shown with ?why=1. English only: they are for the team, not for her. */
export const reasoning = {
  hero: "Serves S2, the lead. She already has KYC, moves existing money rather than new savings, and her problem shows in her own data. About 1.61 crore women are MF investors already (AMFI-CRISIL 2026). “Nothing to download” is the web-only promise.",
  check: "Value before the ask. One OTP gives her a real answer in minutes and gives us a consented number. One finding in full, the rest named: nothing withheld, the details come with a human. Accepted risk: she may fix it elsewhere; the follow-up is the hook.",
  doors: "She can’t label herself “new” or know what PMS is, so the doors use her situation, not product names. Each door gives a free answer, then one small ask. S3 and S4 share a door in the blueprint; here they are split so S4 gets a private route.",
  proof: "Trust as proof she can check, not scale. 59% of households want fraud prevention taught first (SEBI 2025). Her fear is being cheated, not market risk.",
  cost: "Honest about regular plans: the cost in rupees first, then why. The study comes from a distributor platform and the page says so. Never knocks a competitor.",
  approver: "47% of women seek family advice on money decisions (DBS-CRISIL). He is not the user, but he can block her. Answer his four questions and let her share in one tap.",
  help: "The web has no push. A consented way back (a call, WhatsApp, a reminder) is the retention mechanism, in her language, with recorded consent.",
};

export function pickLang(param: string | undefined, acceptLanguage: string | null): Lang {
  if (param === "hi" || param === "en") return param;
  if (acceptLanguage && /^hi\b|[,\s]hi\b/i.test(acceptLanguage)) return "hi";
  return "en";
}

/** Fills the one "{}" in a copy string. */
export const fmt = (s: string, v: string) => s.replace("{}", v);
