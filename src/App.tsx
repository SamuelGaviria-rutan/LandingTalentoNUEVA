import { useEffect, useRef, useState, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router'
import useEmblaCarousel from 'embla-carousel-react'
import { gsap } from 'gsap'

// GSAP Hover Handlers
export const onEnterHover = (e: React.MouseEvent<HTMLElement>) => {
  gsap.to(e.currentTarget, { scale: 1.02, y: -4, duration: 0.3, ease: 'power2.out' });
};
export const onLeaveHover = (e: React.MouseEvent<HTMLElement>) => {
  gsap.to(e.currentTarget, { scale: 1, y: 0, duration: 0.3, ease: 'power2.out' });
};

export const onEnterBtnHover = (e: React.MouseEvent<HTMLElement>) => {
  gsap.to(e.currentTarget, { scale: 1.05, duration: 0.3, ease: 'back.out(1.7)' });
};
export const onLeaveBtnHover = (e: React.MouseEvent<HTMLElement>) => {
  gsap.to(e.currentTarget, { scale: 1, duration: 0.3, ease: 'power2.out' });
};


// WCAG 2.1 §2.3.3 / §2.2.2: respect prefers-reduced-motion
function useCountUp(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0)
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!start) return
    if (prefersReduced) { setCount(target); return }
    let startTime: number | null = null
    const step = (ts: number) => {
      if (!startTime) startTime = ts
      const p = Math.min((ts - startTime) / duration, 1)
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [start, target, duration, prefersReduced])
  return count
}

// Renders one <dt>/<dd> pair inside a <dl>
// WCAG 4.1.1: dt/dd must be children of dl; grouped inside a div is valid HTML5
function MetricItem({ value, label, suffix = '', icon }: { value: number; label: string; suffix?: string, icon?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)
  const count = useCountUp(value, 1800, started)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="flex flex-col gap-2 items-center text-center">
      {/*
        WCAG 4.1.2: aria-label gives the static final value so screen readers
        don't read intermediate animation frames. No aria-live needed here.
      */}
      {icon && (
        <div aria-hidden="true" style={{ marginBottom: '0.25rem', display: 'flex', alignItems: 'center' }}>
          {icon}
        </div>
      )}
      <dd
        className="tabular-nums leading-none m-0"
        aria-label={`${value.toLocaleString('es-CO')}${suffix}`}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.2rem, 5vw, 4rem)',
          fontWeight: 900, color: '#c0d400',
        }}
      >
        <span aria-hidden="true">{count.toLocaleString('es-CO')}{suffix}</span>
      </dd>
      <dt
        style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
          letterSpacing: '0.06em', color: '#8a8a85', textTransform: 'uppercase',
        }}
      >
        {label}
      </dt>
    </div>
  )
}

function HeroMetric({ value, label, suffix = '', spaceAfterPlus = false }: { value: number; label: string; suffix?: string; spaceAfterPlus?: boolean }) {
  const count = useCountUp(value, 1600, true)
  const finalValue = `+${spaceAfterPlus ? ' ' : ''}${value}${suffix}`

  return (
    <div className="flex flex-col items-center gap-1">
      <span
        aria-label={finalValue}
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 900,
          fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
          color: '#ffffff',
          letterSpacing: '-0.05em',
          lineHeight: 1,
        }}
      >
        <span aria-hidden="true">+{spaceAfterPlus ? ' ' : ''}{count}{suffix}</span>
      </span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#b8b8b3', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        {label}
      </span>
    </div>
  )
}

function Star() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M12 0L13.6 10.4L24 12L13.6 13.6L12 24L10.4 13.6L0 12L10.4 10.4L12 0Z" fill="#c0d400" />
    </svg>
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
    respuesta: 'No para todos los cursos. Contamos con rutas para principiantes sin experiencia en código —como IA 100% Aplicada o Prompt Engineering— y rutas intermedias o avanzadas —como Machine Learning Fundamentals o el Laboratorio de IA Agéntica— donde sí se especifican requisitos técnicos previos.',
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
    respuesta: 'Selecciona el curso de tu interés en el catálogo —puedes filtrar por categoría o estado: En curso, Próximamente o Finalizado— y haz clic en el botón de inscripción para completar el formulario de registro.',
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
    respuesta: 'En la sección de Próximos Eventos puedes consultar la fecha, el horario y la modalidad —virtual, híbrida o presencial en el Complejo Ruta N— y reservar tu cupo directamente mientras haya disponibilidad.',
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

function FaqSection() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section
      aria-labelledby="faq-heading"
      style={{ borderTop: '1px solid #e3e3de', background: '#f5f5f0' }}
      className="py-8 md:py-12"
      id="faq"
    >
      <div className="contenedor">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-6 lg:gap-10 items-start">

          {/* Columna izquierda — encabezado fijo */}
          <div className="flex flex-col gap-4 lg:sticky lg:top-24 reveal">
            <h2
              id="faq-heading"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.8rem, 3.2vw, 2.4rem)', lineHeight: 1.05, letterSpacing: '-0.04em', color: '#111111', margin: 0 }}
            >
              Preguntas frecuentes
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.95rem', color: '#555555', lineHeight: 1.7, margin: 0 }}>
              Encuentra respuestas a las preguntas más comunes sobre las formaciones, inscripciones y oportunidades de habilidades digitales.
            </p>
          </div>

          {/* Columna derecha — acordeón */}
          <div
            role="list"
            className="reveal"
            style={{ display: 'flex', flexDirection: 'column', gap: 0, border: '1px solid #e3e3de', borderRadius: 12, overflow: 'hidden', background: '#ffffff' }}
          >
            {FAQS.map((f, i) => {
              const isOpen = open === i
              return (
                <div
                  key={i}
                  role="listitem"
                  style={{ borderBottom: i < FAQS.length - 1 ? '1px solid #e3e3de' : 'none' }}
                >
                  <button
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-btn-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    onMouseEnter={(e) => gsap.to(e.currentTarget, { backgroundColor: '#f5f5f0', duration: 0.2 })}
                    onMouseLeave={(e) => gsap.to(e.currentTarget, { backgroundColor: isOpen ? '#f5f5f0' : '#ffffff', duration: 0.2 })}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
                      padding: '1.25rem 1.5rem', background: isOpen ? '#f5f5f0' : '#ffffff',
                      border: 'none', cursor: 'pointer', textAlign: 'left',
                    }}
                  >
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.95rem', color: '#111111', lineHeight: 1.4, letterSpacing: '-0.01em' }}>
                      {f.pregunta}
                    </span>
                    <span
                      aria-hidden="true"
                      style={{
                        flexShrink: 0, width: 28, height: 28, borderRadius: '50%',
                        background: isOpen ? 'rgba(192,212,0,0.12)' : '#f5f5f0',
                        border: isOpen ? '1px solid rgba(192,212,0,0.35)' : '1px solid #e3e3de',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'transform 0.25s, background 0.2s',
                        transform: isOpen ? 'rotate(45deg)' : 'none',
                      }}
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M6 2v8M2 6h8" stroke={isOpen ? '#7a8800' : '#8a8a85'} strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </span>
                  </button>

                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    hidden={!isOpen}
                    style={{ background: '#f5f5f0', padding: isOpen ? '0 1.5rem 1.5rem' : 0 }}
                  >
                    <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.9rem', color: '#555555', lineHeight: 1.75, margin: 0, paddingTop: '0.25rem' }}>
                      {f.respuesta}
                    </p>
                  </div>
                </div>
              )
            })}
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
    iniciales: 'LS',
  },
  {
    cita: 'El acompañamiento de Ruta N durante todo el proceso formativo para desarrollar habilidades tecnológicas en tiempos de la inteligencia artificial fue maravilloso. Tener la oportunidad de aplicar lo aprendido en proyectos y retos reales nos permite desarrollar conocimientos, llevarlos al mundo real e incluso monetizarlos. Además, es de resaltar el acompañamiento posterior, que crea oportunidades laborales para los talentos destacados.',
    nombre: 'Jennifer Salazar Duque',
    rol: 'Especialista en Finanzas y Proyectos',
    iniciales: 'JS',
  },
  {
    cita: 'Esta formación me permitió ampliar mi visión sobre el potencial de la inteligencia artificial, no solo como una herramienta, sino como una oportunidad para crear, innovar y desarrollar soluciones con mayor impacto. Me dio la confianza para explorar nuevas tecnologías, potenciar mi creatividad y llevar ideas que tenía en mente a proyectos concretos. Valoro mucho el apoyo de Ruta N por hacer accesibles estos espacios de aprendizaje y por su acompañamiento durante y después de la formación.',
    nombre: 'Alejandra Riaño',
    rol: 'Full Stack Developer',
    iniciales: 'AR',
  },
]

