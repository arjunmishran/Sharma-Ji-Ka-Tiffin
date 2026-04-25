const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/breakfastDesc: "\{.*?\}"/, 'breakfastDesc: "Kickstart your day with hot, freshly prepared morning meals, cooked with pure desi ghee."');
content = content.replace(/lunchDesc: "\{.*?\}"/, 'lunchDesc: "Wholesome thalis delivered straight to your office or home in insulated boxes."');
content = content.replace(/dinnerDesc: "\{.*?\}"/, 'dinnerDesc: "Nutritious, satisfying dinners for a good night\'s sleep. Prepared with minimal oil."');
content = content.replace(/checkoutSub: "\{.*?\}"/, 'checkoutSub: "Standard: ₹4,500/mo • Gym Diet: ₹8,000/mo"');
content = content.replace(/confirmSub: "\{.*?\}"/, 'confirmSub: "Confirm Subscription & Pay"');
content = content.replace(/readWhatStudents: "\{.*?\}"/, 'readWhatStudents: "Read what our students are saying and share your own experience."');

fs.writeFileSync('src/App.tsx', content);
