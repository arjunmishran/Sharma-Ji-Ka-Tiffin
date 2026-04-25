const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const t2 = {
  English: {
    topRatedToday: "Top Rated Today",
    foodRelatedFaqs: "Food Related FAQs",
    haveACoupon: "Have a Coupon?",
    useCoupon: "Use 'STUDENT10'",
    apply: "Apply",
    flatDiscount: "Flat 10% Discount applied automatically to your plans!",
    weOfferDiet: "We offer special diets! Switch plan below.",
    choosePlan: "Choose a monthly subscription plan that fits your diet."
  },
  हिन्दी: {
    topRatedToday: "आज की शीर्ष रेटिंग",
    foodRelatedFaqs: "भोजन से जुड़े अक्सर पूछे जाने वाले प्रश्न",
    haveACoupon: "क्या कोई कूपन है?",
    useCoupon: "उपयोग करें 'STUDENT10'",
    apply: "लागू करें",
    flatDiscount: "आपके प्लान पर 10% की छूट स्वतः लागू हो गई है!",
    weOfferDiet: "हम विशेष आहार प्रदान करते हैं! नीचे प्लान बदलें।",
    choosePlan: "वह मासिक सदस्यता प्लान चुनें जो आपके आहार के अनुकूल हो।"
  }
};

const mergeRegex = /(const translations: any = \{.*?\n)(.*?)(};)/s;
const match = code.match(mergeRegex);
if(match) {
    let tCode = match[2];
    for (const [lang, trans] of Object.entries(t2)) {
       let langMatch = new RegExp(`${lang}: \\{(.*?)\\}`);
       let f = tCode.match(langMatch);
       if (f) {
           let inner = f[1];
           for (const [k,v] of Object.entries(trans)) {
               inner += `, ${k}: "${v}"`;
           }
           tCode = tCode.replace(langMatch, `${lang}: {${inner}}`);
       }
    }
    code = code.replace(mergeRegex, `$1${tCode}$3`);
}

code = code.replace(/Top Rated Today/g, '{translations[activeLang]?.topRatedToday || "Top Rated Today"}');
code = code.replace(/Food Related FAQs/g, '{translations[activeLang]?.foodRelatedFaqs || "Food Related FAQs"}');
code = code.replace(/Have a Coupon\?/g, '{translations[activeLang]?.haveACoupon || "Have a Coupon?"}');
code = code.replace(/Use 'STUDENT10'/g, "{translations[activeLang]?.useCoupon || \"Use 'STUDENT10'\"}");
code = code.replace(/>Apply<\/button>/g, '>{translations[activeLang]?.apply || "Apply"}</button>');
code = code.replace(/Flat 10% Discount applied automatically to your plans!/g, '{translations[activeLang]?.flatDiscount || "Flat 10% Discount applied automatically to your plans!"}');
code = code.replace(/We offer special diets! Switch plan below\./g, '{translations[activeLang]?.weOfferDiet || "We offer special diets! Switch plan below."}');
code = code.replace(/Choose a monthly subscription plan that fits your diet\./g, '{translations[activeLang]?.choosePlan || "Choose a monthly subscription plan that fits your diet."}');
code = code.replace(/Choose a monthly subscription plan that fits your diet\. All partner tiffins included\./g, '{translations[activeLang]?.choosePlan || "Choose a monthly subscription plan that fits your diet."} {translations[activeLang]?.allHostels || "All partner tiffins included."}');


fs.writeFileSync('src/App.tsx', code);
