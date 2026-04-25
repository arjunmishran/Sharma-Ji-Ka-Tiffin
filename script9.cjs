const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// The JSX interpolations are invalid inside a JSON-like object string.
content = content.replace(/\{translations\[activeLang\]\?\.budget \|\| "Budget"\}/g, 'Budget');
content = content.replace(/\{translations\[activeLang\]\?\.addedToFees \|\| "\([^)]+\)"\}/g, '(Added to standard fees)');

fs.writeFileSync('src/App.tsx', content);
