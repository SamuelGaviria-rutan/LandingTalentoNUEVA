const fs = require('fs');
let content = fs.readFileSync('src/index.css', 'utf8');

if (!content.includes('@keyframes fadeIn')) {
  content += `

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
`;
  fs.writeFileSync('src/index.css', content);
  console.log('Added keyframes');
}