function QuoteIcon() {
  return (
    <svg width="28" height="22" viewBox="0 0 28 22" fill="none" aria-hidden="true">
      <path d="M0 22V13.4C0 9.8 0.933333 6.73333 2.8 4.2C4.71111 1.66667 7.37778 0.0444444 10.8 0L11.6 2.4C9.42222 2.8 7.68889 3.86667 6.4 5.6C5.15556 7.33333 4.53333 9.2 4.53333 11.2H9.06667V22H0ZM16.9333 22V13.4C16.9333 9.8 17.8667 6.73333 19.7333 4.2C21.6444 1.66667 24.3111 0.0444444 27.7333 0L28.5333 2.4C26.3556 2.8 24.6222 3.86667 23.3333 5.6C22.0889 7.33333 21.4667 9.2 21.4667 11.2H26V22H16.9333Z" fill="currentColor"/>
    </svg>
  )
}

function TestimonioCard({
  testimonio,
  destacado = false,
}: {
  testimonio: typeof TESTIMONIOS[number]
  destacado?: boolean
}) {
  const fondo = destacado ? '#111111' : '#f5f5f0'
  const texto = destacado ? '#ffffff' : '#292927'
  const textoSecundario = destacado ? '#b8b8b3' : '#555555'
  const borde = destacado ? '#111111' : '#e3e3de'

  return (
    <blockquote
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: fondo,
        border: `1px solid ${borde}`,
        borderRadius: 12,
        margin: 0,
        padding: destacado ? 'clamp(1.75rem, 4vw, 3rem)' : 'clamp(1.5rem, 3vw, 2rem)',
        minHeight: destacado ? 320 : 360,
        display: 'grid',
        gridTemplateRows: 'auto 1fr auto',
        gap: destacado ? '2rem' : '1.75rem',
        height: '100%',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          color: '#c0d400',
          display: 'block',
          lineHeight: 0,
        }}
      >
        <QuoteIcon />
      </span>
      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontWeight: destacado ? 500 : 400,
          fontSize: destacado ? 'clamp(1.2rem, 2.2vw, 1.65rem)' : 'clamp(1rem, 1.5vw, 1.1rem)',
          color: texto,
          lineHeight: destacado ? 1.52 : 1.65,
          letterSpacing: destacado ? '-0.025em' : '-0.01em',
          maxWidth: destacado ? '46ch' : '62ch',
          margin: 0,
          textWrap: 'pretty',
        }}
      >
        {testimonio.cita}
      </p>
      <footer
        className="flex items-start justify-between gap-4"
        style={{ borderTop: `1px solid ${destacado ? '#3a3a3a' : '#d6d6d0'}`, paddingTop: '1rem' }}
      >
        <div className="flex flex-col gap-1 min-w-0">
          <cite
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1rem',
              color: texto,
              fontStyle: 'normal',
              letterSpacing: '-0.015em',
              lineHeight: 1.25,
            }}
          >
            {testimonio.nombre}
          </cite>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.82rem', color: textoSecundario, lineHeight: 1.4 }}>
            {testimonio.rol}
          </span>
        </div>
        <span
          aria-hidden="true"
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: `1px solid ${destacado ? '#3a3a3a' : '#d6d6d0'}`,
            flexShrink: 0,
            background: destacado ? '#c0d400' : '#111111',
            color: destacado ? '#111111' : '#c0d400',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            fontWeight: 500,
            letterSpacing: '0.04em',
          }}
        >
          {testimonio.iniciales}
        </span>
      </footer>
    </blockquote>
  )
}

function TestimoniosSection() {
  return (
    <section
      aria-labelledby="testimonios-heading"
      style={{ borderTop: '1px solid #e3e3de', background: '#ffffff' }}
      className="py-8 md:py-12"
      id="testimonios"
    >
      <div className="contenedor flex flex-col gap-6 md:gap-8">

        {/* Header */}
        <div className="flex flex-col gap-3 reveal">
          <div className="flex flex-col gap-3">

            <h2
              id="testimonios-heading"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', lineHeight: 1.05, letterSpacing: '-0.04em', color: '#111111', margin: 0 }}
            >
              El talento tiene algo que contar
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '1rem', color: '#555555', lineHeight: 1.7, maxWidth: '80ch', margin: 0 }}>
              Historias de personas y organizaciones que han encontrado en habilidades digitales nuevas herramientas, conocimientos y oportunidades para transformar su camino.
            </p>
          </div>
        </div>

        <TestimoniosCarousel />

        <div className="hidden md:grid md:grid-cols-2 gap-4 reveal-stagger">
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
    valor: '65.3%',
    etiqueta: 'Atribuyen su Éxito a Ruta N',
    descripcion: '806 de 2.174 profesionales confirman el impulso directo del programa en su trayectoria',
    porcentaje: 65.3,
    delay: 0,
  },
  {
    valor: '48',
    etiqueta: 'Aliados Globales',
    descripcion: 'Empresas e instituciones activas del ecosistema en América, Europa y Asia',
    delay: 0.08,
  },
  {
    valor: '14',
    etiqueta: 'Países del Ecosistema',
    descripcion: 'Red internacional que conecta talento local con oportunidades en el mundo',
    delay: 0.16,
  },
  {
    valor: '4',
    etiqueta: 'Áreas de Formación',
    descripcion: 'Empresas tecnológicas, formadores, atracción de talento y servicios de empleo articulados',
    delay: 0.24,
  },
]

