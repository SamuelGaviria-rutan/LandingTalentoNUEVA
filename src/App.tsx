import { useEffect, useRef, useState, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router'
import useEmblaCarousel from 'embla-carousel-react'

function HeroMetric({ value, label, suffix = '' }: { value: number; label: string; suffix?: string }) {
  const finalValue = `+${value}${suffix}`

  return (
    <div className="flex flex-col items-start gap-2 py-5 md:px-8 md:first:pl-0 md:border-l md:first:border-l-0" style={{ borderColor: 'var(--rn-border-dark)' }}>
      <span
        aria-label={finalValue}
        className="tabular"
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 900,
          fontSize: 'clamp(2.5rem, 4.5vw, 3.5rem)',
          color: '#ffffff',
          letterSpacing: '-0.03em',
          lineHeight: 1,
        }}
      >
        <span aria-hidden="true">+{value}{suffix}</span>
      </span>
      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: 'var(--rn-text-on-dark-muted)' }}>
        {label}
      </span>
    </div>
  )
}

// ── FAQ ──────────────────────────────────────────────────────────
const FAQS = [
  {
    pregunta: '¿Qué es Habilidades Digitales de Ruta N?',
    respuesta: 'Es la iniciativa insignia de formación en tecnología liderada por la Subdirección de Cultura y Conocimiento de Ruta N Medellín. Su propósito es democratizar el acceso al conocimiento especializado en Inteligencia Artificial, Automatización (RPA), Cloud Computing, Ciencia de Datos y Desarrollo de Software, conectando el talento de la ciudad con oportunidades laborales reales.',
  },
  {
    pregunta: '¿Los cursos y talleres son realmente 100% gratuitos?',
    respuesta: 'Sí. Todos los programas, bootcamps y eventos en el marco de Habilidades Digitales son articulados por Ruta N y sus aliados estratégicos como inversión social pública. Nunca se solicitan cobros de matrícula ni mensualidades.',
  },
  {
    pregunta: '¿Quiénes pueden participar?',
    respuesta: 'Ciudadanos residentes en Medellín y el Área Metropolitana interesados en fortalecer sus competencias digitales, sin importar si están comenzando desde cero, buscan actualizarse en su empleo actual o desean una reconversión laboral hacia el sector tecnológico. Algunos programas específicos tienen requisitos de edad o perfil.',
  },
  {
    pregunta: '¿Necesito conocimientos previos de programación para inscribirme?',
    respuesta: 'No para todos los cursos. Contamos con rutas para principiantes sin experiencia en código (como IA 100% Aplicada o Prompt Engineering) y rutas intermedias o avanzadas (como Machine Learning Fundamentals o el Laboratorio de IA Agéntica), donde sí se especifican requisitos técnicos previos.',
  },
  {
    pregunta: '¿Cómo sé cuál es la ruta o curso ideal para mi nivel?',
    respuesta: 'En la sección “Soy Ciudadano” puedes usar el Orientador Interactivo y elegir tu perfil: principiante, con bases básicas, en búsqueda de especialización o de empleo tech. El orientador te recomendará una ruta de fundamentos, automatización, especialización avanzada o reconversión laboral.',
  },
  {
    pregunta: '¿En qué modalidad y horarios se dictan los cursos?',
    respuesta: 'Los programas se ofrecen en modalidad virtual, híbrida y presencial en el Complejo Ruta N (Calle 67 # 52-20, Medellín). La mayoría cuenta con horarios flexibles, principalmente nocturnos entre semana y jornadas prácticas los sábados, diseñados para personas que estudian o trabajan.',
  },
  {
    pregunta: '¿Qué pasa si un curso ya finalizó o no alcancé cupo?',
    respuesta: 'Puedes consultar las grabaciones disponibles en la Biblioteca de Habilidades Virtuales dentro del catálogo de cursos y preinscribirte en las próximas cohortes marcadas como “Próximamente”.',
  },
  {
    pregunta: '¿Cómo me inscribo a un programa?',
    respuesta: 'Selecciona el curso de tu interés en el catálogo (puedes filtrar por categoría o estado: En curso, Próximamente o Finalizado) y haz clic en el botón de inscripción para completar el formulario de registro.',
  },
  {
    pregunta: '¿Entregan certificado al finalizar?',
    respuesta: 'Sí. Quienes aprueben las actividades del programa y cumplan con al menos el 80% de asistencia reciben una certificación digital verificable de asistencia o participación, coemitida por Ruta N y el aliado tecnológico correspondiente.',
  },
  {
    pregunta: '¿Por qué canales recibiré información sobre mi inscripción y nuevas convocatorias?',
    respuesta: 'Principalmente a través de WhatsApp, el canal preferido por el 73% de la comunidad, y correo electrónico, utilizado por el 68,6%.',
  },
  {
    pregunta: '¿Cómo me conecta Ruta N con oportunidades laborales reales?',
    respuesta: 'A través de alianzas con organizaciones como Smart Talent IT, Generation Colombia y empresas del Distrito CTI, compartimos perfiles de egresados destacados en ferias de empleo exclusivas, jornadas de revisión de portafolio y convocatorias cerradas.',
  },
  {
    pregunta: '¿Qué resultados reales han logrado los egresados?',
    respuesta: 'Según el Informe Estratégico de Medición de Impacto, con 2.174 participantes evaluados hasta 2025, el 92% recomienda los programas; 806 profesionales atribuyen su avance laboral al impulso de Ruta N; 842 optimizaron procesos en sus empresas; el 44,5% reportó impacto laboral positivo directo y el 77% afirma que Ruta N conecta la formación con oportunidades reales.',
  },
  {
    pregunta: '¿Puedo descargar el informe completo de impacto?',
    respuesta: 'Sí. En la sección Panel de Análisis de Impacto encuentras el botón “Descargar Informe Estratégico PDF” para consultar los indicadores detallados.',
  },
  {
    pregunta: '¿Cómo puede participar mi empresa en el programa?',
    respuesta: 'En la sección “Soy Empresa” ofrecemos tres frentes sin costo de matrícula: formar a tu equipo en IA, RPA, Cloud y Datos; encontrar talento certificado en nuestro banco de egresados y ferias de empleo; o ser aliado estratégico para codiseñar cursos, bootcamps y retos de innovación abierta.',
  },
  {
    pregunta: '¿Qué beneficios adicionales ofrecen los aliados del ecosistema?',
    respuesta: 'Según el aliado y el programa, los participantes pueden acceder a licencias académicas, créditos en la nube, mentorías individuales, acceso preferente a procesos de selección, descuentos en certificaciones, becas parciales e insignias digitales verificables.',
  },
  {
    pregunta: '¿Cuánto tiempo tarda Ruta N en responder una solicitud empresarial?',
    respuesta: 'Al enviar el Formulario Express para Empresas, un profesional de Ruta N se pondrá en contacto en menos de 24 horas hábiles.',
  },
  {
    pregunta: '¿Cómo asisto a las Masterclasses, WorkLabs y encuentros presenciales?',
    respuesta: 'En la sección de Próximos Eventos puedes consultar la fecha, el horario y la modalidad (virtual, híbrida o presencial en el Complejo Ruta N) y reservar tu cupo directamente mientras haya disponibilidad.',
  },
  {
    pregunta: '¿Cómo puedo proponer nuevos temas o tecnologías para los próximos cursos?',
    respuesta: 'En la sección Encuesta de Talento Digital Medellín puedes votar en tiempo real por los programas que te gustaría que se abrieran en las siguientes convocatorias y diligenciar la encuesta completa de la Subdirección de Cultura y Conocimiento.',
  },
  {
    pregunta: '¿Cómo protegen mis datos personales?',
    respuesta: 'Todos los registros, encuestas y formularios de contacto cumplen estrictamente con la Política de Privacidad y Tratamiento de Datos Personales de la Corporación Ruta N, bajo la Ley 1581 de 2012 (Habeas Data).',
  },
  {
    pregunta: '¿Cuáles son los canales oficiales de contacto y ubicación presencial?',
    respuesta: 'Sede: Complejo Ruta N, Calle 67 # 52-20, Distrito de Innovación de Medellín, cerca de la estación Hospital del Metro y de Metroplús. Correo: talentodigital@rutanmedellin.org. PBX: (+57) 604 510 6800. Sitio web: www.rutanmedellin.org.',
  },
]

const FAQ_GROUPS = [
  { id: 'programa', label: 'El programa', indexes: [0, 1, 2, 3, 4, 5, 18] },
  { id: 'inscripcion', label: 'Inscripción y cursos', indexes: [6, 7, 8, 9, 16, 17, 19] },
  { id: 'resultados', label: 'Resultados y empleo', indexes: [10, 11, 12] },
  { id: 'empresas', label: 'Empresas', indexes: [13, 14, 15] },
] as const

type FaqGroupId = typeof FAQ_GROUPS[number]['id']

