const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const hindiExtra = `    boysAndGirlsHostels: "लड़कों और लड़कियों के हॉस्टल",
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
    choosePlan: "वह मासिक सदस्यता प्लान चुनें जो आपके आहार के अनुकूल हो।",`;

const englishExtra = `    boysAndGirlsHostels: "Boys & Girls Hostels",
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
    choosePlan: "Choose a monthly subscription plan that fits your diet.",`;

code = code.replace(/readWhatStudents: "Read what our students are saying and share your own experience."/, 'readWhatStudents: "Read what our students are saying and share your own experience.",\n' + englishExtra);
code = code.replace(/readWhatStudents: "पढ़ें कि हमारे छात्र क्या कह रहे हैं और अपना अनुभव साझा करें।"/, 'readWhatStudents: "पढ़ें कि हमारे छात्र क्या कह रहे हैं और अपना अनुभव साझा करें।",\n' + hindiExtra);

fs.writeFileSync('src/App.tsx', code);
