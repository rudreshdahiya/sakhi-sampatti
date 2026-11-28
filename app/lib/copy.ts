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
    whyOn: "Show the reasoning",
    whyOff: "Hide the reasoning",
    whyShort: "Why?",
  },
  hero: {
    head: "Stop asking around. Check it yourself.",
    lead: "Investing in many places? See all your funds in one honest report.",
    sentBy: "{} invests here and sent you this.",
    primary: "Check my funds, free",
    secondary: "Find my situation",
    terms: "One OTP. Nothing to download.",
    chatAlt: "Illustration: she asks a busy colleague about her funds again, then the check answers her",
    chatWho: "Rohit, office",
    typing: "typing…",
    her: "Is my SIP okay? One fund fell 8%",
    him: "haha again? just put it in an index fund yaar. busy, will check later",
    answerWho: "Sakhi, sample report",
    answer: "6 funds across 3 apps. Three hold mostly the same stocks.",
    answerLink: "See what you’ll get",
  },
  check: {
    head: "See what the check finds",
    panels: [
      { title: "Look first", body: "Yours will look like this." },
      { title: "One OTP is consent", body: "Nothing is fetched before the code." },
      { title: "One finding in full", body: "The rest named, never hidden." },
    ],
    preview: "Sample: what you’ll see",
    cta: "Check my own funds",
    widget: {
      title: "Check my funds",
      pan: "PAN",
      panHint: "10 characters, as on your PAN card",
      panError: "That PAN looks incomplete. It is 5 letters, 4 numbers, then 1 letter.",
      mobile: "Mobile number on your funds",
      mobileError: "Enter the 10-digit number registered with your funds.",
      goal: "What are you saving for most? (optional)",
      goals: [
        ["", "Choose one"],
        ["home", "A home"],
        ["education", "My children’s education"],
        ["retirement", "Retirement"],
        ["unsure", "Not sure yet"],
      ],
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
      questions: "Questions to take to an advisor",
      cost: "For example, if advice adds 1% a year, on your {} that is about {} a year. You see this before you pay anything.",
      costWhy: "Why people pay it: in one study, 34.4% of regular-plan SIP money stayed five years, against 19.9% in direct plans. A distributor’s study: it shows staying power, not cause.",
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
    head: "Start from where you are",
    tabsLabel: "Your situation",
    tabs: [
      "I haven’t started yet",
      "I invest, but is it working?",
      "I want my savings managed",
      "Complex wealth, privately",
    ],
    s1: {
      head: "Where your money goes",
      journey: [
        ["Your bank", "You pay from your own account."],
        ["The fund house", "A SEBI-regulated company holds it. Not us."],
        ["Units in your name", "Recorded against your PAN."],
        ["Back to your bank", "Sell any working day; it returns only to you."],
      ],
      proof: "1.61 crore women in India already invest in mutual funds.",
      proofSource: "AMFI-CRISIL Factbook, March 2026",
      checkUs: "Check us before you pay",
      kyc: "Start my KYC",
      kycNote: "KYC opens with your PAN and Aadhaar on the next screen. Not built in this prototype.",
      remind: "Not ready, remind me",
    },
    s2: {
      head: "Check your funds right here",
    },
    s3: {
      head: "You stay in charge. We do the work.",
      points: [
        "The stocks sit in your own demat account, in your name.",
        "A named manager, and regular reports you can read.",
        "A consistent process, from a firm with 80+ years in Indian markets. Past results only in SEBI’s standard format.",
      ],
      fitLabel: "Is a managed portfolio right for me?",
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
      head: "You built this. Let’s make it build what comes next.",
      body: "One senior person, in private, looking at your business, property, family and investments together. AIFs often lock money in for years and come with suitability rules; we go through them with you, unhurried.",
    },
  },
  compare: {
    label: "Mutual fund, PMS or AIF: how they differ",
    prev: "Previous",
    next: "Next",
    counter: "{} / {}",
    rows: ["Minimum", "What you own", "Who decides", "Taking money out", "Fees", "Suits"],
    cards: [
      {
        name: "Mutual fund",
        values: [
          "Small amounts. Many SIPs start at ₹100 to ₹500 a month.",
          "Units of a fund, in your name.",
          "The fund manager, for everyone in the fund.",
          "Most funds: any working day. Some charge a small exit fee early on.",
          "A yearly % of your money (the expense ratio).",
          "Almost anyone starting or growing savings.",
        ],
      },
      {
        name: "PMS",
        values: [
          "₹50 lakh, the SEBI minimum.",
          "Actual stocks, in your own demat account.",
          "A portfolio manager, for you alone. You see every trade.",
          "You can withdraw; the stocks are sold first, so it takes a few days.",
          "A fixed yearly %, a share of profits, or both, set in your agreement.",
          "₹50 lakh or more you can leave for five years.",
        ],
      },
      {
        name: "AIF",
        values: [
          "₹1 crore for most investors (SEBI).",
          "Units of a pooled fund, often in unlisted companies or private debt.",
          "The fund’s manager.",
          "Often locked in for several years.",
          "A yearly fee plus a share of profits.",
          "Large, long-term money, usually alongside a PMS.",
        ],
      },
    ],
  },
  trust: {
    head: "Check us before you trust us",
    rows: [
      { q: "Is it regulated?", a: "Yes. SEBI registration:", slot: "to be supplied", link: "sebi.gov.in", href: "https://www.sebi.gov.in" },
      { q: "Who are you?", a: "PL Capital, 80+ years in Indian markets. ARN:", slot: "to be supplied", link: "amfiindia.com", href: "https://www.amfiindia.com" },
      { q: "Where does the money sit?", a: "With the fund house or in your own demat. Never with us." },
      { q: "Can the money come out?", a: "Any working day. Exit charges shown first." },
      { q: "What does it cost?", a: "Example: 1% more a year is ₹1,000 on ₹1 lakh. Switch any time." },
    ],
    share: "Send this to whoever you ask",
    shareText: "Have a look at this before I invest:",
    copied: "Link copied. Paste it in any chat.",
  },
  help: {
    head: "Talk to someone in your language",
    lead: "A call, a WhatsApp, or a reminder when you’re ready.",
    name: "Your name",
    mobile: "Mobile number",
    language: "Language",
    kind: "How should we reach you",
    call: "Call me",
    whatsapp: "WhatsApp me",
    remind: "Remind me later",
    private: "Ask for a private conversation",
    consent: "Call or WhatsApp me about this. I can stop it any time.",
    submit: "Send my request",
    sending: "Sending",
    mobileError: "Enter a 10-digit mobile number.",
    consentError: "Tick the box so we’re allowed to contact you.",
    done: "Prototype: your request reached the demo server and was not stored. No one will call.",
    network: "That didn’t go through. Try again in a minute.",
    close: "Close",
  },
  bar: {
    check: "Check my funds",
    situation: "My situation",
    talk: "Talk",
    share: "Send this page",
  },
  sheet: {
    title: "Where are you starting from?",
    close: "Close",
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
    whyShort: "क्यों?",
  },
  hero: {
    head: "सबसे पूछना बंद करें। ख़ुद जाँचें।",
    lead: "कई जगह निवेश है? अपने सारे फ़ंड एक सच्ची रिपोर्ट में देखें।",
    sentBy: "{} यहाँ निवेश करती हैं और उन्होंने आपको यह भेजा है।",
    primary: "मेरे फ़ंड जाँचें, मुफ़्त",
    secondary: "मेरी स्थिति चुनें",
    terms: "एक OTP। कुछ डाउनलोड नहीं।",
    chatAlt: "चित्र: वह फिर से एक व्यस्त सहकर्मी से अपने फ़ंड के बारे में पूछती है, फिर जाँच उसे जवाब देती है",
    chatWho: "रोहित, ऑफ़िस",
    typing: "लिख रहे हैं…",
    her: "मेरी SIP ठीक है? एक फ़ंड 8% गिर गया",
    him: "हाहा फिर से? इंडेक्स फ़ंड में डाल दो यार। अभी बिज़ी हूँ, बाद में देखता हूँ",
    answerWho: "सखी, नमूना रिपोर्ट",
    answer: "3 ऐप में 6 फ़ंड। तीन में लगभग एक जैसे शेयर।",
    answerLink: "देखें आपको क्या मिलेगा",
  },
  check: {
    head: "देखें जाँच में क्या मिलता है",
    panels: [
      { title: "पहले देखें", body: "आपकी रिपोर्ट ऐसी दिखेगी।" },
      { title: "एक OTP, आपकी सहमति", body: "कोड से पहले कुछ नहीं लिया जाता।" },
      { title: "एक बात पूरी", body: "बाकी के नाम, कुछ छुपा नहीं।" },
    ],
    preview: "नमूना: आपको क्या दिखेगा",
    cta: "मेरे फ़ंड जाँचें",
    widget: {
      title: "मेरे फ़ंड जाँचें",
      pan: "PAN",
      panHint: "10 अक्षर, जैसे आपके PAN कार्ड पर हैं",
      panError: "PAN अधूरा लग रहा है। 5 अक्षर, 4 अंक, फिर 1 अक्षर।",
      mobile: "फ़ंड में दर्ज मोबाइल नंबर",
      mobileError: "फ़ंड में दर्ज 10 अंकों का नंबर डालें।",
      goal: "आप सबसे ज़्यादा किसके लिए बचा रही हैं? (ज़रूरी नहीं)",
      goals: [
        ["", "एक चुनें"],
        ["home", "घर"],
        ["education", "बच्चों की पढ़ाई"],
        ["retirement", "रिटायरमेंट"],
        ["unsure", "अभी पक्का नहीं"],
      ],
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
      questions: "सलाहकार से पूछने लायक सवाल",
      cost: "उदाहरण: अगर सलाह से साल में 1% ज़्यादा लगे, तो आपके {} पर यह लगभग {} सालाना है। कुछ भी देने से पहले आपको यह दिखेगा।",
      costWhy: "लोग यह क्यों देते हैं: एक अध्ययन में रेगुलर प्लान का 34.4% SIP पैसा पाँच साल टिका, डायरेक्ट में 19.9%। यह एक डिस्ट्रीब्यूटर का अध्ययन है: टिके रहना दिखाता है, कारण नहीं।",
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
    head: "जहाँ हैं, वहीं से शुरू करें",
    tabsLabel: "आपकी स्थिति",
    tabs: ["अभी शुरू नहीं किया", "निवेश है, पर काम कर रहा है?", "मेरी बचत कोई संभाले", "उलझा पैसा, निजी बात"],
    s1: {
      head: "आपका पैसा कहाँ जाता है",
      journey: [
        ["आपका बैंक", "आप अपने खाते से पैसे देती हैं।"],
        ["फ़ंड हाउस", "SEBI के नियमों वाली कंपनी रखती है। हम नहीं।"],
        ["आपके नाम की यूनिट", "आपके PAN पर दर्ज।"],
        ["वापस आपके बैंक में", "किसी भी कामकाजी दिन बेचें; पैसा सिर्फ़ आपको लौटता है।"],
      ],
      proof: "भारत में 1.61 करोड़ महिलाएँ पहले से म्यूचुअल फ़ंड में निवेश करती हैं।",
      proofSource: "AMFI-CRISIL फ़ैक्टबुक, मार्च 2026",
      checkUs: "पैसे देने से पहले हमें जाँचें",
      kyc: "मेरा KYC शुरू करें",
      kycNote: "KYC अगली स्क्रीन पर PAN और आधार से खुलता है। इस प्रोटोटाइप में नहीं है।",
      remind: "अभी नहीं, बाद में याद दिलाएँ",
    },
    s2: {
      head: "यहीं अपने फ़ंड जाँचें",
    },
    s3: {
      head: "फ़ैसले आपके। काम हमारा।",
      points: [
        "शेयर आपके अपने नाम के डीमैट खाते में रहते हैं।",
        "एक तय मैनेजर, और नियमित रिपोर्ट जो आप पढ़ सकें।",
        "एक पक्की प्रक्रिया, 80+ साल पुरानी फ़र्म से। पिछले नतीजे सिर्फ़ SEBI के तय फ़ॉर्मैट में।",
      ],
      fitLabel: "क्या मैनेज्ड पोर्टफ़ोलियो मेरे लिए सही है?",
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
      head: "यह आपने बनाया है। अब इसे आगे बढ़ाएँ।",
      body: "एक वरिष्ठ व्यक्ति, निजी तौर पर, आपके बिज़नेस, प्रॉपर्टी, परिवार और निवेश को एक साथ देखेंगे। AIF में पैसा अक्सर सालों के लिए लॉक रहता है और उपयुक्तता के नियम होते हैं; हम आराम से आपके साथ सब समझेंगे।",
    },
  },
  compare: {
    label: "म्यूचुअल फ़ंड, PMS या AIF: क्या फ़र्क है",
    prev: "पिछला",
    next: "अगला",
    counter: "{} / {}",
    rows: ["न्यूनतम", "आपके पास क्या", "फ़ैसला कौन करता है", "पैसा निकालना", "फ़ीस", "किसके लिए"],
    cards: [
      {
        name: "म्यूचुअल फ़ंड",
        values: [
          "छोटी रक़म। कई SIP ₹100 से ₹500 महीने से शुरू।",
          "फ़ंड की यूनिट, आपके नाम पर।",
          "फ़ंड मैनेजर, फ़ंड के सभी निवेशकों के लिए।",
          "ज़्यादातर फ़ंड: किसी भी कामकाजी दिन। कुछ में शुरू में छोटा निकासी शुल्क।",
          "आपके पैसे का सालाना % (एक्सपेंस रेशियो)।",
          "बचत शुरू करने या बढ़ाने वाली लगभग हर कोई।",
        ],
      },
      {
        name: "PMS",
        values: [
          "₹50 लाख, SEBI की न्यूनतम राशि।",
          "असली शेयर, आपके अपने डीमैट खाते में।",
          "पोर्टफ़ोलियो मैनेजर, सिर्फ़ आपके लिए। हर ट्रेड आपको दिखता है।",
          "निकाल सकती हैं; पहले शेयर बिकते हैं, इसलिए कुछ दिन लगते हैं।",
          "तय सालाना %, मुनाफ़े का हिस्सा, या दोनों, आपके एग्रीमेंट में लिखा।",
          "₹50 लाख या ज़्यादा जो पाँच साल लगा रह सके।",
        ],
      },
      {
        name: "AIF",
        values: [
          "ज़्यादातर निवेशकों के लिए ₹1 करोड़ (SEBI)।",
          "एक साझा फ़ंड की यूनिट, अक्सर अनलिस्टेड कंपनियों या प्राइवेट डेट में।",
          "फ़ंड का मैनेजर।",
          "अक्सर कई सालों के लिए लॉक।",
          "सालाना फ़ीस और मुनाफ़े का हिस्सा।",
          "बड़ी, लंबी अवधि की रक़म, अक्सर PMS के साथ।",
        ],
      },
    ],
  },
  trust: {
    head: "भरोसा करने से पहले हमें जाँचें",
    rows: [
      { q: "क्या यह नियमों के तहत है?", a: "हाँ। SEBI रजिस्ट्रेशन:", slot: "आना बाकी", link: "sebi.gov.in", href: "https://www.sebi.gov.in" },
      { q: "आप कौन हैं?", a: "PL Capital, 80+ साल से भारतीय बाज़ार में। ARN:", slot: "आना बाकी", link: "amfiindia.com", href: "https://www.amfiindia.com" },
      { q: "पैसा कहाँ रहता है?", a: "फ़ंड हाउस के पास, या आपके अपने डीमैट में। हमारे पास कभी नहीं।" },
      { q: "क्या पैसा निकल सकता है?", a: "किसी भी कामकाजी दिन। निकासी शुल्क पहले बताया जाता है।" },
      { q: "ख़र्च कितना है?", a: "उदाहरण: साल में 1% ज़्यादा यानी ₹1 लाख पर ₹1,000। कभी भी बदल सकती हैं।" },
    ],
    share: "जिससे पूछती हैं, उसे भेजें",
    shareText: "निवेश करने से पहले इसे एक बार देख लो:",
    copied: "लिंक कॉपी हो गया। किसी भी चैट में पेस्ट करें।",
  },
  help: {
    head: "अपनी भाषा में किसी से बात करें",
    lead: "एक कॉल, एक WhatsApp, या जब आप तैयार हों तब याद दिलाना।",
    name: "आपका नाम",
    mobile: "मोबाइल नंबर",
    language: "भाषा",
    kind: "हम आपसे कैसे संपर्क करें",
    call: "कॉल करें",
    whatsapp: "WhatsApp करें",
    remind: "बाद में याद दिलाएँ",
    private: "निजी बातचीत का अनुरोध करें",
    consent: "आप इस बारे में मुझे कॉल या WhatsApp कर सकते हैं। मैं कभी भी रोक सकती हूँ।",
    submit: "मेरा अनुरोध भेजें",
    sending: "भेज रहे हैं",
    mobileError: "10 अंकों का मोबाइल नंबर डालें।",
    consentError: "बॉक्स पर टिक करें ताकि हम आपसे संपर्क कर सकें।",
    done: "प्रोटोटाइप: आपका अनुरोध डेमो सर्वर तक पहुँचा, सेव नहीं हुआ। कोई कॉल नहीं आएगा।",
    network: "कुछ गड़बड़ हुई। एक मिनट बाद फिर कोशिश करें।",
    close: "बंद करें",
  },
  bar: {
    check: "फ़ंड जाँचें",
    situation: "मेरी स्थिति",
    talk: "बात करें",
    share: "यह पेज भेजें",
  },
  sheet: {
    title: "आप कहाँ से शुरू कर रही हैं?",
    close: "बंद करें",
  },
  footer: {
    about: "PL Capital के लिए एक प्रोटोटाइप। सिर्फ़ नमूना डेटा; कुछ भी लिया या सेव नहीं किया जाता।",
    risk: "म्यूचुअल फ़ंड निवेश बाज़ार जोखिमों के अधीन हैं; स्कीम से जुड़े सभी दस्तावेज़ ध्यान से पढ़ें। PMS और AIF में न्यूनतम राशि और जोखिम ज़्यादा है; निवेश से पहले डिस्क्लोज़र दस्तावेज़ पढ़ें।",
    sources: "स्रोत",
  },
};

export const copy: Record<Lang, Copy> = { en, hi };

/**
 * The space test, shown with ?why=1. Every block answers five questions, because on a phone
 * every block costs her a scroll. English only: these are for the team, not for her.
 */
export type SpaceTest = { problem: string; tradeoff: string; why: string; action: string; value: string };

export const spaceTestLabels: [keyof SpaceTest, string][] = [
  ["problem", "Her problem"],
  ["tradeoff", "What it pushes down"],
  ["why", "Why this, not a line or a link"],
  ["action", "What she does"],
  ["value", "Business value"],
];

export const reasoning: Record<"hero" | "check" | "doors" | "trust" | "help", SpaceTest> = {
  hero: {
    problem: "“Is this for someone like me?” She keeps asking a kind but busy colleague, and it has started to feel a little embarrassing.",
    tradeoff: "Nothing above it. The doors for S1, S3 and S4 sit one scroll down, and one tap away in the bottom bar.",
    why: "Her own chat says “this is you” faster than a product list. He is kind, not a villain: he may be the approver we need on side. The line is “you don’t have to depend”.",
    action: "Taps “Check my funds” or “Find my situation”.",
    value: "Starts the S2 journey: KYC already done, existing money, converts in days (1.61 crore women MF investors, AMFI-CRISIL 2026).",
  },
  check: {
    problem: "“Is my money working, and can I trust you with my PAN?”",
    tradeoff: "Pushes the doors down for S1, S3 and S4.",
    why: "The sample report shows the value before any ask; the form is one tap later. A real answer beats any explainer.",
    action: "Gives her PAN and one OTP of consent.",
    value: "A consented number with KYC done: an account in days, existing money moved in. Women hold 34.5% of individual AUM.",
  },
  doors: {
    problem: "“This isn’t me. Where’s my path?”",
    tradeoff: "About one screen. On a phone the bottom bar also opens the four doors as a sheet, in thumb reach.",
    why: "Choosing costs her no data; guessing her segment would often be wrong. The doors stay a list, not a carousel: hiding three of four choices behind a swipe defeats choosing.",
    action: "Picks her door, then its one ask.",
    value: "Routes S1 to KYC, S3 to an advisor, S4 to a senior RM. The product comparison sits inside doors 3 and 4, where it answers her question.",
  },
  trust: {
    problem: "“Is this a fraud? And what will he ask?”",
    tradeoff: "One screen, merged from two, so the same question isn’t answered twice. Cost of advice shrank to one row and moved into her report.",
    why: "Proof she can verify beats “80 years, lakhs of clients”. 59% of households want fraud prevention first (SEBI 2025); 47% of women seek family advice (DBS-CRISIL).",
    action: "Opens SEBI or AMFI, or sends the page to whoever she asks.",
    value: "Lifts conversion at the PAN step, and each share brings a new visitor.",
  },
  help: {
    problem: "“I’d rather talk to a person.”",
    tradeoff: "A full block on desktop only. On a phone it lives in the bottom bar and opens as a sheet.",
    why: "A bar reaches her anywhere on the page; a form at the bottom reaches few.",
    action: "Asks for a call, a WhatsApp or a reminder.",
    value: "Recovers visits that would otherwise leave. The web has no push, so a consented way back is the retention mechanism.",
  },
};

/** The gender lens, one per door, shown with ?why=1 inside each door. */
export type Lens = { anyone: string; women: string; page: string };
export const lensLabels: [keyof Lens, string][] = [
  ["anyone", "What anyone here faces"],
  ["women", "What women add"],
  ["page", "How the page answers"],
];
export const lens: Lens[] = [
  {
    anyone: "Doesn’t understand investing.",
    women: "Fear of losing “her” money, no one to ask without being judged, money kept private.",
    page: "The money’s journey in four steps; how many women already invest (AMFI data only); a reminder, not pressure.",
  },
  {
    anyone: "A scattered portfolio she isn’t sure about.",
    women: "Keeps asking a male friend, who tires of it; feels dependent.",
    page: "“Stop asking around”: check it yourself, then share the result if she wants.",
  },
  {
    anyone: "No time to manage wealth.",
    women: "Wants help without a new dependency; needs to trust whoever she hires.",
    page: "You stay in charge: stocks in your name, a named manager, regular reports, 80+ years. No promise of returns.",
  },
  {
    anyone: "Complexity and privacy.",
    women: "Has to be taken seriously as the decision-maker, not the “wife of”.",
    page: "Private, senior, unhurried; speaks to her as the owner. No urgency: AIF lock-ins and suitability are explained, not glossed.",
  },
];

export function pickLang(param: string | undefined, acceptLanguage: string | null): Lang {
  if (param === "hi" || param === "en") return param;
  if (acceptLanguage && /^hi\b|[,\s]hi\b/i.test(acceptLanguage)) return "hi";
  return "en";
}

/** Fills each "{}" in a copy string, in order. */
export const fmt = (s: string, ...v: string[]) => v.reduce((acc, x) => acc.replace("{}", x), s);
