import { motion } from 'framer-motion'
import { Code2, Phone, Mail, ExternalLink, ArrowRight } from 'lucide-react'

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="bg-navy-950 border-t border-white/[0.06]">
      {/* CTA Banner */}
      <div className="border-b border-white/[0.06]">
        <div className="container-main py-16">
          <div className="rounded-2xl bg-gradient-to-r from-brand-500/10 via-indigo-500/10 to-brand-500/10 border border-white/[0.08] p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-navy bg-grid opacity-50 pointer-events-none" />
            <div className="relative">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                ¿Listo para integrar la API?
              </h2>
              <p className="text-slate-400 mb-8 max-w-lg mx-auto">
                Genera tu token en menos de 2 minutos y empieza a validar cédulas y RUC ecuatorianos hoy mismo.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => scrollTo('obtener-token')}
                  className="btn-primary px-8 py-3.5 shadow-lg shadow-brand-500/20"
                >
                  Obtener Token Gratis
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="https://wa.me/593963722580"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-8 py-3.5"
                >
                  Hablar con soporte
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-main py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-indigo-500 flex items-center justify-center shadow-lg">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-white text-sm">Socket Studio</div>
                <div className="text-[10px] text-brand-400 font-mono tracking-widest uppercase">Free API</div>
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs mb-5">
              Soluciones tecnológicas para el Ecuador. APIs gratuitas, desarrollo web y tercerización de TI.
              Construimos con propósito.
            </p>
            <div className="space-y-2">
              <a
                href="tel:+593963722580"
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-brand-400 transition-colors"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                +593 963 722 580
              </a>
              <a
                href="mailto:info@socket-studio.com"
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-brand-400 transition-colors"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                info@socket-studio.com
              </a>
            </div>
          </div>

          {/* API Links */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">API</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'API Cédula', href: '#apis' },
                { label: 'API RUC', href: '#apis' },
                { label: 'Documentación', href: '#documentacion' },
                { label: 'Obtener Token', href: '#obtener-token' },
                { label: 'Preguntas frecuentes', href: '#faq' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={(e) => { e.preventDefault(); document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }) }}
                    className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + Company */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Legal y empresa</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Términos de Uso', href: 'https://socket-studio.com/terminos-uso.html' },
                { label: 'Política de Privacidad', href: 'https://socket-studio.com/politicas.html' },
                { label: 'Cumplimiento LOPDP', href: '#cumplimiento' },
                { label: 'Socket Studio', href: 'https://socket-studio.com' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <span>© {new Date().getFullYear()} Socket Studio. Todos los derechos reservados.</span>
          <span className="text-slate-700">
            API operada bajo la{' '}
            <span className="text-slate-500">LOPDP Ecuador</span>
            {' · '}
            <span className="text-slate-500">Fuentes públicas oficiales</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
