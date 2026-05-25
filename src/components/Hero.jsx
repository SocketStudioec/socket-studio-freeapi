import { motion } from 'framer-motion'
import { ArrowRight, Shield, Zap, Globe, CheckCircle2 } from 'lucide-react'

const stats = [
  { value: '100%', label: 'Gratuito' },
  { value: 'REST', label: 'JSON / HTTP' },
  { value: '<200ms', label: 'Tiempo respuesta' },
  { value: 'RGPD', label: 'Cumplimiento' },
]

const trust = [
  { icon: Shield, text: 'Datos personales protegidos' },
  { icon: Globe, text: 'Fuentes públicas oficiales' },
  { icon: Zap, text: 'Sin límite de consultas' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden pt-16">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-navy bg-grid opacity-100 pointer-events-none" />

      {/* Radial glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-brand-500/[0.07] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-indigo-500/[0.06] rounded-full blur-[100px] pointer-events-none" />

      <div className="container-main relative z-10 py-24">
        <div className="max-w-4xl mx-auto text-center">

          {/* Badge */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="show" custom={0}
            className="inline-flex items-center gap-2 mb-8"
          >
            <span className="badge bg-brand-500/10 border border-brand-500/20 text-brand-400">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse-slow" />
              API Gratuita · Ecuador · Activa
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp} initial="hidden" animate="show" custom={1}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight mb-6"
          >
            Consulta de{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-indigo-400">
              Cédula & RUC
            </span>
            <br />
            para Ecuador
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp} initial="hidden" animate="show" custom={2}
            className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-4 leading-relaxed"
          >
            API REST gratuita para validar cédulas de identidad y RUC ecuatorianos en tiempo real.
            Diseñada para desarrolladores, ERPs y plataformas SaaS.
          </motion.p>
          <motion.p
            variants={fadeUp} initial="hidden" animate="show" custom={3}
            className="text-sm text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Operamos exclusivamente con{' '}
            <span className="text-slate-300 font-medium">fuentes públicas oficiales</span>{' '}
            y nos alineamos al{' '}
            <span className="text-slate-300 font-medium">Reglamento de Protección de Datos Personales del Ecuador</span>.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="show" custom={4}
            className="flex flex-col sm:flex-row gap-3 justify-center mb-14"
          >
            <button
              onClick={() => scrollTo('obtener-token')}
              className="btn-primary text-base px-7 py-3.5 shadow-lg shadow-brand-500/20"
            >
              Obtener Token Gratis
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollTo('documentacion')}
              className="btn-secondary text-base px-7 py-3.5"
            >
              Ver Documentación
            </button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="show" custom={5}
            className="flex flex-wrap justify-center gap-6 mb-16 text-sm text-slate-400"
          >
            {trust.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="show" custom={6}
            className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/[0.06] rounded-2xl overflow-hidden border border-white/[0.08]"
          >
            {stats.map(({ value, label }) => (
              <div key={label} className="bg-navy-900 py-5 px-4 text-center">
                <div className="text-2xl font-bold text-white mb-1 font-mono">{value}</div>
                <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