function ImpactoSection() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const ringR = 38
  const ringC = 2 * Math.PI * ringR

  return (
    <section
      ref={ref}
      aria-labelledby="impacto-heading"
      style={{ background: 'linear-gradient(180deg, #111111 0%, #1c1c1c 100%)' }}
      className="py-8 md:py-12"
      id="impacto"
    >
      <div className="contenedor flex flex-col gap-6 md:gap-8">

        {/* ── Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 reveal">
          <div className="flex flex-col gap-2">
            <h2
              id="impacto-heading"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', lineHeight: 1.05, letterSpacing: '-0.04em', color: '#ffffff', margin: 0 }}
            >
              Medición de Impacto del{' '}
              <span style={{ color: '#c0d400' }}>Talento Digital</span>
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: '0.95rem', color: '#999999', lineHeight: 1.6, margin: 0, maxWidth: '52ch' }}>
              Cifras derivadas de una evaluación directa a 2.174 participantes del ecosistema Habilidades Digitales Ruta N.
            </p>
          </div>
          <span
            aria-label="Datos del año 2024"
            style={{
              flexShrink: 0, alignSelf: 'flex-start',
              fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 600,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              color: '#c0d400', background: 'rgba(192,212,0,0.08)',
              border: '1px solid rgba(192,212,0,0.2)', borderRadius: 4,
              padding: '5px 10px',
            }}
          >
            Datos 2024
          </span>
        </div>

        {/* ── Hero row: 2.174 + 92% ── */}
        <dl
          className="grid md:grid-cols-[1.55fr_1fr] gap-px m-0 p-0"
          style={{ background: '#2d2d2d', border: '1px solid #333333', borderRadius: 14, overflow: 'hidden' }}
        >
          {/* 2.174 — baseline */}
          <div className="flex flex-col gap-5 p-6 md:p-8" style={{ background: '#1a1a1a' }}>
            <div>
              <dd
                aria-label="2174 participantes evaluados"
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)', fontWeight: 900,
                  fontSize: 'clamp(3.5rem, 8vw, 6rem)',
                  letterSpacing: '-0.06em', lineHeight: 0.9,
                  color: '#ffffff',
                  opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(16px)',
                  transition: 'opacity 0.65s ease, transform 0.65s ease',
                }}
              >
                <span aria-hidden="true">2.174</span>
              </dd>
              <dt style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.9rem', color: '#c0d400', letterSpacing: '-0.01em', lineHeight: 1.3, paddingTop: '0.5rem' }}>
                Participantes Evaluados
              </dt>
            </div>
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: '0.875rem', color: '#999999', lineHeight: 1.7, margin: 0 }}>
              Muestra representativa de talento digital activo en Medellín y el área metropolitana — la base de toda la medición de impacto del programa.
            </p>
            {/* Animated baseline bar */}
            <div aria-hidden="true" style={{ marginTop: 'auto' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ flex: 1, height: 3, background: '#2b2b2b', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: 2,
                    background: 'linear-gradient(90deg, rgba(192,212,0,0.35), rgba(192,212,0,0.65))',
                    width: visible ? '100%' : '0%',
                    transition: 'width 1.4s cubic-bezier(0.4,0,0.2,1) 0.3s',
                  }} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: '#555', letterSpacing: '0.06em', flexShrink: 0 }}>base 100%</span>
              </div>
            </div>
          </div>

          {/* 92% — featured */}
          <div
            className="flex flex-col justify-between gap-6 p-6 md:p-8"
            style={{ background: 'linear-gradient(145deg, #1d2300 0%, #191a10 100%)', borderLeft: '1px solid rgba(192,212,0,0.12)' }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <dd
                  aria-label="92 por ciento recomiendan el programa"
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-display)', fontWeight: 900,
                    fontSize: 'clamp(3rem, 7vw, 4.8rem)',
                    letterSpacing: '-0.06em', lineHeight: 0.9,
                    color: '#c0d400',
                    opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(16px)',
                    transition: 'opacity 0.65s ease 0.15s, transform 0.65s ease 0.15s',
                  }}
                >
                  <span aria-hidden="true">92%</span>
                </dd>
                <dt style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.9rem', color: '#e6e6e6', letterSpacing: '-0.01em', lineHeight: 1.3, paddingTop: '0.5rem' }}>
                  Recomiendan el Programa
                </dt>
              </div>
              {/* SVG ring */}
              <div aria-hidden="true" style={{ flexShrink: 0, opacity: visible ? 1 : 0, transition: 'opacity 0.5s ease 0.4s' }}>
                <svg width="68" height="68" viewBox="0 0 92 92" fill="none">
                  <circle cx="46" cy="46" r={ringR} stroke="rgba(192,212,0,0.12)" strokeWidth="5" />
                  <circle
                    cx="46" cy="46" r={ringR}
                    stroke="#c0d400" strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={ringC}
                    strokeDashoffset={visible ? (1 - 0.92) * ringC : ringC}
                    style={{ transform: 'rotate(-90deg)', transformOrigin: '46px 46px', transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1) 0.5s' }}
                  />
                  <text x="46" y="51" textAnchor="middle" fill="rgba(192,212,0,0.75)" fontSize="15" fontWeight="700" fontFamily="var(--font-display)">92%</text>
                </svg>
              </div>
            </div>
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: '0.875rem', color: '#999999', lineHeight: 1.7, margin: 0 }}>
              De los participantes está Muy de acuerdo o De acuerdo en recomendar Ruta N a colegas y conocidos de su entorno.
            </p>
          </div>
        </dl>

        {/* ── Supporting 4-col grid ── */}
        <dl
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px m-0 p-0"
          style={{ background: '#333333', border: '1px solid #333333', borderRadius: 14, overflow: 'hidden' }}
        >
          {IMPACTO_SECUNDARIOS.map((m) => (
            <div key={m.etiqueta} className="flex flex-col gap-3 p-5 md:p-6" style={{ background: '#1a1a1a' }}>
              <dd style={{ margin: 0 }}>
                <span
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-display)', fontWeight: 800,
                    fontSize: 'clamp(2rem, 4vw, 2.8rem)',
                    letterSpacing: '-0.05em', lineHeight: 1,
                    color: '#c0d400',
                    opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(8px)',
                    transition: `opacity 0.5s ease ${m.delay}s, transform 0.5s ease ${m.delay}s`,
                  }}
                >
                  {m.valor}
                </span>
              </dd>
              <div className="flex flex-col gap-1">
                <dt style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.85rem', color: '#e6e6e6', letterSpacing: '-0.01em', lineHeight: 1.3 }}>
                  {m.etiqueta}
                </dt>
                <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: '0.78rem', color: '#999999', lineHeight: 1.6, margin: 0 }}>
                  {m.descripcion}
                </p>
              </div>
              <div aria-hidden="true" style={{ marginTop: 'auto', paddingTop: 2 }}>
                {m.porcentaje !== undefined ? (
                  <div style={{ height: 2, background: '#2b2b2b', borderRadius: 1, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', borderRadius: 1,
                      background: 'rgba(192,212,0,0.5)',
                      width: visible ? `${m.porcentaje}%` : '0%',
                      transition: `width 1.1s cubic-bezier(0.4,0,0.2,1) ${0.4 + m.delay}s`,
                    }} />
                  </div>
                ) : (
                  <div style={{ width: 20, height: 2, background: 'rgba(192,212,0,0.25)', borderRadius: 1 }} />
                )}
              </div>
            </div>
          ))}
        </dl>

        {/* ── CTA ── */}
        <div className="flex justify-center">
          <Link
            to="/datos-de-impacto"
            aria-label="Ver todos los datos de impacto del programa Habilidades Digitales"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '-0.01em',
              color: '#c0d400', background: 'rgba(192,212,0,0.07)',
              border: '1px solid rgba(192,212,0,0.25)', borderRadius: 8,
              padding: '14px 28px', textDecoration: 'none',
              transition: 'background 0.2s, border-color 0.2s',
            }}
            className="hover:bg-[rgba(192,212,0,0.14)] hover:border-[rgba(192,212,0,0.5)]"
          >
            Ver todos los datos
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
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
    logo: "PI",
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
    logo: "CL",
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
    logo: "SO",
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
    logo: "CI",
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
    logo: "RO",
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
    logo: "AI",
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
    logo: "SP",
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
    logo: "SE",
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
    logo: "SA",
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
    logo: "PR",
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
    logo: "PE",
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
    logo: "FA",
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
    logo: "SO",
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
    logo: "AP",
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
    logo: "KA",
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
    logo: "TE",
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
    logo: "PR",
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
    logo: "DA",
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
    logo: "MI",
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
    logo: " I",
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
    logo: "TR",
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
    logo: "ME",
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
    logo: "TA",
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
    logo: "BA",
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
    logo: "LE",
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
    logo: "CE",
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
    logo: "QV",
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
    logo: "DE",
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
    logo: "XT",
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
    logo: "PA",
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
    logo: "AZ",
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
    logo: "IN",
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
    logo: "CC",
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
    logo: "HA",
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
    logo: "KR",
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
    logo: "SO",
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
    logo: "N-",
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
    logo: "IN",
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
    logo: "BA",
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
    logo: "BI",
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
    logo: "SG",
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
    logo: "IN",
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
    logo: "AL",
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
    logo: "UN",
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
    logo: "TI",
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
    logo: "CO",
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
    logo: "OR",
    color: "#212121",
    tecnologia: "Computación en la nube (Oracle Cloud Infrastructure - OCI), Inteligencia Artificial (IA) generativa, bases de datos autónomas y Ciencia de Datos.",
    beneficios: "",
    web: "https://www.oracle.com/br/one",
    social: "https://www.linkedin.com/company/oracle/"
  }
];

const FLAG: Record<Pais, string> = {
  'Colombia': '🇨🇴',
  'EE.UU.': '🇺🇸',
  'Rusia': '🇷🇺',
  'Argentina': '🇦🇷',
  'Reino Unido': '🇬🇧',
  'Brasil': '🇧🇷',
  'Nicaragua': '🇳🇮',
  'Alemania': '🇩🇪',
  'Chile': '🇨🇱',
  'Costa Rica': '🇨🇷',
  'India': '🇮🇳',
  'Ecuador': '🇪🇨',
  'Suiza': '🇨🇭',
  'Europa': '🇪🇺',
}



