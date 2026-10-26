// Configuración de OpenNext para publicar este Next.js en Cloudflare Workers.
// El sitio es casi todo estático; no usa caché incremental (ISR), así que basta la configuración por defecto.
import { defineCloudflareConfig } from "@opennextjs/cloudflare"

export default defineCloudflareConfig()
