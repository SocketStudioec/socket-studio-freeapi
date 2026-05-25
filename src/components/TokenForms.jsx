import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { User, Building2, Mail, Phone, Calendar, KeyRound, CheckCircle2, AlertCircle, Loader2, Eye, EyeOff } from 'lucide-react'

function FormField({ label, id, type = 'text', placeholder, required, value, onChange, error, hint, icon: Icon }) {
  return (
    <div>
      <label htmlFor={id} className="label-field">
        {label}
        {required && <span className="text-rose-400 ml-1" aria-label="requerido">*</span>}
      </label>
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <Icon className="w-4 h-4 text-slate-500" />
          </div>
        )}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={(e) => onChange(id, e.target.value)}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          aria-invalid={!!error}
          className={`input-field ${Icon ? 'pl-10' : ''} ${
            error ? 'border-rose-500/50 focus:ring-rose-500' : ''
          }`}
        />
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-slate-500">{hint}</p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-rose-400 flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}

function ApiForm({ type }) {
  const isCedula = type === 'cedula'
  const initialState = {
    nombre: '', telefono1: '', telefono2: '', email: '', emailAlt: '',
    ...(isCedula ? {} : { desde: '', hasta: '' }),
  }
  const [fields, setFields] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [token, setToken] = useState('')
  const [showToken, setShowToken] = useState(false)

  const validate = () => {
    const e = {}
    if (!fields.nombre.trim()) e.nombre = 'El nombre es obligatorio'
    if (!fields.telefono1.trim()) e.telefono1 = 'El teléfono es obligatorio'
    if (!fields.email.trim()) e.email = 'El correo es obligatorio'
    else if (!/\S+@\S+\.\S+/.test(fields.email)) e.email = 'Correo inválido'
    if (!isCedula) {
      if (!fields.desde) e.desde = 'La fecha de inicio es obligatoria'
      if (!fields.hasta) e.hasta = 'La fecha de fin es obligatoria'
      if (fields.desde && fields.hasta && fields.desde > fields.hasta)
        e.hasta = 'La fecha fin debe ser posterior a la fecha inicio'
    }
    return e
  }

  const handleChange = (id, val) => {
    setFields(f => ({ ...f, [id]: val }))
    if (errors[id]) setErrors(e => ({ ...e, [id]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      const firstError = document.getElementById(Object.keys(errs)[0])
      firstError?.focus()
      return
    }
    setStatus('loading')
    // Simulate API call
    await new Promise(r => setTimeout(r, 1800))
    // Simulate token generation (in production this calls the real endpoint)
    const fakeToken = `ssk_${isCedula ? 'ced' : 'ruc'}_${Array.from({ length: 32 }, () =>
      '0123456789abcdef'[Math.floor(Math.random() * 16)]).join('')}`
    setToken(fakeToken)
    setStatus('success')
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="text-center py-8"
      >
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-8 h-8 text-emerald-400" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">¡Token generado!</h3>
        <p className="text-slate-400 text-sm mb-6">
          Cópialo ahora — no podrás verlo de nuevo.
        </p>

        {/* Token display */}
        <div className="bg-navy-950 border border-white/10 rounded-xl p-4 mb-4">
          <div className="text-xs text-slate-500 mb-2 text-left font-mono uppercase tracking-wider">Tu token de acceso</div>
          <div className="flex items-center gap-2">
            <code className={`flex-1 font-mono text-xs text-emerald-300 break-all text-left ${showToken ? '' : 'blur-sm select-none'}`}>
              {token}
            </code>
            <button
              onClick={() => setShowToken(!showToken)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/[0.06] transition-all flex-shrink-0"
              aria-label={showToken ? 'Ocultar token' : 'Mostrar token'}
            >
              {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
            <button
              onClick={() => navigator.clipboard.writeText(token)}
              className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono rounded-lg hover:bg-emerald-500/20 transition-all flex-shrink-0"
            >
              Copiar
            </button>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs text-amber-400/80 text-left">
          Guarda este token en un gestor de contraseñas. No lo compartas ni lo incluyas en código público (Git).
        </div>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4" aria-label={`Formulario de token ${isCedula ? 'Cédula' : 'RUC'}`}>
      <FormField
        id="nombre" label="Nombre o empresa" required placeholder="Ej: María García / Empresa S.A."
        value={fields.nombre} onChange={handleChange} error={errors.nombre} icon={isCedula ? User : Building2}
      />
      <div className="grid sm:grid-cols-2 gap-4">
        <FormField
          id="telefono1" label="Teléfono principal" required placeholder="+593 99 XXX XXXX"
          value={fields.telefono1} onChange={handleChange} error={errors.telefono1} icon={Phone}
          type="tel"
        />
        <FormField
          id="telefono2" label="Teléfono alternativo" placeholder="+593 98 XXX XXXX"
          value={fields.telefono2} onChange={handleChange} icon={Phone}
          type="tel"
        />
      </div>
      <FormField
        id="email" label="Correo principal" required placeholder="tu@empresa.com"
        value={fields.email} onChange={handleChange} error={errors.email} icon={Mail}
        type="email"
        hint="Recibirás notificaciones importantes sobre tu token aquí"
      />
      <FormField
        id="emailAlt" label="Correo alternativo" placeholder="respaldo@empresa.com"
        value={fields.emailAlt} onChange={handleChange} icon={Mail}
        type="email"
      />
      {!isCedula && (
        <div className="grid sm:grid-cols-2 gap-4">
          <FormField
            id="desde" label="Fecha inicio" required
            value={fields.desde} onChange={handleChange} error={errors.desde} icon={Calendar}
            type="date"
            hint="Inicio del rango de consultas a auditar"
          />
          <FormField
            id="hasta" label="Fecha fin" required
            value={fields.hasta} onChange={handleChange} error={errors.hasta} icon={Calendar}
            type="date"
          />
        </div>
      )}

      {/* Legal consent */}
      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs text-slate-500 leading-relaxed">
        Al enviar este formulario aceptas nuestros{' '}
        <a href="#" className="text-brand-400 hover:text-brand-300 underline underline-offset-2">Términos de Uso</a>{' '}
        y reconoces que la API utiliza fuentes públicas oficiales de conformidad con la{' '}
        <span className="text-slate-400">LOPDP del Ecuador</span>.
        Tus datos de contacto se usarán exclusivamente para gestionar el acceso a la API.
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary w-full justify-center py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Generando token...
          </>
        ) : (
          <>
            <KeyRound className="w-4 h-4" />
            Generar Token {isCedula ? 'Cédula' : 'RUC'}
          </>
        )}
      </button>
    </form>
  )
}

export default function TokenForms() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [activeTab, setActiveTab] = useState('cedula')

  return (
    <section id="obtener-token" ref={ref} className="section-pad bg-navy-950/50">
      <div className="container-main">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            className="badge bg-brand-500/10 border border-brand-500/20 text-brand-400 mb-4 inline-flex"
          >
            <KeyRound className="w-3 h-3" />
            Acceso gratuito
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            Obtén tu token ahora
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.14, duration: 0.5 }}
            className="text-slate-400 max-w-md mx-auto"
          >
            Registro instantáneo. Sin tarjeta de crédito. Sin costos ocultos.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.55 }}
          className="max-w-2xl mx-auto"
        >
          {/* Tab selector */}
          <div className="flex p-1 bg-navy-950/80 border border-white/[0.07] rounded-2xl mb-6">
            {[
              { key: 'cedula', label: 'Token Cédula', icon: User },
              { key: 'ruc', label: 'Token RUC', icon: Building2 },
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  activeTab === key
                    ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>

          {/* Form card */}
          <div className="card-glass p-8 border-white/[0.08]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: activeTab === 'cedula' ? -10 : 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: activeTab === 'cedula' ? 10 : -10 }}
                transition={{ duration: 0.2 }}
              >
                <ApiForm key={activeTab} type={activeTab} />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
