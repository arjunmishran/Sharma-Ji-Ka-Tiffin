const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const tStart = '        {/* Subscription Plans */}';
const tEnd = '{/* Menu Section */}';

const startIndex = code.indexOf(tStart);
const endIndex = code.indexOf(tEnd);

const paymentBlock = code.substring(startIndex, endIndex);

// Remove the block
code = code.substring(0, startIndex) + code.substring(endIndex);

// Insert it right before Hero / Featured Section
const heroStart = '{/* Hero / Featured Section */}';
const heroStartIdx = code.indexOf(heroStart);

code = code.substring(0, heroStartIdx) + paymentBlock + '\n        ' + code.substring(heroStartIdx);

fs.writeFileSync('src/App.tsx', code);
