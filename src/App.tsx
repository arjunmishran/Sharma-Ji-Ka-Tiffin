import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChefHat, Clock, CreditCard, Utensils, MapPin, Phone, Star, Coffee, Sun, Moon, QrCode, CheckCircle2, ChevronRight, Info, HelpCircle, MessageSquareWarning, ShieldAlert, Sparkles, AlertTriangle, IndianRupee, Bike, Globe, Tag } from 'lucide-react';


const days: any = {
   Monday: {
    English: 'Monday', हिन्दी: 'सोमवार', தமிழ்: 'திங்கள்', తెలుగు: 'సోమవారం', മലയാളം: 'തിങ്കൾ', ਪੰਜਾਬੀ: 'ਸੋਮਵਾਰ', ગુજરાતી: 'સોમવાર', मराठी: 'सोमवार', ଓଡ଼ିଆ: 'ସୋମବାର'
   },
   Tuesday: {
    English: 'Tuesday', हिन्दी: 'मंगलवार', தமிழ்: 'செவ்வாய்', తెలుగు: 'మంగళవారం', മലയാളം: 'ചൊവ്വ', ਪੰਜਾਬੀ: 'ਮੰਗਲਵਾਰ', ગુજરાતી: 'મંગળવાર', मराठी: 'मंगळवार', ଓଡ଼ିଆ: 'ମଙ୍ଗଳବାର'
   },
   Wednesday: {
    English: 'Wednesday', हिन्दी: 'बुधवार', தமிழ்: 'புதன்', తెలుగు: 'బుధవారం', മലയാളം: 'ബുധൻ', ਪੰਜਾਬੀ: 'ਬੁੱਧਵਾਰ', ગુજરાતી: 'બુધવાર', मराठी: 'बुधवार', ଓଡ଼ିଆ: 'ବୁଧବାର'
   },
   Thursday: {
    English: 'Thursday', हिन्दी: 'गुरुवार', தமிழ்: 'வியாழன்', తెలుగు: 'గురువారం', മലയാളം: 'വ്യാഴം', ਪੰਜਾਬੀ: 'ਵੀਰਵਾਰ', ગુજરાતી: 'ગુરુવાર', मराठी: 'गुरुवार', ଓଡ଼ିଆ: 'ଗୁରୁବାର'
   },
   Friday: {
    English: 'Friday', हिन्दी: 'शुक्रवार', தமிழ்: 'வெள்ளி', తెలుగు: 'శుక్రవారం', മലയാളം: 'വെള്ളി', ਪੰਜਾਬੀ: 'ਸ਼ੁੱਕਰਵਾਰ', ગુજરાતી: 'શુક્રવાર', मराठी: 'शुक्रवार', ଓଡ଼ିଆ: 'ଶୁକ୍ରବାର'
   },
   Saturday: {
    English: 'Saturday', हिन्दी: 'शनिवार', தமிழ்: 'சனி', తెలుగు: 'శనివారం', മലയാളം: 'ശനി', ਪੰਜਾਬੀ: 'ਸ਼ਨੀਵਾਰ', ગુજરાતી: 'શનિવાર', मराठी: 'शनिवार', ଓଡ଼ିଆ: 'ଶନିବାର'
   },
   Sunday: {
    English: 'Sunday', हिन्दी: 'रविवार', தமிழ்: 'ஞாயிறு', తెలుగు: 'ఆదివారం', മലയാളം: 'ഞായർ', ਪੰਜਾਬੀ: 'ਐਤਵਾਰ', ગુજરાતી: 'રવિવાર', मराठी: 'रविवार', ଓଡ଼ିଆ: 'ରବିବାର'
   }
};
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
    readWhatStudents: "Read what our students are saying and share your own experience.",
    boysAndGirlsHostels: "Boys & Girls Hostels",
    boysHostelOnly: "Boys Hostel Only",
    girlsHostelOnly: "Girls Hostel Only",
    allHostels: "All Hostels",
    boysHostels: "Boys Hostels",
    girlsHostels: "Girls Hostels",
    helpQ1: "Q1: Aaj ka menu kaise dekhein?",
    helpA1: "A: Home page par “Weekly Menu” section me daily update milta hai.",
    helpQ2: "Q2: Khana pasand nahi aaya toh kya karein?",
    helpA2: "A: Aap feedback form fill kar sakte hain ya mess manager ko inform karein.",
    helpQ3: "Q3: Special diet (veg/jain/high protein) available hai?",
    helpA3: "A: Yes, Gym Diet plan mein high protein aur Jain options weekly basis par available hain. Manager ko batayein.",
    topRatedToday: "Top Rated Today",
    foodRelatedFaqs: "Food Related FAQs",
    haveACoupon: "Have a Coupon?",
    useCoupon: "Use 'STUDENT10'",
    apply: "Apply",
    flatDiscount: "Flat 10% Discount applied automatically to your plans!",
    weOfferDiet: "We offer special diets! Switch plan below.",
    choosePlan: "Choose a monthly subscription plan that fits your diet.",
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
    readWhatStudents: "पढ़ें कि हमारे छात्र क्या कह रहे हैं और अपना अनुभव साझा करें।",
    boysAndGirlsHostels: "लड़कों और लड़कियों के हॉस्टल",
    boysHostelOnly: "केवल लड़कों का हॉस्टल",
    girlsHostelOnly: "केवल लड़कियों का हॉस्टल",
    allHostels: "सभी हॉस्टल",
    boysHostels: "लड़कों के हॉस्टल",
    girlsHostels: "लड़कियों के हॉस्टल",
    helpQ1: "प्रश्न 1: आज का मेनू कैसे देखें?",
    helpA1: "उत्तर: होम पेज पर “साप्ताहिक मेनू” सेक्शन में दैनिक अपडेट मिलता है।",
    helpQ2: "प्रश्न 2: खाना पसंद नहीं आया तो क्या करें?",
    helpA2: "उत्तर: आप फीडबैक फॉर्म भर सकते हैं या मेस मैनेजर को सूचित कर सकते हैं।",
    helpQ3: "प्रश्न 3: क्या विशेष आहार (वेज/जैन/हाई प्रोटीन) उपलब्ध है?",
    helpA3: "उत्तर: हाँ, जिम डाइट प्लान में हाई प्रोटीन और जैन विकल्प साप्ताहिक आधार पर उपलब्ध हैं।",
    topRatedToday: "आज की शीर्ष रेटिंग",
    foodRelatedFaqs: "भोजन से जुड़े अक्सर पूछे जाने वाले प्रश्न",
    haveACoupon: "क्या कोई कूपन है?",
    useCoupon: "उपयोग करें 'STUDENT10'",
    apply: "लागू करें",
    flatDiscount: "आपके प्लान पर 10% की छूट स्वतः लागू हो गई है!",
    weOfferDiet: "हम विशेष आहार प्रदान करते हैं! नीचे प्लान बदलें।",
    choosePlan: "वह मासिक सदस्यता प्लान चुनें जो आपके आहार के अनुकूल हो।",
  },
  
  தமிழ்: { title: "டிஃபின்", weeklyMenu: "வாராந்திர மெனு", timings: "நேரங்கள்", payment: "பணம் செலுத்துதல்", network: "நெட்வொர்க்", reviews: "விமர்சனங்கள்", help: "உதவி", subscribe: "சந்தா", rating: "மதிப்பீடு", deliveryAvailable: "டெலிவரி", campusHostels: "கேம்பஸ் விடுதிகள்", outsidePGs: "வெளியே பிஜி", deliveryCharge: "டெலிவரி கட்டணம்", addedToFees: "(கூடுதல்)", morningBreakfast: "காலை உணவு", budget: "பட்ஜெட்", breakfastDesc: "சூடான காலை உணவு", afternoonLunch: "மதிய உணவு", lunchDesc: "சுவையான தாலி", lightDinner: "இரவு உணவு", dinnerDesc: "ஆரோக்கியமான இரவு உணவு", gpayCheckout: "GPay செக் அவுட்", checkoutSub: "ஸ்டாண்டர்டு/ஜிம்", merchant: "வியாபாரி", verifiedMerchant: "சரிபார்க்கப்பட்டது", confirmSub: "உறுதி செய்", securePayments: "UPI மூலம்", helpSupport: "உதவி", readWhatStudents: "விமர்சனங்களை படிக்கவும்", heroDesc: "பராத்தா லஸ்ஸிக்கு பிரபலமானது." , boysAndGirlsHostels: "ஆண்கள் மற்றும் பெண்கள் விடுதிகள்", boysHostelOnly: "ஆண்கள் விடுதி மட்டும்", girlsHostelOnly: "பெண்கள் விடுதி மட்டும்", allHostels: "அனைத்து விடுதிகள்", boysHostels: "ஆண்கள் விடுதிகள்", girlsHostels: "பெண்கள் விடுதிகள்", helpQ1: "கேள்வி 1: இன்றைய மெனுவை எப்படி பார்ப்பது?", helpA1: "பதில்: முகப்புப் பக்கத்தில் “வாராந்திர மெனு” பிரிவில் பார்க்கவும்.", helpQ2: "கேள்வி 2: உணவு பிடிக்கவில்லை என்றால் என்ன செய்வது?", helpA2: "பதில்: நீங்கள் கருத்து படிவத்தை நிரப்பலாம் அல்லது மேலாளரிடம் தெரிவிக்கலாம்.", helpQ3: "கேள்வி 3: சிறப்பு உணவு (சைவம்/ஜெய்ன்/அதிக புரதம்) கிடைக்குமா?", helpA3: "பதில்: ஆம், சிறப்பு உணவுகள் கிடைக்கின்றன."},
  తెలుగు: { title: "టిఫిన్", weeklyMenu: "వారాంతపు మెనూ", timings: "సమయాలు", payment: "చెల్లింపు", network: "నెట్వర్క్", reviews: "సమీక్షలు", help: "సహాయం", subscribe: "సబ్స్క్రైబ్", rating: "రేటింగ్", deliveryAvailable: "డెలివరీ", campusHostels: "క్యాంపస్ హాస్టల్స్", outsidePGs: "బయట పిజీలు", deliveryCharge: "డెలివరీ ఛార్జీ", addedToFees: "(అదనంగా)", morningBreakfast: "ఉదయం అల్పాహారం", budget: "బడ్జెట్", breakfastDesc: "వేడి అల్పాహారం", afternoonLunch: "మధ్యాహ్న భోజనం", lunchDesc: "రుచికరమైన భోజనం", lightDinner: "రాత్రి భోజనం", dinnerDesc: "ఆరోగ్యకరమైన భోజనం", gpayCheckout: "GPay చెక్అవుట్", checkoutSub: "ప్రామాణిక/జిమ్", merchant: "వ్యాపారి", verifiedMerchant: "ధృవీకరించబడింది", confirmSub: "నిర్ధారించండి", securePayments: "UPI ద్వారా", helpSupport: "సహాయం", readWhatStudents: "సమీక్షలను చదవండి", heroDesc: "పరాటాలు, లస్సీ కి ప్రసిద్ధి." , boysAndGirlsHostels: "అబ్బాయిలు మరియు అమ్మాయిల హాస్టల్స్", boysHostelOnly: "అబ్బాయిల హాస్టల్ మాత్రమే", girlsHostelOnly: "అమ్మాయిల హాస్టల్ మాత్రమే", allHostels: "అన్ని హాస్టల్స్", boysHostels: "అబ్బాయిల హాస్టల్స్", girlsHostels: "అమ్మాయిల హాస్టల్స్", helpQ1: "ప్రశ్న 1: ఈరోజు మెనూ ఎలా చూడాలి?", helpA1: "సమాధానం: హోమ్ పేజీలో “వారాంతపు మెనూ” విభాగంలో చూడండి.", helpQ2: "ప్రశ్న 2: భోజనం నచ్చకపోతే ఏమి చేయాలి?", helpA2: "సమాధానం: మీరు ఫీడ్‌బ్యాక్ ఫారమ్ నింపవచ్చు లేదా మేనేజర్‌కు తెలియజేయవచ్చు.", helpQ3: "ప్రశ్న 3: ప్రత్యేక ఆహారం (చైన్/హై ప్రోటీన్) అందుబాటులో ఉందా?", helpA3: "సమాధానం: అవును, ప్రత్యేక భోజనం అందుబాటులో ఉంది."},
  മലയാളം: { title: "ടിഫിൻ", weeklyMenu: "മെനു", timings: "സമയങ്ങൾ", payment: "പേയ്മെൻ്റ്", network: "നെറ്റ്വർക്ക്", reviews: "അവലോകനങ്ങൾ", help: "സഹായം", subscribe: "സബ്സ്ക്രൈബ്", rating: "റേറ്റിംഗ്", deliveryAvailable: "ഡെലിവറി", campusHostels: "ഹോസ്റ്റലുകൾ", outsidePGs: "പിജികൾ", deliveryCharge: "ഡെലിവറി ചാർജ്", addedToFees: "(അധിക)", morningBreakfast: "പ്രഭാതഭക്ഷണം", budget: "ബഡ്ജറ്റ്", breakfastDesc: "ചൂടുള്ള ഭക്ഷണം", afternoonLunch: "ഉച്ചഭക്ഷണം", lunchDesc: "രുചികരമായ ഉച്ചഭക്ഷണം", lightDinner: "അത്താഴം", dinnerDesc: "ആരോഗ്യകരമായ ഭക്ഷണം", gpayCheckout: "GPay", checkoutSub: "സ്റ്റാൻഡേർഡ്", merchant: "വ്യാപാരി", verifiedMerchant: "പരിശോധിച്ചു", confirmSub: "ഉറപ്പാക്കുക", securePayments: "UPI വഴി", helpSupport: "സഹായം", readWhatStudents: "അവലോകനങ്ങൾ വായിക്കുക", heroDesc: "പരാത്ത, ലസ്സി എന്നിവയ്ക്ക് പ്രസിദ്ധം." },
  ਪੰਜਾਬੀ: { title: "ਟਿਫਿਨ", weeklyMenu: "ਮੇਨੂ", timings: "ਸਮਾਂ", payment: "ਭੁਗਤਾਨ", network: "ਨੈੱਟਵਰਕ", reviews: "ਸਮੀਖਿਆਵਾਂ", help: "ਮਦਦ", subscribe: "ਸਬਸਕ੍ਰਾਈਬ", rating: "ਰੇਟਿੰਗ", deliveryAvailable: "ਡਿਲੀਵਰੀ", campusHostels: "ਕੈਂਪਸ ਹੋਸਟਲ", outsidePGs: "ਬਾਹਰ ਪੀਜੀ", deliveryCharge: "ਡਿਲੀਵਰੀ ਚਾਰਜ", addedToFees: "(ਵਾਧੂ)", morningBreakfast: "ਨਾਸ਼ਤਾ", budget: "ਬਜਟ", breakfastDesc: "ਗਰਮ ਨਾਸ਼ਤਾ", afternoonLunch: "ਦੁਪਹਿਰ ਦਾ ਖਾਣਾ", lunchDesc: "ਸਵਾਦਿਸ਼ਟ ਖਾਣਾ", lightDinner: "ਰਾਤ ਦਾ ਖਾਣਾ", dinnerDesc: "ਸਿਹਤਮੰਦ ਖਾਣਾ", gpayCheckout: "GPay", checkoutSub: "ਸਟੈਂਡਰਡ", merchant: "ਵਪਾਰੀ", verifiedMerchant: "ਪ੍ਰਮਾਣਿਤ", confirmSub: "ਪੁਸ਼ਟੀ ਕਰੋ", securePayments: "UPI ਰਾਹੀਂ", helpSupport: "ਮਦਦ", readWhatStudents: "ਸਮੀਖਿਆਵਾਂ ਪੜ੍ਹੋ", heroDesc: "ਪਰਾਂਠੇ, ਲੱਸੀ ਲਈ ਮਸ਼ਹੂਰ।" },
  ગુજરાતી: { title: "ટિફિન", weeklyMenu: "મેનુ", timings: "સમય", payment: "ચુકવણી", network: "નેટવર્ક", reviews: "સમીક્ષાઓ", help: "મદદ", subscribe: "સબ્સ્ક્રાઇબ", rating: "રેટિંગ", deliveryAvailable: "ડિલિવરી", campusHostels: "કેમ્પસ હોસ્ટેલ", outsidePGs: "બહાર પીજી", deliveryCharge: "ડિલિવરી ચાર્જ", addedToFees: "(વધારાના)", morningBreakfast: "સવારનો નાસ્તો", budget: "બજેટ", breakfastDesc: "ગરમ નાસ્તો", afternoonLunch: "બપોરનું ભોજન", lunchDesc: "સ્વાદિષ્ટ ભોજન", lightDinner: "રાતનું ભોજન", dinnerDesc: "સ્વસ્થ ભોજન", gpayCheckout: "GPay", checkoutSub: "સ્ટાન્ડર્ડ", merchant: "વેપારી", verifiedMerchant: "ચકાસાયેલ", confirmSub: "પુષ્ટિ કરો", securePayments: "UPI દ્વારા", helpSupport: "મદદ", readWhatStudents: "સમીક્ષાઓ વાંચો", heroDesc: "પરાઠા, લસ્સી માટે પ્રખ્યાત." },
  मराठी: { title: "टिफिन", weeklyMenu: "मेनू", timings: "वेळा", payment: "पेमेंट", network: "नेटवर्क", reviews: "पुनरावलोकने", help: "मदत", subscribe: "सबस्क्राईब", rating: "रेटिंग", deliveryAvailable: "डिलिव्हरी", campusHostels: "कॅम्पस वसतिगृहे", outsidePGs: "बाहेरचे पीजी", deliveryCharge: "डिलिव्हरी चार्ज", addedToFees: "(अतिरिक्त)", morningBreakfast: "सकाळचा नाश्ता", budget: "बजेट", breakfastDesc: "गरम नाश्ता", afternoonLunch: "दुपारचे जेवण", lunchDesc: "चविष्ट जेवण", lightDinner: "रात्रीचे जेवण", dinnerDesc: "निरोगी जेवण", gpayCheckout: "GPay", checkoutSub: "स्टँडर्ड", merchant: "व्यापारी", verifiedMerchant: "सत्यापित", confirmSub: "पुष्टी करा", securePayments: "UPI द्वारे", helpSupport: "मदत", readWhatStudents: "पुनरावलोकने वाचा", heroDesc: "पराठे, लस्सीसाठी प्रसिद्ध." },
  ଓଡ଼ିଆ: { title: "ଟିଫିନ୍", weeklyMenu: "ମେନୁ", timings: "ସମୟ", payment: "ପେମେଣ୍ଟ", network: "ନେଟୱାର୍କ", reviews: "ରିଭ୍ୟୁ", help: "ସାହାଯ୍ୟ", subscribe: "ସବସ୍କ୍ରାଇବ", rating: "ରେଟିଂ", deliveryAvailable: "ଡେଲିଭରୀ", campusHostels: "କ୍ୟାମ୍ପସ୍ ହଷ୍ଟେଲ୍ସ", outsidePGs: "ବାହାରେ ପିଜି", deliveryCharge: "ଡେଲିଭରୀ ଚାର୍ଜସ୍", addedToFees: "(ଅତିରିକ୍ତ)", morningBreakfast: "ଜଳଖିଆ", budget: "ବଜେଟ୍", breakfastDesc: "ଗରମ ଜଳଖିଆ", afternoonLunch: "ମଧ୍ୟାହ୍ନ ଭୋଜନ", lunchDesc: "ସ୍ୱାଦିଷ୍ଟ ଭୋଜନ", lightDinner: "ରାତ୍ରି ଭୋଜନ", dinnerDesc: "ସ୍ୱାସ୍ଥ୍ୟକର ଭୋଜନ", gpayCheckout: "GPay", checkoutSub: "ଷ୍ଟାଣ୍ଡାର୍ଡ", merchant: "ବ୍ୟବସାୟୀ", verifiedMerchant: "ପ୍ରମାଣିତ", confirmSub: "ନିଶ୍ଚିତ କରନ୍ତୁ", securePayments: "UPI ଦ୍ଵାରା", helpSupport: "ସାହାଯ୍ୟ", readWhatStudents: "ରିଭ୍ୟୁ ପଢନ୍ତୁ", heroDesc: "ପରୋଟା, ଲସି ପାଇଁ ପ୍ରସିଦ୍ଧ।" }

};
const businesses = [
  {
    "id": 1,
    "name": "Sharma Ji Dhaba",
    "category": "Restaurant",
    "hostelType": "Boys & Girls Hostels",
    "city": "Delhi",
    "rating": 4.3,
    "phone": "+91 9876543210",
    "address": "NH 44, Murthal, Delhi",
    "timing": "8 AM - 11 PM",
    "description": "Famous for parathas and lassi. Budget friendly highway dhaba.",
    "image": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=800"
  },
  {
    "id": 2,
    "name": "Punjabi Tadka Mess",
    "category": "Punjabi Cuisine",
    "hostelType": "Boys Hostel Only",
    "city": "Ludhiana",
    "rating": 4.6,
    "phone": "+91 9123456780",
    "address": "Model Town, Ludhiana",
    "timing": "7 AM - 10 PM",
    "schedule": "Daily B/L/D",
    "payment": "₹4,200/mo (UPI)",
    "description": "Authentic Sarson ka Saag, Makki Roti, Butter Chicken (Weekend special).",
    "image": "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&q=80&w=800",
    "dailyMenu": {
      "breakfast": { "items": "Aloo Paratha, Lassi, Butter", "price": "₹60" },
      "lunch": { "items": "Sarson ka Saag, Makki Roti, Chhachh", "price": "₹110" },
      "dinner": { "items": "Dal Makhani, Jeera Rice, Tandoori Roti", "price": "₹100" }
    }
  },
  {
    "id": 3,
    "name": "Rajwadi Tiffin Services",
    "category": "Rajasthani Food",
    "hostelType": "Girls Hostel Only",
    "city": "Jaipur",
    "rating": 4.5,
    "phone": "+91 9988776655",
    "address": "Bapu Bazaar, Jaipur",
    "timing": "8 AM - 9:30 PM",
    "schedule": "Lunch & Dinner",
    "payment": "₹3,800/mo (Advance)",
    "description": "Dal Baati Churma, Gatte ki Sabzi, Ker Sangri with fresh buttermilk.",
    "image": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800",
    "dailyMenu": {
      "breakfast": { "items": "Pyaaz Kachori, Jalebi, Masala Chai", "price": "₹50" },
      "lunch": { "items": "Dal Baati Churma, Garlic Chutney", "price": "₹120" },
      "dinner": { "items": "Gatte ki Sabzi, Bajra Roti, Chaas", "price": "₹90" }
    }
  },
  {
    "id": 4,
    "name": "Dakshin Flavors Mess",
    "category": "South Indian",
    "hostelType": "Boys & Girls Hostels",
    "city": "Bangalore",
    "rating": 4.8,
    "phone": "+91 9012345678",
    "address": "Koramangala, Bangalore",
    "timing": "7 AM - 9 PM",
    "schedule": "Daily B/L/D",
    "payment": "₹4,500/mo (Card/UPI)",
    "description": "Idli Sambar, Bisi Bele Bath, Appam with Stew, and filter coffee.",
    "image": "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&q=80&w=800",
    "dailyMenu": {
      "breakfast": { "items": "Idli, Vada, Sambar, Coconut Chutney", "price": "₹50" },
      "lunch": { "items": "Rice, Sambar, Rasam, Poriyal, Curd", "price": "₹80" },
      "dinner": { "items": "Dosa/Uttapam, Tomato Chutney, Filter Coffee", "price": "₹70" }
    }
  },
  {
    "id": 5,
    "name": "Bengal Bhojon Mess",
    "category": "Bengali Thali",
    "hostelType": "Boys Hostel Only",
    "city": "Kolkata",
    "rating": 4.4,
    "phone": "+91 9090909090",
    "address": "Salt Lake, Kolkata",
    "timing": "12 PM - 10 PM",
    "schedule": "Lunch & Dinner",
    "payment": "₹4,000/mo (Cash/UPI)",
    "description": "Machher Jhol, Shukto, Kosha Mangsho, and Mishti Doi for dessert.",
    "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800",
    "dailyMenu": {
      "breakfast": { "items": "Luchi, Alur Dom, Sweets", "price": "₹60" },
      "lunch": { "items": "Rice, Machher Jhol, Shukto, Chatni", "price": "₹130" },
      "dinner": { "items": "Kosha Mangsho/Chicken, Roti, Mishti Doi", "price": "₹120" }
    }
  },
  {
    "id": 6,
    "name": "Gujarati Thali House",
    "category": "Gujarati Jain",
    "hostelType": "Boys & Girls Hostels",
    "city": "Ahmedabad",
    "rating": 4.7,
    "phone": "+91 9345678901",
    "address": "Navrangpura, Ahmedabad",
    "timing": "8 AM - 10 PM",
    "schedule": "Mon-Sat (Sun closed)",
    "payment": "₹3,500/mo (Prepaid)",
    "description": "Dhokla, Thepla, Undhiyu, and sweet Gujarati Kadhi. 100% Pure Veg.",
    "image": "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&q=80&w=800",
    "dailyMenu": {
      "breakfast": { "items": "Khaman Dhokla, Thepla, Fafda, Jalebi", "price": "₹70" },
      "lunch": { "items": "Undhiyu, Puri, Kadhi, Rice, Shrikhand", "price": "₹150" },
      "dinner": { "items": "Khichdi, Kadhi, Bhinda Nu Shak, Rotli", "price": "₹100" }
    }
  },
  {
    "id": 7,
    "name": "Maharashtrian Mejwani",
    "category": "Maharashtrian",
    "hostelType": "Girls Hostel Only",
    "city": "Pune",
    "rating": 4.3,
    "phone": "+91 9888877777",
    "address": "FC Road, Pune",
    "timing": "7 AM - 10 PM",
    "schedule": "Daily B/L/D",
    "payment": "₹3,900/mo (UPI)",
    "description": "Poha for breakfast, Puran Poli, Misal, and Zunka Bhakhri.",
    "image": "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800",
    "dailyMenu": {
      "breakfast": { "items": "Kande Pohe, Misal Pav, Sol Kadhi", "price": "₹60" },
      "lunch": { "items": "Zunka Bhakri, Thecha, Varan Bhaat", "price": "₹90" },
      "dinner": { "items": "Bharli Vangi, Chapati, Masale Bhaat", "price": "₹90" }
    }
  }
];

