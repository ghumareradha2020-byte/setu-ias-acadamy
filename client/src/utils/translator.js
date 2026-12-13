// Full-Site Real-Time Translator for SETU IAS Academy (English, Marathi, Hindi)
const EXACT_TRANSLATIONS = {
  mr: {
    "Home": "मुख्यपृष्ठ",
    "About Us": "आमच्याबद्दल",
    "Our Founders": "आमचे संस्थापक",
    "Why Choose SETU IAS Academy": "SETU IAS अकादमी का निवडावी?",
    "Our Branches & Centres": "आमच्या शाखा व केंद्रे",
    "SETU Book House": "SETU बुक हाऊस",
    "Our Faculty": "आमचे प्राध्यापक वर्ग",
    "Publications": "प्रकाशने व मासिके",
    "Current Affairs": "चालू घडामोडी",
    "Admissions": "प्रवेश प्रक्रिया",
    "Programmes": "अभ्यासक्रम",
    "UPSC Courses": "UPSC अभ्यासक्रम",
    "MPSC Courses": "MPSC राज्यसेवा अभ्यासक्रम",
    "MPSC Combine (Group B & C)": "MPSC संयुक्त गट ब व क",
    "Results": "निकाल",
    "Recent Selections": "अलीकडील निवडलेले अधिकारी",
    "Topper's Talk": "टॉपर्स टॉक (मार्गदर्शन)",
    "Test Series": "टेस्ट सिरीज",
    "Contact Us": "संपर्क साधा",
    "Get Started": "प्रवेशासाठी नोंदणी करा",
    "ENROLL NOW": "आत्ताच प्रवेश घ्या",
    "LIVE NOW": "थेट प्रक्षेपण सुरू",
    "MAHARASHTRA'S MOST TRUSTED CIVIL SERVICES MENTORSHIP": "महाराष्ट्रातील सर्वात विश्वासार्ह नागरी सेवा मार्गदर्शन केंद्र",
    "Bridge Your Dream From": "तुमचे स्वप्न साकारा —",
    "Aspirant to Officer": "अभ्यासक ते अधिकारी",
    "Result-oriented UPSC CSE, MPSC Rajyaseva & Combine Group B/C preparation with personal mentorship, daily current affairs, and answer evaluation.": "वैयक्तिक मार्गदर्शन, दैनंदिन चालू घडामोडी आणि उत्तरपत्रिका तपासणीसह UPSC CSE, MPSC राज्यसेवा व संयुक्त गट ब/क परीक्षेची परिपूर्ण तयारी.",
    "Book Free Demo & Counselling": "मोफत डेमो व समुपदेशन बुक करा",
    "Download Prospectus (PDF)": "माहितीपत्रक डाउनलोड करा (PDF)",
    "Download Prospectus": "माहितीपत्रक डाउनलोड करा",
    "Selections in UPSC & MPSC": "UPSC व MPSC मध्ये यशस्वी निवड",
    "Dedicated Teaching Legacy": "समर्पित अध्यापनाचा वारसा",
    "Personal Mentorship & Evaluation": "वैयक्तिक मार्गदर्शन व मूल्यमापन",
    "LIVE STUDENT PORTAL": "थेट विद्यार्थी पोर्टल",
    "What's New at SETU IAS": "SETU IAS मधील नवीन घडामोडी",
    "Latest Announcements": "ताज्या घोषणा व सूचना",
    "Latest Videos": "नवीन YouTube व्याख्याने",
    "Explore All →": "सर्व पहा →",
    "Free Study Notes & Answer Keys (PDF)": "मोफत अभ्यास नोट्स व उत्तरतालिका (PDF)",
    "PROGRAMMES 2026-27": "अभ्यासक्रम २०२६-२७",
    "Explore Our Flagship Courses": "आमचे प्रमुख अभ्यासक्रम पहा",
    "Click any programme to view full syllabus, batch timings, and fee details on its dedicated page.": "संपूर्ण अभ्यासक्रम, बॅचच्या वेळा आणि शुल्क तपशील पाहण्यासाठी कोणत्याही अभ्यासक्रमावर क्लिक करा.",
    "UPSC CSE Integrated Courses": "UPSC CSE एकात्मिक अभ्यासक्रम",
    "MPSC Rajyaseva Courses": "MPSC राज्यसेवा अभ्यासक्रम",
    "MPSC Combine (Group B & C)": "MPSC संयुक्त (गट ब व क)",
    "View UPSC Page": "UPSC माहिती पहा",
    "View MPSC Page": "MPSC माहिती पहा",
    "View Combine Page": "संयुक्त माहिती पहा",
    "Enroll": "प्रवेश घ्या",
    "HALL OF FAME": "यशोगाथा",
    "What Our Successful Officers Say": "आमचे यशस्वी अधिकारी काय म्हणतात",
    "Real journeys of determination, discipline, and right guidance at SETU IAS.": "SETU IAS मधील जिद्द, शिस्त आणि योग्य मार्गदर्शनाचा खरा प्रवास.",
    "About & Programmes": "माहिती व अभ्यासक्रम",
    "Student Resources": "विद्यार्थी संसाधने",
    "Campus & Counselling": "कॅम्पस व समुपदेशन",
    "Book Free Counselling": "मोफत समुपदेशन बुक करा",
    "Request a Free Callback": "मोफत कॉलबॅकची विनंती करा",
    "Request Callback": "कॉलबॅकची विनंती करा",
    "Get Free Guidance Now": "आत्ताच मोफत मार्गदर्शन मिळवा",
    "BOOK AN APPOINTMENT": "अपॉइंटमेंट बुक करा"
  },
  hi: {
    "Home": "होम",
    "About Us": "हमारे बारे में",
    "Our Founders": "हमारे संस्थापक",
    "Why Choose SETU IAS Academy": "SETU IAS अकादमी क्यों चुनें?",
    "Our Branches & Centres": "हमारी शाखाएं और केंद्र",
    "SETU Book House": "SETU बुक हाउस",
    "Our Faculty": "हमारे वरिष्ठ शिक्षक",
    "Publications": "प्रकाशन और पत्रिकाएं",
    "Current Affairs": "करंट अफेयर्स",
    "Admissions": "प्रवेश (Admissions)",
    "Programmes": "कोर्सेज (Programmes)",
    "UPSC Courses": "UPSC सिविल सेवा कोर्स",
    "MPSC Courses": "MPSC राज्यसेवा कोर्स",
    "MPSC Combine (Group B & C)": "MPSC कंबाइन (ग्रुप B और C)",
    "Results": "परिणाम",
    "Recent Selections": "हालिया चयनित अधिकारी",
    "Topper's Talk": "टॉपर्स टॉक (रणनीति)",
    "Test Series": "टेस्ट सीरीज",
    "Contact Us": "संपर्क करें",
    "Get Started": "अभी शुरू करें",
    "ENROLL NOW": "अभी प्रवेश लें",
    "LIVE NOW": "लाइव प्रसारण",
    "MAHARASHTRA'S MOST TRUSTED CIVIL SERVICES MENTORSHIP": "महाराष्ट्र का सबसे भरोसेमंद सिविल सेवा मेंटरशिप संस्थान",
    "Bridge Your Dream From": "अपने सपने को साकार करें —",
    "Aspirant to Officer": "अभ्यर्थी से अधिकारी तक",
    "Result-oriented UPSC CSE, MPSC Rajyaseva & Combine Group B/C preparation with personal mentorship, daily current affairs, and answer evaluation.": "व्यक्तिगत मेंटरशिप, दैनिक करंट अफेयर्स और उत्तर मूल्यांकन के साथ UPSC CSE, MPSC राज्यसेवा और कंबाइन ग्रुप B/C की संपूर्ण तैयारी।",
    "Book Free Demo & Counselling": "निःशुल्क डेमो और काउंसलिंग बुक करें",
    "Download Prospectus (PDF)": "प्रॉस्पेक्टस डाउनलोड करें (PDF)",
    "Download Prospectus": "प्रॉस्पेक्टस डाउनलोड करें",
    "Selections in UPSC & MPSC": "UPSC और MPSC में चयन",
    "Dedicated Teaching Legacy": "समर्पित शिक्षण विरासत",
    "Personal Mentorship & Evaluation": "व्यक्तिगत मेंटरशिप और मूल्यांकन",
    "LIVE STUDENT PORTAL": "लाइव छात्र पोर्टल",
    "What's New at SETU IAS": "SETU IAS में नया क्या है",
    "Latest Announcements": "नवीनतम घोषणाएं",
    "Latest Videos": "नवीनतम YouTube व्याख्यान",
    "Explore All →": "सभी देखें →",
    "Free Study Notes & Answer Keys (PDF)": "निःशुल्क अध्ययन नोट्स और उत्तर कुंजी (PDF)",
    "PROGRAMMES 2026-27": "प्रमुख कोर्सेज 2026-27",
    "Explore Our Flagship Courses": "हमारे प्रमुख कोर्सेज देखें",
    "Click any programme to view full syllabus, batch timings, and fee details on its dedicated page.": "संपूर्ण पाठ्यक्रम, बैच समय और शुल्क विवरण देखने के लिए किसी भी कोर्स पर क्लिक करें।",
    "UPSC CSE Integrated Courses": "UPSC CSE इंटीग्रेटेड कोर्स",
    "MPSC Rajyaseva Courses": "MPSC राज्यसेवा कोर्स",
    "MPSC Combine (Group B & C)": "MPSC कंबाइन (ग्रुप B और C)",
    "View UPSC Page": "UPSC पेज देखें",
    "View MPSC Page": "MPSC पेज देखें",
    "View Combine Page": "कंबाइन पेज देखें",
    "Enroll": "प्रवेश लें",
    "HALL OF FAME": "सफलता की कहानियां",
    "What Our Successful Officers Say": "हमारे सफल अधिकारी क्या कहते हैं",
    "Real journeys of determination, discipline, and right guidance at SETU IAS.": "SETU IAS में दृढ़ संकल्प, अनुशासन और सही मार्गदर्शन की सच्ची यात्रा।",
    "About & Programmes": "परिचय और कोर्सेज",
    "Student Resources": "छात्र संसाधन",
    "Campus & Counselling": "कैंपस और काउंसलिंग",
    "Book Free Counselling": "निःशुल्क काउंसलिंग बुक करें",
    "Request a Free Callback": "निःशुल्क कॉलबैक का अनुरोध करें",
    "Request Callback": "कॉलबैक का अनुरोध करें",
    "Get Free Guidance Now": "अभी निःशुल्क मार्गदर्शन प्राप्त करें",
    "BOOK AN APPOINTMENT": "अपॉइंटमेंट बुक करें"
  }
};

