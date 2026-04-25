const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/addedToFees: "\{translations\[activeLang\]\?.addedToFees \|\| "\\(Added to standard fees\\)"\}",/, 'addedToFees: "(Added to standard fees)",');
content = content.replace(/breakfastDesc: \{.*?\},/, 'breakfastDesc: "Kickstart your day with hot, freshly prepared morning meals, cooked with pure desi ghee.",');
content = content.replace(/lunchDesc: \{.*?\},/, 'lunchDesc: "Wholesome thalis delivered straight to your office or home in insulated boxes.",');
content = content.replace(/dinnerDesc: \{.*?\},/, 'dinnerDesc: "Nutritious, satisfying dinners for a good night\'s sleep. Prepared with minimal oil.",');

fs.writeFileSync('src/App.tsx', content);
