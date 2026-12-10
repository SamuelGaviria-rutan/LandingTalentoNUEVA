const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

const regex = /<p style={{ fontFamily: 'var\(--font-sans\)', fontWeight: 300, fontSize: '0.825rem', color: '#b3b3b3', lineHeight: 1.55, margin: 0, flex: 1 }}>\{a\.descripcion\}<\/p>/g;

content = content.replace(regex, '');

fs.writeFileSync('src/App.tsx', content);
