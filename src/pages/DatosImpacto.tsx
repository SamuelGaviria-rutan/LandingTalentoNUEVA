import { Link } from 'react-router'
import { useEffect, useRef, useState } from 'react'

// ── Datos ────────────────────────────────────────────────────────

const KPI = [
  {
    valor: '2.174',
    etiqueta: 'Participantes evaluados',
    descripcion: 'Muestra representativa de talento digital en Medellín y el área metropolitana, validada metodológicamente para garantizar representatividad estadística.',
  },
  {
    valor: '92%',
    etiqueta: 'Recomiendan el programa',
    descripcion: 'Porcentaje de participantes que responden Muy de acuerdo o De acuerdo ante la afirmación "Recomendaría Ruta N a colegas y personas de mi entorno".',
    porcentaje: 92,
  },
  {
    valor: '65.3%',
    etiqueta: 'Atribuyen su éxito a Ruta N',
    descripcion: '806 de 2.174 profesionales confirman que el apoyo de Ruta N fue decisivo en su trayectoria profesional y acceso al mercado laboral digital.',
    porcentaje: 65.3,
  },
]

const SATISFACCION = [
  { etiqueta: 'Muy de acuerdo',     porcentaje: 58, participantes: 1261, color: '#c0d400' },
  { etiqueta: 'De acuerdo',         porcentaje: 34, participantes:  739, color: '#a8bb00' },
  { etiqueta: 'Neutral',            porcentaje:  5, participantes:  109, color: '#c8c8c0' },
  { etiqueta: 'En desacuerdo',      porcentaje:  2, participantes:   43, color: '#dedede' },
  { etiqueta: 'Muy en desacuerdo',  porcentaje:  1, participantes:   22, color: '#ebebeb' },
]

const ATRIBUCION = [
  { etiqueta: 'Impulso en empleabilidad',       porcentaje: 65.3, participantes: 526 },
  { etiqueta: 'Mejora de ingresos',             porcentaje: 48.2, participantes: 389 },
  { etiqueta: 'Acceso a red de contactos',      porcentaje: 41.7, participantes: 336 },
  { etiqueta: 'Reconocimiento de certificados', porcentaje: 37.1, participantes: 299 },
]

const ECOSISTEMA_TIPOS = [
  { etiqueta: 'Empresas tecnológicas', cantidad: 38, icon: '🏢' },
  { etiqueta: 'Formadores',            cantidad:  9, icon: '🎓' },
  { etiqueta: 'Atracción de talento',  cantidad:  8, icon: '🎯' },
  { etiqueta: 'Servicios de empleo',   cantidad:  5, icon: '💼' },
]

const PAISES_DATA = [
  { pais: 'Colombia',    flag: '🇨🇴', cantidad: 17 },
  { pais: 'EE.UU.',      flag: '🇺🇸', cantidad: 11 },
  { pais: 'Brasil',      flag: '🇧🇷', cantidad:  3 },
  { pais: 'Argentina',   flag: '🇦🇷', cantidad:  2 },
  { pais: 'Alemania',    flag: '🇩🇪', cantidad:  1 },
  { pais: 'Chile',       flag: '🇨🇱', cantidad:  1 },
  { pais: 'Costa Rica',  flag: '🇨🇷', cantidad:  1 },
  { pais: 'Ecuador',     flag: '🇪🇨', cantidad:  1 },
  { pais: 'Europa',      flag: '🇪🇺', cantidad:  1 },
  { pais: 'India',       flag: '🇮🇳', cantidad:  1 },
  { pais: 'Nicaragua',   flag: '🇳🇮', cantidad:  1 },
  { pais: 'Reino Unido', flag: '🇬🇧', cantidad:  1 },
  { pais: 'Rusia',       flag: '🇷🇺', cantidad:  1 },
  { pais: 'Suiza',       flag: '🇨🇭', cantidad:  1 },
]

const maxPais = Math.max(...PAISES_DATA.map(p => p.cantidad))

// ── Hooks ─────────────────────────────────────────────────────────

