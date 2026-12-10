import { Link } from 'react-router'
import { useEffect } from 'react'

const KPI = [
  { valor: '2.174', etiqueta: 'Participantes evaluados', descripcion: 'Muestra representativa de talento digital en Medellín y el área metropolitana, validada metodológicamente para garantizar representatividad estadística.' },
  { valor: '92%', etiqueta: 'Recomiendan el programa', descripcion: 'Porcentaje de participantes que responden Muy de acuerdo o De acuerdo ante la afirmación “Recomendaría Ruta N a colegas y personas de mi entorno”.' },
  { valor: '65,3%', etiqueta: 'Atribuyen su éxito a Ruta N', descripcion: '806 de 2.174 profesionales confirman que el apoyo de Ruta N fue decisivo en su trayectoria profesional y acceso al mercado laboral digital.' },
]

const SATISFACCION = [
  { etiqueta: 'Muy de acuerdo', porcentaje: 58, participantes: 1261 },
  { etiqueta: 'De acuerdo', porcentaje: 34, participantes: 739 },
  { etiqueta: 'Neutral', porcentaje: 5, participantes: 109 },
  { etiqueta: 'En desacuerdo', porcentaje: 2, participantes: 43 },
  { etiqueta: 'Muy en desacuerdo', porcentaje: 1, participantes: 22 },
]

const ATRIBUCION = [
  { etiqueta: 'Impulso en empleabilidad', porcentaje: '65,3%', participantes: 526, ancho: 65.3 },
  { etiqueta: 'Mejora de ingresos', porcentaje: '48,2%', participantes: 389, ancho: 48.2 },
  { etiqueta: 'Acceso a red de contactos', porcentaje: '41,7%', participantes: 336, ancho: 41.7 },
  { etiqueta: 'Reconocimiento de certificados', porcentaje: '37,1%', participantes: 299, ancho: 37.1 },
]

const ECOSISTEMA_TIPOS = [
  { etiqueta: 'Empresas tecnológicas', cantidad: 38 },
  { etiqueta: 'Formadores', cantidad: 9 },
  { etiqueta: 'Atracción de talento', cantidad: 8 },
  { etiqueta: 'Servicios de empleo', cantidad: 5 },
]

const PAISES_DATA = [
  { pais: 'Colombia', cantidad: 17 }, { pais: 'EE.UU.', cantidad: 11 },
  { pais: 'Brasil', cantidad: 3 }, { pais: 'Argentina', cantidad: 2 },
  { pais: 'Alemania', cantidad: 1 }, { pais: 'Chile', cantidad: 1 },
  { pais: 'Costa Rica', cantidad: 1 }, { pais: 'Ecuador', cantidad: 1 },
  { pais: 'Europa', cantidad: 1 }, { pais: 'India', cantidad: 1 },
  { pais: 'Nicaragua', cantidad: 1 }, { pais: 'Reino Unido', cantidad: 1 },
  { pais: 'Rusia', cantidad: 1 }, { pais: 'Suiza', cantidad: 1 },
]

const METODOLOGIA = [
  { titulo: 'Muestra', texto: '2.174 participantes seleccionados de manera representativa del universo de talento vinculado al programa Habilidades Digitales de Ruta N durante 2024.' },
  { titulo: 'Instrumento', texto: 'Encuesta estructurada de satisfacción y percepción de impacto, aplicada en modalidad digital con escala Likert de 5 puntos para los indicadores de recomendación y atribución.' },
  { titulo: 'Periodo de recolección', texto: 'Los datos fueron recolectados durante el segundo semestre de 2024, con un período de respuesta de 30 días para maximizar la tasa de participación.' },
  { titulo: 'Validación', texto: 'Los resultados fueron revisados por el equipo de medición de impacto de Ruta N para garantizar consistencia estadística y representatividad de la muestra.' },
]

function SectionHeader({ label, title, id, description }: { label: string; title: string; id: string; description?: string }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="ui-label" style={{ color: 'var(--rn-text-muted)' }}>{label}</span>
      <h2 id={id} className="section-heading">{title}</h2>
      {description && <p className="body-copy">{description}</p>}
    </div>
  )
}

function StaticBar({ value }: { value: number }) {
  return (
    <div style={{ height: 6, background: 'var(--rn-surface-muted)', overflow: 'hidden' }} aria-hidden="true">
      <div style={{ width: `${value}%`, height: '100%', background: 'var(--rn-lime)' }} />
    </div>
  )
}

