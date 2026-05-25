import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shield, BookOpen, Database, Eye, Lock, FileCheck, ChevronRight } from 'lucide-react'

const principles = [
  {
    icon: BookOpen,
    title: 'Marco Legal Ecuatoriano',
    color: 'text-brand-400',
    bg: 'bg-brand-500/10',
    border: 'border-brand-500/20',
    content:
      'Operamos bajo la Ley Orgánica de Protección de Datos Personales (LOPDP) del Ecuador y su Reglamento General de Aplicación, publicados en el Registro Oficial. Nuestras consultas se limitan a información expresamente declarada pública por el Estado.',
  },
  {
    icon: Database,
    title: 'Solo Fuentes Públicas Oficiales',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    content:
      'Todos los datos provienen de registros oficiales de acceso público: el Registro Civil del Ecuador (cédulas) y el Servicio de Rentas Internas —SRI— (RUC). No almacenamos, cruzamos ni enriquecemos datos con fuentes de terceros.',
  },
  {
    icon: Eye,
    title: 'Minimización de Datos',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
    content:
      'Devolvemos únicamente los campos estrictamente necesarios para la validación solicitada. No recolectamos, almacenamos ni transmitimos información más allá de lo requerido para el propósito declarado de verificación de identidad.',
  },
  {
    icon: Lock,
    title: 'Seguridad y Control de Acceso',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    content:
      'Cada solicitud requiere un token único por integración. Las consultas se registran con timestamp, IP y referencia de token para auditoría. Las comunicaciones se realizan exclusivamente por HTTPS/TLS 1.3.',
  },
  {
    icon: FileCheck,
    title: 'Uso Legítimo y Finalidad',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
    content:
      'Al registrarte aceptas los Términos de Uso que limitan el consumo de la API a finalidades legítimas: validación de identidad, onboarding, facturación y cumplimiento legal. Queda prohibido el uso masivo no autorizado o la reventa de datos.',
  },
  {
    icon: Shield,
    title: 'Sin Perfilado ni Almacenamiento',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
    content:
      'Socket Studio no crea perfiles de comportamiento, no vende datos a terceros ni comparte información de usuarios finales. Cada consulta es efímera: se procesa y descarta sin persistir los datos consultados en nuestros sistemas.',
  },
]

const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function ComplianceSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="cumplimiento" ref={ref} className="section-pad">
      <div className="container-main">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            className="badge bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4 inline-flex"
          >
            <Shield className="w-3 h-3" />
            Protección de Datos Personales
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            Cumplimiento regulatorio y{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-brand-400">
              transparencia total
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.14, duration: 0.5 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Sabemos que trabajar con datos de identidad implica una responsabilidad enorme.
            Por eso construimos esta API desde cero con el cumplimiento normativo como pilar,
            no como añadido.
          </motion.p>
        </div>

        {/* Legal framework banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.55 }}
          className="mb-10 p-6 rounded-2xl bg-gradient-to-r from-brand-500/10 via-indigo-500/10 to-emerald-500/10 border border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center gap-5"
        >
          <div className="flex-1">
            <div className="text-xs font-mono text-slate-500 mb-1 uppercase tracking-wider">Marco normativo aplicable</div>
            <div className="font-semibold text-white mb-1">
              Ley Orgánica de Protección de Datos Personales — Ecuador (LOPDP)
            </div>
            <div className="text-sm text-slate-400">
              Publicada en el Suplemento del Registro Oficial N° 459, 26 de mayo de 2021.
              Decreto Ejecutivo N° 1182 — Reglamento General de Aplicación.
            </div>
          </div>
          <a
            href="https://www.registrocivilecuador.gob.ec"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-1.5 text-sm text-brand-400 hover:text-brand-300 font-medium transition-colors"
          >
            Ver fuentes oficiales <ChevronRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Principles grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {principles.map((p, i) => {
            const Icon = p.icon
            return (
              <motion.div
                key={p.title}
                custom={i}
                variants={fadeUpVariants}
                initial="hidden"
                animate={inView ? 'show' : 'hidden'}
                className={`card-glass p-6 border ${p.border} group hover:bg-white/[0.04] transition-all duration-300`}
              >
                <div className={`inline-flex p-2.5 rounded-xl ${p.bg} border ${p.border} mb-4`}>
                  <Icon className={`w-5 h-5 ${p.color}`} />
                </div>
                <h3 className="font-semibold text-white text-sm mb-2">{p.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{p.content}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Sources note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, duration: 0.5 }}
          className="mt-10 p-6 card-glass border-white/[0.06] rounded-2xl"
        >
          <div className="flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-brand-500/10 border border-brand-500/20 flex-shrink-0 mt-0.5">
              <Database className="w-5 h-5 text-brand-400" />
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">¿Por qué usamos fuentes públicas?</h4>
              <p className="text-slate-400 text-sm leading-relaxed max-w-3xl">
                El Estado ecuatoriano pone a disposición de la ciudadanía y el sector productivo ciertos
                registros de identidad con carácter público. El Registro Civil y el SRI publican datos básicos
                —nombre, razón social, estado de cédula/RUC— con el objetivo de facilitar la verificación de
                identidad en trámites comerciales y administrativos. Nuestra API simplemente actúa como un
                conector técnico eficiente a esas fuentes, sin transformar ni enriquecer los datos, y cumpliendo
                los principios de{' '}
                <strong className="text-slate-300">licitud, finalidad, proporcionalidad y minimización</strong>{' '}
                establecidos en la LOPDP.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
