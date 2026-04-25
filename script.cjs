const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Color replacements: orange -> sky, amber -> sky
content = content.replace(/orange-/g, 'sky-');
content = content.replace(/amber-/g, 'sky-');

// Add translation dictionary right after imports
const translationDict = `
const translations: any = {
  English: {
    title: "Tiffin",
    weeklyMenu: "Weekly Menu",
    timings: "Timings",
    payment: "Payment",
    network: "Network",
    reviews: "Reviews",
    help: "Help",
    subscribe: "Subscribe",
    heroDesc: "Famous for parathas and lassi. Budget friendly highway dhaba experience delivered to your doorstep.",
    rating: "Rating",
    deliveryAvailable: "Delivery available in",
    campusHostels: "Campus Hostels",
    outsidePGs: "Outside PGs",
    deliveryCharge: "Delivery Charge",
    addedToFees: "(Added to standard fees)",
    morningBreakfast: "Morning Breakfast",
    budget: "Budget",
    breakfastDesc: "Kickstart your day with hot, freshly prepared morning meals, cooked with pure desi ghee.",
    afternoonLunch: "Afternoon Lunch",
    lunchDesc: "Wholesome thalis delivered straight to your office or home in insulated boxes.",
    lightDinner: "Light Dinner",
    dinnerDesc: "Nutritious, satisfying dinners for a good night's sleep. Prepared with minimal oil.",
    gpayCheckout: "GPay Checkout",
    checkoutSub: "Standard: ₹4,500/mo • Gym Diet: ₹8,000/mo",
    merchant: "Merchant",
    verifiedMerchant: "Verified Merchant",
    confirmSub: "Confirm Subscription & Pay",
    securePayments: "Secure Payments via UPI",
    helpSupport: "Help & Support",
    readWhatStudents: "Read what our students are saying and share your own experience."
  },
  हिन्दी: {
    title: "टिफिन",
    weeklyMenu: "साप्ताहिक मेनू",
    timings: "समय",
    payment: "भुगतान",
    network: "नेटवर्क",
    reviews: "समीक्षाएँ",
    help: "सहायता",
    subscribe: "सब्सक्राइब करें",
    heroDesc: "पराठे और लस्सी के लिए प्रसिद्ध। बजट के अनुकूल ढाबे का स्वाद सीधे आपके दरवाजे पर।",
    rating: "रेटिंग",
    deliveryAvailable: "में डिलीवरी उपलब्ध है",
    campusHostels: "कैंपस हॉस्टल",
    outsidePGs: "बाहरी पीजी",
    deliveryCharge: "डिलीवरी शुल्क",
    addedToFees: "(मानक शुल्क में जोड़ा गया)",
    morningBreakfast: "सुबह का नाश्ता",
    budget: "बजट",
    breakfastDesc: "शुद्ध देसी घी में पके ताज़ा नाश्ते के साथ अपने दिन की शुरुआत करें।",
    afternoonLunch: "दोपहर का भोजन",
    lunchDesc: "पोष्टिक थाली इन्सुलेट बक्से में सीधे आपके कार्यालय या घर पर पहुंचाई जाती है।",
    lightDinner: "रात का हल्का भोजन",
    dinnerDesc: "अच्छी नींद के लिए पौष्टिक, संतोषजनक रात का भोजन। कम तेल में तैयार।",
    gpayCheckout: "GPay चेकआउट",
    checkoutSub: "स्टैंडर्ड: ₹4,500/महीना • जिम डाइट: ₹8,000/महीना",
    merchant: "व्यापारी",
    verifiedMerchant: "सत्यापित व्यापारी",
    confirmSub: "प्लान कन्फर्म करें और भुगतान करें",
    securePayments: "UPI के माध्यम से सुरक्षित भुगतान",
    helpSupport: "सहायता और समर्थन",
    readWhatStudents: "पढ़ें कि हमारे छात्र क्या कह रहे हैं और अपना अनुभव साझा करें।"
  },
  // Adding placeholders for others to fallback to Hindi or English
};
`;

content = content.replace(/(const businesses = \[)/, translationDict + '$1');

// Replace static text with translation variables
content = content.replace(/> शर्मा Ji <span className="text-sky-500">Tiffin<\/span>/g, '> शर्मा Ji <span className="text-sky-500">{translations[activeLang]?.title || "Tiffin" }</span>');
content = content.replace(/>Weekly Menu<\/a>/g, '>{translations[activeLang]?.weeklyMenu || "Weekly Menu"}</a>');
content = content.replace(/>Timings<\/a>/g, '>{translations[activeLang]?.timings || "Timings"}</a>');
content = content.replace(/>Payment<\/a>/g, '>{translations[activeLang]?.payment || "Payment"}</a>');
content = content.replace(/>Network<\/a>/g, '>{translations[activeLang]?.network || "Network"}</a>');
content = content.replace(/>Reviews<\/a>/g, '>{translations[activeLang]?.reviews || "Reviews"}</a>');
content = content.replace(/>Help<\/a>/g, '>{translations[activeLang]?.help || "Help"}</a>');
content = content.replace(/>\s*Subscribe\s*<\/a>/g, '>{translations[activeLang]?.subscribe || "Subscribe"}</a>');
content = content.replace(/>Famous for parathas and lassi[^<]*<\/p>/g, '>{translations[activeLang]?.heroDesc || "Famous for parathas and lassi."}</p>');
content = content.replace(/>Morning Breakfast<\/h2>/g, '>{translations[activeLang]?.morningBreakfast || "Morning Breakfast"}</h2>');
content = content.replace(/>Afternoon Lunch<\/h2>/g, '>{translations[activeLang]?.afternoonLunch || "Afternoon Lunch"}</h2>');
content = content.replace(/>Light Dinner<\/h2>/g, '>{translations[activeLang]?.lightDinner || "Light Dinner"}</h2>');
content = content.replace(/>GPay Checkout<\/h3>/g, '>{translations[activeLang]?.gpayCheckout || "GPay Checkout"}</h3>');
content = content.replace(/>Help & Support<\/h2>/g, '>{translations[activeLang]?.helpSupport || "Help & Support"}</h2>');

fs.writeFileSync('src/App.tsx', content);
