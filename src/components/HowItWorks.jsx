import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { UserPlus, KeyRound, Code2, CheckCircle2 } from 'lucide-react'

const steps = [
  {
    num: '01',
    icon: UserPlus,
    title: 'Regístrate',
    desc: 'Completa el formulario con tu nombre o empresa, correo y teléfono. Sin tarjeta de crédito ni costo.',
    color: 'brand',
    detail: 'El proceso toma menos de 2 minutos. No necesitas verificar dominio ni subir documentos.',
  },
  {
    num: '02',
    icon: KeyRound,
    title: 'Obtén tu Token',
    desc: 'Recibes un token único de acceso. Guárdalo de inmediato en un lugar seguro — solo se muestra una vez.',
    color: 'indigo',
    detail: 'Usamos tokens SHA-256 con 32 bytes de entropía. Cada token está vinculado a tu registro.',
  },
  {
    num: '03',
    icon: Code2,
    title: 'Integra en minutos',
    desc: 'Llama a la API con una petición HTTP estándar. Compatible con cualquier lenguaje o plataforma.',
    color: 'emerald',
    detail: 'Cabecera Authorization: Bearer {token}. Respuesta JSON normalizada en todos los endpoints.',
  },
  {
    num: '04',
    icon: CheckCircle2,
    title: 'Valida en producción',
    desc: 'Recibe resultados verificados al instante. Sin esperas, sin colas, sin límites de volumen.',
    color: 'amber',
    detail: 'SLA de disponibilidad 99.9%. Tiempo de respuesta promedio < 200ms desde Ecuador.',
  },
]

const colorMap = {
  brand: {
    num: 'text-brand-400',
    bg: 'bg-brand-500/10',
    border: 'border-brand-500/20',
    icon: 'text-brand-400',
    line: 'bg-brand-500/30',
  },
  indigo: {
    num: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
    icon: 'text-indigo-400',
    line: 'bg-indigo-500/30',
  },
  emerald: {
    num: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    icon: 'text-emerald-400',
    line: 'bg-emerald-500/30',
  },
  amber: {
    num: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    icon: 'text-amber-400',
    line: 'bg-amber-500/30',
  },
}

export default function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="como-funciona" ref={ref} className="section-pad bg-navy-950/40">
      <div className="container-main">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            className="badge bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-4 inline-flex"
          >
            Proceso de integración
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            De cero a producción en 5 minutos
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.14, duration: 0.5 }}
            className="text-slate-400 max-w-xl mx-auto"
          >
            Sin configuraciones complejas, sin webhooks obligatorios, sin fricciones.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector lines (desktop) */}
          <div className="hidden lg:flex absolute top-10 left-[12.5%] right-[12.5%] items-center justify-between pointer-events-none" style={{ zIndex: 0 }}>
            {[0, 1, 2].map(i => (
              <div key={i} className="flex-1 mx-8 h-px bg-gradient-to-r from-white/10 to-white/5" />
            ))}
          </div>

          {steps.map((step, i) => {
            const c = colorMap[step.color]
            const Icon = step.icon
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 card-glass p-6 flex flex-col items-start"
              >
                {/* Step number */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-10 h-10 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${c.icon}`} />
                  </div>
                  <span className={`font-mono text-xs font-bold ${c.num} opacity-50`}>{step.num}</span>
                </div>

                <h3 className="font-bold text-white text-base mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{step.desc}</p>
                <p className="text-xs text-slate-500 leading-relaxed border-t border-white/[0.06] pt-4 w-full">
                  {step.detail}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Warning note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="mt-8 p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 flex items-start gap-3"
        >
          <div className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-amber-400 text-xs font-bold">!</span>
          </div>
          <p className="text-sm text-slate-400">
            <span className="text-amber-400 font-semibold">Importante: </span>
            El token se muestra <strong className="text-slate-300">una sola vez</strong> en el momento de generarlo.
            Guárdalo inmediatamente en un gestor de contraseñas o archivo cifrado.
            No existe opción de recuperación — deberás generar uno nuevo si lo pierdes.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
