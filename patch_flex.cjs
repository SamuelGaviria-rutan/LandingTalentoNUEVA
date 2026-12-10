const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(
  /<div className="flex flex-wrap gap-1\.5">/g, 
  '<div className="flex flex-wrap gap-1.5" style={{ flex: 1 }}>'
);

fs.writeFileSync('src/App.tsx', content);