const mainBusiness = businesses[0]; // The Tiffin Service Anchor

const seasonalMenus = {
  summer: [
    { day: 'Monday', breakfast: 'Aloo Paratha, Fresh Curd, Masala Lassi', lunch: 'Rajma Masala, Jeera Rice, Tawa Roti, Cucumber Salad', dinner: 'Dal Makhani, Mix Veg, Roti, Rice, Fresh Fruit' },
    { day: 'Tuesday', breakfast: 'Poha with Sev, Green Chutney, Lemonade', lunch: 'Kadhi Pakora, Steamed Rice, Roti, Mint Papad', dinner: 'Paneer Butter Masala, Dal Tadka, Naan, Rice' },
    { day: 'Wednesday', breakfast: 'Upma with Coconut Chutney, Sambar', lunch: 'Chole Bhature, Onion Salad, Boondi Raita', dinner: 'Lauki Sabzi, Jeera Aloo, Roti, Pulao' },
    { day: 'Thursday', breakfast: 'Idli, Sambar, Cold Coffee', lunch: 'Palak Paneer, Roti, Rice, Buttermilk', dinner: 'Tinda Masala, Dal Fry, Roti, Kheer' },
    { day: 'Friday', breakfast: 'Mix Veg Paratha, White Butter, Sweet Curd', lunch: 'Veg Biryani, Salan, Mix Raita', dinner: 'Shahi Paneer, Garlic Naan, Rice, Ice Cream' },
    { day: 'Saturday', breakfast: 'Puri Bhaji, Jalebi', lunch: 'Matar Paneer, Roti, Rice, Kachumber Salad', dinner: 'Dum Aloo, Dal Tadka, Lachha Paratha, Rice' },
    { day: 'Sunday', breakfast: 'Masala Dosa, Sambar, 2 Chutneys', lunch: 'Special Thali (3 Sabzi, Dal, Rice, Sweet)', dinner: 'Light Khichdi, Kadhi, Papad, Mango Pickle' }
  ],
  winter: [
    { day: 'Monday', breakfast: 'Methi Paratha, Hot Chai, Garlic Pickle', lunch: 'Sarson Ka Saag, Makki Roti, Gur (Jaggery)', dinner: 'Dal Makhani, Mix Veg, Roti, Rice, Gajar Halwa' },
    { day: 'Tuesday', breakfast: 'Poha with Sev, Green Chutney, Hot Coffee', lunch: 'Rajma, Steamed Rice, Roti, Roasted Papad', dinner: 'Paneer Butter Masala, Dal Tadka, Naan, Rice' },
    { day: 'Wednesday', breakfast: 'Upma with Coconut Chutney, Hot Sambar', lunch: 'Chole Bhature, Onion Salad, Boondi Raita', dinner: 'Malai Kofta, Jeera Aloo, Roti, Pulao' },
    { day: 'Thursday', breakfast: 'Idli, Sambar, Filter Coffee', lunch: 'Palak Paneer, Roti, Rice, Tomato Soup', dinner: 'Bhindi Masala, Dal Fry, Roti, Hot Brownie' },
    { day: 'Friday', breakfast: 'Aloo Gobhi Paratha, White Butter, Hot Chai', lunch: 'Veg Biryani, Salan, Onion Raita', dinner: 'Shahi Paneer, Garlic Naan, Rice, Hot Jalebi' },
    { day: 'Saturday', breakfast: 'Puri Bhaji, Moong Dal Halwa', lunch: 'Matar Paneer, Roti, Rice, Salad', dinner: 'Dum Aloo, Dal Bukhara, Lachha Paratha, Rice' },
    { day: 'Sunday', breakfast: 'Masala Dosa, Sambar, Tomato Chutney', lunch: 'Special Thali (3 Sabzi, Dal, Rice, Sweet)', dinner: 'Light Khichdi, Tomato Soup, Papad, Mix Pickle' }
  ]
};

