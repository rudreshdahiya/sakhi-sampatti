import type { Lang } from "@/app/lib/copy";

/**
 * Community: women at every stage and SEBI-registered experts, talking in one feed.
 * Two tabs: Experts (her questions, answered by a registered adviser) and Women like you
 * (members' own posts, where an expert's reply carries a "checked" mark). Trust for S1 and S2
 * comes from seeing other women like her, and from a regulated person standing behind the answer.
 * Every post here is sample content for the prototype. See PRD § 5.11.
 */
export type Reply = { who: string; text: string; expert: boolean };
export type Post = {
  id: string;
  who: string;
  meta: string; // stage and city for members; registration type for experts
  expert: boolean;
  asked?: string; // experts tab: the member question being answered
  askedBy?: string;
  text: string;
  helpful: number;
  replies: number;
  reply?: Reply;
};

type Pack = {
  tab: string;
  title: string;
  tabs: [string, string];
  intro: string;
  rules: string;
  sample: string;
  sebi: string;
  follow: string;
  following: string;
  helpful: string;
  repliesN: string;
  askedBy: string;
  checked: string;
  placeholder: string;
  post: string;
  you: string;
  youMeta: string;
  pending: string;
  verify: string;
  share: string;
  experts: Post[];
  members: Post[];
};