function FaqSection() {
  const [open, setOpen] = useState<number | null>(null)
  const [activeGroup, setActiveGroup] = useState<FaqGroupId>('programa')
  const group = FAQ_GROUPS.find((item) => item.id === activeGroup) ?? FAQ_GROUPS[0]

  const selectGroup = (id: FaqGroupId) => {
    setActiveGroup(id)
    setOpen(null)
  }

  const onTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % FAQ_GROUPS.length
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + FAQ_GROUPS.length) % FAQ_GROUPS.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = FAQ_GROUPS.length - 1
    else return

    event.preventDefault()
    const next = FAQ_GROUPS[nextIndex]
    selectGroup(next.id)
    document.getElementById(`faq-tab-${next.id}`)?.focus()
  }

  return (
    <section
      aria-labelledby="faq-heading"
      style={{ borderTop: '1px solid var(--rn-border)', background: 'var(--rn-surface-alt)' }}
      className="py-12 md:py-20"
      id="faq"
    >
      <div className="contenedor">
        <div className="grid lg:grid-cols-[0.8fr_2fr] gap-8 lg:gap-16 items-start">
          <div className="flex flex-col gap-4 lg:sticky lg:top-24">
            <h2 id="faq-heading" className="section-heading">Preguntas frecuentes</h2>
            <p className="body-copy">
              Encuentra respuestas a las preguntas más comunes sobre las formaciones, inscripciones y oportunidades de habilidades digitales.
            </p>
          </div>

          <div className="flex flex-col gap-6 min-w-0">
            <div role="tablist" aria-label="Categorías de preguntas frecuentes" className="flex flex-wrap gap-2">
              {FAQ_GROUPS.map((item, index) => {
                const isActive = item.id === activeGroup
                return (
                  <button
                    key={item.id}
                    id={`faq-tab-${item.id}`}
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`faq-tabpanel-${item.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => selectGroup(item.id)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                    className="interactive ui-label"
                    style={{
                      minHeight: 44,
                      padding: '0.6rem 1rem',
                      borderRadius: 4,
                      border: `1px solid ${isActive ? 'var(--rn-forest)' : 'var(--rn-border)'}`,
                      background: isActive ? 'var(--rn-forest)' : 'transparent',
                      color: isActive ? '#ffffff' : 'var(--rn-text-muted)',
                      cursor: 'pointer',
                    }}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>

          <div
            id={`faq-tabpanel-${activeGroup}`}
            role="tabpanel"
            aria-labelledby={`faq-tab-${activeGroup}`}
            style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid var(--rn-border)' }}
          >
            {group.indexes.map((faqIndex) => {
              const f = FAQS[faqIndex]
              const isOpen = open === faqIndex
              return (
                <div
                  key={f.pregunta}
                  role="listitem"
                  style={{ borderBottom: '1px solid var(--rn-border)' }}
                >
                  <button
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faqIndex}`}
                    id={`faq-btn-${faqIndex}`}
                    onClick={() => setOpen(isOpen ? null : faqIndex)}
                    className="interactive"
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
                      minHeight: 64, padding: '1rem 0', background: 'transparent',
                      border: 'none', cursor: 'pointer', textAlign: 'left',
                    }}
                  >
                    <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '1.125rem', color: 'var(--rn-text)', lineHeight: 1.35 }}>
                      {f.pregunta}
                    </span>
                    <span
                      aria-hidden="true"
                      style={{
                        flexShrink: 0, width: 24, height: 24,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'transform 180ms ease-out',
                        transform: isOpen ? 'rotate(45deg)' : 'none',
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M9 2v14M2 9h14" stroke="var(--rn-forest)" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </span>
                  </button>

                  <div
                    id={`faq-panel-${faqIndex}`}
                    role="region"
                    aria-labelledby={`faq-btn-${faqIndex}`}
                    hidden={!isOpen}
                    style={{ padding: isOpen ? '0 3rem 1.5rem 0' : 0 }}
                  >
                    <p style={{ maxWidth: '65ch', fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '1.125rem', color: 'var(--rn-text-muted)', lineHeight: 1.55, margin: 0 }}>
                      {f.respuesta}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Testimonios ──────────────────────────────────────────────────
const TESTIMONIOS = [
  {
    cita: 'Participar en el Bootcamp de IA aplicada con Claude Code de Ruta N fue muy enriquecedor. Era mi primer acercamiento con esta herramienta y me ayudó a romper la barrera mental de que solo quienes saben programar pueden construir soluciones tecnológicas. Durante el reto logré desarrollar una aplicación útil, con potencial para seguir evolucionándola en mi día a día laboral. Agradezco a Ruta N por abrir estos espacios de formación y darnos acceso a este tipo de conocimiento.',
    nombre: 'Laura Soto',
    rol: 'Consultora en Transformación Comercial',
  },
  {
    cita: 'El acompañamiento de Ruta N durante todo el proceso formativo para desarrollar habilidades tecnológicas en tiempos de la inteligencia artificial fue maravilloso. Tener la oportunidad de aplicar lo aprendido en proyectos y retos reales nos permite desarrollar conocimientos, llevarlos al mundo real e incluso monetizarlos. Además, es de resaltar el acompañamiento posterior, que crea oportunidades laborales para los talentos destacados.',
    nombre: 'Jennifer Salazar Duque',
    rol: 'Especialista en Finanzas y Proyectos',
  },
  {
    cita: 'Esta formación me permitió ampliar mi visión sobre el potencial de la inteligencia artificial, no solo como una herramienta, sino como una oportunidad para crear, innovar y desarrollar soluciones con mayor impacto. Me dio la confianza para explorar nuevas tecnologías, potenciar mi creatividad y llevar ideas que tenía en mente a proyectos concretos. Valoro mucho el apoyo de Ruta N por hacer accesibles estos espacios de aprendizaje y por su acompañamiento durante y después de la formación.',
    nombre: 'Alejandra Riaño',
    rol: 'Full Stack Developer',
  },
]

function TestimonioCard({
  testimonio,
  destacado = false,
}: {
  testimonio: typeof TESTIMONIOS[number]
  destacado?: boolean
}) {
  const fondo = destacado ? 'var(--rn-forest)' : 'var(--rn-surface)'
  const texto = destacado ? '#ffffff' : 'var(--rn-text)'
  const textoSecundario = destacado ? 'var(--rn-text-on-dark-muted)' : 'var(--rn-text-muted)'
  const borde = destacado ? 'var(--rn-forest)' : 'var(--rn-border)'

  return (
    <blockquote
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: fondo,
        border: `1px solid ${borde}`,
        borderRadius: 8,
        margin: 0,
        padding: destacado ? 'clamp(1.75rem, 4vw, 3rem)' : 'clamp(1.5rem, 3vw, 2rem)',
        minHeight: destacado ? 360 : 340,
        display: 'grid',
        gridTemplateRows: 'auto 1fr auto',
        gap: destacado ? '2rem' : '1.75rem',
        height: '100%',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          color: destacado ? 'var(--rn-lime)' : 'var(--rn-forest)',
          display: 'block',
          fontFamily: 'Georgia, serif',
          fontSize: destacado ? 96 : 72,
          lineHeight: 0.55,
          height: destacado ? 56 : 44,
        }}
      >
        “
      </span>
      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontWeight: 400,
          fontSize: destacado ? '1.5rem' : '1.125rem',
          color: texto,
          lineHeight: destacado ? 1.45 : 1.55,
          maxWidth: destacado ? '60ch' : '65ch',
          margin: 0,
          textWrap: 'pretty',
        }}
      >
        {testimonio.cita}
      </p>
      <footer
        className="flex items-start gap-4"
        style={{ borderTop: `1px solid ${destacado ? 'var(--rn-border-dark)' : 'var(--rn-border)'}`, paddingTop: '1rem' }}
      >
        <div className="flex flex-col gap-1 min-w-0">
          <cite
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1rem',
              color: texto,
              fontStyle: 'normal',
              lineHeight: 1.25,
            }}
          >
            {testimonio.nombre}
          </cite>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: textoSecundario, lineHeight: 1.4 }}>
            {testimonio.rol}
          </span>
        </div>
      </footer>
    </blockquote>
  )
}

function TestimoniosSection() {
  return (
    <section
      aria-labelledby="testimonios-heading"
      style={{ borderTop: '1px solid var(--rn-border)', background: 'var(--rn-surface)' }}
      className="py-12 md:py-20"
      id="testimonios"
    >
      <div className="contenedor flex flex-col gap-6 md:gap-8">

        {/* Header */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-3">

            <h2 id="testimonios-heading" className="section-heading">
              El talento tiene algo que contar
            </h2>
            <p className="body-copy">
              Historias de personas y organizaciones que han encontrado en habilidades digitales nuevas herramientas, conocimientos y oportunidades para transformar su camino.
            </p>
          </div>
        </div>

        <TestimoniosCarousel />

        <div className="hidden md:grid md:grid-cols-2 gap-4">
          {TESTIMONIOS.map((testimonio, index) => (
            <div key={testimonio.nombre} className={index === 0 ? 'md:col-span-2' : ''}>
              <TestimonioCard testimonio={testimonio} destacado={index === 0} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Impacto ──────────────────────────────────────────────────────
const IMPACTO_SECUNDARIOS = [
  {
    valor: '65,3%',
    etiqueta: 'Atribuyen su Éxito a Ruta N',
    descripcion: '806 de 2.174 profesionales confirman el impulso directo del programa en su trayectoria',
  },
  {
    valor: '48',
    etiqueta: 'Aliados Globales',
    descripcion: 'Empresas e instituciones activas del ecosistema en América, Europa y Asia',
  },
  {
    valor: '14',
    etiqueta: 'Países del Ecosistema',
    descripcion: 'Red internacional que conecta talento local con oportunidades en el mundo',
  },
  {
    valor: '4',
    etiqueta: 'Áreas de Formación',
    descripcion: 'Empresas tecnológicas, formadores, atracción de talento y servicios de empleo articulados',
  },
]

function ImpactoSection() {
  return (
    <section
      aria-labelledby="impacto-heading"
      style={{ background: 'var(--rn-lime)', color: 'var(--rn-forest)' }}
      className="py-12 md:py-20"
      id="impacto"
    >
      <div className="contenedor flex flex-col gap-8 md:gap-12">
        <div className="flex flex-col gap-3">
          <h2 id="impacto-heading" className="section-heading">
            Medición de Impacto del Talento Digital
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: 'var(--rn-forest)', lineHeight: 1.5, margin: 0, maxWidth: '65ch' }}>
              Cifras derivadas de una evaluación directa a 2.174 participantes del ecosistema Habilidades Digitales Ruta N.
            </p>
            <span className="ui-label" style={{ whiteSpace: 'nowrap' }}>Datos de 2024</span>
          </div>
        </div>

        <dl className="grid md:grid-cols-2 m-0 p-0" style={{ borderTop: '1px solid rgba(37,61,54,0.3)', borderBottom: '1px solid rgba(37,61,54,0.3)' }}>
          <div className="flex flex-col gap-4 py-8 md:pr-10">
            <dd className="tabular" style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(4rem, 8vw, 6rem)', letterSpacing: '-0.03em', lineHeight: 0.9 }}>
              2.174
            </dd>
            <dt style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '1rem' }}>Participantes Evaluados</dt>
            <p style={{ maxWidth: '58ch', fontSize: '1rem', lineHeight: 1.55, margin: 0 }}>
              Muestra representativa de talento digital activo en Medellín y el área metropolitana, la base de toda la medición de impacto del programa.
            </p>
          </div>
          <div className="flex flex-col gap-4 py-8 md:pl-10 border-t md:border-t-0 md:border-l" style={{ borderColor: 'rgba(37,61,54,0.3)' }}>
            <dd className="tabular" style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(4rem, 8vw, 6rem)', letterSpacing: '-0.03em', lineHeight: 0.9 }}>
              92%
            </dd>
            <dt style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '1rem' }}>Recomiendan el Programa</dt>
            <p style={{ maxWidth: '58ch', fontSize: '1rem', lineHeight: 1.55, margin: 0 }}>
              De los participantes está Muy de acuerdo o De acuerdo en recomendar Ruta N a colegas y conocidos de su entorno.
            </p>
          </div>
        </dl>

        <dl className="grid sm:grid-cols-2 lg:grid-cols-4 m-0 p-0">
          {IMPACTO_SECUNDARIOS.map((m) => (
            <div key={m.etiqueta} className="flex flex-col gap-3 py-6 md:px-6 md:first:pl-0 border-t lg:border-t-0 lg:border-l lg:first:border-l-0" style={{ borderColor: 'rgba(37,61,54,0.3)' }}>
              <dd className="tabular" style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '3rem', letterSpacing: '-0.03em', lineHeight: 1 }}>
                {m.valor}
              </dd>
              <dt style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '1rem', lineHeight: 1.3 }}>{m.etiqueta}</dt>
              <p style={{ fontSize: '1rem', lineHeight: 1.5, margin: 0 }}>{m.descripcion}</p>
            </div>
          ))}
        </dl>

        <div>
          <Link
            to="/datos-de-impacto"
            aria-label="Ver todos los datos de impacto del programa Habilidades Digitales"
            className="interactive"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              minHeight: 48, padding: '0.7rem 1.5rem',
              fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '1rem',
              color: '#ffffff', background: 'var(--rn-forest)',
              border: 0, borderRadius: 4, textDecoration: 'none',
            }}
          >
            Ver todos los datos →
          </Link>
        </div>
      </div>
    </section>
  )
}

// ── Data ────────────────────────────────────────────────────────
const PAISES = ['Colombia', 'EE.UU.', 'Rusia', 'Argentina', 'Reino Unido', 'Brasil', 'Nicaragua', 'Alemania', 'Chile', 'Costa Rica', 'India', 'Ecuador', 'Suiza', 'Europa'] as const
const TIPOS  = ['Empresas', 'Formadores', 'Atracción', 'Servicios de empleo'] as const

type Pais = typeof PAISES[number]
type Tipo = typeof TIPOS[number]

interface Aliado {
  nombre: string
  descripcion: string
  pais: Pais
  tipos: Tipo[]
  logo: string
  color: string
  tecnologia: string
  beneficios: string
  web?: string
  social?: string
}

