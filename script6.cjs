const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/deliveryAvailable: "\{translations\[activeLang\]\?.deliveryAvailable \|\| "Delivery available in"\}",/, 'deliveryAvailable: "Delivery available in",');
content = content.replace(/campusHostels: "\{translations\[activeLang\]\?.campusHostels \|\| "Campus Hostels"\}",/, 'campusHostels: "Campus Hostels",');
content = content.replace(/outsidePGs: "\{translations\[activeLang\]\?.outsidePGs \|\| "Outside PGs"\}",/, 'outsidePGs: "Outside PGs",');
content = content.replace(/deliveryCharge: "\{translations\[activeLang\]\?.deliveryCharge \|\| "Delivery Charge"\}",/, 'deliveryCharge: "Delivery Charge",');
content = content.replace(/addedToFees: "\{translations\[activeLang\]\?.addedToFees \|\| "\\(Added to standard fees\\)"\}",/, 'addedToFees: "(Added to standard fees)",');
content = content.replace(/morningBreakfast: "\{translations\[activeLang\]\?.morningBreakfast \|\| "Morning Breakfast"\}",/, 'morningBreakfast: "Morning Breakfast",');
content = content.replace(/budget: "\{translations\[activeLang\]\?.budget \|\| "Budget"\}",/, 'budget: "Budget",');
content = content.replace(/afternoonLunch: "\{translations\[activeLang\]\?.afternoonLunch \|\| "Afternoon Lunch"\}",/, 'afternoonLunch: "Afternoon Lunch",');
content = content.replace(/lightDinner: "\{translations\[activeLang\]\?.lightDinner \|\| "Light Dinner"\}",/, 'lightDinner: "Light Dinner",');
content = content.replace(/gpayCheckout: "\{translations\[activeLang\]\?.gpayCheckout \|\| "GPay Checkout"\}",/, 'gpayCheckout: "GPay Checkout",');
content = content.replace(/merchant: "\{translations\[activeLang\]\?.merchant \|\| "Merchant"\}",/, 'merchant: "Merchant",');
content = content.replace(/verifiedMerchant: "\{translations\[activeLang\]\?.verifiedMerchant \|\| "Verified Merchant"\}",/, 'verifiedMerchant: "Verified Merchant",');
content = content.replace(/securePayments: "\{translations\[activeLang\]\?.securePayments \|\| "Secure Payments via UPI"\}",/, 'securePayments: "Secure Payments via UPI",');

fs.writeFileSync('src/App.tsx', content);
