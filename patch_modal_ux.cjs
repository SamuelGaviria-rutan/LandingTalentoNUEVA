const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

const oldModalRegex = /\{selectedAlly && \([^]*?<div[^>]*role="dialog"[^>]*>[^]*?<\/div>\s*<\/div>\s*\)\}/;

const newModal = `{selectedAlly && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ally-modal-title"
          className="is-visible"
          style={{
            position: 'fixed', inset: 0, zIndex: 100,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '1.5rem', background: 'rgba(15, 15, 15, 0.85)', backdropFilter: 'blur(10px)',
            animation: 'fadeIn 0.3s ease-out'
          }}
          onClick={() => setSelectedAlly(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#1a1a1a', border: '1px solid #333333', borderRadius: 24,
              width: '100%', maxWidth: 640, position: 'relative',
              boxShadow: '0 24px 48px rgba(0,0,0,0.5)',
              display: 'flex', flexDirection: 'column',
              maxHeight: '90vh', overflow: 'hidden',
              animation: 'slideUp 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
          >
            {/* Header Sticky dentro del modal */}
            <div style={{ position: 'sticky', top: 0, background: 'rgba(26, 26, 26, 0.95)', backdropFilter: 'blur(8px)', zIndex: 10, padding: '2rem 2rem 1.5rem', borderBottom: '1px solid #2b2b2b', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem' }}>
              <div className="flex items-center gap-5">
                <div
                  aria-hidden="true"
                  style={{
                    width: 64, height: 64, borderRadius: 16, flexShrink: 0,
                    background: selectedAlly.color, border: '1px solid rgba(255,255,255,0.07)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.25rem', color: '#c0d400', letterSpacing: '0.02em' }}>
                    {selectedAlly.logo}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5 min-w-0">
                  <h3 id="ally-modal-title" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.75rem', color: '#ffffff', letterSpacing: '-0.02em', margin: 0, lineHeight: 1.1 }}>
                    {selectedAlly.nombre}
                  </h3>
                  <div className="flex items-center flex-wrap gap-2">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: '#b3b3b3', background: '#242424', padding: '4px 10px', borderRadius: 100, border: '1px solid #333' }}>
                      <span aria-hidden="true">{FLAG[selectedAlly.pais]}</span> {selectedAlly.pais}
                    </span>
                    {selectedAlly.tipos.slice(0,2).map(t => (
                      <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: '#c0d400', background: 'rgba(192,212,0,0.08)', border: '1px solid rgba(192,212,0,0.2)', padding: '4px 10px', borderRadius: 100 }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedAlly(null)}
                aria-label="Cerrar modal"
                className="hover:bg-[#333333] hover:text-[#ffffff] transition-colors"
                style={{
                  background: '#242424', border: '1px solid #333333', color: '#999999',
                  cursor: 'pointer', padding: 8, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>

            {/* Contenido scrolleable */}
            <div style={{ padding: '2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              <div>
                <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.08em', color: '#808080', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Acerca de</h4>
                <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: '1rem', color: '#cccccc', lineHeight: 1.7, margin: 0 }}>
                  {selectedAlly.descripcion}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedAlly.tecnologia && (
                  <div style={{ background: '#242424', border: '1px solid #333333', borderRadius: 16, padding: '1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: '0.5rem' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#808080" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                      <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#808080' }}>Tecnología</strong>
                    </div>
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: '#ffffff', fontWeight: 500, lineHeight: 1.4, display: 'block' }}>{selectedAlly.tecnologia}</span>
                  </div>
                )}
                
                {selectedAlly.beneficios && (
                  <div style={{ background: '#242424', border: '1px solid #333333', borderRadius: 16, padding: '1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: '0.5rem' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#808080" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                      <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#808080' }}>Beneficios</strong>
                    </div>
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: '#ffffff', fontWeight: 500, lineHeight: 1.4, display: 'block' }}>{selectedAlly.beneficios}</span>
                  </div>
                )}
              </div>

              {/* Botones de acción */}
              {(selectedAlly.web || selectedAlly.social) && (
                <div style={{ borderTop: '1px solid #333333', paddingTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                  {selectedAlly.web && (
                    <a 
                      href={selectedAlly.web} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="cta-sheen"
                      style={{ 
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                        background: '#c0d400', color: '#1a1a1a', padding: '12px 24px', borderRadius: 100, 
                        fontFamily: 'var(--font-sans)', fontSize: '0.95rem', fontWeight: 600, textDecoration: 'none',
                        flex: '1 1 auto', textAlign: 'center'
                      }}
                    >
                      Visitar sitio web
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                    </a>
                  )}
                  {selectedAlly.social && (
                    <a 
                      href={selectedAlly.social} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="hover:bg-[#2b2b2b] transition-colors"
                      style={{ 
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                        background: '#242424', color: '#ffffff', border: '1px solid #333333', padding: '12px 24px', borderRadius: 100, 
                        fontFamily: 'var(--font-sans)', fontSize: '0.95rem', fontWeight: 500, textDecoration: 'none',
                        flex: '1 1 auto', textAlign: 'center'
                      }}
                    >
                      Redes sociales
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                    </a>
                  )}
                </div>
              )}

            </div>
          </div>
        </div>
      )}`;

if(oldModalRegex.test(content)) {
  content = content.replace(oldModalRegex, newModal);
  fs.writeFileSync('src/App.tsx', content);
  console.log("Success");
} else {
  console.log("No match");
}