const ALIADOS: Aliado[] = [
  {
    nombre: "Pix Robotics",
    descripcion: "Se especializa en soluciones de automatización inteligente y análisis empresarial. Su enfoque principal es ayudar a las organizaciones a optimizar procesos, mejorar la eficiencia y liberar tiempo para actividades estratégicas. Entre sus servicios destacados se encuentran: 1. PIX RPA: Una plataforma avanzada para la automatización de procesos empresariales, diseñada para reducir tareas rutinarias y aumentar la productividad. 2. PIX BI: Herramientas de inteligencia empresarial que facilitan la toma de decisiones basadas en datos. 3.Gestión de Procesos: Soluciones para digitalizar, analizar y optimizar flujos empresariales.\r\nTambién fomenta una comunidad de aprendizaje y desarrollo, ofreciendo cursos gratuitos, programas de apoyo universitario y eventos para usuarios. Su misión es transformar industrias y promover la innovación continua mediante la integración de tecnología avanzada.",
    pais: "Rusia",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Automatización Robótica de Procesos (RPA) & IA",
    beneficios: "",
    web: "https://pixrobotics.com/",
    social: "https://www.linkedin.com/company/pix-robotics-latam/posts/?feedView=all"
  },
  {
    nombre: "CloudFactory",
    descripcion: "Empresa global fundada en 2010, especializada en soluciones de inteligencia artificial (IA) y servicios de anotación de datos. Su enfoque combina tecnología avanzada con experiencia humana para ayudar a las organizaciones a desarrollar modelos de IA confiables y escalables. Entre sus servicios destacados se encuentran: 1. Plataforma de Datos de IA: Creación y preparación de conjuntos de datos estructurados de alta calidad para mejorar la precisión y el rendimiento de los modelos de IA. 2. Generative AI Services: Servicios para optimizar modelos de IA generativa mediante la curación de datos, etiquetado preciso y ajuste fino de modelos. 3. Model Oversight: Supervisión y gestión de modelos de IA en producción para garantizar un rendimiento óptimo y resultados confiables\r\nTambién se dedica a capacitar y conectar talento global con oportunidades en línea, promoviendo un impacto social positivo. Su sede principal está en Durham, Carolina del Norte, y cuenta con más de 700 clientes en todo el mundo.",
    pais: "Reino Unido",
    tipos: [
      "Formadores",
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Infraestructura de Datos y Etiquetado para Machine Learning",
    beneficios: "",
    web: "https://www.cloudfactory.com/",
    social: "https://www.linkedin.com/company/cloud-factory-a-s/"
  },
  {
    nombre: "Softserve",
    descripcion: "Es una empresa global de tecnología fundada en 1993, especializada en consultoría y desarrollo de software. Su enfoque principal es ayudar a las empresas a acelerar su transformación digital mediante soluciones innovadoras y personalizadas. Entre sus servicios destacados se encuentran: 1. Inteligencia Artificial y Machine Learning: Desarrollo de modelos avanzados para optimizar procesos y mejorar la toma de decisiones. 2. Computación en la Nube: Implementación y gestión de soluciones en la nube para mayor escalabilidad y eficiencia. 3. Big Data y Análisis: Procesamiento y análisis de grandes volúmenes de datos para obtener insights estratégicos. 4. Ciberseguridad: Protección de datos y sistemas frente a amenazas digitales. 5. Diseño de Experiencia de Usuario (UX): Creación de interfaces intuitivas y atractivas para mejorar la interacción con los usuarios.  SoftServe tiene su sede en Austin, Texas, y Lviv, Ucrania, y opera en más de 14 países con más de 12,000 empleados. La empresa colabora con clientes de diversas industrias, como servicios financieros, salud, retail y manufactura, ofreciendo soluciones adaptadas a sus necesidades específicas",
    pais: "EE.UU.",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Cloud Computing, DevOps & Desarrollo de Software Avanzado",
    beneficios: "",
    web: "https://www.softserveinc.com/en-us",
    social: "https://www.linkedin.com/company/softserve/"
  },
  {
    nombre: "CI&T",
    descripcion: "Especializada en transformación tecnológica, fundada en 1995. Su enfoque principal es ayudar a las organizaciones a navegar y co-crear soluciones innovadoras en cada etapa de su viaje tecnológico. Entre sus servicios destacados se encuentran: 1. Modernización de aplicaciones: Actualización de sistemas para mejorar su rendimiento y adaptabilidad. 2. Servicios en la nube: Implementación y gestión de soluciones escalables y seguras. 3. Datos e inteligencia artificial: Análisis avanzado y desarrollo de modelos de IA para optimizar procesos empresariales. 4. Experiencia del cliente: Diseño de estrategias centradas en el usuario para mejorar la interacción y satisfacción. 5. Innovación digital: Creación de productos digitales y estrategias para impulsar el crecimiento empresarial.\r\nOpera en más de 25 países y cuenta con más de 6,500 empleados. Su plataforma propietaria, CI&T Flow, combina inteligencia artificial y experiencia humana para maximizar la productividad y acelerar los resultados. Además, la empresa está comprometida con la diversidad y la inclusión, promoviendo iniciativas como los principios de empoderamiento de las mujeres de la ONU.",
    pais: "Brasil",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Arquitectura en la Nube & Transformación Digital Lean",
    beneficios: "",
    web: "https://ciandt.com/co/",
    social: "https://www.linkedin.com/company/ciandt/?originalSubdomain=co"
  },
  {
    nombre: "Roca Alliances/ Kaseya",
    descripcion: "Empresa especializada en la creación de equipos de trabajo transfronterizos y estrategias de generación de demanda basadas en datos. Su enfoque principal es ayudar a las organizaciones a expandirse globalmente mediante la construcción de equipos de alto rendimiento y el desarrollo de estrategias de crecimiento empresarial. Servicios principales: 1. Equipos transfronterizos: Roca Alliances forma equipos con talento diverso en América Latina, facilitando la colaboración y la expansión en múltiples mercados. 2. Generación de demanda: Implementación de estrategias personalizadas para atraer prospectos de alta calidad y optimizar el retorno de inversión en marketing. 3. Soluciones de expansión: Modelos como Build, Operate and Transfer (BOT), reclutamiento y análisis de talento para ayudar a las empresas a escalar sus operaciones en la región. 4. Sindicación de contenido: Creación y distribución de contenido relevante para alcanzar audiencias estratégicas mediante procesos digitales avanzados. 5. Optimización de ventas: Aplicación de metodologías como BANT (Presupuesto, Autoridad, Necesidad y Tiempo) para maximizar la conversión de prospectos en clientes.",
    pais: "Nicaragua",
    tipos: [
      "Atracción",
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Ciberseguridad & Gestión Automatizada de Infraestructura TI",
    beneficios: "",
    web: "https://rocaalliances.com/",
    social: "https://www.linkedin.com/company/business-solutions-roca-alliances/?originalSubdomain=co"
  },
  {
    nombre: "Aimpoint Digital",
    descripcion: "Es una firma líder en consultoría de datos e inteligencia artificial, especializada en ayudar a las organizaciones a maximizar el valor de sus datos. Su enfoque combina tecnología avanzada con estrategias personalizadas para resolver problemas complejos y generar resultados medibles. Entre sus servicios destacados se encuentran:\r\n1. Consultoría en análisis de datos: Desarrollo de soluciones analíticas que automatizan procesos y generan insights accionables. 2. Ingeniería de datos: Construcción de infraestructuras modernas para gestionar y optimizar grandes volúmenes de datos. 3. Investigación operativa: Aplicación de modelos matemáticos avanzados para mejorar la toma de decisiones empresariales. 4. Soluciones de inteligencia artificial: Implementación de sistemas de IA tradicionales y generativos para impulsar la innovación y el crecimiento.\r\nAimpoint Digital trabaja con empresas de diversas industrias, ayudándolas a transformar desafíos en oportunidades mediante el uso estratégico de datos y tecnología. ",
    pais: "EE.UU.",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Analítica Avanzada, Ciencia de Datos & Business Intelligence",
    beneficios: "",
    web: "https://www.aimpointdigital.com/",
    social: "https://www.linkedin.com/company/aimpoint-inc/"
  },
  {
    nombre: "SproutLoud / Ansira",
    descripcion: "SproutLoud, ahora parte de Ansira, es una empresa líder en soluciones de marketing distribuido y local. Su enfoque principal es ayudar a las marcas a conectar con mercados locales a través de herramientas tecnológicas avanzadas y servicios personalizados. Entre sus servicios destacados se encuentran: 1. Plataforma de Marketing Distribuido: Facilita la creación, personalización y ejecución de campañas de marketing localizadas con contenido alineado a la marca. 2. Gestión de Incentivos: Simplifica la administración de programas de incentivos y financiamiento local para maximizar el impacto en los canales de distribución 3. Soluciones de Marketing Local: Ofrece herramientas para atraer y conectar con audiencias locales, optimizando la participación de socios y empleados en la promoción de la marca.\r\nAnsira, al integrar SproutLoud, se posiciona como un líder global en el ecosistema de marketing distribuido, ofreciendo una plataforma robusta y servicios profesionales para sincronizar estrategias a nivel corporativo y local.",
    pais: "EE.UU.",
    tipos: [
      "Atracción",
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Automatización de Mercadeo Basada en Datos (SaaS)",
    beneficios: "",
    web: "https://ansira.com/",
    social: "https://www.linkedin.com/company/ansira/"
  },
  {
    nombre: "Servicios remotos SAS (Anequim)",
    descripcion: "Empresa mexicana especializada en la contratación de profesionales remotos para trabajar con clientes en Estados Unidos y Canadá. Su enfoque principal es ofrecer oportunidades laborales a talento bilingüe, permitiendo el crecimiento profesional en diversas áreas como servicio al cliente, contabilidad, administración y marketing. Servicios principales: 1. Empleo remoto: Anequim proporciona estabilidad laboral con contratos a tiempo completo y cumplimiento de regulaciones mexicanas. 2. Diversidad de áreas: Ofrece oportunidades en sectores como mercadotecnia, contaduría, servicio al cliente y administración. 3. Crecimiento profesional: Sus puestos incluyen posibilidades de desarrollo y promoción dentro de la empresa. 4. Balance entre vida y carrera: Promueve un esquema de trabajo flexible con horarios definidos y beneficios adicionales",
    pais: "EE.UU.",
    tipos: [
      "Servicios de empleo",
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Automatización de Back-Office & Plataformas CRM",
    beneficios: "",
    web: "https://anequim.net/",
    social: "https://www.linkedin.com/company/anequimus/posts/?feedView=all"
  },
  {
    nombre: "SAP",
    descripcion: "Empresa líder en tecnología y software empresarial, especializada en soluciones para la gestión de negocios. Su enfoque principal es ayudar a las organizaciones a optimizar procesos, mejorar la eficiencia y tomar decisiones estratégicas basadas en datos. Entre sus servicios destacados se encuentran: 1.SAP Cloud Solutions: Plataformas en la nube para la gestión empresarial, incluyendo ERP, CRM y análisis de datos. 2.  SAP Business Technology Platform: Soluciones de inteligencia artificial, machine learning y automatización para impulsar la innovación. 3.SAP S/4HANA: Sistema de planificación de recursos empresariales (ERP) que permite una gestión integrada y en tiempo real. 4. SAP Customer Experience: Herramientas para mejorar la relación con clientes y optimizar estrategias de ventas y marketing. 5. SAP Supply Chain Management: Soluciones para la gestión eficiente de la cadena de suministro y logística.\r\nCuenta con más de 20,000 expertos en servicios y soporte, ofreciendo soluciones personalizadas para empresas de todos los tamaños. Su tecnología es utilizada por organizaciones en diversas industrias, desde manufactura y retail hasta salud y finanzas",
    pais: "Alemania",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Sistemas ERP Inteligentes, Computación en la Nube & Big Data",
    beneficios: "",
    web: "https://www.sap.com/latinamerica/index.html?geotargering_redirect=true",
    social: "https://www.linkedin.com/company/sap/"
  },
  {
    nombre: "Pragma",
    descripcion: "Es una empresa colombiana con más de 28 años de experiencia en transformación digital, especializada en el desarrollo de soluciones tecnológicas para bancos, retailers y otras industrias. Su enfoque principal es mejorar la vida de las personas mediante la creación de experiencias digitales memorables y la optimización de procesos empresariales.\r\nServicios principales: 1. Ingeniería de software: Desarrollo de aplicaciones móviles y web para alcanzar objetivos de negocio. 2. Ciencia de datos: Análisis avanzado para obtener valor estratégico de los datos. 3. Cloud: Soluciones en la nube para reducir costos, automatizar procesos y mejorar la seguridad. 4. Comercio digital: Creación de e-commerce, marketplaces y apps transaccionales. 5. Diseño y experiencia (UX/UI): Estrategias para incrementar ventas y fidelización mediante activos digitales sostenibles. 6. Consultoría: Innovación y estrategias ejecutables que integran tecnología, mercado y negocio. 7. Outsourcing de talento TI: Equipos especializados para acelerar proyectos de desarrollo.\r\nPragma se destaca por su compromiso con la educación y el crecimiento profesional, promoviendo iniciativas sociales y el desarrollo de talento en América Latina.",
    pais: "Colombia",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Transformación Digital, Arquitecturas Cloud & Aplicaciones a Medida",
    beneficios: "",
    web: "https://www.pragma.co/",
    social: "https://www.linkedin.com/company/somospragma/posts/?feedView=all"
  },
  {
    nombre: "Perficient",
    descripcion: "Consultora digital global que se especializa en transformar cómo las empresas más grandes del mundo conectan con sus clientes y expanden sus negocios. Con más de 40 ubicaciones globales y miles de estrategas y tecnólogos, Perficient ofrece soluciones integrales para impulsar la innovación y la eficiencia empresarial.\r\nServicios principales: 1. Transformación digital: Ayuda a las empresas a adaptarse y competir en un entorno digital cambiante. 2. Integración en la nube: Soluciones para optimizar procesos y mejorar la escalabilidad. 3. Análisis de datos: Herramientas para tomar decisiones informadas basadas en datos. 4. Innovación y desarrollo de productos: Creación de nuevos productos y líneas de negocio para entrar en mercados emergentes. 5. Experiencia del cliente y marketing digital: Estrategias para adquirir, involucrar y retener clientes a través de múltiples puntos de contacto",
    pais: "Colombia",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Metodologías Ágiles de Desarrollo, DevOps & Nube",
    beneficios: "",
    web: "https://www.perficient.com/",
    social: "https://www.linkedin.com/company/perficient/"
  },
  {
    nombre: "Factor IT",
    descripcion: "Es una empresa tecnológica especializada en soluciones digitales y transformación empresarial. Su enfoque principal es ayudar a las organizaciones a mantenerse competitivas en un mercado en constante evolución mediante el uso de datos, inteligencia artificial y servicios digitales innovadores.\r\nServicios principales: 1. Transformación y desarrollo digital: Optimización de procesos empresariales para adaptarse a las demandas del mercado. 2. Data & Analytics: Generación de conocimiento accionable a partir de datos para tomar decisiones informadas. 3. Consultoría estratégica: Alineación de objetivos comerciales con las mejores prácticas del mercado. 4. Soporte y continuidad: Garantía de eficiencia operativa mediante soporte técnico especializado.",
    pais: "Chile",
    tipos: [
      "Atracción",
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Integración de Sistemas Corporativos & Optimización TI",
    beneficios: "",
    web: "https://factorit.com/",
    social: "https://www.linkedin.com/company/factoritlatam/?originalSubdomain=co"
  },
  {
    nombre: "Software One",
    descripcion: "Es una empresa global líder en soluciones tecnológicas y servicios de gestión de software y nube. Su enfoque principal es ayudar a las organizaciones a optimizar sus operaciones tecnológicas, reducir costos y acelerar su transformación digital. SoftwareOne opera en más de 90 países, cuenta con más de 9,000 empleados y atiende a más de 65,000 clientes en todo el mundo. Su compromiso con la excelencia y las alianzas estratégicas con los principales proveedores tecnológicos lo posicionan como un socio confiable para empresas de todos los tamaños. Entre sus servicios destacados se encuentran:1. Gestión de activos de TI (ITAM): Optimización del uso y consumo de software empresarial para maximizar el valor de las inversiones tecnológicas. 2. Servicios en la nube: Implementación, migración y modernización de aplicaciones en la nube, con soporte continuo para garantizar eficiencia y seguridad. 3. Transformación digital: Soluciones personalizadas para modernizar infraestructuras, aplicaciones y procesos empresariales. 4. Plataforma PyraCloud: Herramienta que proporciona inteligencia procesable basada en datos, visibilidad de costos y control en la adquisición de software.  5. Servicios de inteligencia artificial y análisis de datos: Ayuda a las empresas a aprovechar el poder de los datos y la IA para mejorar la toma de decisiones y la innovación.",
    pais: "Colombia",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Computación en la Nube (FinOps, Migración Cloud) & Gestión de Activos",
    beneficios: "",
    web: "https://www.softwareone.com/es-co",
    social: "https://www.linkedin.com/company/software-one/"
  },
  {
    nombre: "Apex IT",
    descripcion: "Es una empresa global de consultoría estratégica especializada en soluciones digitales que transforman la experiencia de clientes, empleados, ciudadanos y estudiantes. Su enfoque principal es ayudar a las organizaciones a optimizar procesos y mejorar la eficiencia mediante tecnología avanzada y estrategias personalizadas.\r\nServicios principales: 1. Consultoría estratégica: Planificación táctica y evaluación de despliegues tecnológicos existentes para maximizar el valor organizacional. 2. Implementación de tecnología: Metodologías flexibles para garantizar resultados transparentes y eficientes 3. Servicios gestionados: Soporte continuo para maximizar los beneficios incrementales tras la implementación de tecnología. 4. Gestión de datos maestros (MDM): Estrategias para mejorar la experiencia de clientes y empleados mediante soluciones de datos integradas. 5. Migraciones a la nube: Marco dinámico para trasladar sistemas a tecnologías en la nube. 6. Desarrollo personalizado: Creación de soluciones adaptadas a necesidades específicas utilizando plataformas como PaaS e IaaS (modelos de servicios en la nube que permiten a las empresas desarrollar soluciones personalizadas según sus necesidades tecnológicas.)",
    pais: "Brasil",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Plataformas de Experiencia de Cliente (CX) & Sistemas CRM",
    beneficios: "",
    web: "https://apexit.com/",
    social: "https://www.linkedin.com/company/apex-it/"
  },
  {
    nombre: "Kaseya",
    descripcion: "Es una empresa líder en soluciones de gestión de TI y ciberseguridad. Su plataforma integrada está diseñada para ayudar a profesionales de TI y proveedores de servicios gestionados (MSP) a optimizar operaciones, mejorar la seguridad y reducir costos. Con más de 500,000 profesionales de TI utilizando sus productos, Kaseya ofrece herramientas para la gestión de endpoints, respaldo y recuperación de datos, seguridad, gestión de riesgos y operaciones de TI.\r\nSu enfoque se centra en proporcionar una solución unificada que elimine la necesidad de múltiples herramientas separadas, permitiendo una administración más eficiente y segura de los sistemas informáticos. Además, Kaseya ha desarrollado programas como Kaseya 365, que combina gestión, seguridad y automatización en una sola plataforma.\r\n\r\n",
    pais: "Costa Rica",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "",
    beneficios: "",
    web: "https://www.kaseya.com/",
    social: "https://www.linkedin.com/company/kaseya/"
  },
  {
    nombre: "Team International",
    descripcion: "Es una empresa global de consultoría y desarrollo de software que se especializa en soluciones de transformación digital. Su enfoque se centra en ayudar a las empresas a optimizar sus procesos tecnológicos mediante servicios de desarrollo de software personalizado, gestión de datos, automatización inteligente y consultoría estratégica.\r\nFundada en 2004 en Estados Unidos, TEAM International ha expandido su presencia a nivel mundial con oficinas en países como Colombia, México, Argentina, Polonia y Portugal. Su equipo de expertos trabaja en diversas áreas, incluyendo inteligencia artificial, seguridad informática y gestión de infraestructura en la nube.\r\n",
    pais: "EE.UU.",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Aumento de Personal Tecnológico (Staff Augmentation) & Cloud",
    beneficios: "",
    web: "https://www.teaminternational.com/es",
    social: "https://www.linkedin.com/company/team-international/"
  },
  {
    nombre: "Provectus",
    descripcion: "Provectus es una consultora de tecnología de \"primer nivel\" (Artificial Intelligence-first) que se especializa en la transformación digital de empresas mediante el uso de datos. No son simplemente desarrolladores de software; su valor real reside en diseñar infraestructuras de datos complejas y soluciones de Machine Learning (ML).\r\nEspecialización: Son socios consultores de nivel \"Premier\" de Amazon Web Services (AWS), lo que valida su capacidad técnica para implementar soluciones en la nube.\r\nEnfoque: Ayudan a empresas en sectores como salud, banca y retail a pasar de tener \"datos acumulados\" a tener \"predicciones accionables\". Sus servicios abarcan desde el diseño de Data Lakes hasta la modernización de aplicaciones y el despliegue de modelos de IA generativa.\r\nPresencia Global: Aunque nacieron en Silicon Valley, cuentan con centros de ingeniería en Europa y presencia estratégica en diversos mercados internacionales para dar soporte 24/7.",
    pais: "EE.UU.",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Inteligencia Artificial Avanzada & Soluciones de Datos en la Nube",
    beneficios: "",
    web: "https://provectus.com/",
    social: "https://www.linkedin.com/company/provectus-it-inc/"
  },
  {
    nombre: "Datalytics - Lovely Tics",
    descripcion: "Datalytics es una consultora especializada exclusivamente en el ciclo de vida del dato. Su enfoque no es el desarrollo de software genérico, sino ayudar a las organizaciones a convertirse en Data-Driven (guiadas por datos).\r\n\r\nServicios Core: Se destacan en Data Governance (gobierno de datos), Data Engineering (construcción de tuberías de datos) y Advanced Analytics.\r\n\r\nCultura: Son muy reconocidos por su \"Escuela de Datos\", un programa interno y externo de formación de talento, lo que los posiciona como líderes de pensamiento en el sector.\r\n\r\nPartnerships: Trabajan estrechamente con tecnologías como Snowflake, Microsoft Azure y Databricks.",
    pais: "Argentina",
    tipos: [
      "Formadores",
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Ingeniería de Datos, Analítica Predictiva & Gobierno de Datos",
    beneficios: "",
    web: "datalytics.com",
    social: "https://www.linkedin.com/products/megamtechnologies-datalytics/"
  },
  {
    nombre: "Mi Eslabón",
    descripcion: "Mi Eslabón es una empresa tecnológica que ofrece una plataforma integral (SaaS) para la gestión del talento humano y la nómina, pero con un enfoque muy marcado en la operatividad y productividad.\r\n\r\nSolución: Su software permite centralizar desde la contratación y el pago de nómina hasta el control de turnos y la gestión de la seguridad y salud en el trabajo (SG-SST).\r\n\r\nDiferencial: Está diseñada para empresas que manejan una alta densidad de personal (como retail o manufactura), donde el \"eslabón\" entre la empresa y el empleado debe ser digital y eficiente para evitar errores administrativos.\r\n\r\nAlcance: Es una herramienta clave para la transformación digital de los departamentos de RR.HH. en empresas medianas y grandes en Colombia.",
    pais: "Colombia",
    tipos: [
      "Servicios de empleo",
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "",
    beneficios: "",
    web: "mieslabon.com",
    social: "https://www.instagram.com/mieslabon_/?hl=es-la"
  },
  {
    nombre: " Innovus Women It",
    descripcion: "Descripción Detallada\r\nInnovus Women IT es una empresa con propósito que nació para cerrar la brecha de género en el sector tecnológico. Su modelo de negocio es híbrido, combinando la formación de talento con la prestación de servicios profesionales.\r\n\r\nEnfoque de Género: Su misión principal es empoderar a mujeres en áreas STEM (Ciencia, Tecnología, Ingeniería y Matemáticas), ayudándolas a especializarse en roles técnicos que tradicionalmente han sido dominados por hombres.\r\n\r\nLíneas de Negocio:\r\n\r\nStaffing & Reclutamiento: Conectan a empresas que buscan diversidad en sus equipos con talento femenino altamente calificado en TI.\r\n\r\nFormación (Upskilling): Capacitan a mujeres en habilidades de alta demanda como desarrollo de software, análisis de datos y metodologías ágiles.\r\n\r\nConsultoría: Ofrecen servicios de outsourcing tecnológico y desarrollo de proyectos para empresas que valoran el impacto social y la calidad técnica.\r\n\r\nImpacto: Son una pieza clave en el ecosistema emprendedor colombiano, promoviendo que la tecnología no solo sea una herramienta de progreso económico, sino también de inclusión social.",
    pais: "Colombia",
    tipos: [
      "Formadores",
      "Servicios de empleo",
      "Atracción",
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "",
    beneficios: "",
    web: "https://innovus.io/",
    social: "https://www.linkedin.com/company/innovus-business-school/?originalSubdomain=co"
  },
  {
    nombre: "Triario SAS",
    descripcion: "Agencia de Inbound Marketing, automatización y consultoría tecnológica aliada de HubSpot.",
    pais: "Colombia",
    tipos: [
      "Atracción",
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "HubSpot CRM, Data Analytics, IA aplicada al Marketing",
    beneficios: "",
    web: "https://www.triario.com",
    social: "https://www.linkedin.com/company/triario"
  },
  {
    nombre: "Mercado Libre",
    descripcion: "Plataforma líder de comercio electrónico y servicios tecnofinancieros en América Latina.",
    pais: "Argentina",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Backend (Java/Go), Inteligencia Artificial, Cloud Architecture, Big Data",
    beneficios: "",
    web: "https://www.mercadolibre.com.co",
    social: "https://www.linkedin.com/company/mercadolibre"
  },
  {
    nombre: "Tata Consultancy (TCS)",
    descripcion: "Multinacional proveedora de servicios de TI, consultoría y soluciones de negocio.",
    pais: "India",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Cloud (AWS/Azure), DevOps, Full Stack Development, Automatización de Procesos",
    beneficios: "",
    web: "https://www.tcs.com",
    social: "https://www.linkedin.com/company/tata-consultancy-services"
  },
  {
    nombre: "Bancolombia",
    descripcion: "Grupo financiero líder en Colombia con un fuerte ecosistema de transformación digital.",
    pais: "Colombia",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Arquitectura Cloud, Ciberseguridad, Blockchain, Analítica de Datos avanzada",
    beneficios: "",
    web: "https://www.bancolombia.com",
    social: "https://www.linkedin.com/company/bancolombia"
  },
  {
    nombre: "Lean Tech/Perfiles y Soluciones",
    descripcion: "Empresa proveedora de desarrollo de software y squads de ingeniería para startups en EE.UU.",
    pais: "EE.UU.",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "JavaScript, React, Node.js, Python, DevOps",
    beneficios: "",
    web: "https://leantech.io",
    social: "https://www.linkedin.com/company/leantech-io"
  },
  {
    nombre: "Ceiba Software",
    descripcion: "Compañía de desarrollo de software a la medida con enfoque en metodologías ágiles y calidad de código.",
    pais: "Colombia",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Metodologías Ágiles (Scrum), Clean Code, .NET, Java, Angular/React",
    beneficios: "",
    web: "https://www.ceiba.com.co",
    social: "https://www.linkedin.com/company/ceiba-software-house"
  },
  {
    nombre: "QVision",
    descripcion: "Empresa especializada en el aseguramiento de calidad de software (QA), testing y automatización.",
    pais: "Colombia",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Automatización de Pruebas (Selenium, Cypress), DevOps, QA con Inteligencia Artificial",
    beneficios: "",
    web: "https://www.qvision.tech",
    social: "https://www.linkedin.com/company/qvision-technologies"
  },
  {
    nombre: "Demandfrontier",
    descripcion: "Agencia global de servicios tecnológicos de marketing (MarTech) y generación de demanda.",
    pais: "EE.UU.",
    tipos: [
      "Atracción"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Salesforce Marketing Cloud, Marketo, Google Analytics, Integración de datos",
    beneficios: "",
    web: "https://demandfrontier.com",
    social: "https://www.linkedin.com/company/demandfrontier"
  },
  {
    nombre: "Xtrategy",
    descripcion: "Consultora estratégica de negocios enfocada en transformación digital y optimización de procesos.",
    pais: "Colombia",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Business Intelligence (Power BI), Data Mining, Machine Learning básico",
    beneficios: "",
    web: "https://xtrategy.co",
    social: "https://www.linkedin.com/company/xtrategy"
  },
  {
    nombre: "Payana",
    descripcion: "Plataforma fintech de infraestructura de pagos transfronterizos y gestión de nómina internacional.",
    pais: "EE.UU.",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "APIs financieras, Blockchain, Ciberseguridad transaccional",
    beneficios: "",
    web: "https://www.payana.com",
    social: "https://www.linkedin.com/company/payanahq"
  },
  {
    nombre: "Aztia",
    descripcion: "Empresa de consultoría e ingeniería especializada en soluciones empresariales y analítica.",
    pais: "Colombia",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Bases de datos relacionales y NoSQL, Cloud Computing, Arquitectura empresarial",
    beneficios: "",
    web: "https://aztia.com",
    social: "https://www.linkedin.com/company/aztiasas"
  },
  {
    nombre: "Inveritas",
    descripcion: "Firma boutique dedicada al desarrollo ágil y outsourcing de código para proyectos internacionales.",
    pais: "Colombia",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Mobile Development (Flutter/Kotlin/Swift), Web UI/UX, Node.js",
    beneficios: "",
    web: "https://inveritas.tech",
    social: "https://www.linkedin.com/company/inveritas"
  },
  {
    nombre: "CCS Global Tech",
    descripcion: "Consultora internacional de TI con un fuerte brazo educativo en analítica y Big Data.",
    pais: "EE.UU.",
    tipos: [
      "Formadores",
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Microsoft Power BI, SQL Server, Python for Data Science, Azure Cloud",
    beneficios: "",
    web: "https://ccsglobaltech.com",
    social: "https://www.linkedin.com/company/ccs-global-tech"
  },
  {
    nombre: "Hatchworks",
    descripcion: "Empresa estadounidense de desarrollo de software nearshore con centros de ingeniería en Colombia.",
    pais: "EE.UU.",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Full Stack Dev (React/Node/Python), Cloud Computing (AWS/Azure), UI/UX Design",
    beneficios: "",
    web: "https://hatchworks.com",
    social: "https://www.linkedin.com/company/hatchworks"
  },
  {
    nombre: "Kruger",
    descripcion: "Corporación multinacional de innovación, consultoría y desarrollo tecnológico.",
    pais: "Ecuador",
    tipos: [
      "Formadores",
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Blockchain, Inteligencia Artificial, RPA, Transformación Cultural Digital",
    beneficios: "",
    web: "https://krugercorp.com",
    social: "https://www.linkedin.com/company/kruger-corporation"
  },
  {
    nombre: "SoftwareOne",
    descripcion: "Proveedor líder global de soluciones de software de extremo a extremo y tecnología en la nube.",
    pais: "Suiza",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "FinOps, Cloud Governance (Azure/AWS), Modern Workplace, Ciberseguridad",
    beneficios: "",
    web: "https://www.softwareone.com",
    social: "https://www.linkedin.com/company/softwareone"
  },
  {
    nombre: "N-ix",
    descripcion: "Compañía global de ingeniería de software que provee servicios de squads de TI y consultoría técnica.",
    pais: "Europa",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Big Data, Data Science, VR/AR, Cloud Migration, IoT",
    beneficios: "",
    web: "https://www.n-ix.com",
    social: "https://www.linkedin.com/company/n-ix"
  },
  {
    nombre: "Incolmotos Yamaha",
    descripcion: "Líder en ensamble y comercialización de motocicletas con un fuerte componente de automatización industrial.",
    pais: "Colombia",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Automatización Industrial, Robótica de ensamble básica, Analítica operativa",
    beneficios: "",
    web: "https://www.incolmotos-yamaha.com.co",
    social: "https://www.linkedin.com/company/incolmotos-yamaha-s-a"
  },
  {
    nombre: "BAF (Business Alliance for Future)",
    descripcion: "Consultora corporativa especializada en agilidad organizacional y modelos de negocio futuros.",
    pais: "Colombia",
    tipos: [
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "MarTech, OKR Tools, Plataformas de colaboración ágil",
    beneficios: "",
    web: "https://baf.co",
    social: "https://www.linkedin.com/company/baf-consulting"
  },
  {
    nombre: "Biky",
    descripcion: "Startup EdTech emergente orientada a soluciones educativas dinámicas y desarrollo infantil.",
    pais: "Colombia",
    tipos: [
      "Formadores"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Mobile UX, E-learning Gamification",
    beneficios: "",
    web: "https://biky.co",
    social: "https://www.linkedin.com/company/biky-app"
  },
  {
    nombre: "SGF Global ",
    descripcion: "Proveedor global de soluciones de talento humano, reclutamiento (staffing), consultoría de RR.HH., BPO y servicios de nómina.",
    pais: "EE.UU.",
    tipos: [
      "Servicios de empleo",
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Inteligencia Artificial aplicada al reclutamiento (ATS), automatización de procesos de RR.HH. (HR Tech) y analítica de datos de talento.",
    beneficios: "",
    web: "sgfglobal.com",
    social: "https://www.linkedin.com/company/sgf-global/"
  },
  {
    nombre: "Incall",
    descripcion: "Omnicanalidad integrada mediante soluciones Cloud & Automatización de flujos de contacto.",
    pais: "Colombia",
    tipos: [
      "Servicios de empleo"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Capacitación interna para agentes de contacto y entrenamiento técnico en plataformas CRM/BPO.",
    beneficios: "",
    web: "incall.com.co",
    social: "linkedin.com/company/incall-s-a-s"
  },
  {
    nombre: "Albert IA",
    descripcion: "Inteligencia Artificial (Procesamiento de Lenguaje Natural y analítica predictiva de ventas).",
    pais: "Colombia",
    tipos: [
      "Atracción",
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Talleres corporativos sobre la adopción de IA generativa y optimización de flujos comerciales.",
    beneficios: "",
    web: "albert-ia.com",
    social: "linkedin.com/company/albertia-tech"
  },
  {
    nombre: "UNAC (Corp. Universitaria Adventista)",
    descripcion: "Computación en la Nube y arquitecturas de datos integradas en entornos académicos virtuales.",
    pais: "Colombia",
    tipos: [
      "Formadores"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Carreras profesionales, tecnologías, diplomados y educación continua (como Ingeniería de Sistemas).",
    beneficios: "",
    web: "unac.edu.co",
    social: "linkedin.com/school/unac-colombia"
  },
  {
    nombre: "Tik Tok (nvgroup)",
    descripcion: "Algoritmos de recomendación avanzados (Machine Learning) y Big Data aplicados al contenido digital.",
    pais: "Colombia",
    tipos: [
      "Atracción"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Formación especializada en creación de contenido digital, pauta digital (ads) y analítica de audiencias para plataformas.",
    beneficios: "",
    web: "nvgroup.co",
    social: "linkedin.com/company/nvgroup-sas"
  },
  {
    nombre: "Converzzo",
    descripcion: "Automatización de marketing (Marketing Automation) e IA aplicada al análisis del consumidor.",
    pais: "Colombia",
    tipos: [
      "Formadores"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Programas formativos en marketing digital, optimización de e-commerce y uso de herramientas digitales para negocios.",
    beneficios: "",
    web: "converzzo.com",
    social: "linkedin.com/company/converzzo"
  },
  {
    nombre: "Oracle ONE",
    descripcion: "Programa educativo y de empleabilidad gratuito y virtual de Oracle, diseñado para capacitar a personas en tecnología y conectarlas con el mercado laboral.",
    pais: "Brasil",
    tipos: [
      "Formadores",
      "Empresas"
    ],
    logo: "",
    color: "#212121",
    tecnologia: "Computación en la nube (Oracle Cloud Infrastructure - OCI), Inteligencia Artificial (IA) generativa, bases de datos autónomas y Ciencia de Datos.",
    beneficios: "",
    web: "https://www.oracle.com/br/one",
    social: "https://www.linkedin.com/company/oracle/"
  }
];

function EcosistemaCarousel({ filtered, onSelectAlly }: { filtered: Aliado[], onSelectAlly: (a: Aliado) => void }) {
  const { emblaRef, isDesktop, Arrows, emblaApi, mounted } = useAdaptiveCarousel()
  useEffect(() => { if (emblaApi) emblaApi.reInit() }, [isDesktop, emblaApi, filtered.length])

  const desktopChunks = chunkArray(filtered, 8)
  const arrowsTarget = mounted ? document.getElementById('ecosistema-arrows') : null;

  const renderCard = (a: Aliado) => {
    const snippet = a.descripcion.replace(/\r\n|\n/g, ' ').trim()
    const excerptText = snippet.length > 105 ? snippet.slice(0, 105) + '…' : snippet

    return (
      <div
        style={{ background: 'var(--rn-surface)', border: '1px solid var(--rn-border)', borderRadius: 8, padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.9rem', height: '100%' }}
      >
        <div className="flex flex-col gap-1 min-w-0">
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--rn-text)', lineHeight: 1.25 }} title={a.nombre}>
            {a.nombre}
          </span>
          <span className="ui-label" style={{ color: 'var(--rn-text-subtle)' }}>{a.pais}</span>
        </div>

        <div className="flex flex-wrap gap-x-3 gap-y-1">
          {a.tipos.map((t: string) => (
            <span key={t} className="ui-label" style={{ color: 'var(--rn-text-muted)' }}>{t}</span>
          ))}
        </div>

        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem', color: 'var(--rn-text-muted)', lineHeight: 1.5, margin: 0, flex: 1 }}>
          {excerptText}
        </p>

        <button
          onClick={() => onSelectAlly(a)}
          className="civic-link"
          style={{ alignSelf: 'flex-start', padding: '0.35rem 0', fontWeight: 700, color: 'var(--rn-text)', background: 'transparent', border: 0, cursor: 'pointer' }}
        >
          Ver perfil →
        </button>
      </div>
    )
  }

  return (
    <div className="relative">
      {isDesktop && arrowsTarget && desktopChunks.length > 1 && createPortal(<Arrows />, arrowsTarget)}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex -ml-3">
          {isDesktop ? (
            desktopChunks.map((chunk, i) => (
              <div key={i} className="pl-3 min-w-0 flex-[0_0_100%]">
                <div className="grid grid-cols-4 grid-rows-2 gap-3 h-full">
                  {chunk.map(a => <div key={a.nombre}>{renderCard(a)}</div>)}
                </div>
              </div>
            ))
          ) : (
            filtered.map((a) => (
              <div key={a.nombre} className="pl-3 min-w-0 flex-[0_0_85%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
                {renderCard(a)}
              </div>
            ))
          )}
        </div>
      </div>
      {!isDesktop && <Arrows style={{ width: '209px', marginTop: '16px', paddingTop: '0px', paddingRight: '0px', paddingBottom: '0px', paddingLeft: '0px', marginRight: '0px', marginLeft: '0px' }} className="justify-end" />}
    </div>
  )
}

function EcosistemaSection() {
  const [activeTipos, setActiveTipos]   = useState<Set<Tipo>>(new Set())
  const [selectedAlly, setSelectedAlly] = useState<Aliado | null>(null)

  function toggleTipo(t: Tipo) {
    setActiveTipos(prev => { const s = new Set(prev); s.has(t) ? s.delete(t) : s.add(t); return s })
  }

  const filtered = ALIADOS.filter(a => {
    const tipoOk  = activeTipos.size  === 0 || a.tipos.some(t => activeTipos.has(t))
    return tipoOk
  })

  const anyFilter = activeTipos.size > 0

  return (
    <section
      aria-labelledby="ecosistema-heading"
      style={{ borderTop: '1px solid var(--rn-border)', background: 'var(--rn-surface)' }}
      className="py-7 md:py-12"
      id="ecosistema"
    >
      <div className="contenedor flex flex-col gap-6 md:gap-8">
        <div className="grid lg:grid-cols-[1fr_auto] gap-6 items-end">
          <div>
            <span className="ui-label" style={{ color: 'var(--rn-text-muted)', display: 'block', marginBottom: '0.75rem' }}>Aliados</span>
            <h2 id="ecosistema-heading" className="section-heading">Las conexiones que hacen posible lo extraordinario</h2>
            <p className="body-copy" style={{ marginTop: '1rem', maxWidth: '90ch' }}>
              Detrás de cada oportunidad hay una conexión. Por eso, en Habilidades Digitales tejemos una red de organizaciones nacionales e internacionales con las que hemos trabajado para acercar conocimiento, tecnología y oportunidades al talento de la ciudad.
            </p>
            <p className="body-copy" style={{ marginTop: '0.75rem', maxWidth: '90ch' }}>
              Explora nuestros aliados y descubre las organizaciones que hacen parte de esta red.
            </p>
          </div>
          {anyFilter && <span className="ui-label" style={{ color: 'var(--rn-text-subtle)' }}>{filtered.length} de {ALIADOS.length}</span>}
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="ui-label" style={{ color: 'var(--rn-text-subtle)', marginRight: 4 }}>Tipo</span>
            {TIPOS.map(t => {
              const active = activeTipos.has(t)
              return (
                <button
                  key={t}
                  onClick={() => toggleTipo(t)}
                  aria-pressed={active}
                  className="interactive"
                  style={{
                    display: 'inline-flex', alignItems: 'center',
                    fontFamily: 'var(--font-sans)', fontSize: '0.88rem', fontWeight: 600,
                    padding: '7px 12px', borderRadius: 4, cursor: 'pointer',
                    border: '1px solid var(--rn-border)',
                    background: active ? 'var(--rn-forest)' : 'var(--rn-surface)',
                    color: active ? '#ffffff' : 'var(--rn-text)',
                    minHeight: 36,
                  }}
                >
                  {t}
                </button>
              )
            })}

            {anyFilter && (
              <button
                onClick={() => setActiveTipos(new Set())}
                style={{ color: 'var(--rn-text-muted)', background: 'transparent', border: 0, cursor: 'pointer', padding: '6px 8px', marginLeft: 4 }}
                className="civic-link ui-label"
                aria-label="Limpiar todos los filtros"
              >
                Limpiar
              </button>
            )}

            <div id="ecosistema-arrows" className="hidden lg:flex ml-auto" />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div role="status" style={{ padding: '3rem', textAlign: 'center', border: '1px solid var(--rn-border)', borderRadius: 8 }}>
            <p style={{ color: 'var(--rn-text-muted)', margin: 0 }}>
              Ningún aliado coincide con los filtros seleccionados.
            </p>
          </div>
        ) : (
          <EcosistemaCarousel filtered={filtered} onSelectAlly={setSelectedAlly} />
        )}
      </div>

      {selectedAlly && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ally-modal-title"
          style={{
            position: 'fixed', inset: 0, zIndex: 100,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '1rem', background: 'rgba(20,43,37,0.82)',
          }}
          onClick={() => setSelectedAlly(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'var(--rn-surface)', border: '1px solid var(--rn-border)', borderRadius: 8,
              width: '100%', maxWidth: 780, position: 'relative',
              maxHeight: '92vh', overflowY: 'auto', display: 'flex', flexDirection: 'column',
            }}
          >
            <div style={{ padding: '1.5rem 1.75rem 1.25rem', borderBottom: '1px solid var(--rn-border)', position: 'relative' }}>
              <button
                onClick={() => setSelectedAlly(null)}
                aria-label="Cerrar"
                style={{
                  position: 'absolute', top: '1.1rem', right: '1.1rem',
                  background: 'var(--rn-surface-alt)', border: '1px solid var(--rn-border)', color: 'var(--rn-text)',
                  cursor: 'pointer', padding: 6, borderRadius: 4, zIndex: 20,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {/* Title */}
              <h3
                id="ally-modal-title"
                style={{
                  fontFamily: 'var(--font-display)', fontWeight: 900,
                  fontSize: 'clamp(1.35rem, 3vw, 1.8rem)', letterSpacing: '-0.04em',
                  color: 'var(--rn-text)', margin: 0, lineHeight: 1.1, paddingRight: '2.5rem',
                }}
              >
                {selectedAlly.nombre}
              </h3>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', marginTop: '0.55rem' }}>
                <span className="ui-label" style={{ color: 'var(--rn-text-muted)' }}>{selectedAlly.pais}</span>
                {selectedAlly.tipos.map(t => (
                  <span key={t} className="ui-label" style={{ color: 'var(--rn-text-muted)' }}>{t}</span>
                ))}
              </div>
            </div>

            <div style={{ padding: '1.5rem 1.75rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <p style={{
                fontFamily: 'var(--font-sans)', fontSize: '0.95rem',
                color: 'var(--rn-text-muted)', lineHeight: 1.65, margin: 0,
                whiteSpace: 'pre-line',
              }}>
                {selectedAlly.descripcion}
              </p>

              {(selectedAlly.tecnologia || selectedAlly.beneficios) && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: selectedAlly.tecnologia && selectedAlly.beneficios ? '1fr 1fr' : '1fr',
                    gap: '1rem',
                    paddingTop: '1.1rem',
                    borderTop: '1px solid var(--rn-border)',
                  }}
                >
                  {selectedAlly.tecnologia && (
                    <div>
                      <span className="ui-label" style={{ display: 'block', color: 'var(--rn-text-subtle)', marginBottom: '0.55rem' }}>Tecnología</span>
                      <p style={{ color: 'var(--rn-text)', margin: 0, lineHeight: 1.55 }}>{selectedAlly.tecnologia}</p>
                    </div>
                  )}

                  {selectedAlly.beneficios && (
                    <div>
                      <span className="ui-label" style={{ display: 'block', color: 'var(--rn-text-subtle)', marginBottom: '0.55rem' }}>Beneficios</span>
                      <p style={{ color: 'var(--rn-text-muted)', lineHeight: 1.6, margin: 0 }}>{selectedAlly.beneficios}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {(selectedAlly.web || selectedAlly.social) && (
              <div style={{
                padding: '1rem 1.75rem 1.5rem',
                borderTop: '1px solid var(--rn-border)',
                display: 'flex', gap: '0.75rem', flexWrap: 'wrap',
              }}>
                {selectedAlly.web && (
                  <a
                    href={selectedAlly.web}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 7,
                      background: 'var(--rn-lime)', color: 'var(--rn-forest)',
                      padding: '10px 20px', borderRadius: 4,
                      fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 600,
                      textDecoration: 'none',
                    }}
                  >
                    Visitar sitio web
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
                  </a>
                )}
                {selectedAlly.social && (
                  <a
                    href={selectedAlly.social}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 7,
                      background: 'transparent', color: 'var(--rn-text)',
                      border: '1px solid var(--rn-border)', padding: '10px 20px', borderRadius: 4,
                      fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 500,
                      textDecoration: 'none',
                    }}
                  >
                    Redes sociales
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}



function chunkArray<T>(arr: T[], size: number): T[][] {
  return Array.from({ length: Math.ceil(arr.length / size) }, (v, i) => arr.slice(i * size, i * size + size));
}

function useAdaptiveCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: 'start' })
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true)
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true)
  const [isDesktop, setIsDesktop] = useState(false)
  const [mounted, setMounted] = useState(false)

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])

  const onSelect = useCallback((api: any) => {
    setPrevBtnDisabled(!api.canScrollPrev())
    setNextBtnDisabled(!api.canScrollNext())
  }, [])

  useEffect(() => {
    if (!emblaApi) return
    onSelect(emblaApi)
    emblaApi.on('reInit', onSelect)
    emblaApi.on('select', onSelect)
  }, [emblaApi, onSelect])

  useEffect(() => {
     setMounted(true)
     const m = window.matchMedia('(min-width: 1024px)')
     setIsDesktop(m.matches)
     const h = (e: any) => setIsDesktop(e.matches)
     m.addEventListener('change', h)
     return () => m.removeEventListener('change', h)
  }, [])

  const Arrows = ({ className = '', style = {} }: any) => (
    <div className={`flex items-center gap-2 ${className}`} style={style}>
      <button onClick={scrollPrev} disabled={prevBtnDisabled} aria-label="Anterior" style={{ width: 40, height: 40, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', background: prevBtnDisabled ? 'var(--rn-surface-muted)' : 'var(--rn-lime)', color: prevBtnDisabled ? 'var(--rn-text-subtle)' : 'var(--rn-forest)', border: '1px solid var(--rn-border)', cursor: prevBtnDisabled ? 'not-allowed' : 'pointer' }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
      <button onClick={scrollNext} disabled={nextBtnDisabled} aria-label="Siguiente" style={{ width: 40, height: 40, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', background: nextBtnDisabled ? 'var(--rn-surface-muted)' : 'var(--rn-lime)', color: nextBtnDisabled ? 'var(--rn-text-subtle)' : 'var(--rn-forest)', border: '1px solid var(--rn-border)', cursor: nextBtnDisabled ? 'not-allowed' : 'pointer' }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
    </div>
  )

  return { emblaRef, isDesktop, Arrows, emblaApi, mounted }
}

const OFERTAS = [
  {
    title: 'IA para Negocios',
    partner: 'Smart4IA',
    area: 'Inteligencia Artificial',
    duration: '8 semanas',
    level: 'Intermedio',
    active: true,
    img: '',
    imgAlt: 'Circuito impreso con representación visual de inteligencia artificial',
  },
  {
    title: 'RPA con UiPath',
    partner: 'Pix Robotics',
    area: 'Automatización',
    duration: '6 semanas',
    level: 'Básico',
    active: true,
    img: '',
    imgAlt: 'Brazo robótico industrial de color azul en planta de manufactura',
  },
  {
    title: 'AWS Cloud Practitioner',
    partner: 'AWS',
    area: 'Cloud Computing',
    duration: '10 semanas',
    level: 'Básico',
    active: true,
    img: '',
    imgAlt: 'Infraestructura de red y servidores en data center',
  },
  {
    title: 'Ciberseguridad Esencial',
    partner: 'Ruta N',
    area: 'Ciberseguridad',
    duration: '8 semanas',
    level: 'Básico',
    active: true,
    img: '',
    imgAlt: 'Pantalla con código de seguridad informática y candado digital',
  },
  {
    title: 'UX/UI Design',
    partner: 'Digital House',
    area: 'Diseño Digital',
    duration: '10 semanas',
    level: 'Básico',
    active: true,
    img: '',
    imgAlt: 'Diseñador trabajando en prototipo de interfaz en tableta',
  },
  {
    title: 'Agile & Scrum',
    partner: 'Globant',
    area: 'Metodologías',
    duration: '4 semanas',
    level: 'Básico',
    active: true,
    img: '',
    imgAlt: 'Equipo colaborando en tablero de trabajo ágil con post-its',
  },
  {
    title: 'Desarrollo Full Stack',
    partner: 'Digital House',
    area: 'Desarrollo Web',
    duration: '24 semanas',
    level: 'Básico–Avanzado',
    active: false,
    img: '',
    imgAlt: 'Pantalla de portátil mostrando código de programación colorido',
  },
  {
    title: 'Ciencia de Datos',
    partner: 'SoftServe',
    area: 'Datos',
    duration: '12 semanas',
    level: 'Intermedio',
    active: false,
    img: '',
    imgAlt: 'Pantalla con gráficas de análisis de rendimiento y datos',
  },
  {
    title: 'Machine Learning Aplicado',
    partner: 'SoftServe',
    area: 'Inteligencia Artificial',
    duration: '14 semanas',
    level: 'Avanzado',
    active: false,
    img: '',
    imgAlt: 'Circuito de computadora representando machine learning',
  },
  {
    title: 'Blockchain Fundamentos',
    partner: 'MinTIC',
    area: 'Web3',
    duration: '6 semanas',
    level: 'Intermedio',
    active: false,
    img: '',
    imgAlt: 'Visualización de blockchain con bloques encadenados iluminados',
  },
]

function OfertaCarousel({ courses }: { courses: typeof OFERTAS }) {
  const { emblaRef, isDesktop, Arrows, emblaApi, mounted } = useAdaptiveCarousel()
  useEffect(() => { if (emblaApi) emblaApi.reInit() }, [isDesktop, emblaApi, courses.length])

  const desktopChunks = chunkArray(courses, 6)
  const arrowsTarget = mounted ? document.getElementById('oferta-arrows') : null;

  const renderCard = (course: any) => (
    <article
      className="interactive interactive-card"
      style={{ background: 'var(--rn-surface)', border: '1px solid var(--rn-border)', borderRadius: 8, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden', background: course.active ? 'var(--rn-forest)' : 'var(--rn-surface-muted)' }}>
        {course.img ? (
          <img src={course.img} alt={course.imgAlt} loading="lazy" decoding="async" width="640" height="360" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <>
            <span aria-hidden="true" style={{ position: 'absolute', right: 16, top: -36, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 160, lineHeight: 1, color: course.active ? 'var(--rn-lime)' : 'var(--rn-text-muted)', opacity: 0.2 }}>ⁿ</span>
            <span style={{ position: 'absolute', left: 20, right: 20, bottom: 20, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.375rem', lineHeight: 1.1, color: course.active ? '#ffffff' : 'var(--rn-text-muted)' }}>{course.area}</span>
          </>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1, padding: 20 }}>
        <div className="flex items-center justify-between gap-3">
          <span className="ui-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '0.25rem 0.55rem', borderRadius: 4, background: course.active ? 'var(--rn-lime)' : 'var(--rn-surface-muted)', color: course.active ? 'var(--rn-forest)' : 'var(--rn-text-muted)' }}>
            <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: '50%', background: 'currentColor' }} />
            {course.active ? 'Activa' : 'Cerrada'}
          </span>
          <span style={{ fontSize: '0.875rem', color: 'var(--rn-text-muted)' }}>{course.partner}</span>
        </div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem', color: 'var(--rn-text)', lineHeight: 1.2, margin: 0 }}>{course.title}</h3>
        <div className="flex flex-wrap gap-4" style={{ color: 'var(--rn-text-muted)', fontSize: '1rem' }}>
          <span>{course.duration}</span>
          <span>{course.level}</span>
        </div>
        <div style={{ flex: 1 }} />
        {course.active ? (
          <a href="#convocatorias" className="interactive" style={{ minHeight: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '100%', padding: '0.6rem 1rem', borderRadius: 4, color: 'var(--rn-forest)', background: 'var(--rn-lime)', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '1rem', textDecoration: 'none' }} aria-label={`Inscribirme en ${course.title}`}>
            Consultar e inscribirme →
          </a>
        ) : (
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: 'var(--rn-text-subtle)' }} aria-label={`Convocatoria cerrada para ${course.title}`} role="status">Convocatoria cerrada</span>
        )}
      </div>
    </article>
  )

  return (
    <div className="relative">
      {isDesktop && arrowsTarget && desktopChunks.length > 1 && createPortal(<Arrows />, arrowsTarget)}
      {courses.length === 0 ? (
        <div role="status" style={{ padding: '3rem', textAlign: 'center', border: '1px solid var(--rn-border)', borderRadius: 8 }}>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: 'var(--rn-text-subtle)', margin: 0 }}>
            No hay convocatorias en esta categoría por el momento.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-3">
            {isDesktop ? (
              desktopChunks.map((chunk, i) => (
                <div key={i} className="pl-3 min-w-0 flex-[0_0_100%]">
                  <div className="grid grid-cols-3 gap-3 h-full">
                    {chunk.map((c: any) => <div key={c.title}>{renderCard(c)}</div>)}
                  </div>
                </div>
              ))
            ) : (
              courses.map((course, i) => (
                <div key={i} className="pl-3 min-w-0 flex-[0_0_85%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
                  {renderCard(course)}
                </div>
              ))
            )}
          </div>
        </div>
      )}
      {!isDesktop && courses.length > 0 && <Arrows style={{ width: '209px', marginTop: '16px', marginRight: '0px', marginBottom: '0px', marginLeft: '0px' }} className="justify-end" />}
    </div>
  )
}


function TestimoniosCarousel() {
  const { emblaRef, Arrows, emblaApi } = useAdaptiveCarousel()
  useEffect(() => { if (emblaApi) emblaApi.reInit() }, [emblaApi])

  return (
    <div className="relative md:hidden">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex -ml-3">
          {TESTIMONIOS.map((testimonio) => (
            <div key={testimonio.nombre} className="pl-3 min-w-0 flex-[0_0_88%]">
              <TestimonioCard testimonio={testimonio} />
            </div>
          ))}
        </div>
      </div>
      <Arrows style={{ width: '209px', marginTop: '16px', marginRight: '0px', marginBottom: '0px', marginLeft: '0px' }} className="justify-end" />
    </div>
  )
}

function OfertaSection() {
  const [filter, setFilter] = useState<'all' | 'active' | 'closed'>('all')

  const activeCount = OFERTAS.filter(c => c.active).length
  const closedCount = OFERTAS.filter(c => !c.active).length

  const filtered = OFERTAS.filter(c =>
    filter === 'all' ? true : filter === 'active' ? c.active : !c.active
  )

  const pillStyle = (isOn: boolean, variant: 'active' | 'closed') => ({
    minHeight: 44,
    fontFamily: 'var(--font-sans)', fontSize: '1rem', fontWeight: 600,
    padding: '0.6rem 1rem', borderRadius: 4, cursor: 'pointer',
    transition: 'background-color 180ms ease-out, border-color 180ms ease-out, color 180ms ease-out',
    ...(isOn
      ? { color: '#ffffff', background: 'var(--rn-forest)', border: '1px solid var(--rn-forest)' }
      : { color: 'var(--rn-text-muted)', background: 'transparent', border: '1px solid var(--rn-border)' }
    ),
  } as React.CSSProperties)

  return (
    <section
      aria-labelledby="oferta-heading"
      style={{ borderTop: '1px solid var(--rn-border)', background: 'var(--rn-surface-alt)' }}
      className="py-12 md:py-20"
      id="oferta"
    >
      <div className="contenedor flex flex-col gap-6 md:gap-8">

        {/* Header */}
        <div className="grid lg:grid-cols-[1fr_auto] gap-4 items-end">
          <div className="flex flex-col gap-3">
            <h2 id="oferta-heading" className="section-heading">
              Oferta Formativa en Habilidades Digitales
            </h2>
            <p className="body-copy">
              Programas gratuitos, certificados e impartidos por las empresas tecnológicas líderes del ecosistema global.
            </p>
          </div>

          {/* Filter pills */}
          <div className="flex gap-2 self-end pb-1 items-center flex-wrap">
            <button
              onClick={() => setFilter(filter === 'active' ? 'all' : 'active')}
              aria-pressed={filter === 'active'}
              style={pillStyle(filter === 'active', 'active')}
            >
              Activas <span style={{ fontWeight: 400 }}>{activeCount}</span>
            </button>
            <button
              onClick={() => setFilter(filter === 'closed' ? 'all' : 'closed')}
              aria-pressed={filter === 'closed'}
              style={pillStyle(filter === 'closed', 'closed')}
            >
              Cerradas <span style={{ fontWeight: 400 }}>{closedCount}</span>
            </button>
            <div id="oferta-arrows" className="hidden lg:flex ml-2" />
          </div>
        </div>

        <OfertaCarousel courses={filtered} />

        {/* CTA */}
        <div className="mt-2">
          <a
            href="#todas-las-ofertas"
            className="interactive"
            style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              minHeight: 56,
              fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '1rem',
              color: 'var(--rn-forest)', background: 'var(--rn-lime)',
              padding: '0.8rem 1.75rem', borderRadius: 4, textDecoration: 'none',
            }}
          >
            Ver todas las ofertas →
          </a>
        </div>

      </div>
    </section>
  )
}

export default function App() {
  return (
    <div style={{ background: 'var(--rn-surface)', minHeight: '100vh', overflowX: 'clip' }}>

      {/*
        WCAG 2.4.1: Skip-navigation link — must be first focusable element.
        Visible on :focus-visible; hidden offscreen otherwise.
      */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
        style={{
          background: 'var(--rn-lime)', color: 'var(--rn-forest)',
          fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.9rem',
          padding: '10px 20px', borderRadius: 4, textDecoration: 'none',
        }}
      >
        Saltar al contenido principal
      </a>


      <main id="main-content" tabIndex={-1} style={{ outline: 'none' }}>

        {/* ── Breadcrumb ───────────────────────────────────────── */}
        <nav
          aria-label="Ruta de navegación"
          style={{ height: 48, borderBottom: '1px solid var(--rn-border)', background: 'var(--rn-surface)' }}
        >
          <div className="contenedor h-full flex items-center">
            <ol
              style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}
              aria-label="Breadcrumb"
            >
              {[
                { label: 'Inicio', href: '#' },
                { label: 'Dinamizar soluciones a retos de ciudad', href: '#' },
                { label: 'Talento', href: null },
              ].map((crumb, i, arr) => {
                const isLast = i === arr.length - 1
                return (
                  <li key={crumb.label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {i > 0 && <span aria-hidden="true" className="ui-label" style={{ color: '#9ca4a1' }}>/</span>}
                    {isLast ? (
                      <span aria-current="page" className="ui-label" style={{ color: 'var(--rn-text)' }}>{crumb.label}</span>
                    ) : (
                      <a href={crumb.href!} className="interactive ui-label" style={{ color: 'var(--rn-text-muted)', textDecoration: 'none' }}>
                        {crumb.label}
                      </a>
                    )}
                  </li>
                )
              })}
            </ol>
          </div>
        </nav>

        {/* ── Hero ────────────────────────────────────────────── */}
        <section
          id="hero"
          aria-labelledby="hero-heading"
          className="relative overflow-hidden on-dark"
          style={{ background: 'var(--rn-forest)', paddingTop: 64, paddingBottom: 48 }}
        >
          <span
            aria-hidden="true"
            style={{
              position: 'absolute', right: '-0.04em', bottom: '-0.22em',
              color: 'var(--rn-lime)', opacity: 0.1,
              fontFamily: 'var(--font-display)', fontWeight: 900,
              fontSize: 'clamp(24rem, 50vw, 40rem)', lineHeight: 0.8,
              pointerEvents: 'none', userSelect: 'none',
            }}
          >
            ⁿ
          </span>
          <div className="contenedor relative">
            <div className="flex flex-col items-start gap-7">
              <div className="flex items-center gap-4 w-full">
                <p className="ui-label" style={{ color: 'var(--rn-text-on-dark-muted)', margin: 0, whiteSpace: 'nowrap' }}>
                  Habilidades Digitales · Ruta N Medellín
                </p>
                <span aria-hidden="true" style={{ height: 1, flex: 1, background: 'var(--rn-border-dark)' }} />
              </div>
                <h1
                  id="hero-heading"
                  style={{
                    fontFamily: 'var(--font-display)', fontWeight: 900,
                    lineHeight: 1, letterSpacing: '-0.03em', color: '#ffffff',
                    fontSize: 'clamp(2.5rem, 6.25vw, 5rem)',
                    margin: 0, maxWidth: '1000px',
                    textWrap: 'balance',
                  }}
                >
                  Formación digital para abrir oportunidades reales
                </h1>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)', fontWeight: 400,
                    fontSize: '1.25rem', color: 'var(--rn-text-on-dark-muted)',
                    lineHeight: 1.55, maxWidth: '52ch', margin: 0,
                  }}
                >
                  Programas gratuitos que conectan a las personas de Medellín con conocimiento, certificaciones y empresas del ecosistema tecnológico.
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                <a
                  href="#oferta"
                  className="interactive"
                  style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                    minHeight: 56, padding: '0.8rem 1.75rem',
                    fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '1.125rem',
                    color: 'var(--rn-forest)', background: 'var(--rn-lime)',
                    borderRadius: 4, textDecoration: 'none',
                  }}
                >
                  Ver formación disponible →
                </a>
                <a
                  href="#ecosistema"
                  className="civic-link"
                  style={{
                    display: 'inline-flex', alignItems: 'center',
                    minHeight: 48, fontFamily: 'var(--font-sans)',
                    fontWeight: 600, fontSize: '1.125rem',
                    color: '#ffffff', background: 'transparent',
                    textDecoration: 'underline', textDecorationColor: 'transparent',
                  }}
                >
                  Opciones para empresas →
                </a>
              </div>

              <div
                className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 w-full mt-2"
                style={{ borderTop: '1px solid var(--rn-border-dark)', borderColor: 'var(--rn-border-dark)' }}
              >
                <HeroMetric value={4} suffix=" mil" label="personas formadas" />
                <HeroMetric value={81} label="empresas aliadas" />
                <HeroMetric value={10} label="programas realizados" />
              </div>
            </div>
          </div>
        </section>

        {/* ── Dual CTA Section ────────────────────────────────── */}
        <section
          aria-labelledby="cta-heading"
          className="py-12 md:py-20"
          id="convocatorias"
          style={{ background: 'var(--rn-surface)' }}
        >
          <div className="contenedor">
            <h2 id="cta-heading" className="section-heading" style={{ marginBottom: '2rem' }}>
              Elige cómo quieres participar
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  id: 'talento-heading',
                  label: 'Personas',
                  title: 'Aprende y certifica nuevas habilidades',
                  body: 'Consulta formaciones gratuitas en inteligencia artificial, desarrollo web, analítica de datos, ciberseguridad y más.',
                  href: '#oferta',
                  action: 'Ver convocatorias abiertas',
                  dark: false,
                },
                {
                  id: 'empresa-heading',
                  label: 'Empresas',
                  title: 'Fortalece equipos y encuentra talento',
                  body: 'Conecta tu organización con personas formadas, programas especializados y aliados del ecosistema tecnológico.',
                  href: '#ecosistema',
                  action: 'Conocer opciones para empresas',
                  dark: true,
                },
              ].map((item) => (
                <article
                  key={item.id}
                  aria-labelledby={item.id}
                  id={item.id === 'empresa-heading' ? 'conectar' : undefined}
                  className={item.dark ? 'on-dark' : ''}
                  style={{
                    position: 'relative', overflow: 'hidden', minHeight: 420,
                    display: 'flex', flexDirection: 'column',
                    padding: 40, borderRadius: 8,
                    background: item.dark ? 'var(--rn-forest)' : 'var(--rn-lime)',
                    color: item.dark ? '#ffffff' : 'var(--rn-forest)',
                  }}
                >
                  <span aria-hidden="true" style={{ position: 'absolute', right: -12, bottom: -66, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 220, lineHeight: 1, color: item.dark ? 'var(--rn-lime)' : 'var(--rn-forest)', opacity: 0.12 }}>ⁿ</span>
                  <span className="ui-label" style={{ paddingBottom: '1rem', borderBottom: `1px solid ${item.dark ? 'var(--rn-border-dark)' : 'rgba(37,61,54,0.3)'}` }}>{item.label}</span>
                  <div className="relative flex flex-col flex-1 pt-8">
                    <h3 id={item.id} style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(2rem, 3.3vw, 2.5rem)', lineHeight: 1.05, letterSpacing: '-0.02em', color: item.dark ? '#ffffff' : 'var(--rn-forest)', margin: '0 0 1rem' }}>{item.title}</h3>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1.125rem', color: item.dark ? 'var(--rn-text-on-dark-muted)' : 'var(--rn-forest)', lineHeight: 1.55, maxWidth: '42ch', margin: '0 0 2rem' }}>{item.body}</p>
                    <a
                      href={item.href}
                      className="interactive"
                      style={{
                        alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center',
                        minHeight: 48, marginTop: 'auto', padding: '0.7rem 1.25rem',
                        borderRadius: 4, textDecoration: 'none',
                        background: item.dark ? 'var(--rn-lime)' : 'var(--rn-forest)',
                        color: item.dark ? 'var(--rn-forest)' : '#ffffff',
                        fontWeight: 600, fontSize: '1rem',
                      }}
                    >
                      {item.action} →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>


        {/* ── Habilidades Digitales ───────────────────────────── */}
        <section
          aria-labelledby="habilidades-heading"
          style={{ borderTop: '1px solid var(--rn-border)', background: 'var(--rn-surface)' }}
          className="py-12 md:py-20"
          id="habilidades"
        >
          <div className="contenedor grid lg:grid-cols-[1fr_1.1fr] gap-6 lg:gap-12 items-start">

            {/* Columna Izquierda: Sticky Header */}
            <div className="flex flex-col gap-6 lg:sticky lg:top-32">
              <h2 id="habilidades-heading" className="section-heading">
                ¿Qué son habilidades digitales?
              </h2>
              <p className="body-copy">
                Una iniciativa de Ruta N para acercar el conocimiento y las nuevas tecnologías a más personas, fortaleciendo el talento digital que Medellín necesita para seguir conectándose con las oportunidades de la ciencia, la tecnología y la innovación.
              </p>
              <p className="body-copy">
                A través de formaciones prácticas en áreas de alta demanda, desarrollamos capacidades en inteligencia artificial, desarrollo web, analítica de datos, ciberseguridad y más, para que el talento de la ciudad pueda aprender, crear y encontrar nuevas oportunidades en el ecosistema digital.
              </p>
            </div>

            {/* Columna Derecha: Tarjetas Verticales */}
            <ul className="flex flex-col list-none p-0 m-0" style={{ borderTop: '1px solid var(--rn-border)' }}>
              {[
                {
                  title: 'Conecta con nuevas oportunidades',
                  body: 'Desarrolla capacidades que te permitan responder a los retos del mundo digital y conectar con oportunidades de aprendizaje, empleo y crecimiento.',
                },
                {
                  title: 'Reconoce lo que sabes hacer',
                  body: 'Obtén certificaciones e insignias de Ruta N y aliados tecnológicos que reconocen las habilidades desarrolladas durante tu formación.',
                },
                {
                  title: 'Impulsa el talento de tu organización',
                  body: 'Accede a formación en nuevas tecnologías y habilidades digitales para fortalecer las capacidades de tus equipos y responder a los desafíos de un entorno empresarial en constante transformación.',
                },
              ].map((card, i) => (
                <li
                  key={i}
                  style={{
                    borderBottom: '1px solid var(--rn-border)',
                    background: 'transparent',
                    padding: '2rem 0',
                    position: 'relative'
                  }}
                >
                  <div className="flex flex-col gap-2">
                    <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-0.02em', color: 'var(--rn-text)', margin: 0 }}>
                      {card.title}
                    </h3>
                    <p style={{ maxWidth: '65ch', fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '1.125rem', color: 'var(--rn-text-muted)', lineHeight: 1.55, margin: 0 }}>
                      {card.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

          </div>
        </section>

        {/* ── Oferta Formativa ────────────────────────────────── */}
        <OfertaSection />

        {/* ── Ecosistema Global ───────────────────────────────── */}
        <EcosistemaSection />

        {/* ── Video Repository ─────────────────────────────────── */}
        <section
          aria-labelledby="videos-heading"
          style={{ borderTop: '1px solid var(--rn-border)', background: 'var(--rn-surface-alt)' }}
          className="py-7 md:py-12"
          id="videos"
        >
          <div className="contenedor flex flex-col gap-6 md:gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-3">
                <h2 id="videos-heading" className="section-heading">Sigue la ruta del conocimiento</h2>
                <p className="body-copy" style={{ maxWidth: '70ch' }}>
                  Accede a las formaciones de habilidades digitales y vuelve a sus clases y contenidos cuando quieras. Repasa lo aprendido, profundiza en un tema o descubre nuevas herramientas y tecnologías.
                </p>
              </div>
              <a
                href="https://www.youtube.com/@rutanmedellin"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8, flexShrink: 0,
                  fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.9rem',
                  color: 'var(--rn-forest)', background: 'var(--rn-lime)',
                  padding: '10px 18px', borderRadius: 4, textDecoration: 'none',
                  border: '1px solid var(--rn-lime)', minHeight: 44,
                }}
                aria-label="Ver canal completo de Ruta N en YouTube (abre en nueva pestaña)"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
                  <path d="M14.5 8c0 3.59-2.91 6.5-6.5 6.5S1.5 11.59 1.5 8 4.41 1.5 8 1.5 14.5 4.41 14.5 8z" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M6.5 5.5l4 2.5-4 2.5V5.5z" fill="currentColor"/>
                </svg>
                Ver canal completo
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false">
                  <path d="M2 10L10 2M10 2H5M10 2v5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
              </a>
            </div>

            <ul className="grid md:grid-cols-3 gap-4 list-none p-0 m-0">
              {[
                {
                  title: 'Introducción a la Inteligencia Artificial',
                  channel: 'Smart4IA × Ruta N',
                  area: 'Inteligencia Artificial',
                  count: 14,
                  duration: '6h 32min',
                  href: 'https://www.youtube.com/playlist?list=PLnVYEpTNGNtVHm7jkl_2sSz4pKpd0DBTZ',
                  img: '',
                  imgAlt: 'Representación visual de inteligencia artificial con circuito y cerebro',
                },
                {
                  title: 'Automatización con UiPath: RPA desde cero',
                  channel: 'Pix Robotics',
                  area: 'RPA',
                  count: 9,
                  duration: '4h 15min',
                  href: 'https://www.youtube.com/playlist?list=PLnVYEpTNGNtVHm7jkl_2sSz4pKpd0DBTZ',
                  img: '',
                  imgAlt: 'Robot industrial naranja en línea de manufactura automatizada',
                },
                {
                  title: 'AWS Cloud Fundamentals: serie completa',
                  channel: 'AWS Educate',
                  area: 'Cloud Computing',
                  count: 22,
                  duration: '11h 08min',
                  href: 'https://www.youtube.com/playlist?list=PLnVYEpTNGNtVHm7jkl_2sSz4pKpd0DBTZ',
                  img: '',
                  imgAlt: 'Sala de servidores con cableado de red azul y verde',
                },
              ].map((pl, i) => (
                <li key={i}>
                  <a
                    href={pl.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver playlist: ${pl.title}`}
                    style={{
                      display: 'flex', flexDirection: 'column',
                      background: 'var(--rn-surface)', border: '1px solid var(--rn-border)', borderRadius: 8,
                      overflow: 'hidden', textDecoration: 'none',
                    }}
                  >
                    <div style={{ position: 'relative', aspectRatio: '16 / 9', background: 'var(--rn-forest)', flexShrink: 0, display: 'grid', placeItems: 'center' }}>
                      {pl.img ? (
                        <img src={pl.img} alt={pl.imgAlt} loading="lazy" decoding="async" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <span aria-hidden="true" style={{ position: 'absolute', top: '1rem', left: '1rem', color: 'var(--rn-lime)', fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>ⁿ</span>
                      )}
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'relative',
                          width: 48, height: 48, borderRadius: '50%',
                          background: 'var(--rn-lime)',
                          border: '2px solid var(--rn-lime)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
                          <path d="M5.5 3.5l7 4.5-7 4.5V3.5z" fill="var(--rn-forest)" stroke="var(--rn-forest)" strokeWidth="1" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </div>

                    <div style={{ padding: '1rem 1.1rem 1.2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <span className="ui-label" style={{ color: 'var(--rn-text-subtle)' }}>{pl.area}</span>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--rn-text)', lineHeight: 1.3, margin: 0 }}>{pl.title}</h3>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '0.85rem', color: 'var(--rn-text-muted)' }}>{pl.channel}</span>
                        <span className="ui-label tabular" style={{ color: 'var(--rn-text-subtle)' }}>{pl.count} videos · {pl.duration}</span>
                      </div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>

          </div>
        </section>

      </main>

        {/* ── Medición de Impacto ──────────────────────────────── */}
        <ImpactoSection />

        {/* ── Testimonios ──────────────────────────────────────── */}
        <TestimoniosSection />

        {/* ── FAQ ──────────────────────────────────────────────── */}
        <FaqSection />

    </div>
  )
}
