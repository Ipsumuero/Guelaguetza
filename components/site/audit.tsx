"use client"

import { useState } from "react"
import { wa } from "@/lib/contacto"

type Mode = "website" | "no-website"

interface AnalysisResult {
  url?: string
  businessName?: string
  mode: Mode
  responseTime?: number
  scores: { seo: number; ai: number }
  details: any
}

const SOCIALS = [
  { id: "facebook", label: "Facebook" },
  { id: "instagram", label: "Instagram" },
  { id: "tiktok", label: "TikTok" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "maps", label: "Google Maps" },
  { id: "youtube", label: "YouTube" },
]

// Lo que de verdad revisa /api/analyze, en palabras de cliente.
const CHECKS = [
  ["Título de la página", "Lo primero que muestra Google."],
  ["Descripción para buscadores", "El texto bajo tu título en los resultados."],
  ["Encabezado principal", "Que exista uno y diga qué haces."],
  ["Texto en las imágenes", "Descripciones que Google y la IA pueden leer."],
  ["Velocidad de respuesta", "Cuánto tarda tu página en contestar."],
  ["Datos estructurados", "La ficha que le dice a la IA qué negocio eres."],
  ["Vista previa en redes", "Cómo se ve tu enlace al compartirlo."],
  ["Permiso para aparecer", "Que tu página no esté oculta a los buscadores."],
]

function tone(score: number) {
  if (score >= 80) return "var(--g-good)"
  if (score >= 50) return "var(--g-warn)"
  return "var(--g-bad)"
}

function verdict(r: AnalysisResult) {
  const s = r.scores.ai
  if (r.mode === "no-website") {
    if (s >= 50)
      return {
        title: "Influencer sin casa propia",
        desc: "Tienes una buena comunidad prestada, pero tu negocio depende de algoritmos ajenos.",
        cta: "Quiero mi página propia",
        msg: `Hola, mi negocio ${r.businessName} tiene presencia en redes pero no tengo página web. Quiero centralizar mis ventas.`,
      }
    if (s >= 20)
      return {
        title: "Vives en casa ajena",
        desc: "Tus clientes te encuentran en redes, pero no tienes un activo digital tuyo.",
        cta: "Profesionalizar mi negocio",
        msg: `Hola, soy ${r.businessName}. Tengo redes pero necesito una página web profesional.`,
      }
    return {
      title: "Fantasma digital",
      desc: "Hoy tu negocio no aparece ni en Google ni en las respuestas de la IA.",
      cta: "Quiero existir en internet",
      msg: `Hola, mi negocio ${r.businessName} no aparece en internet. Necesito ayuda.`,
    }
  }
  if (s >= 80)
    return {
      title: "Tienes una base técnica excelente",
      desc: "Estás listo para campañas de alto impacto.",
      cta: "Consultar campañas de pauta",
      msg: "Hola, mi sitio web salió con más de 80 puntos en su auditoría. Me interesa potenciarlo con pauta publicitaria.",
    }
  if (s >= 50)
    return {
      title: "Tienes presencia, pero pierdes oportunidades",
      desc: "Lo básico está bien; falta estrategia para que la IA te recomiende.",
      cta: "Subir al siguiente nivel",
      msg: "Hola, mi sitio web salió con un puntaje medio en su auditoría. Me gustaría mejorar mi estrategia digital.",
    }
  return {
    title: "Invisible para la inteligencia artificial",
    desc: "Cuando alguien le pregunta a ChatGPT por tu giro, tu competencia puede aparecer y tú no.",
    cta: "Quiero aparecer en la IA",
    msg: "Hola, mi sitio web salió bajo en visibilidad para la IA en su auditoría. Necesito ayuda.",
  }
}

