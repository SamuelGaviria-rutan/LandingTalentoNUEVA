const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

const modalReplace = `
            <div className="flex flex-col gap-3">
              {selectedAlly.tecnologia && (
                <div style={{ background: '#2b2b2b', borderRadius: 8, padding: '1rem' }}>
                  <strong style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#999999', marginBottom: '0.25rem' }}>Tecnología Emergente</strong>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: '#ffffff', fontWeight: 500 }}>{selectedAlly.tecnologia}</span>
                </div>
              )}
              {selectedAlly.beneficios && (
                <div style={{ background: '#2b2b2b', borderRadius: 8, padding: '1rem' }}>
                  <strong style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#999999', marginBottom: '0.25rem' }}>Beneficios</strong>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: '#ffffff', fontWeight: 500 }}>{selectedAlly.beneficios}</span>
                </div>
              )}
              {selectedAlly.web && (
                <div style={{ background: '#2b2b2b', borderRadius: 8, padding: '1rem' }}>
                  <strong style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#999999', marginBottom: '0.25rem' }}>Página Web</strong>
                  <a href={selectedAlly.web} target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: '#c0d400', fontWeight: 500, textDecoration: 'underline' }}>{selectedAlly.web}</a>
                </div>
              )}
              {selectedAlly.social && (
                <div style={{ background: '#2b2b2b', borderRadius: 8, padding: '1rem' }}>
                  <strong style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#999999', marginBottom: '0.25rem' }}>Red Social</strong>
                  <a href={selectedAlly.social} target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: '#c0d400', fontWeight: 500, textDecoration: 'underline' }}>Enlace a red social</a>
                </div>
              )}
            </div>
`;

content = content.replace(/<div className="flex flex-col gap-3">\s*<div style={{ background: '#2b2b2b'[^]*?<\/div>\s*<\/div>/, modalReplace.trim());

fs.writeFileSync('src/App.tsx', content);