export const COMMUNITY: Record<Lang, Pack> = {
  en: {
    tab: "Community",
    title: "Community",
    tabs: ["Experts", "Women like you"],
    intro: "Ask anything. Women at every stage answer, and SEBI-registered experts check the answers.",
    rules: "No selling, no tips, no personal details.",
    sample: "Sample posts for this prototype.",
    sebi: "SEBI RIA",
    follow: "Follow",
    following: "Following",
    helpful: "Helpful",
    repliesN: "{} replies",
    askedBy: "Asked by {}",
    checked: "Checked by a SEBI-registered expert",
    placeholder: "Ask the community a question",
    post: "Post",
    you: "You",
    youMeta: "Just now",
    pending: "Posted. An expert checks the replies, usually within a day.",
    verify: "Every expert's registration can be checked on sebi.gov.in.",
    share: "Send Sakhi Sampatti to someone you trust",
    experts: [
      {
        id: "e1", who: "Anjali Deshpande", meta: "Investment adviser · Pune", expert: true,
        asked: "I have 6 funds on 3 apps. Is that too many?", askedBy: "Meghna, investing 2 years",
        text: "Count what the funds hold, not how many there are. Many funds own the same 30 companies. Two or three that are truly different usually do the job. Before you sell any, check the exit load and tax.",
        helpful: 214, replies: 31,
      },
      {
        id: "e2", who: "Farah Shaikh", meta: "Investment adviser · Mumbai", expert: true,
        asked: "If the app I use shuts down, is my money gone?", askedBy: "Rekha, just starting",
        text: "No. Your units are in your name with the fund house, recorded by CAMS or KFintech. The app is only a window. Your monthly CAS statement shows them even without the app.",
        helpful: 342, replies: 44,
      },
      {
        id: "e3", who: "Kavita Rao", meta: "Investment adviser · Bengaluru", expert: true,
        asked: "Is ₹500 a month even worth starting with?", askedBy: "Pooja, just starting",
        text: "Yes. At the start the habit matters more than the amount. Most people begin small and raise it later. Pick a date a few days after your salary comes in.",
        helpful: 187, replies: 26,
      },
    ],
    members: [
      {
        id: "m1", who: "Rekha", meta: "Just started · Nashik", expert: false,
        text: "Did my KYC last week. Ten minutes, and I was scared for nothing. My first SIP of ₹1,000 starts on the 5th.",
        helpful: 128, replies: 23,
        reply: { who: "Farah Shaikh", text: "Well done. Keep the SIP going even in months when markets fall; that's when it works hardest.", expert: true },
      },
      {
        id: "m2", who: "Meghna", meta: "Investing 2 years · Pune", expert: false,
        text: "Ran the portfolio check. Two of my funds were nearly the same. It felt good to understand it myself instead of asking my cousin again.",
        helpful: 96, replies: 14,
        reply: { who: "Sneha", text: "Same! I found three funds holding the same banks.", expert: false },
      },
      {
        id: "m3", who: "Sunita", meta: "Investing 8 years · Indore", expert: false,
        text: "From experience: write down why you bought each fund. When markets fall, read that note before you do anything.",
        helpful: 251, replies: 37,
        reply: { who: "Anjali Deshpande", text: "A good habit. A falling market alone isn't a reason to sell.", expert: true },
      },
    ],
  },
  hg: {
    tab: "Community",
    title: "Community",
    tabs: ["Experts", "Aap jaisi aurtein"],
    intro: "Kuch bhi poochhiye. Har padaav ki aurtein jawaab deti hain, aur SEBI-registered experts unhe check karte hain.",
    rules: "Na bikri, na tips, na personal details.",
    sample: "Is prototype ke liye sample posts.",
    sebi: "SEBI RIA",
    follow: "Follow",
    following: "Following",
    helpful: "Kaam ka",
    repliesN: "{} jawaab",
    askedBy: "{} ne poochha",
    checked: "SEBI-registered expert ne check kiya",
    placeholder: "Community se sawaal poochhiye",
    post: "Bhejiye",
    you: "Aap",
    youMeta: "Abhi",
    pending: "Bhej diya. Expert jawaab check karte hain, aam taur par ek din mein.",
    verify: "Har expert ka registration sebi.gov.in par check kar sakti hain.",
    share: "Sakhi Sampatti kisi bharosemand ko bhejiye",
    experts: [
      {
        id: "e1", who: "Anjali Deshpande", meta: "Investment adviser · Pune", expert: true,
        asked: "Mere paas 3 apps par 6 funds hain. Kya ye zyada hai?", askedBy: "Meghna, 2 saal se invest kar rahi",
        text: "Funds ginne se zyada dekhiye ki unme kya hai. Kai funds wahi 30 companies rakhte hain. Do-teen sach mein alag funds aam taur par kaafi hote hain. Kuch bechne se pehle exit load aur tax dekh lijiye.",
        helpful: 214, replies: 31,
      },
      {
        id: "e2", who: "Farah Shaikh", meta: "Investment adviser · Mumbai", expert: true,
        asked: "Agar mera app band ho gaya, to kya paisa gaya?", askedBy: "Rekha, abhi shuru kar rahi",
        text: "Nahin. Aapke units aapke naam par fund house ke paas hain, CAMS ya KFintech ke record mein. App sirf ek khidki hai. Har mahine ka CAS statement unhe app ke bina bhi dikhata hai.",
        helpful: 342, replies: 44,
      },
      {
        id: "e3", who: "Kavita Rao", meta: "Investment adviser · Bengaluru", expert: true,
        asked: "₹500 mahina se shuru karna bhi kya faayde ka hai?", askedBy: "Pooja, abhi shuru kar rahi",
        text: "Haan. Shuru mein aadat rakam se zyada maayne rakhti hai. Zyadatar log chhota shuru karke baad mein badhate hain. Salary aane ke kuch din baad ki taareekh chuniye.",
        helpful: 187, replies: 26,
      },
    ],
    members: [
      {
        id: "m1", who: "Rekha", meta: "Abhi shuru kiya · Nashik", expert: false,
        text: "Pichhle hafte KYC kiya. Das minute lage, bekaar dar rahi thi. Mera pehla ₹1,000 ka SIP 5 taareekh se shuru.",
        helpful: 128, replies: 23,
        reply: { who: "Farah Shaikh", text: "Bahut badhiya. Market girne wale mahinon mein bhi SIP chalne dijiye; tab hi wo sabse zyada kaam karta hai.", expert: true },
      },
      {
        id: "m2", who: "Meghna", meta: "2 saal se invest · Pune", expert: false,
        text: "Portfolio check chalaya. Mere do funds lagbhag ek jaise nikle. Cousin se phir poochhne ke bajaye khud samajhna achha laga.",
        helpful: 96, replies: 14,
        reply: { who: "Sneha", text: "Mere saath bhi! Teen funds mein wahi banks the.", expert: false },
      },
      {
        id: "m3", who: "Sunita", meta: "8 saal se invest · Indore", expert: false,
        text: "Anubhav se: har fund kyun liya, likh kar rakhiye. Market gire to kuch bhi karne se pehle wo note padhiye.",
        helpful: 251, replies: 37,
        reply: { who: "Anjali Deshpande", text: "Achhi aadat. Sirf market girna bechne ki wajah nahin hai.", expert: true },
      },
    ],
  },
  hi: {
    tab: "समुदाय",
    title: "समुदाय",
    tabs: ["विशेषज्ञ", "आप जैसी महिलाएँ"],
    intro: "कुछ भी पूछिए। हर पड़ाव की महिलाएँ जवाब देती हैं, और SEBI-पंजीकृत विशेषज्ञ उन्हें जाँचते हैं।",
    rules: "न बिक्री, न टिप्स, न निजी जानकारी।",
    sample: "इस प्रोटोटाइप के लिए नमूना पोस्ट।",
    sebi: "SEBI RIA",
    follow: "फ़ॉलो",
    following: "फ़ॉलो कर रही हैं",
    helpful: "काम का",
    repliesN: "{} जवाब",
    askedBy: "{} ने पूछा",
    checked: "SEBI-पंजीकृत विशेषज्ञ ने जाँचा",
    placeholder: "समुदाय से सवाल पूछिए",
    post: "भेजिए",
    you: "आप",
    youMeta: "अभी",
    pending: "भेज दिया। विशेषज्ञ जवाब जाँचते हैं, आम तौर पर एक दिन में।",
    verify: "हर विशेषज्ञ का पंजीकरण sebi.gov.in पर जाँचा जा सकता है।",
    share: "सखी संपत्ति किसी भरोसेमंद को भेजिए",
    experts: [
      {
        id: "e1", who: "अंजलि देशपांडे", meta: "निवेश सलाहकार · पुणे", expert: true,
        asked: "मेरे पास 3 ऐप पर 6 फ़ंड हैं। क्या ये ज़्यादा है?", askedBy: "मेघना, 2 साल से निवेश कर रहीं",
        text: "फ़ंड गिनने से ज़्यादा देखिए कि उनमें क्या है। कई फ़ंड वही 30 कंपनियाँ रखते हैं। दो-तीन सच में अलग फ़ंड आम तौर पर काफ़ी होते हैं। कुछ बेचने से पहले एग्ज़िट लोड और टैक्स देख लीजिए।",
        helpful: 214, replies: 31,
      },
      {
        id: "e2", who: "फ़राह शेख़", meta: "निवेश सलाहकार · मुंबई", expert: true,
        asked: "अगर मेरा ऐप बंद हो गया, तो क्या पैसा गया?", askedBy: "रेखा, अभी शुरू कर रहीं",
        text: "नहीं। आपकी यूनिट्स आपके नाम पर फ़ंड हाउस के पास हैं, CAMS या KFintech के रिकॉर्ड में। ऐप बस एक खिड़की है। हर महीने का CAS स्टेटमेंट उन्हें ऐप के बिना भी दिखाता है।",
        helpful: 342, replies: 44,
      },
      {
        id: "e3", who: "कविता राव", meta: "निवेश सलाहकार · बेंगलुरु", expert: true,
        asked: "₹500 महीने से शुरू करना भी क्या फ़ायदे का है?", askedBy: "पूजा, अभी शुरू कर रहीं",
        text: "हाँ। शुरुआत में आदत रकम से ज़्यादा मायने रखती है। ज़्यादातर लोग छोटा शुरू करके बाद में बढ़ाते हैं। तनख़्वाह आने के कुछ दिन बाद की तारीख़ चुनिए।",
        helpful: 187, replies: 26,
      },
    ],
    members: [
      {
        id: "m1", who: "रेखा", meta: "अभी शुरू किया · नाशिक", expert: false,
        text: "पिछले हफ़्ते KYC किया। दस मिनट लगे, बेकार डर रही थी। मेरी पहली ₹1,000 की SIP 5 तारीख़ से शुरू।",
        helpful: 128, replies: 23,
        reply: { who: "फ़राह शेख़", text: "बहुत बढ़िया। बाज़ार गिरने वाले महीनों में भी SIP चलने दीजिए; तभी वो सबसे ज़्यादा काम करती है।", expert: true },
      },
      {
        id: "m2", who: "मेघना", meta: "2 साल से निवेश · पुणे", expert: false,
        text: "पोर्टफ़ोलियो जाँच चलाई। मेरे दो फ़ंड लगभग एक जैसे निकले। कज़िन से फिर पूछने के बजाय ख़ुद समझना अच्छा लगा।",
        helpful: 96, replies: 14,
        reply: { who: "स्नेहा", text: "मेरे साथ भी! तीन फ़ंड में वही बैंक थे।", expert: false },
      },
      {
        id: "m3", who: "सुनीता", meta: "8 साल से निवेश · इंदौर", expert: false,
        text: "अनुभव से: हर फ़ंड क्यों लिया, लिखकर रखिए। बाज़ार गिरे तो कुछ भी करने से पहले वो नोट पढ़िए।",
        helpful: 251, replies: 37,
        reply: { who: "अंजलि देशपांडे", text: "अच्छी आदत। सिर्फ़ बाज़ार गिरना बेचने की वजह नहीं है।", expert: true },
      },
    ],
  },
  mr: {
    tab: "समुदाय",
    title: "समुदाय",
    tabs: ["तज्ज्ञ", "तुमच्यासारख्या स्त्रिया"],
    intro: "काहीही विचारा. प्रत्येक टप्प्यावरच्या स्त्रिया उत्तर देतात, आणि SEBI-नोंदणीकृत तज्ज्ञ ती तपासतात.",
    rules: "ना विक्री, ना टिप्स, ना वैयक्तिक माहिती.",
    sample: "या प्रोटोटाइपसाठी नमुना पोस्ट.",
    sebi: "SEBI RIA",
    follow: "फॉलो",
    following: "फॉलो करत आहात",
    helpful: "उपयोगी",
    repliesN: "{} उत्तरं",
    askedBy: "{} यांनी विचारलं",
    checked: "SEBI-नोंदणीकृत तज्ज्ञांनी तपासलं",
    placeholder: "समुदायाला प्रश्न विचारा",
    post: "पाठवा",
    you: "तुम्ही",
    youMeta: "आत्ता",
    pending: "पाठवलं. तज्ज्ञ उत्तरं तपासतात, साधारण एका दिवसात.",
    verify: "प्रत्येक तज्ज्ञाची नोंदणी sebi.gov.in वर तपासता येते.",
    share: "सखी संपत्ती विश्वासाच्या व्यक्तीला पाठवा",
    experts: [
      {
        id: "e1", who: "अंजली देशपांडे", meta: "गुंतवणूक सल्लागार · पुणे", expert: true,
        asked: "माझ्याकडे 3 ॲप्सवर 6 फंड आहेत. हे जास्त आहे का?", askedBy: "मेघना, 2 वर्षं गुंतवणूक करतात",
        text: "फंड मोजण्यापेक्षा त्यांच्यात काय आहे ते पाहा. अनेक फंड त्याच 30 कंपन्या ठेवतात. खरंच वेगळे दोन-तीन फंड साधारण पुरेसे असतात. काही विकण्याआधी एक्झिट लोड आणि कर पाहा.",
        helpful: 214, replies: 31,
      },
      {
        id: "e2", who: "फराह शेख", meta: "गुंतवणूक सल्लागार · मुंबई", expert: true,
        asked: "माझं ॲप बंद झालं, तर माझे पैसे गेले का?", askedBy: "रेखा, नुकतीच सुरुवात",
        text: "नाही. तुमची युनिट्स तुमच्या नावावर फंड हाउसकडे आहेत, CAMS किंवा KFintech च्या नोंदीत. ॲप फक्त एक खिडकी आहे. दर महिन्याचं CAS स्टेटमेंट ती ॲपशिवायही दाखवतं.",
        helpful: 342, replies: 44,
      },
      {
        id: "e3", who: "कविता राव", meta: "गुंतवणूक सल्लागार · बेंगळुरू", expert: true,
        asked: "महिना ₹500 पासून सुरुवात करणं फायद्याचं आहे का?", askedBy: "पूजा, नुकतीच सुरुवात",
        text: "हो. सुरुवातीला रकमेपेक्षा सवय जास्त महत्त्वाची. बहुतेक लोक लहान सुरुवात करून नंतर वाढवतात. पगार आल्यानंतर काही दिवसांची तारीख निवडा.",
        helpful: 187, replies: 26,
      },
    ],
    members: [
      {
        id: "m1", who: "रेखा", meta: "नुकतीच सुरुवात · नाशिक", expert: false,
        text: "मागच्या आठवड्यात KYC केलं. दहा मिनिटं लागली, उगाच घाबरत होते. माझी पहिली ₹1,000 ची SIP 5 तारखेपासून सुरू.",
        helpful: 128, replies: 23,
        reply: { who: "फराह शेख", text: "छान. बाजार पडतो त्या महिन्यांतही SIP चालू ठेवा; तेव्हाच ती सगळ्यात जास्त काम करते.", expert: true },
      },
      {
        id: "m2", who: "मेघना", meta: "2 वर्षं गुंतवणूक · पुणे", expert: false,
        text: "पोर्टफोलिओ तपासणी केली. माझे दोन फंड जवळजवळ सारखे निघाले. पुन्हा चुलत भावाला विचारण्यापेक्षा स्वतः समजलं, ते छान वाटलं.",
        helpful: 96, replies: 14,
        reply: { who: "स्नेहा", text: "माझंही असंच! तीन फंडांत त्याच बँका होत्या.", expert: false },
      },
      {
        id: "m3", who: "सुनीता", meta: "8 वर्षं गुंतवणूक · इंदूर", expert: false,
        text: "अनुभवातून: प्रत्येक फंड का घेतला, ते लिहून ठेवा. बाजार पडला की काहीही करण्याआधी ती नोंद वाचा.",
        helpful: 251, replies: 37,
        reply: { who: "अंजली देशपांडे", text: "चांगली सवय. फक्त बाजार पडला म्हणून विकायचं कारण नाही.", expert: true },
      },
    ],
  },
};