export function Audit() {
  const [mode, setMode] = useState<Mode>("website")
  const [url, setUrl] = useState("")
  const [businessName, setBusinessName] = useState("")
  const [businessType, setBusinessType] = useState("")
  const [socials, setSocials] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState("")

  const switchMode = (m: Mode) => {
    setMode(m)
    setResult(null)
    setError("")
  }

  const toggle = (id: string) =>
    setSocials((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  async function analyze(e: React.FormEvent) {
    e.preventDefault()
    if (mode === "website" && !url.trim()) return
    if (mode === "no-website" && !businessName.trim()) return
    setLoading(true)
    setError("")
    setResult(null)
    try {
      const body = mode === "website" ? { mode, url: url.trim() } : { mode, businessName, businessType, socials }
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok || !data) throw new Error(data?.error || "No pudimos revisar esa dirección. Revisa que esté bien escrita.")
      setResult(data)
    } catch (err: any) {
      setError(err.message || "Ocurrió un error inesperado.")
    } finally {
      setLoading(false)
    }
  }

  const v = result ? verdict(result) : null

  return (
    <section className="section on-surface" id="auditoria" aria-labelledby="auditoria-t">
      <div className="wrap grid12">
        <div className="audit__head">
          <h2 className="h-section" id="auditoria-t" data-reveal>
            ¿Te encuentran Google y la IA?
          </h2>
          <p className="lead" data-reveal style={{ ["--i" as any]: 1 }}>
            Escribe la dirección de tu página y en segundos te decimos qué leen Google, ChatGPT y Gemini cuando llegan
            a ella. Si todavía no tienes página, también te decimos dónde estás parado. Es gratis.
          </p>
        </div>

        <form className="audit__form" onSubmit={analyze} data-reveal style={{ ["--i" as any]: 2 }}>
          <div className="seg" role="group" aria-label="¿Tienes página web?">
            <button type="button" aria-pressed={mode === "website"} onClick={() => switchMode("website")}>
              Tengo página web
            </button>
            <button type="button" aria-pressed={mode === "no-website"} onClick={() => switchMode("no-website")}>
              Todavía no tengo
            </button>
          </div>

          {mode === "website" ? (
            <div className="field">
              <label htmlFor="audit-url">Dirección de tu página</label>
              <div className="field__row">
                <input
                  id="audit-url"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  placeholder="tunegocio.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  required
                />
                <button className="btn" type="submit" disabled={loading}>
                  {loading ? "Revisando…" : "Auditar"}
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="field__pair" style={{ marginTop: 28 }}>
                <div className="field">
                  <label htmlFor="audit-name">Nombre del negocio</label>
                  <input
                    id="audit-name"
                    type="text"
                    placeholder="Taquería El Pastor"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="audit-type">Giro</label>
                  <input
                    id="audit-type"
                    type="text"
                    placeholder="Restaurante, consultorio…"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                  />
                </div>
              </div>
              <div className="field">
                <span className="label" id="audit-socials">¿Dónde te encuentran hoy?</span>
                <div className="chips" role="group" aria-labelledby="audit-socials">
                  {SOCIALS.map((s) => (
                    <button key={s.id} type="button" aria-pressed={socials.includes(s.id)} onClick={() => toggle(s.id)}>
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
              <button className="btn" type="submit" disabled={loading} style={{ marginTop: 28 }}>
                {loading ? "Revisando tu huella digital…" : "Revisar mi presencia"}
              </button>
            </>
          )}

          <p aria-live="polite" className="sr-only">
            {loading ? "Revisando…" : result ? "Resultados listos." : ""}
          </p>
          {error && (
            <p className="alert" role="alert">
              {error}
            </p>
          )}
        </form>

        <div className="audit__side" data-reveal style={{ ["--i" as any]: 3 }}>
          {!result ? (
            <>
              <h3 className="lead" style={{ fontWeight: 800 }}>
                {mode === "website" ? "Lo que revisamos en tu página" : "Lo que medimos sin página"}
              </h3>
              {mode === "website" ? (
                <ul className="checks">
                  {CHECKS.map(([t, d]) => (
                    <li key={t}>
                      {t}
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="checks">
                  <li>
                    Huella digital<span>En cuántos lugares te encuentra hoy la gente.</span>
                  </li>
                  <li>
                    Casa propia o ajena<span>Si tus clientes dependen de redes que no controlas.</span>
                  </li>
                  <li>
                    Competitividad digital<span>Cómo te comparas con un negocio que ya tiene página.</span>
                  </li>
                  <li>
                    Siguiente paso<span>Qué te conviene hacer primero.</span>
                  </li>
                </ul>
              )}
            </>
          ) : (
            <div className="report" data-ui>
              <h3 className="sr-only">Resultado de la auditoría</h3>
              <p className="report__site">
                {result.mode === "website" ? result.url : `Negocio: ${result.businessName}`}
              </p>
              <div className="report__scores">
                <div>
                  <div className="score__num">
                    {result.scores.seo}
                    <small>/100</small>
                  </div>
                  <div className="score__label">Competitividad digital</div>
                  <div className="bar">
                    <i style={{ width: `${result.scores.seo}%`, background: tone(result.scores.seo) }} />
                  </div>
                </div>
                <div>
                  <div className="score__num">
                    {result.scores.ai}
                    <small>/100</small>
                  </div>
                  <div className="score__label">{result.mode === "website" ? "Visibilidad en IA" : "Huella digital"}</div>
                  <div className="bar">
                    <i style={{ width: `${result.scores.ai}%`, background: tone(result.scores.ai) }} />
                  </div>
                </div>
              </div>

              {result.mode === "website" ? (
                <ul className="report__list">
                  <Row ok={!!result.details?.title?.value} label="Título" value={result.details?.title?.value || "No tiene"} />
                  <Row
                    ok={!!result.details?.description?.value}
                    label="Descripción"
                    value={result.details?.description?.value ? "Sí tiene" : "No tiene"}
                  />
                  <Row
                    ok={result.details?.h1?.count === 1}
                    label="Encabezado principal"
                    value={`${result.details?.h1?.count ?? 0} encontrado${result.details?.h1?.count === 1 ? "" : "s"}`}
                  />
                  <Row
                    ok={(result.details?.images?.total ?? 0) === 0 || result.details.images.withAlt / result.details.images.total > 0.8}
                    label="Imágenes con descripción"
                    value={`${result.details?.images?.withAlt ?? 0} de ${result.details?.images?.total ?? 0}`}
                  />
                  <Row
                    ok={(result.responseTime ?? 9999) < 1000}
                    label="Respuesta"
                    value={result.responseTime ? `${(result.responseTime / 1000).toFixed(1)} s` : "Sin dato"}
                  />
                  <Row
                    ok={!!result.details?.jsonLd?.present}
                    label="Datos estructurados"
                    value={result.details?.jsonLd?.present ? String(result.details.jsonLd.type) : "No tiene"}
                  />
                  <Row
                    ok={!!result.details?.openGraph?.present}
                    label="Vista previa en redes"
                    value={result.details?.openGraph?.present ? "Completa" : "Incompleta"}
                  />
                </ul>
              ) : (
                <ul className="report__list">
                  <Row ok={result.scores.ai > 20} label="Presencia externa" value={`${result.details?.socialCount ?? 0} plataformas`} />
                  <Row ok={false} label="Página propia" value="No tiene" />
                </ul>
              )}

              {v && (
                <div className="report__verdict">
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                  <a className="btn" href={wa(v.msg)} target="_blank" rel="noopener noreferrer">
                    {v.cta} <span className="arrow" aria-hidden="true">→</span>
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function Row({ ok, label, value }: { ok: boolean; label: string; value: string }) {
  return (
    <li>
      <span className="dot" style={{ background: ok ? "var(--g-good)" : "var(--g-bad)" }} aria-hidden="true" />
      <span>
        <b>{label}:</b> <span className="soft">{value}</span>
        <span className="sr-only">{ok ? " (bien)" : " (por mejorar)"}</span>
      </span>
    </li>
  )
}