function useVisible(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

// ── Sub-components ────────────────────────────────────────────────

function SectionLabel({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span style={{
      fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 600,
      letterSpacing: '0.1em', textTransform: 'uppercase',
      color: '#c0d400',
      background: dark ? 'rgba(192,212,0,0.08)' : 'rgba(192,212,0,0.1)',
      border: dark ? '1px solid rgba(192,212,0,0.18)' : '1px solid rgba(192,212,0,0.25)',
      borderRadius: 4, padding: '4px 10px',
    }}>
      {children}
    </span>
  )
}

function SectionHeading({ id, dark = false, children }: { id?: string; dark?: boolean; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      style={{
        fontFamily: 'var(--font-display)', fontWeight: 800,
        fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', letterSpacing: '-0.04em',
        lineHeight: 1.05, color: dark ? '#ffffff' : '#111111', margin: 0,
      }}
    >
      {children}
    </h2>
  )
}

function AnimatedBar({ porcentaje, color, delay = 0, visible }: { porcentaje: number; color: string; delay?: number; visible: boolean }) {
  return (
    <div style={{ height: 6, background: '#e3e3de', borderRadius: 3, overflow: 'hidden' }}>
      <div style={{
        height: '100%', borderRadius: 3, background: color,
        width: visible ? `${porcentaje}%` : '0%',
        transition: `width 1.1s cubic-bezier(0.4,0,0.2,1) ${delay}s`,
      }} />
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────

export default function DatosImpacto() {
  const ringR = 44
  const ringC = 2 * Math.PI * ringR

  const kpiSection   = useVisible(0.1)
  const satSection   = useVisible(0.12)
  const atribSection = useVisible(0.12)
  const ecoSection   = useVisible(0.12)
  const geoSection   = useVisible(0.12)

  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div style={{ background: '#ffffff', minHeight: '100vh', color: '#111111' }}>

      {/* ── Top bar ── */}
      <div style={{ borderBottom: '1px solid #e3e3de', position: 'sticky', top: 0, zIndex: 50, background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)' }}>
        <div className="contenedor" style={{ padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, height: 60 }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '0.875rem',
              color: '#555555', textDecoration: 'none',
              transition: 'color 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#111111')}
            onMouseLeave={e => (e.currentTarget.style.color = '#555555')}
            aria-label="Volver a la página principal"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Volver al inicio
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.9rem', letterSpacing: '-0.03em', color: '#111111' }}>Habilidades Digitales</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#c0d400', background: 'rgba(192,212,0,0.1)', border: '1px solid rgba(192,212,0,0.25)', borderRadius: 4, padding: '2px 7px', letterSpacing: '0.08em' }}>Ruta N</span>
          </div>
        </div>
      </div>

      {/* ── Hero ── */}
      <section style={{ background: '#111111', padding: 'clamp(3rem, 6vw, 5rem) 0 clamp(2.5rem, 5vw, 4rem)' }}>
        <div className="contenedor flex flex-col gap-5">
          <SectionLabel dark>Medición de impacto · 2024</SectionLabel>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontWeight: 900,
            fontSize: 'clamp(2.4rem, 5.5vw, 4.2rem)', letterSpacing: '-0.05em',
            lineHeight: 1, color: '#ffffff', margin: 0,
          }}>
            Datos del Talento<br />
            <span style={{ color: '#c0d400' }}>Digital 2024</span>
          </h1>
          <p style={{
            fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '1rem',
            color: '#b8b8b3', lineHeight: 1.7, maxWidth: '55ch', margin: 0,
          }}>
            Informe completo basado en la evaluación directa de 2.174 participantes del ecosistema Habilidades Digitales de Ruta N — Medellín.
          </p>

          {/* Hero stats */}
          <div className="flex flex-wrap gap-8 md:gap-14" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '2rem', marginTop: '0.5rem' }}>
            {[['2.174','Participantes'],['92%','Recomiendan'],['65.3%','Atribuyen su éxito'],['14','Países']].map(([v, l]) => (
              <div key={l} className="flex flex-col gap-1">
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', color: '#ffffff', letterSpacing: '-0.05em', lineHeight: 1 }}>{v}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#b8b8b3', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── KPI principal ── */}
      <section aria-labelledby="kpi-heading" style={{ borderBottom: '1px solid #e3e3de', padding: '4rem 0', background: '#ffffff' }}>
        <div className="contenedor flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <SectionLabel>Indicadores principales</SectionLabel>
            <SectionHeading id="kpi-heading">Métricas clave</SectionHeading>
          </div>

          <div ref={kpiSection.ref} className="grid md:grid-cols-3 gap-px" style={{ background: '#e3e3de', border: '1px solid #e3e3de', borderRadius: 16, overflow: 'hidden' }}>
            {KPI.map((k, i) => (
              <div key={k.etiqueta} className="flex flex-col gap-4 p-6 md:p-8" style={{ background: '#ffffff' }}>
                <div>
                  <p style={{
                    fontFamily: 'var(--font-display)', fontWeight: 900,
                    fontSize: 'clamp(2.8rem, 6vw, 4.2rem)', letterSpacing: '-0.06em',
                    lineHeight: 0.9, color: i === 0 ? '#111111' : '#c0d400', margin: 0,
                    opacity: kpiSection.visible ? 1 : 0,
                    transform: kpiSection.visible ? 'none' : 'translateY(12px)',
                    transition: `opacity 0.6s ease ${i * 0.12}s, transform 0.6s ease ${i * 0.12}s`,
                  }}>
                    {k.valor}
                  </p>
                  <p style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.9rem', color: '#111111', margin: '0.5rem 0 0', letterSpacing: '-0.01em' }}>
                    {k.etiqueta}
                  </p>
                </div>
                <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.85rem', color: '#555555', lineHeight: 1.65, margin: 0 }}>
                  {k.descripcion}
                </p>
                {k.porcentaje !== undefined && (
                  <div aria-hidden="true">
                    <div style={{ height: 3, background: '#e3e3de', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', borderRadius: 2, background: '#c0d400',
                        width: kpiSection.visible ? `${k.porcentaje}%` : '0%',
                        transition: `width 1.4s cubic-bezier(0.4,0,0.2,1) ${0.3 + i * 0.12}s`,
                      }} />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Satisfacción ── */}
      <section aria-labelledby="satisfaccion-heading" style={{ borderBottom: '1px solid #e3e3de', padding: '4rem 0', background: '#f5f5f0' }}>
        <div className="contenedor flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <SectionLabel>Nivel de satisfacción</SectionLabel>
            <SectionHeading id="satisfaccion-heading">¿Recomendaría Ruta N?</SectionHeading>
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.95rem', color: '#555555', lineHeight: 1.7, maxWidth: '50ch', margin: 0 }}>
              Distribución de respuestas de los 2.174 participantes ante la pregunta de recomendación.
            </p>
          </div>

          <div ref={satSection.ref} className="grid md:grid-cols-[1fr_1.4fr] gap-8 items-center">
            {/* SVG ring */}
            <div className="flex flex-col items-center gap-4">
              <div style={{ position: 'relative' }}>
                <svg width="200" height="200" viewBox="0 0 108 108" fill="none" aria-hidden="true">
                  <circle cx="54" cy="54" r={ringR} stroke="#e3e3de" strokeWidth="7" />
                  <circle
                    cx="54" cy="54" r={ringR}
                    stroke="#c0d400" strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={ringC}
                    strokeDashoffset={satSection.visible ? (1 - 0.92) * ringC : ringC}
                    style={{ transform: 'rotate(-90deg)', transformOrigin: '54px 54px', transition: 'stroke-dashoffset 1.6s cubic-bezier(0.4,0,0.2,1) 0.3s' }}
                  />
                  <circle
                    cx="54" cy="54" r={ringR}
                    stroke="#e3e3de" strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={ringC}
                    strokeDashoffset={satSection.visible ? (1 - 0.08) * ringC : ringC}
                    style={{ transform: `rotate(${-90 + 0.92 * 360}deg)`, transformOrigin: '54px 54px', transition: 'stroke-dashoffset 1.6s cubic-bezier(0.4,0,0.2,1) 0.5s' }}
                  />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.1rem', letterSpacing: '-0.06em', color: '#c0d400', lineHeight: 1 }}>92%</span>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', color: '#8a8a85', textAlign: 'center', lineHeight: 1.3 }}>recomiendan</span>
                </div>
              </div>
              <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.8rem', color: '#8a8a85', textAlign: 'center', lineHeight: 1.5, maxWidth: '22ch', margin: 0 }}>
                2.001 de 2.174 participantes recomiendan activamente el programa
              </p>
            </div>

            {/* Barras */}
            <div className="flex flex-col gap-4">
              {SATISFACCION.map((s, i) => (
                <div key={s.etiqueta} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-4">
                    <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '0.875rem', color: '#111111' }}>{s.etiqueta}</span>
                    <div className="flex items-center gap-3" style={{ flexShrink: 0 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#8a8a85' }}>{s.participantes.toLocaleString('es-CO')}</span>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', color: s.porcentaje > 20 ? '#7a8800' : '#8a8a85', minWidth: '2.5rem', textAlign: 'right' }}>
                        {s.porcentaje}%
                      </span>
                    </div>
                  </div>
                  <AnimatedBar porcentaje={s.porcentaje} color={s.color} delay={i * 0.08} visible={satSection.visible} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Atribución de éxito ── */}
      <section aria-labelledby="atribucion-heading" style={{ borderBottom: '1px solid #e3e3de', padding: '4rem 0', background: '#ffffff' }}>
        <div className="contenedor flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <SectionLabel>Impacto en trayectoria</SectionLabel>
            <SectionHeading id="atribucion-heading">¿En qué área impactó Ruta N?</SectionHeading>
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.95rem', color: '#555555', lineHeight: 1.7, maxWidth: '52ch', margin: 0 }}>
              De los 806 participantes que atribuyen su éxito al programa, estas son las áreas donde el impacto fue más significativo.
            </p>
          </div>

          <div ref={atribSection.ref} className="flex flex-col gap-4">
            {ATRIBUCION.map((a, i) => (
              <div key={a.etiqueta} style={{ background: '#ffffff', border: '1px solid #e3e3de', borderRadius: 12, padding: '1.25rem 1.5rem' }}>
                <div className="flex items-end justify-between gap-4 mb-3">
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: '#111111', letterSpacing: '-0.01em' }}>{a.etiqueta}</span>
                  <div className="flex items-baseline gap-2" style={{ flexShrink: 0 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.6rem', color: '#c0d400', letterSpacing: '-0.04em', opacity: atribSection.visible ? 1 : 0, transition: `opacity 0.5s ease ${i * 0.1}s` }}>
                      {a.porcentaje}%
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#8a8a85' }}>{a.participantes} pers.</span>
                  </div>
                </div>
                <AnimatedBar porcentaje={a.porcentaje} color="#c0d400" delay={i * 0.1} visible={atribSection.visible} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Ecosistema por tipo ── */}
      <section aria-labelledby="eco-heading" style={{ borderBottom: '1px solid #e3e3de', padding: '4rem 0', background: '#f5f5f0' }}>
        <div className="contenedor flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <SectionLabel>Composición del ecosistema</SectionLabel>
            <SectionHeading id="eco-heading">48 aliados, 4 categorías</SectionHeading>
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.95rem', color: '#555555', lineHeight: 1.7, maxWidth: '50ch', margin: 0 }}>
              Distribución de los aliados del ecosistema por área de participación.
            </p>
          </div>

          <div ref={ecoSection.ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ECOSISTEMA_TIPOS.map((e, i) => {
              const pct = Math.round((e.cantidad / 48) * 100)
              return (
                <div
                  key={e.etiqueta}
                  style={{
                    background: '#ffffff', border: '1px solid #e3e3de', borderRadius: 14,
                    padding: '1.5rem 1.25rem',
                    opacity: ecoSection.visible ? 1 : 0,
                    transform: ecoSection.visible ? 'none' : 'translateY(12px)',
                    transition: `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`,
                  }}
                  className="flex flex-col gap-3"
                >
                  <span aria-hidden="true" style={{ fontSize: '1.5rem' }}>{e.icon}</span>
                  <div>
                    <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.2rem', letterSpacing: '-0.05em', color: '#c0d400', margin: 0, lineHeight: 1 }}>
                      {e.cantidad}
                    </p>
                    <p style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.875rem', color: '#111111', margin: '0.35rem 0 0', letterSpacing: '-0.01em' }}>
                      {e.etiqueta}
                    </p>
                  </div>
                  <div>
                    <div style={{ height: 4, background: '#e3e3de', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', borderRadius: 2, background: '#c0d400',
                        width: ecoSection.visible ? `${pct}%` : '0%',
                        transition: `width 1.1s cubic-bezier(0.4,0,0.2,1) ${0.3 + i * 0.1}s`,
                      }} />
                    </div>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#8a8a85', marginTop: 5 }}>{pct}% del ecosistema</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Presencia geográfica ── */}
      <section aria-labelledby="geo-heading" style={{ borderBottom: '1px solid #e3e3de', padding: '4rem 0', background: '#ffffff' }}>
        <div className="contenedor flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <SectionLabel>Presencia geográfica</SectionLabel>
            <SectionHeading id="geo-heading">14 países en el ecosistema</SectionHeading>
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.95rem', color: '#555555', lineHeight: 1.7, maxWidth: '50ch', margin: 0 }}>
              Red internacional de aliados que conecta talento local con el mercado tecnológico global.
            </p>
          </div>

          <div ref={geoSection.ref} className="flex flex-col gap-2">
            {PAISES_DATA.map((p, i) => {
              const pct = (p.cantidad / maxPais) * 100
              return (
                <div
                  key={p.pais}
                  className="flex items-center gap-4"
                  style={{
                    background: '#ffffff', border: '1px solid #e3e3de', borderRadius: 10,
                    padding: '0.75rem 1.25rem',
                    opacity: geoSection.visible ? 1 : 0,
                    transform: geoSection.visible ? 'none' : 'translateX(-8px)',
                    transition: `opacity 0.4s ease ${i * 0.04}s, transform 0.4s ease ${i * 0.04}s`,
                  }}
                >
                  <span aria-hidden="true" style={{ fontSize: '1.2rem', flexShrink: 0, width: 28, textAlign: 'center' }}>{p.flag}</span>
                  <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '0.88rem', color: '#111111', width: 110, flexShrink: 0 }}>{p.pais}</span>
                  <div style={{ flex: 1, height: 4, background: '#e3e3de', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', borderRadius: 2,
                      background: p.cantidad === maxPais ? '#c0d400' : 'rgba(192,212,0,0.45)',
                      width: geoSection.visible ? `${pct}%` : '0%',
                      transition: `width 1.1s cubic-bezier(0.4,0,0.2,1) ${0.2 + i * 0.04}s`,
                    }} />
                  </div>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', color: p.cantidad >= 5 ? '#7a8800' : '#8a8a85', width: 28, textAlign: 'right', flexShrink: 0 }}>
                    {p.cantidad}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Metodología ── */}
      <section aria-labelledby="metodologia-heading" style={{ borderBottom: '1px solid #e3e3de', padding: '4rem 0', background: '#f5f5f0' }}>
        <div className="contenedor">
          <div className="grid md:grid-cols-[1fr_2fr] gap-8 items-start">
            <div className="flex flex-col gap-3 md:sticky md:top-20">
              <SectionLabel>Metodología</SectionLabel>
              <SectionHeading id="metodologia-heading">Cómo se midió</SectionHeading>
            </div>
            <div className="flex flex-col gap-5">
              {[
                {
                  titulo: 'Muestra',
                  texto: '2.174 participantes seleccionados de manera representativa del universo de talento vinculado al programa Habilidades Digitales de Ruta N durante 2024.',
                },
                {
                  titulo: 'Instrumento',
                  texto: 'Encuesta estructurada de satisfacción y percepción de impacto, aplicada en modalidad digital con escala Likert de 5 puntos para los indicadores de recomendación y atribución.',
                },
                {
                  titulo: 'Periodo de recolección',
                  texto: 'Los datos fueron recolectados durante el segundo semestre de 2024, con un período de respuesta de 30 días para maximizar la tasa de participación.',
                },
                {
                  titulo: 'Validación',
                  texto: 'Los resultados fueron revisados por el equipo de medición de impacto de Ruta N para garantizar consistencia estadística y representatividad de la muestra.',
                },
              ].map(m => (
                <div key={m.titulo} style={{ background: '#ffffff', border: '1px solid #e3e3de', borderRadius: 12, padding: '1.25rem 1.5rem', borderLeft: '3px solid #c0d400' }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', color: '#111111', margin: '0 0 0.35rem', letterSpacing: '-0.01em' }}>
                    {m.titulo}
                  </p>
                  <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.875rem', color: '#555555', lineHeight: 1.7, margin: 0 }}>
                    {m.texto}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer CTA ── */}
      <section style={{ padding: '4rem 0', background: '#111111' }}>
        <div className="contenedor flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', color: '#ffffff', margin: 0, letterSpacing: '-0.03em' }}>
              ¿Quieres ser parte del ecosistema?
            </p>
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.9rem', color: '#b8b8b3', margin: '0.35rem 0 0' }}>
              Explora los programas activos y los aliados globales.
            </p>
          </div>
          <Link
            to="/"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10, flexShrink: 0,
              fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.95rem',
              color: '#111111', background: '#c0d400',
              borderRadius: 8, padding: '13px 28px', textDecoration: 'none',
              transition: 'opacity 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.88')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            Ver el ecosistema completo
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </section>

    </div>
  )
}
