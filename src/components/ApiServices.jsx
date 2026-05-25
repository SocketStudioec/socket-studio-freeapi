import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { User, Building2, CheckCircle2, ArrowRight, Zap, Lock, Globe } from 'lucide-react'

const apis = [
  {
    icon: User,
    color: 'brand',
    tag: 'CÉDULA',
    title: 'API de Cédula',
    description:
      'Valida números de cédula ecuatoriana y consulta datos básicos de identidad vinculados al registro civil público.',
    endpoint: 'GET /api/cedula/{numero}',
    features: [
      'Validación estructural del número',
      'Nombres y apellidos asociados',
      'Estado del documento (vigente)',
      'Respuesta JSON en < 200ms',
      'Compatible con cURL, JS, PHP, Python',
    ],
    useCases: ['Onboarding de usuarios', 'Validación de formularios', 'Sistemas de facturación'],
    gradient: 'from-brand-500/20 to-brand-600/10',
    border: 'border-brand-500/20',
    tagColor: 'bg-brand-500/10 text-brand-400 border-brand-500/20',
    btnColor: 'bg-brand-500 hover:bg-brand-400',
  },
  {
    icon: Building2,
    color: 'indigo',
    tag: 'RUC',
    title: 'API de RUC',
    description:
      'Consulta información pública del Registro Único de Contribuyentes del SRI para verificar empresas y personas naturales.',
    endpoint: 'GET /api/ruc/{numero}',
    features: [
      'Validación de RUC (persona natural / jurídica)',
      'Razón social y actividad económica',
      'Estado ante el SRI (activo/suspendido)',
      'Consulta por rango de fechas',
      'Auditoría y trazabilidad de consultas',
    ],
    useCases: ['Verificación de proveedores', 'Due diligence empresarial', 'ERPs y sistemas contables'],
    gradient: 'from-indigo-500/20 to-indigo-600/10',
    border: 'border-indigo-500/20',
    tagColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    btnColor: 'bg-indigo-500 hover:bg-indigo-400',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function ApiServices() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="apis" ref={ref} className="section-pad bg-navy-950/50">
      <div className="container-main">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4 }}
            className="badge bg-brand-500/10 border border-brand-500/20 text-brand-400 mb-4 inline-flex"
          >
            Nuestras APIs
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            Dos APIs, un mismo objetivo
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.14, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-slate-400 max-w-xl mx-auto text-lg"
          >
            Integra validación de identidad ecuatoriana directamente en tus sistemas en minutos.
          </motion.p>
        </div>

        {/* API Cards */}
        <div className="grid lg:grid-cols-2 gap-6">
          {apis.map((api, i) => {
            const Icon = api.icon
            return (
              <motion.div
                key={api.tag}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate={inView ? 'show' : 'hidden'}
                className={`card-glass p-8 ${api.border} hover:border-opacity-40 transition-all duration-300 group relative overflow-hidden`}
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${api.gradient} opacity-30 group-hover:opacity-50 transition-opacity duration-300 pointer-events-none`} />

                <div className="relative">
                  {/* Tag + Icon */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${api.gradient} border ${api.border}`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className={`badge border ${api.tagColor} font-mono text-xs`}>
                      {api.tag}
                    </span>
                  </div>

                  {/* Title + Description */}
                  <h3 className="text-xl font-bold text-white mb-3">{api.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">{api.description}</p>

                  {/* Endpoint preview */}
                  <div className="bg-navy-950/60 border border-white/[0.07] rounded-lg px-4 py-2.5 mb-6 font-mono text-xs text-slate-300 flex items-center gap-2 overflow-x-auto">
                    <span className="text-emerald-400 font-semibold flex-shrink-0">GET</span>
                    <span className="text-slate-400 flex-shrink-0">/api/</span>
                    <span className="text-brand-300">{api.tag.toLowerCase()}</span>
                    <span className="text-slate-500">/{'{numero}'}</span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-2.5 mb-6">
                    {api.features.map(f => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* Use cases */}
                  <div className="flex flex-wrap gap-2 mb-7">
                    {api.useCases.map(uc => (
                      <span key={uc} className="text-xs px-2.5 py-1 bg-white/[0.05] border border-white/[0.07] rounded-full text-slate-400">
                        {uc}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => scrollTo('obtener-token')}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 ${api.btnColor} text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-lg`}
                  >
                    Obtener Token {api.tag}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom trust row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-10 grid sm:grid-cols-3 gap-4"
        >
          {[
            { icon: Zap, label: 'Sin límite de consultas', sub: 'Usa la API sin restricciones de volumen' },
            { icon: Lock, label: 'Token seguro', sub: 'Acceso autenticado con token único por registro' },
            { icon: Globe, label: 'Disponibilidad 99.9%', sub: 'Infraestructura de alta disponibilidad' },
          ].map(({ icon: Icon, label, sub }) => (
            <div key={label} className="card-glass p-5 flex items-start gap-4">
              <div className="p-2.5 rounded-lg bg-brand-500/10 border border-brand-500/20 flex-shrink-0">
                <Icon className="w-4 h-4 text-brand-400" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white mb-0.5">{label}</div>
                <div className="text-xs text-slate-500">{sub}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