function EcosistemaCarousel({ filtered, activeTipos, FLAG, onSelectAlly }: { filtered: Aliado[], activeTipos: Set<Tipo>, FLAG: Record<Pais, string>, onSelectAlly: (a: Aliado) => void }) {
  const { emblaRef, isDesktop, Arrows, emblaApi, mounted } = useAdaptiveCarousel()
  useEffect(() => { if (emblaApi) emblaApi.reInit() }, [isDesktop, emblaApi, filtered.length])

  const desktopChunks = chunkArray(filtered, 8)
  const arrowsTarget = mounted ? document.getElementById('ecosistema-arrows') : null;

  const renderCard = (a: Aliado) => {
    const snippet = a.descripcion.replace(/\r\n|\n/g, ' ').trim()
    const excerptText = snippet.length > 105 ? snippet.slice(0, 105) + '…' : snippet

    return (
      <div
        onMouseEnter={onEnterHover}
        onMouseLeave={onLeaveHover}
        style={{ background: '#ffffff', border: '1px solid #e3e3de', borderRadius: 12, padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.65rem', height: '100%' }}
        className="hover:border-[rgba(192,212,0,0.5)] hover:shadow-sm transition-colors duration-200"
      >
        {/* ── Avatar + nombre + país ── */}
        <div className="flex items-start gap-3">
          <div
            aria-hidden="true"
            style={{ width: 40, height: 40, borderRadius: 8, flexShrink: 0, background: '#f5f5f0', border: '1px solid #e3e3de', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.7rem', color: '#7a8800', letterSpacing: '0.04em' }}>{a.logo}</span>
          </div>
          <div className="flex flex-col gap-1 min-w-0 flex-1">
            <span
              style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem', color: '#111111', letterSpacing: '-0.02em', lineHeight: 1.25 }}
              className="truncate"
              title={a.nombre}
            >
              {a.nombre}
            </span>
            {/* País como pill */}
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '0.69rem', color: '#555555', background: '#f5f5f0', border: '1px solid #e3e3de', borderRadius: 100, padding: '1px 8px', alignSelf: 'flex-start', lineHeight: 1.7 }}>
              <span aria-hidden="true">{FLAG[a.pais]}</span>
              {a.pais}
            </span>
          </div>
        </div>

        {/* ── Tipo tags ── */}
        <div className="flex flex-wrap gap-1">
          {a.tipos.map((t: string) => {
            const isActive = activeTipos.has(t as Tipo)
            return (
              <span
                key={t}
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.65rem', letterSpacing: '0.01em', padding: '2px 7px', borderRadius: 4, lineHeight: 1.65, whiteSpace: 'nowrap' }}
                className={`border cursor-default transition-colors duration-200 ${isActive ? 'text-[#7a8800] bg-[rgba(192,212,0,0.12)] border-[rgba(192,212,0,0.35)]' : 'text-[#555555] bg-[#f5f5f0] border-[#e3e3de]'}`}
              >
                {t}
              </span>
            )
          })}
        </div>

        {/* ── Extracto descripción — rellena el espacio muerto ── */}
        <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.76rem', color: '#8a8a85', lineHeight: 1.55, margin: 0, flex: 1 }}>
          {excerptText}
        </p>

        {/* ── CTA ── */}
        <button
          onClick={() => onSelectAlly(a)}
          onMouseEnter={onEnterBtnHover}
          onMouseLeave={onLeaveBtnHover}
          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, width: '100%', padding: '7px 11px', borderRadius: 6, fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.775rem', color: '#111111', background: '#f5f5f0', border: '1px solid #e3e3de', cursor: 'pointer' }}
        >
          <span>Ver perfil</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.5 6h7M6.5 3l3 3-3 3" stroke="#555555" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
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
  const [activePaises, setActivePaises] = useState<Set<Pais>>(new Set())
  const [activeTipos, setActiveTipos]   = useState<Set<Tipo>>(new Set())
  const [selectedAlly, setSelectedAlly] = useState<Aliado | null>(null)

  function togglePais(p: Pais) {
    setActivePaises(prev => { const s = new Set(prev); s.has(p) ? s.delete(p) : s.add(p); return s })
  }
  function toggleTipo(t: Tipo) {
    setActiveTipos(prev => { const s = new Set(prev); s.has(t) ? s.delete(t) : s.add(t); return s })
  }

  const filtered = ALIADOS.filter(a => {
    const paisOk  = activePaises.size === 0 || activePaises.has(a.pais)
    const tipoOk  = activeTipos.size  === 0 || a.tipos.some(t => activeTipos.has(t))
    return paisOk && tipoOk
  })

  const anyFilter = activePaises.size > 0 || activeTipos.size > 0

  return (
    <section
      aria-labelledby="ecosistema-heading"
      style={{ borderTop: '1px solid #e3e3de', background: '#ffffff' }}
      className="py-7 md:py-12"
      id="ecosistema"
    >
      <div className="contenedor flex flex-col gap-6 md:gap-8">

        {/* Header */}
        <div className="flex flex-col gap-3">

          <div className="grid lg:grid-cols-[1fr_auto] gap-6 items-end reveal">
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.1em', color: '#c0d400', textTransform: 'uppercase', fontWeight: 600, display: 'block', marginBottom: '0.75rem' }}>Aliados</span>
              <h2
                id="ecosistema-heading"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', lineHeight: 1.05, letterSpacing: '-0.04em', color: '#111111', margin: '0 0 0.75rem' }}
              >
                Las conexiones que hacen posible lo extraordinario
              </h2>
              <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '1rem', color: '#555555', lineHeight: 1.7, maxWidth: '90ch', margin: 0 }}>
                Detrás de cada oportunidad hay una conexión. Por eso, en Habilidades Digitales tejemos una red de organizaciones nacionales e internacionales con las que hemos trabajado para acercar conocimiento, tecnología y oportunidades al talento de la ciudad.
              </p>
              <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '1rem', color: '#555555', lineHeight: 1.7, maxWidth: '90ch', margin: '0.75rem 0 0' }}>
                Explora nuestros aliados y descubre las organizaciones que hacen parte de esta red.
              </p>
            </div>
            <div className="flex items-center gap-4 ml-auto lg:mr-2">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.06em', color: '#8a8a85', textAlign: 'right' }}>
                {anyFilter && (
                  <span>{filtered.length} de {ALIADOS.length}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Filtros */}
        <div className="flex flex-col gap-3">
          {/* Fila tipos */}
          <div className="flex flex-wrap items-center gap-2">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.08em', color: '#8a8a85', textTransform: 'uppercase', marginRight: 4 }}>
              Tipo
            </span>
            {TIPOS.map(t => {
              const active = activeTipos.has(t)
              return (
                <button
                  key={t}
                  onClick={() => toggleTipo(t)}
                  aria-pressed={active}
                  onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.05, duration: 0.2, ease: 'back.out(1.5)' })}
                  onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.2, ease: 'power2.out' })}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 5,
                    fontFamily: 'var(--font-sans)', fontSize: '0.8rem', fontWeight: 500,
                    padding: '6px 14px', borderRadius: 100, cursor: 'pointer',
                    border: active ? '1px solid #111111' : '1px solid #e3e3de',
                    background: active ? '#111111' : '#ffffff',
                    color: active ? '#ffffff' : '#555555',
                    minHeight: 36,
                  }}
                >
                  {active && (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                      <path d="M2 5l2.5 2.5L8 3" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                  {t}
                </button>
              )
            })}

            {/* Limpiar filtros */}
            {anyFilter && (
              <button
                onClick={() => { setActivePaises(new Set()); setActiveTipos(new Set()) }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                  fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.05em',
                  color: '#8a8a85', background: 'transparent', border: 'none',
                  cursor: 'pointer', padding: '6px 8px', borderRadius: 4,
                  transition: 'color 0.15s', marginLeft: 4,
                }}
                className="hover:text-[#111111]"
                aria-label="Limpiar todos los filtros"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
                Limpiar
              </button>
            )}

            {/* Flechas de paginación del carrusel — solo desktop */}
            <div id="ecosistema-arrows" className="hidden lg:flex ml-auto" />
          </div>
        </div>

        {/* Cards */}
        {filtered.length === 0 ? (
          <div
            role="status"
            style={{ padding: '3rem', textAlign: 'center', border: '1px dashed #e3e3de', borderRadius: 10 }}
          >
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: '#8a8a85', margin: 0 }}>
              Ningún aliado coincide con los filtros seleccionados.
            </p>
          </div>
        ) : (
          <EcosistemaCarousel filtered={filtered} activeTipos={activeTipos} FLAG={FLAG} onSelectAlly={setSelectedAlly} />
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
            padding: '1rem', background: 'rgba(10,10,10,0.72)', backdropFilter: 'blur(8px)',
            animation: 'fadeIn 0.18s ease-out'
          }}
          onClick={() => setSelectedAlly(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#ffffff', border: '1px solid #e3e3de', borderRadius: 18,
              width: '100%', maxWidth: 780, position: 'relative',
              boxShadow: '0 32px 64px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.04)',
              maxHeight: '92vh', overflowY: 'auto', display: 'flex', flexDirection: 'column',
              animation: 'slideUp 0.28s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
          >
            {/* ── Header ── */}
            <div style={{ padding: '1.5rem 1.75rem 1.25rem', borderBottom: '1px solid #e3e3de', position: 'relative' }}>

              {/* Close button */}
              <button
                onClick={() => setSelectedAlly(null)}
                aria-label="Cerrar"
                style={{
                  position: 'absolute', top: '1.1rem', right: '1.1rem',
                  background: '#f5f5f0', border: '1px solid #e3e3de', color: '#8a8a85',
                  cursor: 'pointer', padding: 6, borderRadius: '50%', zIndex: 20,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'background 0.15s, color 0.15s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#111111'; (e.currentTarget as HTMLButtonElement).style.color = '#ffffff' }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#f5f5f0'; (e.currentTarget as HTMLButtonElement).style.color = '#8a8a85' }}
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
                  color: '#111111', margin: 0, lineHeight: 1.1, paddingRight: '2.5rem',
                }}
              >
                {selectedAlly.nombre}
              </h3>

              {/* Meta row: country + type tags inline */}
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.35rem', marginTop: '0.55rem' }}>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  fontFamily: 'var(--font-mono)', fontWeight: 500, fontSize: '0.72rem',
                  letterSpacing: '0.04em', color: '#555555',
                  background: '#f5f5f0', border: '1px solid #e3e3de',
                  borderRadius: 100, padding: '3px 10px',
                }}>
                  <span aria-hidden="true">{FLAG[selectedAlly.pais]}</span>
                  {selectedAlly.pais}
                </span>
                {selectedAlly.tipos.map(t => (
                  <span key={t} style={{
                    fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: '0.65rem',
                    letterSpacing: '0.06em', textTransform: 'uppercase',
                    color: '#7a8800', background: 'rgba(192,212,0,0.1)',
                    border: '1px solid rgba(192,212,0,0.3)', borderRadius: 4, padding: '3px 9px',
                    whiteSpace: 'nowrap',
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* ── Body ── */}
            <div style={{ padding: '1.5rem 1.75rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

              {/* Descripción */}
              <p style={{
                fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.925rem',
                color: '#333333', lineHeight: 1.7, margin: 0,
                whiteSpace: 'pre-line',
              }}>
                {selectedAlly.descripcion}
              </p>

              {/* Tecnología + Beneficios */}
              {(selectedAlly.tecnologia || selectedAlly.beneficios) && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: selectedAlly.tecnologia && selectedAlly.beneficios ? '1fr 1fr' : '1fr',
                    gap: '1rem',
                    paddingTop: '1.1rem',
                    borderTop: '1px solid #e3e3de',
                  }}
                >
                  {selectedAlly.tecnologia && (
                    <div>
                      <span style={{
                        display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                        letterSpacing: '0.09em', textTransform: 'uppercase', color: '#8a8a85',
                        marginBottom: '0.55rem',
                      }}>
                        Tecnología
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {selectedAlly.tecnologia.split(/[,&]/).map((chip, i) => {
                          const label = chip.trim()
                          if (!label) return null
                          return (
                            <span key={i} style={{
                              fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '0.78rem',
                              color: '#111111', background: '#f5f5f0',
                              border: '1px solid #e3e3de', borderRadius: 5,
                              padding: '3px 10px', lineHeight: 1.5,
                            }}>
                              {label}
                            </span>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {selectedAlly.beneficios && (
                    <div>
                      <span style={{
                        display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                        letterSpacing: '0.09em', textTransform: 'uppercase', color: '#8a8a85',
                        marginBottom: '0.55rem',
                      }}>
                        Beneficios
                      </span>
                      <p style={{
                        fontFamily: 'var(--font-sans)', fontSize: '0.88rem', color: '#555555',
                        lineHeight: 1.6, margin: 0,
                      }}>
                        {selectedAlly.beneficios}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* ── Footer: CTAs ── */}
            {(selectedAlly.web || selectedAlly.social) && (
              <div style={{
                padding: '1rem 1.75rem 1.5rem',
                borderTop: '1px solid #e3e3de',
                display: 'flex', gap: '0.75rem', flexWrap: 'wrap',
              }}>
                {selectedAlly.web && (
                  <a
                    href={selectedAlly.web}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-sheen"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 7,
                      background: '#111111', color: '#ffffff',
                      padding: '10px 20px', borderRadius: 8,
                      fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 600,
                      textDecoration: 'none', letterSpacing: '-0.01em',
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
                      background: 'transparent', color: '#555555',
                      border: '1px solid #e3e3de', padding: '10px 20px', borderRadius: 8,
                      fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 500,
                      textDecoration: 'none', transition: 'border-color 0.15s, color 0.15s',
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = '#111111'; (e.currentTarget as HTMLAnchorElement).style.color = '#111111' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = '#e3e3de'; (e.currentTarget as HTMLAnchorElement).style.color = '#555555' }}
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

// Orchestrates scroll-reveal (via CSS classes) + the hero entrance timeline.
// WCAG 2.3.3 / 2.2.2: fully bypassed under prefers-reduced-motion.
function useLandingMotion() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    root.classList.add('js-reveal-ready')

    const revealEls = Array.from(document.querySelectorAll<HTMLElement>('.reveal, .reveal-stagger'))

    if (prefersReduced) {
      revealEls.forEach((el) => el.classList.add('is-visible'))
      return () => root.classList.remove('js-reveal-ready')
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )
    revealEls.forEach((el) => obs.observe(el))

    // Hero entrance — staggered lift-in on first paint
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-anim]', {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        delay: 0.08,
        clearProps: 'opacity,transform',
      })
    })

    return () => {
      obs.disconnect()
      ctx.revert()
      root.classList.remove('js-reveal-ready')
    }
  }, [])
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
      <button onClick={scrollPrev} disabled={prevBtnDisabled} aria-label="Anterior" style={{ width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: prevBtnDisabled ? '#f5f5f0' : 'rgba(192,212,0,0.12)', color: prevBtnDisabled ? '#aaaaaa' : '#7a8800', border: '1px solid', borderColor: prevBtnDisabled ? '#e3e3de' : 'rgba(192,212,0,0.35)', cursor: prevBtnDisabled ? 'not-allowed' : 'pointer', transition: 'background 0.2s, color 0.2s, border-color 0.2s' }} className={!prevBtnDisabled ? "hover:bg-[rgba(192,212,0,0.22)]" : ""}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
      <button onClick={scrollNext} disabled={nextBtnDisabled} aria-label="Siguiente" style={{ width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: nextBtnDisabled ? '#f5f5f0' : 'rgba(192,212,0,0.12)', color: nextBtnDisabled ? '#aaaaaa' : '#7a8800', border: '1px solid', borderColor: nextBtnDisabled ? '#e3e3de' : 'rgba(192,212,0,0.35)', cursor: nextBtnDisabled ? 'not-allowed' : 'pointer', transition: 'background 0.2s, color 0.2s, border-color 0.2s' }} className={!nextBtnDisabled ? "hover:bg-[rgba(192,212,0,0.22)]" : ""}>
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
    img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=640&h=360&fit=crop&auto=format',
    imgAlt: 'Circuito impreso con representación visual de inteligencia artificial',
  },
  {
    title: 'RPA con UiPath',
    partner: 'Pix Robotics',
    area: 'Automatización',
    duration: '6 semanas',
    level: 'Básico',
    active: true,
    img: 'https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?w=640&h=360&fit=crop&auto=format',
    imgAlt: 'Brazo robótico industrial de color azul en planta de manufactura',
  },
  {
    title: 'AWS Cloud Practitioner',
    partner: 'AWS',
    area: 'Cloud Computing',
    duration: '10 semanas',
    level: 'Básico',
    active: true,
    img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=640&h=360&fit=crop&auto=format',
    imgAlt: 'Infraestructura de red y servidores en data center',
  },
  {
    title: 'Ciberseguridad Esencial',
    partner: 'Ruta N',
    area: 'Ciberseguridad',
    duration: '8 semanas',
    level: 'Básico',
    active: true,
    img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=640&h=360&fit=crop&auto=format',
    imgAlt: 'Pantalla con código de seguridad informática y candado digital',
  },
  {
    title: 'UX/UI Design',
    partner: 'Digital House',
    area: 'Diseño Digital',
    duration: '10 semanas',
    level: 'Básico',
    active: true,
    img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=640&h=360&fit=crop&auto=format',
    imgAlt: 'Diseñador trabajando en prototipo de interfaz en tableta',
  },
  {
    title: 'Agile & Scrum',
    partner: 'Globant',
    area: 'Metodologías',
    duration: '4 semanas',
    level: 'Básico',
    active: true,
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=640&h=360&fit=crop&auto=format',
    imgAlt: 'Equipo colaborando en tablero de trabajo ágil con post-its',
  },
  {
    title: 'Desarrollo Full Stack',
    partner: 'Digital House',
    area: 'Desarrollo Web',
    duration: '24 semanas',
    level: 'Básico–Avanzado',
    active: false,
    img: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=640&h=360&fit=crop&auto=format',
    imgAlt: 'Pantalla de portátil mostrando código de programación colorido',
  },
  {
    title: 'Ciencia de Datos',
    partner: 'SoftServe',
    area: 'Datos',
    duration: '12 semanas',
    level: 'Intermedio',
    active: false,
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=640&h=360&fit=crop&auto=format',
    imgAlt: 'Pantalla con gráficas de análisis de rendimiento y datos',
  },
  {
    title: 'Machine Learning Aplicado',
    partner: 'SoftServe',
    area: 'Inteligencia Artificial',
    duration: '14 semanas',
    level: 'Avanzado',
    active: false,
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=640&h=360&fit=crop&auto=format',
    imgAlt: 'Circuito de computadora representando machine learning',
  },
  {
    title: 'Blockchain Fundamentos',
    partner: 'MinTIC',
    area: 'Web3',
    duration: '6 semanas',
    level: 'Intermedio',
    active: false,
    img: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=640&h=360&fit=crop&auto=format',
    imgAlt: 'Visualización de blockchain con bloques encadenados iluminados',
  },
]

function OfertaCarousel({ courses }: { courses: typeof OFERTAS }) {
  const { emblaRef, isDesktop, Arrows, emblaApi, mounted } = useAdaptiveCarousel()
  useEffect(() => { if (emblaApi) emblaApi.reInit() }, [isDesktop, emblaApi, courses.length])

  const desktopChunks = chunkArray(courses, 6)
  const arrowsTarget = mounted ? document.getElementById('oferta-arrows') : null;

  const renderCard = (course: any) => (
    <div onMouseEnter={course.active ? onEnterHover : undefined} onMouseLeave={course.active ? onLeaveHover : undefined} style={{ background: '#ffffff', border: '1px solid #e3e3de', borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }} className={course.active ? 'group hover:border-[rgba(192,212,0,0.5)] hover:shadow-sm' : ''}>
      <div style={{ position: 'relative', width: '100%', paddingBottom: '48%', background: '#f5f5f0', flexShrink: 0 }}>
        <img src={course.img} alt={course.imgAlt} loading="lazy" decoding="async" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: course.active ? 'none' : 'grayscale(40%) brightness(0.85)', transition: 'filter 0.3s, transform 0.6s cubic-bezier(0.22,0.61,0.36,1)' }} className={course.active ? 'group-hover:scale-[1.07]' : ''} />
        <div style={{ position: 'absolute', top: 8, left: 8, display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 8px', borderRadius: 100, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(6px)', border: course.active ? '1px solid rgba(192,212,0,0.4)' : '1px solid #e3e3de' }} aria-hidden="true">
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: course.active ? '#c0d400' : '#aaaaaa', flexShrink: 0 }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.07em', fontWeight: 600, textTransform: 'uppercase', color: course.active ? '#7a8800' : '#8a8a85' }}>{course.active ? 'Activa' : 'Cerrada'}</span>
        </div>
      </div>
      <div style={{ padding: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.07em', color: '#8a8a85', textTransform: 'uppercase' }}>{course.area}</span>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', fontWeight: 600, color: '#555555', flexShrink: 0 }}>{course.partner}</span>
        </div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.975rem', letterSpacing: '-0.02em', color: '#111111', lineHeight: 1.2, margin: 0 }}>{course.title}</h3>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', color: '#8a8a85', display: 'flex', alignItems: 'center', gap: 3 }}><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5" stroke="#8a8a85" strokeWidth="1.2"/><path d="M6 3.5v2.5l1.5 1.5" stroke="#8a8a85" strokeWidth="1.2" strokeLinecap="round"/></svg>{course.duration}</span>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', color: '#8a8a85', display: 'flex', alignItems: 'center', gap: 3 }}><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M6 1L7.2 4.6H11L8 6.8l1.1 3.6L6 8.2 2.9 10.4 4 6.8 1 4.6h3.8L6 1z" stroke="#8a8a85" strokeWidth="1.1" strokeLinejoin="round"/></svg>{course.level}</span>
        </div>
        <div style={{ flex: 1 }} />
        {course.active ? (
          <a href="#convocatorias" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6, background: '#c0d400', color: '#111111', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.8rem', padding: '8px 14px', borderRadius: 6, textDecoration: 'none', minHeight: 36, width: '100%', transition: 'background 0.15s' }} className="cta-sheen" aria-label={`Inscribirme en ${course.title}`}>
            Inscribirme <svg width="12" height="12" viewBox="0 0 14 14" fill="none"><path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, background: '#f5f5f0', border: '1px solid #e3e3de', padding: '8px 14px', borderRadius: 6, fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '0.8rem', color: '#8a8a85', minHeight: 36 }} aria-label={`Convocatoria cerrada para ${course.title}`} role="status">
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none"><rect x="2" y="5.5" width="10" height="7" rx="1.5" stroke="#8a8a85" strokeWidth="1.2"/><path d="M4.5 5.5V4a2.5 2.5 0 015 0v1.5" stroke="#8a8a85" strokeWidth="1.2" strokeLinecap="round"/></svg> Convocatoria cerrada
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="relative reveal">
      {isDesktop && arrowsTarget && desktopChunks.length > 1 && createPortal(<Arrows />, arrowsTarget)}
      {courses.length === 0 ? (
        <div role="status" style={{ padding: '3rem', textAlign: 'center', border: '1px dashed #e3e3de', borderRadius: 10 }}>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: '#8a8a85', margin: 0 }}>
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
    <div className="relative md:hidden reveal-stagger">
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
    fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.06em',
    padding: '5px 12px', borderRadius: 100, cursor: 'pointer',
    transition: 'background 0.2s, color 0.2s',
    ...(isOn
      ? variant === 'active'
        ? { color: '#111111', background: '#c0d400', border: '1px solid #c0d400' }
        : { color: '#111111', background: '#cccccc', border: '1px solid #cccccc' }
      : { color: '#555555', background: '#ffffff', border: '1px solid #e3e3de' }
    ),
  } as React.CSSProperties)

  return (
    <section
      aria-labelledby="oferta-heading"
      style={{ borderTop: '1px solid #e3e3de', background: '#f5f5f0' }}
      className="py-7 md:py-12"
      id="oferta"
    >
      <div className="contenedor flex flex-col gap-6 md:gap-8">

        {/* Header */}
        <div className="grid lg:grid-cols-[1fr_auto] gap-4 items-end reveal">
          <div className="flex flex-col gap-3">
            <h2
              id="oferta-heading"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', lineHeight: 1.05, letterSpacing: '-0.04em', color: '#111111' }}
            >
              Oferta Formativa en{' '}
              <span style={{ color: '#c0d400' }}>Habilidades Digitales</span>
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '1rem', color: '#555555', lineHeight: 1.7, maxWidth: '60ch' }}>
              Programas gratuitos, certificados e impartidos por las empresas tecnológicas líderes del ecosistema global.
            </p>
          </div>

          {/* Filter pills */}
          <div className="flex gap-2 self-end pb-1 items-center flex-wrap">
            <button
              onClick={() => setFilter(filter === 'active' ? 'all' : 'active')}
              aria-pressed={filter === 'active'}
              style={pillStyle(filter === 'active', 'active')}
              onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.05, duration: 0.18, ease: 'back.out(1.5)' })}
              onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.18 })}
            >
              Activas · {activeCount}
            </button>
            <button
              onClick={() => setFilter(filter === 'closed' ? 'all' : 'closed')}
              aria-pressed={filter === 'closed'}
              style={pillStyle(filter === 'closed', 'closed')}
              onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.05, duration: 0.18, ease: 'back.out(1.5)' })}
              onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.18 })}
            >
              Cerradas · {closedCount}
            </button>
            <div id="oferta-arrows" className="hidden lg:flex ml-2" />
          </div>
        </div>

        <OfertaCarousel courses={filtered} />

        {/* CTA */}
        <div className="flex justify-center mt-2">
          <a
            href="#todas-las-ofertas"
            onMouseEnter={onEnterBtnHover}
            onMouseLeave={onLeaveBtnHover}
            className="cta-sheen"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '1rem',
              color: '#212121', background: '#c0d400',
              padding: '14px 28px', borderRadius: 6, textDecoration: 'none',
              minHeight: 48,
            }}
          >
            Ver todas las ofertas
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
              <path d="M3 9h12M11 5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

      </div>
    </section>
  )
}

