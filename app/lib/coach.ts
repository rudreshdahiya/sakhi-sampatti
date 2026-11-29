import type { Lang } from "@/app/lib/copy";

/**
 * First-visit tour: seven steps at most, in the order the product matters to her.
 * Each target lists selectors; the first one visible on this screen is used, and a step with
 * nothing visible (a phone-only tab on desktop) is skipped.
 */
export const COACH_TARGETS: string[] = [
  ".voicebtn",
  "#where",
  ".tabbar__tab--ask, .nav [data-event='nav-ask']",
  ".settings__btn",
  "[data-event='tab-paths']",
  "[data-event='tab-community'], .nav [data-event='nav-community']",
  ".nav__signin",
];

type Pack = { steps: [string, string][]; next: string; skip: string; done: string; count: string; replay: string; label: string };

export const COACH: Record<Lang, Pack> = {
  en: {
    steps: [
      ["Speak, don’t search", "Tap here and say what you need, in your language. We’ll take you to the right place."],
      ["Or pick where you are", "Four paths, from never invested to private wealth. Choose the one that sounds like you."],
      ["Questions, any time", "Tap the mic and speak, or type. Answers come in your language, and you decide what to do."],
      ["Your language, your display", "Switch between English, Hinglish, हिंदी and मराठी, or turn on dark mode."],
      ["Change your path", "Picked one and want another? Switch here any time."],
      ["A community you can trust", "Ask women like you, and see answers checked by SEBI-registered experts."],
      ["Already with PL?", "Sign in here to see what you hold."],
    ],
    next: "Next", skip: "Skip", done: "Got it", count: "{} of {}", replay: "Show tips again", label: "Quick tour",
  },
  hg: {
    steps: [
      ["Search nahin, bas boliye", "Yahan tap karke boliye aapko kya chahiye, apni bhasha mein. Hum sahi jagah le chalenge."],
      ["Ya apni shuruaat chuniye", "Chaar raaste, kabhi invest nahin kiya se lekar private wealth tak. Jo aap jaisa lage, chuniye."],
      ["Sawaal, kabhi bhi", "Likhiye ya boliye. Jawaab aapki bhasha mein, faisla aapka."],
      ["Aapki bhasha, aapka display", "English, Hinglish, हिंदी aur मराठी mein badliye, ya dark mode chalaiye."],
      ["Raasta badliye", "Ek chuna aur doosra chahiye? Yahan kabhi bhi badliye."],
      ["Bharose ki community", "Aap jaisi aurton se poochhiye, aur SEBI-registered experts ke check kiye jawaab dekhiye."],
      ["PL ke saath hain?", "Apni holdings dekhne ke liye yahan sign in kijiye."],
    ],
    next: "Aage", skip: "Chhodiye", done: "Samajh gayi", count: "{} / {}", replay: "Tips phir dikhaiye", label: "Chhota sa tour",
  },
  hi: {
    steps: [
      ["ढूँढिए नहीं, बस बोलिए", "यहाँ टैप करके बोलिए आपको क्या चाहिए, अपनी भाषा में। हम सही जगह ले चलेंगे।"],
      ["या अपनी शुरुआत चुनिए", "चार रास्ते, कभी निवेश नहीं किया से लेकर निजी संपत्ति तक। जो आप जैसा लगे, चुनिए।"],
      ["सवाल, कभी भी", "लिखिए या बोलिए। जवाब आपकी भाषा में, फ़ैसला आपका।"],
      ["आपकी भाषा, आपका डिस्प्ले", "English, Hinglish, हिंदी और मराठी में बदलिए, या डार्क मोड चलाइए।"],
      ["रास्ता बदलिए", "एक चुना और दूसरा चाहिए? यहाँ कभी भी बदलिए।"],
      ["भरोसे का समुदाय", "आप जैसी महिलाओं से पूछिए, और SEBI-पंजीकृत विशेषज्ञों के जाँचे जवाब देखिए।"],
      ["PL के साथ हैं?", "अपनी होल्डिंग्स देखने के लिए यहाँ साइन इन कीजिए।"],
    ],
    next: "आगे", skip: "छोड़िए", done: "समझ गई", count: "{} / {}", replay: "टिप्स फिर दिखाइए", label: "छोटा-सा टूर",
  },
  mr: {
    steps: [
      ["शोधू नका, फक्त बोला", "इथे टॅप करून सांगा तुम्हाला काय हवं आहे, तुमच्या भाषेत. आम्ही योग्य ठिकाणी नेऊ."],
      ["किंवा तुमची सुरुवात निवडा", "चार मार्ग, कधी गुंतवणूक केली नाही इथपासून खाजगी संपत्तीपर्यंत. जो तुमच्यासारखा वाटतो, तो निवडा."],
      ["प्रश्न, केव्हाही", "लिहा किंवा बोला. उत्तर तुमच्या भाषेत, निर्णय तुमचा."],
      ["तुमची भाषा, तुमचा डिस्प्ले", "English, Hinglish, हिंदी आणि मराठी मध्ये बदला, किंवा डार्क मोड सुरू करा."],
      ["मार्ग बदला", "एक निवडला आणि दुसरा हवा आहे? इथे केव्हाही बदला."],
      ["विश्वासाचा समुदाय", "तुमच्यासारख्या स्त्रियांना विचारा, आणि SEBI-नोंदणीकृत तज्ज्ञांनी तपासलेली उत्तरं पाहा."],
      ["PL सोबत आहात?", "तुमची होल्डिंग्स पाहण्यासाठी इथे साइन इन करा."],
    ],
    next: "पुढे", skip: "वगळा", done: "समजलं", count: "{} / {}", replay: "टिप्स पुन्हा दाखवा", label: "छोटी टूर",
  },
};