export default function App() {
  const [activeDay, setActiveDay] = useState(0);
  const [activeSeason, setActiveSeason] = useState<'summer'|'winter'>('summer');
  const [activeLang, setActiveLang] = useState('English');
  const [langOpen, setLangOpen] = useState(false);
  const [expandedBusiness, setExpandedBusiness] = useState<number | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [couponCode, setCouponCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [hostelFilter, setHostelFilter] = useState('All');
  
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [subscriptionSuccess, setSubscriptionSuccess] = useState(false);

  const handleSubscribe = () => {
    setSubscriptionSuccess(true);
    setTimeout(() => setSubscriptionSuccess(false), 4000);
  };
  
  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackSuccess(true);
    setTimeout(() => setFeedbackSuccess(false), 3000);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'STUDENT10' || couponCode.toUpperCase() === 'WELCOME50') {
       setDiscountApplied(true);
    } else {
       alert('Invalid Coupon Code');
       setDiscountApplied(false);
    }
  };

  const languages = ['English', 'हिन्दी', 'தமிழ்', 'తెలుగు', 'മലയാളം', 'ਪੰਜਾਬੀ', 'ગુજરાતી', 'मराठी', 'ଓଡ଼ିଆ'];

  return (
    <div className="w-full min-h-screen bg-[#F8F9FA] p-4 sm:p-6 lg:p-8 font-sans text-slate-800 flex flex-col gap-4 sm:gap-6 selection:bg-sky-500/20 selection:text-sky-900 mx-auto max-w-[1280px]">
      
      {/* Header Section */}
      <header className="flex justify-between items-center bg-white border border-slate-200 rounded-2xl px-6 md:px-8 py-4 shadow-sm z-50 sticky top-0 sm:top-2">
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex w-10 h-10 bg-sky-500 rounded-xl items-center justify-center">
            <ChefHat className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900"> शर्मा Ji <span className="text-sky-500">{translations[activeLang]?.title || "Tiffin" }</span></span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-semibold text-slate-600 items-center z-50">
          <div className="relative">
             <button onClick={() => setLangOpen(!langOpen)} className="flex items-center gap-1.5 hover:text-slate-900 transition-colors bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
                <Globe className="w-4 h-4 text-sky-500" /> {activeLang}
             </button>
             {langOpen && (
               <div className="absolute top-full right-0 lg:left-0 mt-2 w-32 bg-white border border-slate-200 rounded-xl shadow-lg py-2 flex flex-col z-[100]">
                 {languages.map(lang => (
                   <button key={lang} onClick={() => { setActiveLang(lang); setLangOpen(false); }} className="text-left px-4 py-1.5 text-sm hover:bg-sky-50 hover:text-sky-600 font-medium transition-colors w-full">{lang}</button>
                 ))}
               </div>
             )}
          </div>
          <a href="#menu" className="text-sky-500 transition-colors">{translations[activeLang]?.weeklyMenu || "Weekly Menu"}</a>
          <a href="#timing" className="hover:text-slate-900 transition-colors">{translations[activeLang]?.timings || "Timings"}</a>
          <a href="#payment" className="hover:text-slate-900 transition-colors">{translations[activeLang]?.payment || "Payment"}</a>
          <a href="#network" className="hover:text-slate-900 transition-colors">{translations[activeLang]?.network || "Network"}</a>
          <a href="#reviews" className="hover:text-slate-900 transition-colors">{translations[activeLang]?.reviews || "Reviews"}</a>
          <a href="#help" className="hover:text-slate-900 transition-colors">{translations[activeLang]?.help || "Help"}</a>
        </nav>
        <a href="#payment" className="bg-slate-900 text-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm whitespace-nowrap">{translations[activeLang]?.subscribe || "Subscribe"}</a>
      </header>

      {/* Main Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-auto flex-grow gap-4 sm:gap-6">
        
                {/* Subscription Plans */}
        <div id="payment" className="md:col-span-12 bg-white rounded-[2rem] p-6 lg:p-8 flex flex-col shadow-sm border border-slate-200">
           <div className="flex flex-col mb-6">
             <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">{translations[activeLang]?.subscribe || "Subscription Plans"} & All Tiffins Included</h2>
             <p className="text-slate-600 text-sm font-medium">{translations[activeLang]?.choosePlan || "Choose a monthly subscription plan that fits your diet. All partner tiffins included."}</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-6">
              {/* Standard Plan */}
              <div className="bg-slate-50 border border-slate-200 rounded-[1.5rem] p-5 lg:p-6 flex flex-col relative overflow-hidden transition-all hover:shadow-lg hover:border-slate-300">
                 <div className="mb-4">
                    <h3 className="text-xl font-bold text-slate-800">Standard Plan</h3>
                 </div>
                 <div className="my-4">
                    <span className="text-3xl font-black text-slate-900">₹4,500</span><span className="text-slate-500 font-medium">/mo</span>
                 </div>
                 <ul className="space-y-3 mb-8 text-sm font-medium text-slate-700 flex-1">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0"/> Includes Lunch & Dinner</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0"/> Unlimited Roti/Rice</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0"/> All Tiffins Included</li>
                 </ul>
                 <button onClick={handleSubscribe} className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-xl transition-transform active:scale-95 text-xs sm:text-sm uppercase tracking-wider">
                    {subscriptionSuccess ? 'Processing...' : (translations[activeLang]?.confirmSub || 'Subscribe Now')}
                 </button>
              </div>

              {/* Gym Diet Plan */}
              <div className="bg-indigo-50 border border-indigo-200 rounded-[1.5rem] p-5 lg:p-6 flex flex-col relative overflow-hidden transition-all hover:shadow-lg hover:border-indigo-300 shadow-md">
                 <div className="absolute top-4 right-4 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md">Popular</div>
                 <div className="mb-4">
                    <h3 className="text-xl font-bold text-indigo-900">Gym Diet Plan</h3>
                 </div>
                 <div className="my-4">
                    <span className="text-3xl font-black text-indigo-900">₹8,000</span><span className="text-indigo-500 font-medium">/mo</span>
                 </div>
                 <ul className="space-y-3 mb-8 text-sm font-medium text-indigo-800 flex-1">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0"/> Breakfast, Lunch & Dinner</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0"/> High Protein & Salads</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0"/> All Tiffins Included</li>
                 </ul>
                 <button onClick={handleSubscribe} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl transition-transform active:scale-95 text-xs sm:text-sm uppercase tracking-wider shadow-md">
                    {subscriptionSuccess ? 'Processing...' : (translations[activeLang]?.confirmSub || 'Subscribe Now')}
                 </button>
              </div>

              {/* Premium Thali Plan */}
              <div className="bg-sky-50 border border-sky-200 rounded-[1.5rem] p-5 lg:p-6 flex flex-col relative overflow-hidden transition-all hover:shadow-lg hover:border-sky-300">
                 <div className="mb-4">
                    <h3 className="text-xl font-bold text-sky-900">Premium Thali</h3>
                 </div>
                 <div className="my-4">
                    <span className="text-3xl font-black text-sky-900">₹6,000</span><span className="text-sky-500 font-medium">/mo</span>
                 </div>
                 <ul className="space-y-3 mb-8 text-sm font-medium text-sky-800 flex-1">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0"/> Special Thali with Sweet</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0"/> Filtered Mineral Water</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0"/> All Tiffins Included</li>
                 </ul>
                 <button onClick={handleSubscribe} className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-4 rounded-xl transition-transform active:scale-95 text-xs sm:text-sm uppercase tracking-wider shadow-sm">
                    {subscriptionSuccess ? 'Processing...' : (translations[activeLang]?.confirmSub || 'Subscribe Now')}
                 </button>
              </div>
           </div>
           
           {subscriptionSuccess && (
             <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 w-full mt-2 mb-4 animate-[pulse_2s_ease-in-out_infinite]">
               <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
               Payment link sent to your UPI app. Please approve to confirm subscription.
             </div>
           )}

           {/* Coupon & Payment Info */}
           <div className="w-full mt-2 bg-slate-50 p-4 border border-slate-200 rounded-[1.5rem] self-center flex flex-col md:flex-row gap-6 items-center justify-between">
              <div className="flex-1 w-full max-w-sm">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">{translations[activeLang]?.haveACoupon || "Have a Coupon?"}</label>
                  {!discountApplied ? (
                    <div className="flex gap-2 relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Tag className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                      <input type="text" value={couponCode} onChange={e=>setCouponCode(e.target.value)} placeholder={translations[activeLang]?.useCoupon || "Use 'STUDENT10'"} className="w-full bg-white border border-slate-200 text-slate-800 text-xs pl-8 pr-3 py-2.5 rounded-xl outline-none uppercase placeholder:normal-case placeholder:text-slate-400 focus:border-indigo-500" />
                      <button onClick={handleApplyCoupon} className="bg-slate-900 text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-slate-800 transition active:scale-95 shrink-0">{translations[activeLang]?.apply || "Apply"}</button>
                    </div>
                  ) : (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-2.5 rounded-xl text-xs font-bold flex justify-between items-center">
                      <span className="flex items-center gap-1.5"><Tag className="w-3.5 h-3.5" /> '{couponCode.toUpperCase()}' Applied!</span>
                      <button onClick={() => setDiscountApplied(false)} className="text-emerald-500 hover:text-emerald-800 transition-colors">✕</button>
                    </div>
                  )}
                  {discountApplied && <p className="text-[10px] text-emerald-600 font-medium mt-1.5 bg-white border border-emerald-100 rounded-lg px-2 py-1 shadow-sm inline-block">{translations[activeLang]?.flatDiscount || "Flat 10% Discount applied automatically to your plans!"}</p>}
              </div>

              <div className="flex flex-col items-center justify-center gap-2 md:pr-4 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-slate-200 md:pl-6 w-full md:w-auto">
                 <div className="text-[10px] sm:text-[12px] font-bold bg-slate-200/50 text-slate-700 px-4 py-2 rounded-xl uppercase tracking-widest text-center">{translations[activeLang]?.securePayments || "Secure Payments via UPI"}</div>
                 <div className="flex items-center gap-1 mt-1 justify-center">
                     <span className="text-xl font-extrabold text-[#1A73E8] tracking-tight">G</span>
                     <span className="text-xl font-bold text-slate-600 tracking-tight">Pay</span>
                     <span className="text-slate-300 mx-1">|</span>
                     <span className="text-xs font-bold text-slate-500">PhonePe</span>
                 </div>
              </div>
           </div>
        </div>
        
        
        {/* Hero / Featured Section */}
        <div className="md:col-span-12 lg:col-span-7 bg-sky-500 rounded-[2rem] p-8 md:p-10 text-white relative overflow-hidden flex flex-col justify-end min-h-[360px] shadow-sm">
          <div className="absolute top-8 left-8 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest text-white shadow-sm border border-white/10">
            {translations[activeLang]?.topRatedToday || "Top Rated Today"}
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-[1.1] mb-4 drop-shadow-sm mt-16 sm:mt-12">
            Sharma Ji <br/>Dhaba
          </h1>
          <p className="text-sky-100 text-base md:text-lg max-w-md mb-6 leading-relaxed font-medium">
            {translations[activeLang]?.heroDesc || "Famous for parathas and lassi. Budget friendly highway dhaba experience delivered to your doorstep."}
          </p>
          <div className="flex flex-wrap gap-3 mt-auto">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-xl border border-white/10">
              <span className="text-xl font-bold">{mainBusiness.rating}</span>
              <span className="ml-2 text-xs text-sky-100 uppercase tracking-widest">{translations[activeLang]?.rating || "Rating"}</span>
            </div>
            <div className="flex items-center bg-emerald-500/20 backdrop-blur px-3 py-2 rounded-xl border border-emerald-500/30">
              <span className="text-[11px] font-bold text-emerald-100 uppercase tracking-wider">Student: ₹12k-20k/Yr</span>
            </div>
            <div className="flex items-center bg-indigo-500/20 backdrop-blur px-3 py-2 rounded-xl border border-indigo-500/30">
              <span className="text-[11px] font-bold text-indigo-100 uppercase tracking-wider">High Diet (Gym): ₹20k-40k/Yr</span>
            </div>
            <div className="flex items-center bg-pink-500/30 backdrop-blur px-3 py-2 rounded-xl border border-pink-500/40">
              <span className="text-[11px] font-bold text-pink-50 uppercase tracking-wider">{translations[activeLang]?.[(mainBusiness as any).hostelType === "Boys & Girls Hostels" ? "boysAndGirlsHostels" : ((mainBusiness as any).hostelType === "Boys Hostel Only" ? "boysHostelOnly" : "girlsHostelOnly")] || (mainBusiness as any).hostelType}</span>
            </div>
          </div>
          <div className="mt-5 bg-black/20 backdrop-blur border border-white/10 p-3 lg:p-4 rounded-xl flex items-start sm:items-center gap-3">
             <Bike className="w-6 h-6 text-sky-400 shrink-0" />
             <p className="text-xs text-sky-50 font-medium leading-relaxed">
               {translations[activeLang]?.deliveryAvailable || "Delivery available in"} <span className="font-bold text-white uppercase tracking-wider">{translations[activeLang]?.campusHostels || "Campus Hostels"}</span> &amp; <span className="font-bold text-white uppercase tracking-wider">{translations[activeLang]?.outsidePGs || "Outside PGs"}</span>.<br className="hidden sm:block" />
               <span className="text-white font-bold bg-white/20 px-1.5 py-0.5 rounded mr-1">{translations[activeLang]?.deliveryCharge || "Delivery Charge"}: ₹20 per meal</span> (Added to standard fees)
             </p>
          </div>
        </div>

        {/* Secondary Categories (Timings) */}
        <div className="md:col-span-6 lg:col-span-5 bg-emerald-100 border border-emerald-200 rounded-[2rem] p-6 lg:p-8 flex flex-col justify-between shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-emerald-900 mb-1">{translations[activeLang]?.morningBreakfast || "Morning Breakfast"}</h2>
              <div className="flex items-center gap-3 mt-1.5">
                <p className="text-emerald-700 text-sm font-semibold uppercase tracking-wider">8 AM - 10 AM</p>
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-200/60 px-2 py-1 rounded-md uppercase tracking-wider border border-emerald-300/50 mt-0.5">Budget: ₹50/meal</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm shrink-0">
               <Coffee className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
          <div className="text-sm text-emerald-800 bg-white/50 p-4 rounded-xl border border-emerald-200/50 font-medium">
            Kickstart your day with hot, freshly prepared morning meals, cooked with pure desi ghee.
          </div>
        </div>

        {/* Quick Stats / Lunch Component  */}
        <div className="md:col-span-6 lg:col-span-4 bg-white border border-slate-200 rounded-[2rem] p-6 lg:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-sky-100 rounded-bl-full -mr-6 -mt-6 opacity-30 transition-colors" />
          <div className="flex justify-between items-start mb-6 relative z-10">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-1">{translations[activeLang]?.afternoonLunch || "Afternoon Lunch"}</h2>
              <div className="flex items-center gap-3 mt-1.5">
                <p className="text-sky-600 text-sm font-semibold uppercase tracking-wider">12:30 PM - 2:30 PM</p>
                <span className="text-[10px] font-bold text-sky-800 bg-sky-50 px-2 py-1 rounded-md uppercase tracking-wider border border-sky-200 mt-0.5">Budget: ₹80/meal</span>
              </div>
            </div>
             <div className="w-12 h-12 bg-sky-50 text-sky-500 rounded-2xl flex items-center justify-center shadow-sm shrink-0">
               <Sun className="w-6 h-6" />
            </div>
          </div>
          <div className="text-sm text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100 relative z-10 font-medium">
            Wholesome thalis delivered straight to your office or home in insulated boxes.
          </div>
        </div>

        {/* Dinner - Professional Slate Bento */}
        <div id="timing" className="md:col-span-12 lg:col-span-4 bg-slate-800 rounded-[2rem] p-6 lg:p-8 text-white flex flex-col justify-between shadow-sm border border-slate-700">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">{translations[activeLang]?.lightDinner || "Light Dinner"}</h2>
              <div className="flex items-center gap-3 mt-1.5">
                <p className="text-slate-300 text-sm font-semibold uppercase tracking-wider">8 PM - 10 PM</p>
                <span className="text-[10px] font-bold text-slate-100 bg-slate-700 px-2 py-1 rounded-md uppercase tracking-wider border border-slate-600 mt-0.5 shadow-sm">Budget: ₹80/meal</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-slate-700/50 rounded-2xl flex items-center justify-center shrink-0 border border-slate-600 shadow-inner">
               <Moon className="w-6 h-6 text-slate-200" />
            </div>
          </div>
          <div className="text-sm text-slate-300 bg-black/20 p-4 rounded-xl border border-slate-700/50 font-medium">
             Nutritious, satisfying dinners for a good night's sleep. Prepared with minimal oil.
          </div>
        </div>
        
        {/* Menu Section */}
        <div id="menu" className="md:col-span-12 bg-white border border-slate-200 rounded-[2rem] p-6 sm:p-8 flex flex-col shadow-sm">
           <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">
             <div className="flex flex-col sm:flex-row sm:items-center gap-4">
               <h3 className="text-2xl font-bold text-slate-900 leading-tight">Weekly <br className="hidden md:block" />Menu</h3>
               <div className="flex bg-slate-100 p-1 rounded-xl">
                 <button onClick={() => setActiveSeason('summer')} className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${activeSeason === 'summer' ? 'bg-white text-sky-500 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><Sun className="w-4 h-4"/> Summer</button>
                 <button onClick={() => setActiveSeason('winter')} className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${activeSeason === 'winter' ? 'bg-white text-blue-500 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><Moon className="w-4 h-4"/> Winter</button>
               </div>
             </div>
             <div className="flex overflow-x-auto gap-2 pb-2 md:pb-0 hide-scrollbar w-full md:w-auto">
               {seasonalMenus[activeSeason].map((day, idx) => (
                 <button
                   key={day.day}
                   onClick={() => setActiveDay(idx)}
                   className={`flex-shrink-0 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                     activeDay === idx 
                       ? 'bg-slate-900 text-white shadow-md' 
                       : 'bg-slate-50 text-slate-600 border border-slate-200 hover:border-slate-300'
                   }`}
                 >
                   {day.day}
                 </button>
               ))}
             </div>
           </div>

           <div className="flex-grow bg-slate-50 border border-slate-100 rounded-2xl p-4 sm:p-6 min-h-[140px] relative">
             <AnimatePresence mode="wait">
               <motion.div
                 key={`${activeSeason}-${activeDay}`}
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 transition={{ duration: 0.15 }}
                 className="grid grid-cols-1 sm:grid-cols-3 gap-6"
               >
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                     <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-2 flex items-center gap-1.5"><Coffee className="w-3 h-3"/> Breakfast</div>
                     <p className="text-slate-800 font-medium text-sm leading-snug">{seasonalMenus[activeSeason][activeDay].breakfast}</p>
                  </div>
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                     <div className="text-[10px] font-bold text-sky-600 uppercase tracking-widest mb-2 flex items-center gap-1.5"><Sun className="w-3 h-3"/> Lunch</div>
                     <p className="text-slate-800 font-medium text-sm leading-snug">{seasonalMenus[activeSeason][activeDay].lunch}</p>
                  </div>
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                     <div className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-2 flex items-center gap-1.5"><Moon className="w-3 h-3"/> Dinner</div>
                     <p className="text-slate-800 font-medium text-sm leading-snug">{seasonalMenus[activeSeason][activeDay].dinner}</p>
                  </div>
               </motion.div>
             </AnimatePresence>
           </div>
        </div>

        {/* --- Help & Support Section --- */}
        <div id="help" className="md:col-span-12 mt-4 lg:mt-8 flex items-center justify-between">
           <div>
             <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">{translations[activeLang]?.helpSupport || "Help & Support"}</h2>
             <p className="text-slate-600 text-sm font-medium">FAQs, Feedback, Rules, and Contact Information.</p>
           </div>
        </div>

        {/* FAQs */}
        <div className="md:col-span-12 lg:col-span-7 bg-white border border-slate-200 rounded-[2rem] p-6 lg:p-8 shadow-sm">
           <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2"><HelpCircle className="w-5 h-5 text-sky-500" /> {translations[activeLang]?.foodRelatedFaqs || "Food Related FAQs"}</h3>
           <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <p className="text-sm font-bold text-slate-900 mb-1">{translations[activeLang]?.helpQ1 || "Q1: Aaj ka menu kaise dekhein?"}</p>
                <p className="text-sm text-slate-600 font-medium">{translations[activeLang]?.helpA1 || "A: Home page par “Weekly Menu” section me daily update milta hai."}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <p className="text-sm font-bold text-slate-900 mb-1">{translations[activeLang]?.helpQ2 || "Q2: Khana pasand nahi aaya toh kya karein?"}</p>
                <p className="text-sm text-slate-600 font-medium">{translations[activeLang]?.helpA2 || "A: Aap feedback form fill kar sakte hain ya mess manager ko inform karein."}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <p className="text-sm font-bold text-slate-900 mb-1">{translations[activeLang]?.helpQ3 || "Q3: Special diet (veg/jain/high protein) available hai?"}</p>
                <p className="text-sm text-slate-600 font-medium">A: Limited options available hain. Request ke liye help section me special request dekhein.</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <p className="text-sm font-bold text-slate-900 mb-1">Q4: Mess timing kya hai?</p>
                <p className="text-sm text-slate-600 font-medium">A: Breakfast: 8–10 AM | Lunch: 12:30–2:30 PM | Dinner: 8–10 PM</p>
              </div>
               <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <p className="text-sm font-bold text-slate-900 mb-1">Q5: Extra food ya parcel milta hai?</p>
                <p className="text-sm text-slate-600 font-medium">A: Haan, extra charges ke saath available hai (contact mess staff).</p>
              </div>
           </div>
        </div>

        {/* Contact & Special Requests */}
        <div className="md:col-span-12 lg:col-span-5 flex flex-col gap-4 sm:gap-6">
          <div className="bg-sky-100 border border-sky-200 rounded-[2rem] p-6 lg:p-8 flex flex-col shadow-sm flex-1">
             <h3 className="text-xl font-bold text-sky-900 mb-4 flex items-center gap-2"><Phone className="w-5 h-5 text-sky-600" /> Mess Contact Info</h3>
             <div className="text-sm text-sky-800 space-y-2 font-medium bg-white/50 p-4 rounded-xl border border-sky-200/50 mb-4">
                <p><strong>Mess Manager:</strong> Mr. Sharma</p>
                <p><strong>Phone:</strong> +91 9876543210</p>
                <p><strong>Timing:</strong> 9 AM – 5 PM</p>
             </div>
             
             <div className="bg-red-50 p-4 rounded-xl border border-red-100 mt-auto">
               <h4 className="text-sm font-bold text-red-900 flex items-center gap-1 mb-1"><AlertTriangle className="w-4 h-4"/> Emergency Food Issue</h4>
               <p className="text-xs text-red-700 font-medium">Call immediately on the above number for any urgent concerns.</p>
             </div>
          </div>

          <div className="bg-sky-100 border border-sky-200 rounded-[2rem] p-6 lg:p-8 flex flex-col shadow-sm">
             <h3 className="text-xl font-bold text-sky-900 mb-4 flex items-center gap-2"><Sparkles className="w-5 h-5 text-sky-600" /> Special Requests</h3>
             <ul className="text-sm text-sky-800 font-medium space-y-4">
               <li className="flex items-start gap-3 bg-white/50 p-3 rounded-xl border border-sky-200/50">
                 <span className="text-xl mt-0.5">🎂</span>
                 <div className="flex flex-col">
                   <span className="font-bold text-sky-900">Birthday Special</span>
                   <span className="text-xs text-sky-700 mt-1">Order Custom Cakes, Pastries & Premium Party Food for celebrations.</span>
                 </div>
               </li>
               <li className="flex items-start gap-3 bg-white/50 p-3 rounded-xl border border-sky-200/50">
                 <span className="text-xl mt-0.5">🍽️</span>
                 <div className="flex flex-col">
                   <span className="font-bold text-sky-900">Extra Food Request</span>
                   <span className="text-xs text-sky-700 mt-1">Request extra roti, rice or specific side dishes for your meal.</span>
                 </div>
               </li>
               <li className="flex items-start gap-3 bg-white/50 p-3 rounded-xl border border-sky-200/50">
                 <span className="text-xl mt-0.5">💪</span>
                 <div className="flex flex-col">
                   <span className="font-bold text-sky-900">Gym / Diet Food</span>
                   <span className="text-xs text-sky-700 mt-1">High-protein meals, boiled veggies, and low-oil options available.</span>
                 </div>
               </li>
             </ul>
          </div>
        </div>

        {/* Feedback Form */}
        <div className="md:col-span-12 lg:col-span-7 bg-slate-900 border border-slate-800 rounded-[2rem] p-6 lg:p-8 shadow-sm text-white">
           <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><MessageSquareWarning className="w-5 h-5 text-sky-400" /> Student Complaint & Feedback</h3>
           <p className="text-sm text-slate-400 mb-6 font-medium">Directly register complaints regarding mess, delay, or delivery to your Hostels and PGs.</p>
           
           <form className="space-y-4" onSubmit={handleFeedbackSubmit}>
              {feedbackSuccess && (
                <div className="bg-emerald-500/20 border border-emerald-500/50 text-emerald-100 px-4 py-3 rounded-xl text-sm font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Your feedback has been submitted successfully.
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Student Name</label>
                  <input type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Email Address</label>
                  <input type="email" placeholder="student@gmail.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition-colors" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Phone Number</label>
                  <input type="tel" placeholder="+91 1234567890" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">City Name</label>
                  <input type="text" placeholder="Your City" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition-colors" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Mess Name</label>
                  <select defaultValue="" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition-colors appearance-none text-white">
                    <option value="" disabled className="text-slate-900">Select Mess</option>
                    {businesses.map(b => <option key={b.id} className="text-slate-900" value={b.name}>{b.name} ({b.city})</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Hostel / PG Details</label>
                  <input type="text" placeholder="E.g., Ganga / 204 or XYZ PG" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition-colors" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Delivery Location</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition-colors appearance-none text-white">
                    <option className="text-slate-900">Campus Hostel</option>
                    <option className="text-slate-900">Outside PG</option>
                  </select>
                </div>
                <div>
                   <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Issue Type</label>
                   <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition-colors appearance-none text-white">
                    <option className="text-slate-900">Late Delivery (Hostel/PG)</option>
                    <option className="text-slate-900">Food Quality / Taste</option>
                    <option className="text-slate-900">Quantity / Missing Items</option>
                    <option className="text-slate-900">Diet/Gym Meal Incorrect</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Message</label>
                <textarea placeholder="Describe your issue..." rows={3} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition-colors resize-none"></textarea>
              </div>
              <button className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-colors w-full sm:w-auto">
                Submit Feedback
              </button>
           </form>
        </div>

        {/* Rules & Guidelines */}
        <div className="md:col-span-12 lg:col-span-5 bg-emerald-100 border border-emerald-200 rounded-[2rem] p-6 lg:p-8 shadow-sm">
           <h3 className="text-xl font-bold text-emerald-900 mb-6 flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-emerald-600" /> Rules & Guidelines</h3>
           <div className="space-y-4">
              <div className="flex items-start gap-3 bg-white/50 p-3 rounded-xl border border-emerald-200/50">
                 <span className="text-xl">❌</span>
                 <p className="text-sm text-emerald-800 font-bold mt-0.5">Food waste na karein</p>
              </div>
              <div className="flex items-start gap-3 bg-white/50 p-3 rounded-xl border border-emerald-200/50">
                 <span className="text-xl">⏰</span>
                 <p className="text-sm text-emerald-800 font-bold mt-0.5">Mess timing follow karein</p>
              </div>
              <div className="flex items-start gap-3 bg-white/50 p-3 rounded-xl border border-emerald-200/50">
                 <span className="text-xl">🙏</span>
                 <p className="text-sm text-emerald-800 font-bold mt-0.5">Complaint respectfully karein</p>
              </div>
              <div className="flex items-start gap-3 bg-white/50 p-3 rounded-xl border border-emerald-200/50">
                 <span className="text-xl">🍽️</span>
                 <p className="text-sm text-emerald-800 font-bold mt-0.5">Plate return karna zaroori hai</p>
              </div>
           </div>
        </div>

        <div className="md:col-span-12 bg-sky-100 border border-sky-200 rounded-[2rem] p-6 lg:p-8 flex flex-col shadow-sm mt-4 lg:mt-8 gap-4">
           <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start text-center sm:text-left gap-4">
             <div>
               <h2 id="network" className="text-2xl font-bold text-sky-900 mb-1">State-wise Tiffin Services</h2>
               <p className="text-sky-800 text-sm font-medium">Explore premium mess options from different Indian states offering specialized daily schedules.</p>
             </div>
             <div className="hidden sm:flex -space-x-3">
               {businesses.slice(1, 5).map((bus, i) => (
                 <img key={i} src={bus.image} className="w-12 h-12 rounded-full border-2 border-sky-100 object-cover shadow-sm bg-white" alt="" />
               ))}
             </div>
           </div>

           {/* Filters */}
           <div className="flex justify-center sm:justify-start mt-2">
              <div className="bg-white/50 backdrop-blur-sm p-1 rounded-xl border border-sky-200 inline-flex w-full sm:w-auto">
                {['All', 'Boys', 'Girls'].map((f) => (
                  <button key={f} onClick={() => setHostelFilter(f)} className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm font-bold transition-colors ${hostelFilter === f ? 'bg-sky-500 text-white shadow-sm' : 'text-sky-900 hover:bg-white/50'}`}>
                    {f === "All" ? (translations[activeLang]?.allHostels || "All Hostels") : (f === "Boys" ? (translations[activeLang]?.boysHostels || "Boys Hostels") : (translations[activeLang]?.girlsHostels || "Girls Hostels"))}
                  </button>
                ))}
              </div>
           </div>
        </div>

        {/* Local Business Network Cards */}
        {businesses.slice(1).filter(bus => hostelFilter === 'All' || (bus as any).hostelType.includes(hostelFilter)).map((bus, idx) => (
          <div key={bus.id} className="col-span-1 md:col-span-6 lg:col-span-4 bg-white border border-slate-200 rounded-[2rem] p-6 flex flex-col justify-between shadow-sm hover:border-slate-300 transition-colors">
             <div className="flex items-center gap-4 mb-4">
               <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shrink-0 overflow-hidden">
                  <img src={bus.image} alt={bus.name} className="w-full h-full object-cover" />
               </div>
               <div>
                 <h3 className="font-bold text-slate-900 line-clamp-1">{bus.name}</h3>
                 <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{bus.category}</p>
               </div>
             </div>
             
             <p className="text-xs text-slate-600 italic font-medium leading-relaxed mb-4">"{bus.description}"</p>
             
             <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 mb-4 space-y-2">
                <div className="flex justify-between items-center text-[11px] font-bold">
                   <span className="text-slate-500 uppercase tracking-wider">Schedule</span>
                   <span className="text-slate-900 bg-white px-2 py-0.5 rounded shadow-sm border border-slate-200">{bus.schedule}</span>
                </div>
                <div className="flex justify-between items-center text-[11px] font-bold">
                   <span className="text-slate-500 uppercase tracking-wider">Payment</span>
                   <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded shadow-sm border border-emerald-100">{bus.payment}</span>
                </div>
                <div className="flex justify-between items-center text-[11px] font-bold">
                   <span className="text-slate-500 uppercase tracking-wider">Help</span>
                   <a href="#help" className="text-sky-600 bg-sky-50 hover:bg-sky-100 px-2 py-0.5 rounded shadow-sm border border-sky-100 transition-colors uppercase tracking-wider flex items-center gap-1"><HelpCircle className="w-3 h-3" /> Contact Support</a>
                </div>
                <div className="flex justify-between items-center text-[11px] font-bold border-t border-slate-200/60 pt-2 mt-1">
                   <span className="text-slate-500 uppercase tracking-wider">Delivery</span>
                   <span className="text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded shadow-sm border border-indigo-100">{translations[activeLang]?.[(bus as any).hostelType === "Boys & Girls Hostels" ? "boysAndGirlsHostels" : ((bus as any).hostelType === "Boys Hostel Only" ? "boysHostelOnly" : "girlsHostelOnly")] || (bus as any).hostelType}</span>
                </div>
             </div>

             <AnimatePresence>
               {expandedBusiness === bus.id && (bus as any).dailyMenu && (
                 <motion.div 
                   initial={{ height: 0, opacity: 0 }}
                   animate={{ height: "auto", opacity: 1 }}
                   exit={{ height: 0, opacity: 0 }}
                   className="overflow-hidden"
                 >
                   <div className="bg-sky-50 border border-sky-100 rounded-xl p-4 mb-4 space-y-3">
                     <div className="flex justify-between items-center border-b border-sky-200 pb-2 mb-2">
                       <h4 className="text-[11px] font-bold text-sky-800 uppercase tracking-wider">Schedule & Pricing</h4>
                       <span className="text-[9px] font-bold text-sky-700 uppercase tracking-widest bg-sky-200/60 px-2 py-0.5 rounded-full">{new Date().toLocaleDateString('en-US', { weekday: 'long' })}'s Menu</span>
                     </div>
                     
                     <div>
                       <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex justify-between">
                         <span>Breakfast</span> 
                         <span className="text-emerald-700">
                            {discountApplied ? (
                              <><span className="line-through text-slate-400 mr-1 opacity-70">{(bus as any).dailyMenu.breakfast.price}</span> <span>₹{Math.floor(parseInt((bus as any).dailyMenu.breakfast.price.replace('₹','')) * 0.9)}</span></>
                            ) : (
                              (bus as any).dailyMenu.breakfast.price
                            )}
                         </span>
                       </div>
                       <p className="text-xs text-slate-700 font-medium leading-snug">{(bus as any).dailyMenu.breakfast.items}</p>
                     </div>
                     <div>
                       <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex justify-between">
                         <span>Lunch</span> 
                         <span className="text-emerald-700">
                             {discountApplied ? (
                              <><span className="line-through text-slate-400 mr-1 opacity-70">{(bus as any).dailyMenu.lunch.price}</span> <span>₹{Math.floor(parseInt((bus as any).dailyMenu.lunch.price.replace('₹','')) * 0.9)}</span></>
                            ) : (
                              (bus as any).dailyMenu.lunch.price
                            )}
                         </span>
                       </div>
                       <p className="text-xs text-slate-700 font-medium leading-snug">{(bus as any).dailyMenu.lunch.items}</p>
                     </div>
                     <div>
                       <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex justify-between">
                         <span>Dinner</span> 
                         <span className="text-emerald-700">
                            {discountApplied ? (
                              <><span className="line-through text-slate-400 mr-1 opacity-70">{(bus as any).dailyMenu.dinner.price}</span> <span>₹{Math.floor(parseInt((bus as any).dailyMenu.dinner.price.replace('₹','')) * 0.9)}</span></>
                            ) : (
                              (bus as any).dailyMenu.dinner.price
                            )}
                         </span>
                       </div>
                       <p className="text-xs text-slate-700 font-medium leading-snug">{(bus as any).dailyMenu.dinner.items}</p>
                     </div>
                     {!discountApplied && (
                       <div className="mt-2 pt-2 border-t border-sky-200">
                         <div className="flex items-center gap-1.5 text-[10px] font-bold text-sky-600 uppercase tracking-wider">
                           <Tag className="w-3 h-3" /> Apply STUDENT10 at top checkout for 10% Off
                         </div>
                       </div>
                     )}
                   </div>
                 </motion.div>
               )}
             </AnimatePresence>

             {(bus as any).dailyMenu && (
               <button 
                 onClick={() => setExpandedBusiness(expandedBusiness === bus.id ? null : bus.id)}
                 className={`w-full mb-4 py-2 rounded-xl text-xs font-bold transition-colors ${expandedBusiness === bus.id ? 'bg-slate-200 text-slate-700 hover:bg-slate-300' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
               >
                 {expandedBusiness === bus.id ? '- Close Details' : '+ View Daily Menu & Prices'}
               </button>
             )}

             <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-t border-slate-100 pt-4 flex justify-between items-center mt-auto">
               <span>{bus.city}</span>
               <span className="flex items-center gap-1"><Star className="w-3 h-3 text-sky-400 fill-sky-400" /> {bus.rating}</span>
             </div>
          </div>
        ))}
        
      </div>

        {/* --- Student Reviews Section --- */}
        <div id="reviews" className="md:col-span-12 mt-4 lg:mt-8 flex items-center justify-between mx-4 sm:mx-0">
           <div>
             <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">Student Reviews</h2>
             <p className="text-slate-600 text-sm font-medium">{translations[activeLang]?.readWhatStudents || "Read what our students are saying and share your own experience."}</p>
           </div>
        </div>

        {/* Submit Review Form */}
        <div className="md:col-span-12 lg:col-span-5 bg-white border border-slate-200 rounded-[2rem] p-6 lg:p-8 shadow-sm">
           <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2"><Star className="w-5 h-5 text-sky-500 fill-sky-500" /> Write a Review</h3>
           
           <form className="space-y-4" onSubmit={handleReviewSubmit}>
              {reviewSuccess && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl text-sm font-bold flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Your review has been submitted successfully!
                </div>
              )}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Student Name</label>
                <input type="text" placeholder="Your Name" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition-colors" required />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Hostel / PG Name</label>
                <input type="text" placeholder="E.g., Ganga / 204 or XYZ PG" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition-colors" required />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Mess Name</label>
                  <select defaultValue="" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition-colors appearance-none" required>
                    <option value="" disabled>Select Mess</option>
                    {businesses.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">State Food Type</label>
                  <select defaultValue="" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition-colors appearance-none" required>
                    <option value="" disabled>Select Food Type</option>
                    {Array.from(new Set(businesses.map(b => b.category))).map(cat => <option key={cat as string} value={cat as string}>{cat as string}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Rating</label>
                <div className="flex gap-1 mt-2 mb-2">
                   {[1,2,3,4,5].map(star => (
                     <button type="button" key={star} onClick={() => setReviewRating(star)} className="focus:outline-none hover:scale-110 active:scale-95 transition-transform">
                       <Star className={`w-8 h-8 ${reviewRating >= star ? 'text-sky-400 fill-sky-400' : 'text-slate-200 fill-slate-200'} transition-colors`} />
                     </button>
                   ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Your Review</label>
                <textarea placeholder="How was the food? Share your experience..." rows={3} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-500 transition-colors resize-none" required></textarea>
              </div>
              <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-colors w-full">
                Submit Review
              </button>
           </form>
        </div>

        {/* Display Reviews */}
        <div className="md:col-span-12 lg:col-span-7 bg-sky-50 border border-sky-100 rounded-[2rem] p-6 lg:p-8 shadow-sm overflow-hidden flex flex-col">
           <h3 className="text-xl font-bold text-sky-900 mb-6 flex items-center gap-2">Recent Reviews</h3>
           <div className="space-y-4 overflow-y-auto flex-1 max-h-[400px] pr-2 custom-scrollbar">
              <div className="bg-white p-5 rounded-xl border border-sky-200/60 shadow-sm leading-snug hover:shadow-md transition-shadow">
                 <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-bold text-slate-900 text-[15px]">Rohan Gupta</h4>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-0.5">Ganga Boys Hostel</p>
                    </div>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 text-sky-400 fill-sky-400" />)}
                    </div>
                 </div>
                 <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100 uppercase tracking-wider">Sharma Ji Dhaba</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100 uppercase tracking-wider">Restaurant</span>
                 </div>
                 <p className="text-sm text-slate-700 font-medium italic">"Food is amazing! Real ghar jaisa swaad. Delivery is mostly on time and they really listen to special requests."</p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-sky-200/60 shadow-sm leading-snug hover:shadow-md transition-shadow">
                 <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-bold text-slate-900 text-[15px]">Priya Verma</h4>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-0.5">XYZ Girls PG</p>
                    </div>
                    <div className="flex gap-0.5">
                      {[1,2,3,4].map(i => <Star key={i} className="w-3.5 h-3.5 text-sky-400 fill-sky-400" />)}
                      <Star className="w-3.5 h-3.5 text-slate-200 fill-slate-200" />
                    </div>
                 </div>
                 <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100 uppercase tracking-wider">Rajwadi Tiffin Services</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100 uppercase tracking-wider">Rajasthani Food</span>
                 </div>
                 <p className="text-sm text-slate-700 font-medium italic">"Daal Baati is delicious. Great value for the monthly package. The only issue is late dinner delivery sometimes."</p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-sky-200/60 shadow-sm leading-snug hover:shadow-md transition-shadow">
                 <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-bold text-slate-900 text-[15px]">Amit Kumar</h4>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-0.5">Kaveri Boys PG</p>
                    </div>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 text-sky-400 fill-sky-400" />)}
                    </div>
                 </div>
                 <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100 uppercase tracking-wider">Maharashtrian Mejwani</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100 uppercase tracking-wider">Maharashtrian</span>
                 </div>
                 <p className="text-sm text-slate-700 font-medium italic">"Love the Puran Poli during festivals. Misal is perfectly spiced. Highly recommended for students!"</p>
              </div>
           </div>
        </div>

      {/* Footer / Status Bar */}
      <footer className="mt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-widest px-4 gap-4 py-8 border-t border-slate-200">
        <div className="flex gap-4 sm:gap-6">
          <span className="flex items-center gap-2"><ChefHat className="w-4 h-4" /> Sharma Ji Tiffin</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
        <div className="flex gap-4 sm:gap-6">
          <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
          <span>Support: {mainBusiness.phone}</span>
        </div>
      </footer>
    </div>
  );
}