export default function App() {
  useLandingMotion()

  return (
    <div style={{ background: '#ffffff', minHeight: '100vh', overflowX: 'clip' }}>

      {/*
        WCAG 2.4.1: Skip-navigation link — must be first focusable element.
        Visible on :focus-visible; hidden offscreen otherwise.
      */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
        style={{
          background: '#c0d400', color: '#212121',
          fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.9rem',
          padding: '10px 20px', borderRadius: 4, textDecoration: 'none',
        }}
      >
        Saltar al contenido principal
      </a>


      <main id="main-content" tabIndex={-1} style={{ outline: 'none' }}>

        {/* ── Hero ────────────────────────────────────────────── */}
        <section
          aria-labelledby="hero-heading"
          className="relative"
          style={{ background: '#111111', paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          <div aria-hidden="true" className="absolute pointer-events-none hero-glow" style={{ top: '0%', left: '60%', width: 700, height: 700, background: 'radial-gradient(circle, rgba(192,212,0,0.07) 0%, transparent 68%)', transform: 'translate(-50%, -20%)' }} />

          <div className="contenedor relative">
            <div className="flex flex-col items-center text-center gap-6">

              <h1
                id="hero-heading"
                data-hero-anim
                style={{
                  fontFamily: 'var(--font-display)', fontWeight: 900,
                  lineHeight: 1.0, letterSpacing: '-0.045em', color: '#ffffff',
                  fontSize: 'clamp(2.8rem, 7vw, 6rem)',
                  margin: 0, maxWidth: '20ch',
                }}
              >
                El talento digital de Medellín empieza aquí, en el corazón del distrito
              </h1>

              <p
                data-hero-anim
                style={{
                  fontFamily: 'var(--font-sans)', fontWeight: 400,
                  fontSize: 'clamp(1rem, 1.8vw, 1.125rem)', color: '#b8b8b3',
                  lineHeight: 1.7, maxWidth: '54ch', margin: 0,
                }}
              >
                Más de 4 mil personas formadas en habilidades digitales durante 2026. Conectamos el talento con empresas y aliados globales.
              </p>

              <div data-hero-anim className="flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href="#oferta"
                  onMouseEnter={onEnterBtnHover}
                  onMouseLeave={onLeaveBtnHover}
                  className="cta-sheen"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 10,
                    fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '1rem',
                    color: '#111111', background: '#c0d400',
                    padding: '14px 28px', borderRadius: 6, textDecoration: 'none',
                    minHeight: 48,
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
                    <circle cx="9" cy="9" r="7.5" stroke="#212121" strokeWidth="1.5"/>
                    <path d="M7 9h4M9 7l2 2-2 2" stroke="#212121" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Soy talento
                </a>
                <a
                  href="#ecosistema"
                  onMouseEnter={onEnterBtnHover}
                  onMouseLeave={onLeaveBtnHover}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 10,
                    fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '1rem',
                    color: '#ffffff', background: 'transparent',
                    padding: '14px 28px', borderRadius: 6, textDecoration: 'none',
                    border: '1px solid #666666', minHeight: 48,
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
                    <path d="M6 3H3a1 1 0 00-1 1v10a1 1 0 001 1h12a1 1 0 001-1V4a1 1 0 00-1-1h-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M9 1v10M6.5 8.5L9 11l2.5-2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Soy empresa
                </a>
              </div>

              {/* Stats row */}
              <div
                className="flex flex-wrap justify-center gap-8 md:gap-14 w-full"
                style={{ borderTop: '1px solid rgba(255,255,255,0.08)', marginTop: '0.5rem', paddingTop: '2rem' }}
              >
                <HeroMetric value={4} suffix=" mil" label="personas formadas" spaceAfterPlus />
                <HeroMetric value={81} label="empresas aliadas" />
                <HeroMetric value={10} label="programas realizados" />
              </div>

            </div>{/* /centered content */}
          </div>{/* /contenedor */}
        </section>


        {/* ── Breadcrumb ───────────────────────────────────────── */}
        <nav
          aria-label="Ruta de navegación"
          style={{ borderBottom: '1px solid #e3e3de', paddingTop: '16px', paddingBottom: '16px', background: '#f5f5f0' }}
          className=""
        >
          <div className="contenedor">
            <ol
              style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', alignItems: 'center', gap: '0.375rem', flexWrap: 'wrap' }}
              aria-label="Breadcrumb"
            >
              {[
                { label: 'Inicio', href: '#' },
                { label: 'Dinamizar soluciones a retos de ciudad', href: '#' },
                { label: 'Talento', href: null },
              ].map((crumb, i, arr) => {
                const isLast = i === arr.length - 1
                return (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                    {i > 0 && (
                      <span aria-hidden="true" style={{ color: '#bbbbb5', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.04em', userSelect: 'none' }}>
                        /
                      </span>
                    )}
                    {isLast ? (
                      <span
                        aria-current="page"
                        style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.04em', color: '#111111', fontWeight: 600 }}
                      >
                        {crumb.label}
                      </span>
                    ) : (
                      <a
                        href={crumb.href!}
                        style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.04em', color: '#8a8a85', textDecoration: 'none', transition: 'color 0.15s', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                        className="hover:text-[#111111]"
                      >
                        {i === 0 && (
                          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false">
                            <path d="M1 5.5L6 1l5 4.5V11H7.5V8h-3v3H1V5.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                        {crumb.label}
                      </a>
                    )}
                  </li>
                )
              })}
            </ol>
          </div>
        </nav>

        {/* ── Dual CTA Section ────────────────────────────────── */}
        <section
          aria-labelledby="cta-heading"
          className="py-7 md:py-12"
          id="convocatorias"
          style={{ borderTop: '1px solid #e3e3de', background: '#ffffff' }}
        >
          {/* WCAG 2.4.6: section heading must be descriptive */}
          <h2 id="cta-heading" className="sr-only">Elige tu perfil</h2>
          <div className="contenedor grid md:grid-cols-2 gap-4 reveal-stagger">

            <article aria-labelledby="talento-heading" onMouseEnter={onEnterHover} onMouseLeave={onLeaveHover}>
              <div
                style={{
                  background: '#c0d400', borderRadius: 16,
                  padding: 'clamp(1.5rem, 4vw, 2.25rem)',
                  position: 'relative', overflow: 'hidden', height: '100%', minHeight: 340,
                }}
              >
                {/* Photo background */}
                <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                  <img src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=700&h=500&fit=crop&auto=format" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.12 }} />
                </div>
                <div aria-hidden="true" style={{ position: 'absolute', bottom: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(0,0,0,0.06)', zIndex: 1 }} />
                <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', background: 'rgba(0,0,0,0.12)', borderRadius: 100, padding: '4px 14px', marginBottom: '1.25rem', alignSelf: 'flex-start' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.08em', color: '#111111', textTransform: 'uppercase', fontWeight: 600 }}>
                      Para personas
                    </span>
                  </div>
                  <h3
                    id="talento-heading"
                    style={{
                      fontFamily: 'var(--font-display)', fontWeight: 900,
                      fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: '#111111',
                      lineHeight: 1.05, letterSpacing: '-0.04em', marginBottom: '1rem',
                    }}
                  >
                    Formación certificada sin costo
                  </h3>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: 'rgba(0,0,0,0.65)', lineHeight: 1.65, marginBottom: '1.75rem', maxWidth: '34ch' }}>
                    Accede a ofertas formativas en IA, desarrollo web, analítica de datos, ciberseguridad y más.
                  </p>
                  <a
                    href="#oferta"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      background: '#111111', color: '#c0d400',
                      fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.95rem',
                      padding: '12px 22px', borderRadius: 8, textDecoration: 'none',
                      minHeight: 44, transition: 'background 0.15s', alignSelf: 'flex-start', marginTop: 'auto',
                    }}
                    className="hover:bg-[#000000]"
                  >
                    Convocatorias abiertas
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </div>
              </div>
            </article>

            <article aria-labelledby="empresa-heading" id="conectar" onMouseEnter={onEnterHover} onMouseLeave={onLeaveHover}>
              <div
                style={{
                  background: '#111111', borderRadius: 16,
                  padding: 'clamp(1.5rem, 4vw, 2.25rem)',
                  position: 'relative', overflow: 'hidden',
                  height: '100%', minHeight: 340,
                }}
              >
                {/* Photo background */}
                <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                  <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=500&fit=crop&auto=format" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.18 }} />
                </div>
                <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', background: 'rgba(255,255,255,0.08)', borderRadius: 100, padding: '4px 14px', marginBottom: '1.25rem', alignSelf: 'flex-start' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.08em', color: '#b8b8b3', textTransform: 'uppercase', fontWeight: 600 }}>
                      Para empresas
                    </span>
                  </div>
                  <h3
                    id="empresa-heading"
                    style={{
                      fontFamily: 'var(--font-display)', fontWeight: 900,
                      fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: '#ffffff',
                      lineHeight: 1.05, letterSpacing: '-0.04em', marginBottom: '1rem',
                    }}
                  >
                    Conecta con el talento de la ciudad
                  </h3>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: '#b8b8b3', lineHeight: 1.65, marginBottom: '1.75rem', maxWidth: '34ch' }}>
                    Descubre perfiles digitales listos para asumir nuevos retos y aportar al crecimiento de tu organización.
                  </p>
                  <a
                    href="#ecosistema"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      background: '#c0d400', color: '#111111',
                      fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.95rem',
                      padding: '12px 22px', borderRadius: 8, textDecoration: 'none',
                      minHeight: 44, transition: 'background 0.15s', alignSelf: 'flex-start', marginTop: 'auto',
                    }}
                    className="cta-sheen hover:bg-white"
                  >
                    Sumarme como aliado
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>


        {/* ── Habilidades Digitales ───────────────────────────── */}
        <section
          aria-labelledby="habilidades-heading"
          style={{ borderTop: '1px solid #e3e3de', background: '#ffffff' }}
          className="py-8 md:py-16"
          id="habilidades"
        >
          <div className="contenedor grid lg:grid-cols-[1fr_1.1fr] gap-6 lg:gap-12 items-start">

            {/* Columna Izquierda: Sticky Header */}
            <div className="flex flex-col gap-6 lg:sticky lg:top-32 reveal">
              <h2
                id="habilidades-heading"
                style={{
                  fontFamily: 'var(--font-display)', fontWeight: 800,
                  fontSize: 'clamp(2rem, 4vw, 3.2rem)', lineHeight: 1.05,
                  letterSpacing: '-0.04em', color: '#111111', margin: 0
                }}
              >
                ¿Qué son habilidades digitales?
              </h2>
              <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '1.05rem', color: '#555555', lineHeight: 1.75, margin: 0 }}>
                Una iniciativa de Ruta N para acercar el conocimiento y las nuevas tecnologías a más personas, fortaleciendo el talento digital que Medellín necesita para seguir conectándose con las oportunidades de la ciencia, la tecnología y la innovación.
              </p>
              <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '1.05rem', color: '#555555', lineHeight: 1.75, margin: 0 }}>
                A través de formaciones prácticas en áreas de alta demanda, desarrollamos capacidades en inteligencia artificial, desarrollo web, analítica de datos, ciberseguridad y más, para que el talento de la ciudad pueda aprender, crear y encontrar nuevas oportunidades en el ecosistema digital.
              </p>
            </div>

            {/* Columna Derecha: Tarjetas Verticales */}
            <ul className="flex flex-col gap-4 list-none p-0 m-0 reveal-stagger">
              {[
                {
                  icon: (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                    </svg>
                  ),
                  title: 'Conecta con nuevas oportunidades',
                  body: 'Desarrolla capacidades que te permitan responder a los retos del mundo digital y conectar con oportunidades de aprendizaje, empleo y crecimiento.',
                },
                {
                  icon: (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
                    </svg>
                  ),
                  title: 'Reconoce lo que sabes hacer',
                  body: 'Obtén certificaciones e insignias de Ruta N y aliados tecnológicos que reconocen las habilidades desarrolladas durante tu formación.',
                },
                {
                  icon: (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                  ),
                  title: 'Impulsa el talento de tu organización',
                  body: 'Accede a formación en nuevas tecnologías y habilidades digitales para fortalecer las capacidades de tus equipos y responder a los desafíos de un entorno empresarial en constante transformación.',
                },
              ].map((card, i) => (
                <li
                  key={i}
                  onMouseEnter={(e) => gsap.to(e.currentTarget, { x: 6, backgroundColor: '#f5f5f0', borderColor: 'rgba(192,212,0,0.4)', duration: 0.3, ease: 'power2.out' })}
                  onMouseLeave={(e) => gsap.to(e.currentTarget, { x: 0, backgroundColor: '#ffffff', borderColor: '#e3e3de', duration: 0.3, ease: 'power2.out' })}
                  style={{
                    border: '1px solid #e3e3de', borderRadius: 16, background: '#ffffff',
                    padding: '1.25rem 1.5rem', display: 'flex', gap: '1.25rem',
                    position: 'relative', overflow: 'hidden', cursor: 'default'
                  }}
                >
                  <div style={{ flexShrink: 0, width: 48, height: 48, borderRadius: 12, background: 'rgba(192,212,0,0.12)', color: '#7a8800', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {card.icon}
                  </div>

                  <div className="flex flex-col gap-1.5 relative z-10">
                    <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', letterSpacing: '-0.025em', color: '#111111', margin: 0 }}>
                      {card.title}
                    </h3>
                    <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.9rem', color: '#555555', lineHeight: 1.65, margin: 0, marginTop: '0.25rem' }}>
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
          style={{ borderTop: '1px solid #e3e3de', background: '#f5f5f0' }}
          className="py-7 md:py-12"
          id="videos"
        >
          <div className="contenedor flex flex-col gap-6 md:gap-8">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 reveal">
              <div className="flex flex-col gap-3">

                <h2
                  id="videos-heading"
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', lineHeight: 1.05, letterSpacing: '-0.04em', color: '#111111', margin: 0 }}
                >
                  Sigue la ruta del conocimiento
                </h2>
                <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '1rem', color: '#555555', lineHeight: 1.7, maxWidth: '70ch', margin: 0 }}>
                  Accede a las formaciones de habilidades digitales y vuelve a sus clases y contenidos cuando quieras. Repasa lo aprendido, profundiza en un tema o descubre nuevas herramientas y tecnologías.
                </p>
              </div>
              <a
                href="https://www.youtube.com/@rutanmedellin"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8, flexShrink: 0,
                  fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '0.875rem',
                  color: '#555555', background: '#ffffff',
                  padding: '10px 18px', borderRadius: 6, textDecoration: 'none',
                  border: '1px solid #e3e3de', minHeight: 44,
                  transition: 'border-color 0.15s, color 0.15s',
                }}
                className="hover:border-[#c0d400] hover:text-[#111111] self-start md:self-auto"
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

            {/* Grid de playlists */}
            <ul className="grid md:grid-cols-3 gap-4 list-none p-0 m-0 reveal-stagger">
              {[
                {
                  title: 'Introducción a la Inteligencia Artificial',
                  channel: 'Smart4IA × Ruta N',
                  area: 'Inteligencia Artificial',
                  count: 14,
                  duration: '6h 32min',
                  href: 'https://www.youtube.com/playlist?list=PLnVYEpTNGNtVHm7jkl_2sSz4pKpd0DBTZ',
                  img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=640&h=360&fit=crop&auto=format',
                  imgAlt: 'Representación visual de inteligencia artificial con circuito y cerebro',
                },
                {
                  title: 'Automatización con UiPath — RPA desde cero',
                  channel: 'Pix Robotics',
                  area: 'RPA',
                  count: 9,
                  duration: '4h 15min',
                  href: 'https://www.youtube.com/playlist?list=PLnVYEpTNGNtVHm7jkl_2sSz4pKpd0DBTZ',
                  img: 'https://images.unsplash.com/photo-1647427060118-4911c9821b82?w=640&h=360&fit=crop&auto=format',
                  imgAlt: 'Robot industrial naranja en línea de manufactura automatizada',
                },
                {
                  title: 'AWS Cloud Fundamentals — Serie completa',
                  channel: 'AWS Educate',
                  area: 'Cloud Computing',
                  count: 22,
                  duration: '11h 08min',
                  href: 'https://www.youtube.com/playlist?list=PLnVYEpTNGNtVHm7jkl_2sSz4pKpd0DBTZ',
                  img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=640&h=360&fit=crop&auto=format',
                  imgAlt: 'Sala de servidores con cableado de red azul y verde',
                },
              ].map((pl, i) => (
                <li key={i}>
                  <a
                    href={pl.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={onEnterHover}
                    onMouseLeave={onLeaveHover}
                    aria-label={`Ver playlist: ${pl.title}`}
                    style={{
                      display: 'flex', flexDirection: 'column',
                      background: '#ffffff', border: '1px solid #e3e3de', borderRadius: 10,
                      overflow: 'hidden', textDecoration: 'none',
                    }}
                    className="hover:border-[rgba(192,212,0,0.5)] group"
                  >
                    {/* Thumbnail 16:9 */}
                    <div style={{ position: 'relative', width: '100%', paddingBottom: '56.25%', background: '#1a1a1a', flexShrink: 0 }}>
                      <img
                        src={pl.img}
                        alt={pl.imgAlt}
                        loading="lazy"
                        decoding="async"
                        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'filter 0.25s' }}
                        className="group-hover:brightness-90"
                      />
                      {/* Overlay oscuro sutil */}
                      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(33,33,33,0.55) 0%, transparent 50%)' }} />

                      {/* Botón play central */}
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
                          width: 48, height: 48, borderRadius: '50%',
                          background: 'rgba(33,33,33,0.72)', backdropFilter: 'blur(4px)',
                          border: '1.5px solid rgba(192,212,0,0.5)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          transition: 'background 0.2s, border-color 0.2s',
                        }}
                        className="group-hover:bg-[#c0d400] group-hover:border-[#c0d400]"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false" className="group-hover:[&_path]:fill-[#212121] group-hover:[&_path]:stroke-[#212121]">
                          <path d="M5.5 3.5l7 4.5-7 4.5V3.5z" fill="rgba(192,212,0,0.9)" stroke="rgba(192,212,0,0.9)" strokeWidth="1" strokeLinejoin="round"/>
                        </svg>
                      </div>

                      {/* Contador de videos */}
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute', bottom: 10, right: 10,
                          display: 'inline-flex', alignItems: 'center', gap: 4,
                          background: 'rgba(33,33,33,0.80)', backdropFilter: 'blur(4px)',
                          padding: '3px 8px', borderRadius: 4,
                        }}
                      >
                        <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true" focusable="false">
                          <rect x="0.5" y="0.5" width="10" height="10" rx="1.5" stroke="#b3b3b3" strokeWidth="1"/>
                          <path d="M3.5 2.5v6M7.5 2.5v6" stroke="#b3b3b3" strokeWidth="1" strokeLinecap="round"/>
                        </svg>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#e6e6e6', letterSpacing: '0.04em' }}>
                          {pl.count} videos
                        </span>
                      </div>

                      {/* Area tag */}
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute', top: 10, left: 10,
                          background: 'rgba(33,33,33,0.80)', backdropFilter: 'blur(4px)',
                          padding: '3px 8px', borderRadius: 4,
                        }}
                      >
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#c0d400', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                          {pl.area}
                        </span>
                      </div>
                    </div>

                    {/* Info */}
                    <div style={{ padding: '1rem 1.1rem 1.2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <h3
                        style={{
                          fontFamily: 'var(--font-display)', fontWeight: 700,
                          fontSize: '0.95rem', letterSpacing: '-0.02em',
                          color: '#111111', lineHeight: 1.3, margin: 0,
                        }}
                        className="group-hover:text-[#7a8800] transition-colors duration-200"
                      >
                        {pl.title}
                      </h3>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: '#8a8a85', fontWeight: 400 }}>
                          {pl.channel}
                        </span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#8a8a85', letterSpacing: '0.04em' }}>
                          {pl.duration}
                        </span>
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
