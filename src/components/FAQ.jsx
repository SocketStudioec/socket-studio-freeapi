import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'

const faqs = [
  {
    q: '¿Es realmente gratuita? ¿Qué hay detrás del modelo de negocio?',
    a: 'Sí, completamente gratuita. Socket Studio la ofrece como parte de su portafolio de servicios tecnológicos para el ecosistema empresarial ecuatoriano. El objetivo es demostrar capacidades técnicas y generar valor para el mercado. No hay costos ocultos, planes de pago ni límites de consultas.',
  },
  {
    q: '¿Cómo se alinea con el Reglamento de Protección de Datos Personales del Ecuador?',
    a: 'La LOPDP y su Reglamento General (Decreto Ejecutivo N° 1182) permiten el tratamiento de datos cuando estos han sido hechos manifiestamente públicos por el titular o por mandato legal. El Registro Civil y el SRI publican datos básicos de identidad con carácter público para facilitar la verificación de transacciones comerciales. Nuestra API actúa como conector técnico a esas fuentes, aplicando los principios de licitud, finalidad, minimización y proporcionalidad.',
  },
  {
    q: '¿Qué datos exactamente devuelve la API?',
    a: 'Para cédula: número, nombre completo, estado (vigente/suspendido). Para RUC: número, razón social, actividad económica principal, estado ante el SRI (activo/suspendido/pasivo), tipo de contribuyente. No retornamos datos sensibles como dirección domiciliaria, teléfonos, patrimonio ni ningún otro dato no disponible en el registro público.',
  },
  {
    q: '¿Puedo usar la API en producción con volumen alto de consultas?',
    a: 'Sí. No imponemos límites de consultas (rate limit). Para integraciones de alto volumen (ERPs, plataformas SaaS) te recomendamos contactarnos para garantizar disponibilidad y soporte técnico prioritario. Contamos con infraestructura escalable.',
  },
  {
    q: '¿Qué hago si pierdo mi token?',
    a: 'El token no puede recuperarse — esto es por diseño de seguridad. Si lo pierdes, debes generar uno nuevo llenando el formulario de registro nuevamente. Por esta razón recomendamos almacenarlo en un gestor de contraseñas (Bitwarden, 1Password, etc.) o en un archivo cifrado al momento de generarlo.',
  },
  {
    q: '¿Puedo usar la API desde el frontend (browser)?',
    a: 'Técnicamente sí, pero no es recomendable por seguridad: exponer tu token en código cliente-side permite que sea extraído fácilmente. La práctica correcta es crear un backend proxy (Node.js, PHP, Python) que reciba las consultas de tu frontend, llame a nuestra API con el token, y devuelva el resultado. Así el token permanece seguro en el servidor.',
  },
  {
    q: '¿La API tiene disponibilidad 24/7?',
    a: 'Sí. La infraestructura está diseñada para alta disponibilidad con SLA del 99.9%. Cualquier mantenimiento programado se comunica con al menos 48 horas de anticipación al correo registrado. En caso de incidentes, nuestro equipo responde en < 2 horas en horario laboral.',
  },
  {
    q: '¿Puedo integrar esta API en mi ERP o sistema contable?',
    a: 'Absolutamente. La API está diseñada para este caso de uso. Devuelve JSON estándar compatible con cualquier plataforma: SAP, Odoo, Monica, Defontana, Siigo y cualquier sistema personalizado. Si necesitas una integración específica o soporte, nuestro equipo de técnicos puede ayudarte.',
  },
]

function FAQItem({ q, a, index }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="border border-white/[0.07] rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 px-6 py-5 text-left hover:bg-white/[0.03] transition-all"
        aria-expanded={open}
      >
        <span className="font-medium text-slate-200 text-sm leading-relaxed">{q}</span>
        <ChevronDown
          className={`w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 text-sm text-slate-400 leading-relaxed border-t border-white/[0.05] pt-4">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="faq" ref={ref} className="section-pad">
      <div className="container-main">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            className="badge bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-4 inline-flex"
          >
            <HelpCircle className="w-3 h-3" />
            Preguntas frecuentes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            Respuestas a tus dudas
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="max-w-3xl mx-auto space-y-3"
        >
          {faqs.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
