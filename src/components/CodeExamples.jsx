import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Copy, Check, Terminal } from 'lucide-react'

const examples = {
  cURL: {
    cedula: `curl -X GET \\
  "https://api.socketsudio.com/v1/cedula/1712345678" \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -H "Accept: application/json"`,
    ruc: `curl -X GET \\
  "https://api.socketsudio.com/v1/ruc/1712345678001" \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -H "Accept: application/json" \\
  -G --data-urlencode "desde=2024-01-01" \\
     --data-urlencode "hasta=2024-12-31"`,
  },
  JavaScript: {
    cedula: `const response = await fetch(
  'https://api.socketsudio.com/v1/cedula/1712345678',
  {
    headers: {
      'Authorization': 'Bearer YOUR_TOKEN',
      'Accept': 'application/json'
    }
  }
);

const data = await response.json();
console.log(data);
// { cedula: "1712345678", nombre: "APELLIDO NOMBRE", estado: "VIGENTE" }`,
    ruc: `const params = new URLSearchParams({
  desde: '2024-01-01',
  hasta: '2024-12-31'
});

const response = await fetch(
  \`https://api.socketsudio.com/v1/ruc/1712345678001?\${params}\`,
  {
    headers: { 'Authorization': 'Bearer YOUR_TOKEN' }
  }
);

const data = await response.json();`,
  },
  PHP: {
    cedula: `<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => "https://api.socketsudio.com/v1/cedula/1712345678",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_HTTPHEADER => [
    "Authorization: Bearer YOUR_TOKEN",
    "Accept: application/json"
  ],
]);

$response = json_decode(curl_exec($curl), true);
curl_close($curl);

echo $response['nombre']; // APELLIDO NOMBRE`,
    ruc: `<?php
$params = http_build_query([
  'desde' => '2024-01-01',
  'hasta' => '2024-12-31'
]);

$curl = curl_init();
curl_setopt_array($curl, [
  CURLOPT_URL => "https://api.socketsudio.com/v1/ruc/1712345678001?{$params}",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_HTTPHEADER => ["Authorization: Bearer YOUR_TOKEN"],
]);

$data = json_decode(curl_exec($curl), true);`,
  },
}

const responseExample = `{
  "status": 200,
  "cedula": "1712345678",
  "nombres": "NOMBRE APELLIDO",
  "estado": "VIGENTE",
  "fuente": "Registro Civil del Ecuador",
  "timestamp": "2025-01-15T10:23:41Z"
}`

const responseRUC = `{
  "status": 200,
  "ruc": "1712345678001",
  "razon_social": "EMPRESA S.A.",
  "actividad": "DESARROLLO DE SOFTWARE",
  "estado_sri": "ACTIVO",
  "tipo": "PERSONA_JURIDICA",
  "fuente": "SRI Ecuador",
  "timestamp": "2025-01-15T10:23:41Z"
}`

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button
      onClick={copy}
      className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors px-2 py-1 rounded-lg hover:bg-white/[0.06]"
      aria-label="Copiar código"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
      {copied ? 'Copiado' : 'Copiar'}
    </button>
  )
}

function CodeBlock({ code, label }) {
  return (
    <div className="code-block">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
          </div>
          {label && <span className="text-xs text-slate-500 font-mono ml-2">{label}</span>}
        </div>
        <CopyButton text={code} />
      </div>
      <pre className="p-4 text-xs leading-relaxed overflow-x-auto">
        <code className="text-slate-300">{code}</code>
      </pre>
    </div>
  )
}

export default function CodeExamples() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [activeLang, setActiveLang] = useState('JavaScript')
  const [activeApi, setActiveApi] = useState('cedula')

  const langs = Object.keys(examples)
  const code = examples[activeLang][activeApi]
  const response = activeApi === 'cedula' ? responseExample : responseRUC

  return (
    <section id="documentacion" ref={ref} className="section-pad">
      <div className="container-main">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            className="badge bg-brand-500/10 border border-brand-500/20 text-brand-400 mb-4 inline-flex"
          >
            <Terminal className="w-3 h-3" />
            Documentación técnica
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            Integra en tu lenguaje favorito
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.14, duration: 0.5 }}
            className="text-slate-400 max-w-xl mx-auto"
          >
            Ejemplos listos para copiar y pegar. Cambia{' '}
            <code className="text-brand-400 font-mono text-sm bg-brand-500/10 px-1.5 py-0.5 rounded">YOUR_TOKEN</code>{' '}
            por tu token generado.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.55 }}
          className="grid lg:grid-cols-2 gap-8"
        >
          {/* Left: Code editor */}
          <div>
            {/* API selector */}
            <div className="flex gap-2 mb-4">
              {['cedula', 'ruc'].map(api => (
                <button
                  key={api}
                  onClick={() => setActiveApi(api)}
                  className={`tab-btn ${
                    activeApi === api
                      ? 'bg-brand-500/20 border border-brand-500/30 text-brand-300'
                      : 'text-slate-500 hover:text-slate-300 border border-transparent'
                  }`}
                >
                  API {api.charAt(0).toUpperCase() + api.slice(1)}
                </button>
              ))}
            </div>

            {/* Language tabs */}
            <div className="flex gap-1 mb-3 p-1 bg-navy-950/60 rounded-xl border border-white/[0.06] w-fit">
              {langs.map(lang => (
                <button
                  key={lang}
                  onClick={() => setActiveLang(lang)}
                  className={`tab-btn text-xs ${
                    activeLang === lang
                      ? 'bg-brand-500/20 text-brand-300'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <CodeBlock code={code} label={`${activeLang} · ${activeApi === 'cedula' ? 'Cédula' : 'RUC'}`} />
          </div>

          {/* Right: Response */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="badge bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                200 OK
              </span>
              <span className="text-xs text-slate-500">Respuesta JSON</span>
            </div>

            <CodeBlock code={response} label="response.json" />

            {/* Notes */}
            <div className="mt-4 space-y-2">
              {[
                { key: 'fuente', desc: 'Siempre indica la fuente pública oficial de los datos' },
                { key: 'timestamp', desc: 'Fecha y hora UTC de la consulta para auditoría' },
                { key: 'estado', desc: 'Estado actual según el registro oficial' },
              ].map(({ key, desc }) => (
                <div key={key} className="flex items-start gap-2.5 text-xs text-slate-500">
                  <code className="text-brand-400 font-mono bg-brand-500/10 px-1.5 py-0.5 rounded flex-shrink-0">{key}</code>
                  <span>{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Base URL info */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-8 p-5 card-glass rounded-xl flex flex-col sm:flex-row sm:items-center gap-4"
        >
          <div className="flex-1">
            <div className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-mono">Base URL</div>
            <code className="text-brand-300 font-mono text-sm">https://api.socketsudio.com/v1</code>
          </div>
          <div className="flex flex-wrap gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1.5 badge bg-white/[0.04] border-white/[0.08]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />HTTPS obligatorio
            </span>
            <span className="flex items-center gap-1.5 badge bg-white/[0.04] border-white/[0.08]">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />Bearer Token auth
            </span>
            <span className="flex items-center gap-1.5 badge bg-white/[0.04] border-white/[0.08]">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />JSON responses
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
