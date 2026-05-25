# Socket Studio — Free API · Cédula & RUC Ecuador

Landing page institucional para la API gratuita de consulta de Cédula y RUC ecuatorianos. Explica el servicio, el cumplimiento normativo con la LOPDP, el uso de fuentes públicas oficiales y permite generar tokens de acceso directamente.

**Live:** https://socket-studio.com/demo-aplicaciones/socket-studio-freeapi/

## Stack

| Tecnología | Versión | Uso |
|---|---|---|
| React | 18 | UI framework |
| Vite | 5 | Build tool + dev server |
| Tailwind CSS | 3 | Utility-first styling |
| Framer Motion | 11 | Animaciones y transiciones |
| Lucide React | 0.400 | Iconografía SVG |

## Secciones

1. **Hero** — Propuesta de valor, stats clave, CTAs principales
2. **APIs** — Tarjetas detalladas de API Cédula y API RUC
3. **Cumplimiento** — Explicación de la LOPDP, fuentes públicas, principios de privacidad
4. **Cómo funciona** — 4 pasos de integración
5. **Documentación** — Ejemplos de código (cURL, JavaScript, PHP) con switch interactivo
6. **Obtener Token** — Formularios de registro para Cédula y RUC con generación de token
7. **FAQ** — 8 preguntas frecuentes con acordeón animado
8. **Footer** — Contacto, enlaces legales, CTA final

## Setup local

```bash
npm install
npm run dev       # http://localhost:5182
npm run build     # build para producción
```

## Deploy

Los archivos del build van a `/var/www/html/socket-studio/demo-aplicaciones/socket-studio-freeapi/` en el servidor `31.97.102.179` vía SFTP/SCP.

## Cumplimiento legal

La API opera bajo la **Ley Orgánica de Protección de Datos Personales (LOPDP)** del Ecuador y su Reglamento General (Decreto Ejecutivo N° 1182). Todos los datos provienen de fuentes públicas oficiales: Registro Civil (cédulas) y SRI (RUC). Se aplican los principios de licitud, finalidad, minimización y proporcionalidad.