const origTextMap = new WeakMap();
const translationCache = new Map();

function normalize(str) {
  return str.replace(/\s+/g, ' ').trim();
}

async function fetchGoogleTranslate(text, targetLang) {
  const cacheKey = `${targetLang}::${text}`;
  if (translationCache.has(cacheKey)) return translationCache.get(cacheKey);
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    if (!res.ok) return text;
    const data = await res.json();
    const translated = Array.isArray(data?.[0])
      ? data[0].map((chunk) => chunk?.[0] || '').join('')
      : text;
    translationCache.set(cacheKey, translated || text);
    return translated || text;
  } catch {
    return text;
  }
}

export async function applySiteTranslation(targetLang) {
  const root = document.getElementById('root');
  if (!root) return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      const tag = parent.tagName;
      if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION'].includes(tag)) {
        return NodeFilter.FILTER_REJECT;
      }
      if (parent.closest('.no-translate') || parent.closest('.lang-switcher')) {
        return NodeFilter.FILTER_REJECT;
      }
      const raw = node.nodeValue;
      if (!raw || !raw.trim()) return NodeFilter.FILTER_REJECT;
      const clean = normalize(raw);
      // Skip numbers/phone numbers/symbols only
      if (/^[\d\s+\-•★→⬇₹()/:.,|]+$/.test(clean)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes = [];
  let current;
  while ((current = walker.nextNode())) {
    if (!origTextMap.has(current)) {
      origTextMap.set(current, current.nodeValue);
    }
    nodes.push(current);
  }

  if (!targetLang || targetLang === 'en') {
    nodes.forEach((node) => {
      const orig = origTextMap.get(node);
      if (orig !== undefined && node.nodeValue !== orig) {
        node.nodeValue = orig;
      }
    });
    return;
  }

  const dict = EXACT_TRANSLATIONS[targetLang] || {};
  const dynamicQueue = [];

  for (const node of nodes) {
    const orig = origTextMap.get(node);
    const leading = orig.match(/^\s*/)?.[0] || '';
    const trailing = orig.match(/\s*$/)?.[0] || '';
    const clean = normalize(orig);

    if (dict[clean]) {
      node.nodeValue = `${leading}${dict[clean]}${trailing}`;
    } else if (translationCache.has(`${targetLang}::${clean}`)) {
      node.nodeValue = `${leading}${translationCache.get(`${targetLang}::${clean}`)}${trailing}`;
    } else {
      dynamicQueue.push({ node, clean, leading, trailing });
    }
  }

  // Translate remaining page paragraphs, cards & table cells in parallel batches
  const uniqueTexts = [...new Set(dynamicQueue.map((item) => item.clean))];
  const BATCH_SIZE = 12;
  for (let i = 0; i < uniqueTexts.length; i += BATCH_SIZE) {
    const slice = uniqueTexts.slice(i, i + BATCH_SIZE);
    await Promise.all(slice.map((t) => fetchGoogleTranslate(t, targetLang)));
    for (const item of dynamicQueue) {
      const cached = translationCache.get(`${targetLang}::${item.clean}`);
      if (cached) {
        item.node.nodeValue = `${item.leading}${cached}${item.trailing}`;
      }
    }
  }
}
