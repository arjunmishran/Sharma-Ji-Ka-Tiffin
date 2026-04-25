const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/Delivery available in/g, '{translations[activeLang]?.deliveryAvailable || "Delivery available in"}');
content = content.replace(/Campus Hostels/g, '{translations[activeLang]?.campusHostels || "Campus Hostels"}');
content = content.replace(/Outside PGs/g, '{translations[activeLang]?.outsidePGs || "Outside PGs"}');
content = content.replace(/Delivery Charge/g, '{translations[activeLang]?.deliveryCharge || "Delivery Charge"}');
content = content.replace(/\(Added to standard fees\)/g, '{translations[activeLang]?.addedToFees || "(Added to standard fees)"}');
content = content.replace(/Budget/g, '{translations[activeLang]?.budget || "Budget"}');
content = content.replace(/"Kickstart your day with hot, freshly prepared morning meals, cooked with pure desi ghee."/g, '{translations[activeLang]?.breakfastDesc || "Kickstart your day with hot, freshly prepared morning meals, cooked with pure desi ghee."}');
content = content.replace(/"Wholesome thalis delivered straight to your office or home in insulated boxes."/g, '{translations[activeLang]?.lunchDesc || "Wholesome thalis delivered straight to your office or home in insulated boxes."}');
content = content.replace(/"Nutritious, satisfying dinners for a good night's sleep. Prepared with minimal oil."/g, '{translations[activeLang]?.dinnerDesc || "Nutritious, satisfying dinners for a good night\'s sleep. Prepared with minimal oil."}');
content = content.replace(/Standard: ₹4,500\/mo • Gym Diet: ₹8,000\/mo/g, '{translations[activeLang]?.checkoutSub || "Standard: ₹4,500/mo • Gym Diet: ₹8,000/mo"}');
content = content.replace(/>Merchant</g, '>{translations[activeLang]?.merchant || "Merchant"}<');
content = content.replace(/Verified Merchant/g, '{translations[activeLang]?.verifiedMerchant || "Verified Merchant"}');
content = content.replace(/Confirm Subscription & Pay/g, '{translations[activeLang]?.confirmSub || "Confirm Subscription & Pay"}');
content = content.replace(/Secure Payments via UPI/g, '{translations[activeLang]?.securePayments || "Secure Payments via UPI"}');
content = content.replace(/Read what our students are saying and share your own experience./g, '{translations[activeLang]?.readWhatStudents || "Read what our students are saying and share your own experience."}');
content = content.replace(/Wait, let me verify I am not making syntax errors in JSX/g, '');

fs.writeFileSync('src/App.tsx', content);