export default function DatosImpacto() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div style={{ background: 'var(--rn-surface)', minHeight: '100vh', color: 'var(--rn-text)' }}>
      <header style={{ borderBottom: '1px solid var(--rn-border)', position: 'sticky', top: 0, zIndex: 50, background: 'var(--rn-surface)' }}>
        <div className="contenedor flex items-center justify-between gap-4" style={{ minHeight: 64 }}>
          <Link to="/" className="civic-link" style={{ color: 'var(--rn-text)', textDecoration: 'none', fontWeight: 600 }} aria-label="Volver a la página principal">← Volver al inicio</Link>
          <div className="flex items-center gap-3">
            <span style={{ fontWeight: 700 }}>Habilidades Digitales</span>
            <span aria-hidden="true" style={{ color: 'var(--rn-lime)', fontSize: '1.8rem', fontWeight: 900, lineHeight: 1 }}>ⁿ</span>
          </div>
        </div>
      </header>

      <main>
        <section className="on-dark" style={{ background: 'var(--rn-forest)', padding: 'clamp(3rem, 7vw, 6rem) 0' }}>
          <div className="contenedor flex flex-col gap-6">
            <span className="ui-label" style={{ color: 'var(--rn-text-on-dark-muted)' }}>Medición de impacto · 2024</span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2.7rem, 7vw, 5.5rem)', letterSpacing: '-0.04em', lineHeight: 0.95, color: '#ffffff', margin: 0, maxWidth: '12ch' }}>
              Datos del Talento <span style={{ color: 'var(--rn-lime)' }}>Digital 2024</span>
            </h1>
            <p style={{ color: 'var(--rn-text-on-dark-muted)', lineHeight: 1.6, maxWidth: '58ch', margin: 0 }}>
              Informe completo basado en la evaluación directa de 2.174 participantes del ecosistema Habilidades Digitales de Ruta N (Medellín).
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4" style={{ borderTop: '1px solid var(--rn-border-dark)', marginTop: '1rem' }}>
              {[['2.174', 'Participantes'], ['92%', 'Recomiendan'], ['65,3%', 'Atribuyen su éxito'], ['14', 'Países']].map(([valor, etiqueta]) => (
                <div key={etiqueta} style={{ padding: '1.5rem 1rem 0 0' }}>
                  <strong className="tabular" style={{ display: 'block', color: '#ffffff', fontSize: 'clamp(1.8rem, 4vw, 3rem)', lineHeight: 1 }}>{valor}</strong>
                  <span className="ui-label" style={{ color: 'var(--rn-text-on-dark-muted)' }}>{etiqueta}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="kpi-heading" className="py-12 md:py-20" style={{ borderBottom: '1px solid var(--rn-border)' }}>
          <div className="contenedor flex flex-col gap-8">
            <SectionHeader label="Indicadores principales" title="Métricas clave" id="kpi-heading" />
            <div className="grid md:grid-cols-3" style={{ border: '1px solid var(--rn-border)' }}>
              {KPI.map((item, index) => (
                <article key={item.etiqueta} style={{ padding: '2rem', borderLeft: index ? '1px solid var(--rn-border)' : 0 }}>
                  <strong className="tabular" style={{ display: 'block', color: index === 0 ? 'var(--rn-text)' : 'var(--rn-forest)', fontSize: 'clamp(2.8rem, 6vw, 4.5rem)', lineHeight: 1 }}>{item.valor}</strong>
                  <h3 style={{ fontSize: '1.1rem', margin: '0.75rem 0' }}>{item.etiqueta}</h3>
                  <p style={{ color: 'var(--rn-text-muted)', fontSize: '0.95rem', lineHeight: 1.55, margin: 0 }}>{item.descripcion}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="satisfaccion-heading" className="py-12 md:py-20" style={{ background: 'var(--rn-surface-alt)', borderBottom: '1px solid var(--rn-border)' }}>
          <div className="contenedor grid md:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-16 items-end">
            <div className="flex flex-col gap-8">
              <SectionHeader label="Nivel de satisfacción" title="¿Recomendaría Ruta N?" id="satisfaccion-heading" description="Distribución de respuestas de los 2.174 participantes ante la pregunta de recomendación." />
              <div style={{ borderLeft: '6px solid var(--rn-lime)', paddingLeft: '1.5rem' }}>
                <strong className="tabular" style={{ display: 'block', fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 0.9 }}>92%</strong>
                <p style={{ color: 'var(--rn-text-muted)', margin: '0.75rem 0 0' }}>2.001 de 2.174 participantes recomiendan activamente el programa.</p>
              </div>
            </div>
            <div className="flex flex-col gap-5">
              {SATISFACCION.map(item => (
                <div key={item.etiqueta} className="flex flex-col gap-2">
                  <div className="flex justify-between gap-4">
                    <span>{item.etiqueta}</span>
                    <span className="tabular ui-label">{item.participantes.toLocaleString('es-CO')} · {item.porcentaje}%</span>
                  </div>
                  <StaticBar value={item.porcentaje} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="atribucion-heading" className="py-12 md:py-20" style={{ borderBottom: '1px solid var(--rn-border)' }}>
          <div className="contenedor flex flex-col gap-8">
            <SectionHeader label="Impacto en trayectoria" title="¿En qué área impactó Ruta N?" id="atribucion-heading" description="De los 806 participantes que atribuyen su éxito al programa, estas son las áreas donde el impacto fue más significativo." />
            <div className="grid md:grid-cols-2 gap-4">
              {ATRIBUCION.map(item => (
                <article key={item.etiqueta} style={{ border: '1px solid var(--rn-border)', padding: '1.5rem' }}>
                  <div className="flex items-end justify-between gap-4" style={{ marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1rem', margin: 0 }}>{item.etiqueta}</h3>
                    <div><strong className="tabular" style={{ fontSize: '1.8rem' }}>{item.porcentaje}</strong> <span className="ui-label">{item.participantes} personas</span></div>
                  </div>
                  <StaticBar value={item.ancho} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="eco-heading" className="py-12 md:py-20" style={{ background: 'var(--rn-surface-alt)', borderBottom: '1px solid var(--rn-border)' }}>
          <div className="contenedor flex flex-col gap-8">
            <SectionHeader label="Composición del ecosistema" title="48 aliados, 4 categorías" id="eco-heading" description="Distribución de los aliados del ecosistema por área de participación." />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ECOSISTEMA_TIPOS.map(item => (
                <article key={item.etiqueta} style={{ background: 'var(--rn-surface)', border: '1px solid var(--rn-border)', padding: '1.5rem' }}>
                  <strong className="tabular" style={{ display: 'block', fontSize: '3rem', lineHeight: 1 }}>{item.cantidad}</strong>
                  <h3 style={{ fontSize: '1rem', margin: '0.75rem 0 1rem' }}>{item.etiqueta}</h3>
                  <StaticBar value={Math.round((item.cantidad / 48) * 100)} />
                  <span className="ui-label" style={{ color: 'var(--rn-text-muted)' }}>{Math.round((item.cantidad / 48) * 100)}% del ecosistema</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="geo-heading" className="py-12 md:py-20" style={{ borderBottom: '1px solid var(--rn-border)' }}>
          <div className="contenedor flex flex-col gap-8">
            <SectionHeader label="Presencia geográfica" title="14 países en el ecosistema" id="geo-heading" description="Red internacional de aliados que conecta talento local con el mercado tecnológico global." />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8" style={{ borderTop: '1px solid var(--rn-border)' }}>
              {PAISES_DATA.map(item => (
                <div key={item.pais} className="flex justify-between gap-4" style={{ padding: '0.9rem 0', borderBottom: '1px solid var(--rn-border)' }}>
                  <span>{item.pais}</span><strong className="tabular">{item.cantidad}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="metodologia-heading" className="py-12 md:py-20" style={{ background: 'var(--rn-surface-alt)', borderBottom: '1px solid var(--rn-border)' }}>
          <div className="contenedor grid md:grid-cols-[0.7fr_1.3fr] gap-10">
            <SectionHeader label="Metodología" title="Cómo se midió" id="metodologia-heading" />
            <div style={{ borderTop: '1px solid var(--rn-border)' }}>
              {METODOLOGIA.map(item => (
                <article key={item.titulo} style={{ padding: '1.5rem 0', borderBottom: '1px solid var(--rn-border)' }}>
                  <h3 style={{ fontSize: '1rem', margin: '0 0 0.5rem' }}>{item.titulo}</h3>
                  <p style={{ color: 'var(--rn-text-muted)', margin: 0, lineHeight: 1.6 }}>{item.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="on-dark" style={{ padding: '3rem 0', background: 'var(--rn-forest)' }}>
          <div className="contenedor flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 style={{ color: '#ffffff', fontSize: '1.6rem', margin: 0 }}>¿Quieres ser parte del ecosistema?</h2>
              <p style={{ color: 'var(--rn-text-on-dark-muted)', margin: '0.35rem 0 0' }}>Explora los programas activos y los aliados globales.</p>
            </div>
            <Link to="/" className="interactive" style={{ color: 'var(--rn-forest)', background: 'var(--rn-lime)', borderRadius: 4, padding: '0.8rem 1.5rem', textDecoration: 'none', fontWeight: 700 }}>Ver el ecosistema completo →</Link>
          </div>
        </section>
      </main>
    </div>
  )
}
