const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

const oldModalRegex = /\{selectedAlly && \([\s\S]*?<div[^>]*role="dialog"[^>]*>[\s\S]*?<\/div>\s*<\/div>\s*\)\}/;

const newModal = `{selectedAlly && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ally-modal-title"
          className="is-visible"
          style={{
            position: 'fixed', inset: 0, zIndex: 100,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '1rem', background: 'rgba(15, 15, 15, 0.85)', backdropFilter: 'blur(6px)',
            animation: 'fadeIn 0.2s ease-out'
          }}
          onClick={() => setSelectedAlly(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#1f1f1f', border: '1px solid #333333', borderRadius: 16,
              width: '100%', maxWidth: 960, position: 'relative',
              boxShadow: '0 24px 48px rgba(0,0,0,0.5)',
              maxHeight: '95vh', overflowY: 'auto',
              animation: 'slideUp 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
          >
            <button
              onClick={() => setSelectedAlly(null)}
              aria-label="Cerrar modal"
              className="hover:bg-[#333333] hover:text-[#ffffff] transition-colors"
              style={{
                position: 'absolute', top: '1rem', right: '1rem',
                background: '#2b2b2b', border: '1px solid #333333', color: '#999999',
                cursor: 'pointer', padding: 6, borderRadius: '50%', zIndex: 20,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <div className="flex flex-col md:flex-row md:min-h-[400px]">
              
              {/* Columna Izquierda: Identidad y Acciones */}
              <div className="flex flex-col gap-6 p-6 md:p-8 md:w-[320px] lg:w-[360px] md:border-r border-[#333333] shrink-0" style={{ background: '#1a1a1a' }}>
                <div className="flex items-center md:items-start md:flex-col gap-5">
                  <div
                    aria-hidden="true"
                    style={{
                      width: 72, height: 72, borderRadius: 12, flexShrink: 0,
                      background: selectedAlly.color, border: '1px solid rgba(255,255,255,0.07)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.5rem', color: '#c0d400', letterSpacing: '0.02em' }}>
                      {selectedAlly.logo}
                    </span>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <h3 id="ally-modal-title" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.5rem', color: '#ffffff', letterSpacing: '-0.02em', margin: 0, lineHeight: 1.1 }}>
                      {selectedAlly.nombre}
                    </h3>
                    
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: '#b3b3b3' }}>
                        <span aria-hidden="true">{FLAG[selectedAlly.pais]}</span> {selectedAlly.pais}
                      </span>
                      {selectedAlly.tipos.length > 0 && <span style={{ color: '#4d4d4d' }}>|</span>}
                      {selectedAlly.tipos.map((t, i) => (
                        <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', textTransform: 'uppercase', color: '#c0d400' }}>
                          {t}{i < selectedAlly.tipos.length - 1 ? ',' : ''}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Botones */}
                {(selectedAlly.web || selectedAlly.social) && (
                  <div className="flex flex-col gap-3 mt-auto pt-2">
                    {selectedAlly.web && (
                      <a 
                        href={selectedAlly.web} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="cta-sheen"
                        style={{ 
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                          background: '#c0d400', color: '#1a1a1a', padding: '10px 16px', borderRadius: 8, 
                          fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none'
                        }}
                      >
                        Visitar sitio web
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                      </a>
                    )}
                    {selectedAlly.social && (
                      <a 
                        href={selectedAlly.social} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hover:bg-[#2b2b2b] transition-colors"
                        style={{ 
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                          background: 'transparent', color: '#cccccc', border: '1px solid #333333', padding: '10px 16px', borderRadius: 8, 
                          fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 500, textDecoration: 'none'
                        }}
                      >
                        Redes sociales
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Columna Derecha: Información principal */}
              <div className="flex flex-col gap-6 p-6 md:p-8 flex-1 border-t md:border-t-0 border-[#333333]">
                
                <div>
                  <strong style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.08em', color: '#808080', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Acerca de la organización</strong>
                  <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: '1rem', color: '#e6e6e6', lineHeight: 1.6, margin: 0, whiteSpace: 'pre-line' }}>
                    {selectedAlly.descripcion}
                  </p>
                </div>

                {(selectedAlly.tecnologia || selectedAlly.beneficios) && (
                  <div className="grid sm:grid-cols-2 gap-6 pt-6 mt-auto" style={{ borderTop: '1px solid #333333' }}>
                    {selectedAlly.tecnologia && (
                      <div>
                        <strong style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.06em', color: '#808080', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Tecnología destacada</strong>
                        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: '#cccccc', lineHeight: 1.5, display: 'block' }}>{selectedAlly.tecnologia}</span>
                      </div>
                    )}
                    
                    {selectedAlly.beneficios && (
                      <div>
                        <strong style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.06em', color: '#808080', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Beneficios</strong>
                        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: '#cccccc', lineHeight: 1.5, display: 'block' }}>{selectedAlly.beneficios}</span>
                      </div>
                    )}
                  </div>
                )}
                
              </div>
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
