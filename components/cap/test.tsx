"use client"

import { useEffect, useRef, useState } from "react"
import { PREGUNTAS, RECOMENDACION, calcular, type Resultado } from "@/lib/test"
import { wa } from "@/lib/contacto"

type Fase = "inicio" | "preguntas" | "resultado"

// El test gratuito: 10 preguntas, una por pantalla, con resultado al momento.
// Al final se piden nombre, negocio y WhatsApp; las respuestas se guardan (si hay base de datos
// configurada) y además viajan resumidas en el mensaje de WhatsApp, así no se pierde nada.
export function Test() {
  const [fase, setFase] = useState<Fase>("inicio")
  const [paso, setPaso] = useState(0)
  const [respuestas, setRespuestas] = useState<number[]>([])
  const [res, setRes] = useState<Resultado | null>(null)
  const [datos, setDatos] = useState({ nombre: "", negocio: "", whatsapp: "" })
  const [errores, setErrores] = useState<Record<string, string>>({})
  const tituloRef = useRef<HTMLHeadingElement>(null)
  const primeraVez = useRef(true)

  // Al cambiar de pregunta, el foco va a la pregunta para que el lector de pantalla la lea.
  useEffect(() => {
    if (primeraVez.current) {
      primeraVez.current = false
      return
    }
    tituloRef.current?.focus({ preventScroll: true })
  }, [paso, fase])

  const empezar = () => {
    setFase("preguntas")
    setPaso(0)
    setRespuestas([])
  }

  const elegir = (i: number) => {
    const nuevas = [...respuestas.slice(0, paso), i]
    setRespuestas(nuevas)
    if (paso < PREGUNTAS.length - 1) {
      setPaso(paso + 1)
    } else {
      setRes(calcular(nuevas))
      setFase("resultado")
      document.getElementById("test")?.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const atras = () => {
    if (paso > 0) setPaso(paso - 1)
    else setFase("inicio")
  }

  const enviar = (e: React.FormEvent) => {
    e.preventDefault()
    if (!res) return
    const err: Record<string, string> = {}
    if (!datos.nombre.trim()) err.nombre = "Escribe tu nombre."
    if (!datos.negocio.trim()) err.negocio = "Escribe el nombre de tu negocio."
    if (datos.whatsapp.replace(/\D/g, "").length < 10) err.whatsapp = "Escribe tu WhatsApp a 10 dígitos."
    setErrores(err)
    if (Object.keys(err).length) return

    const detalle = PREGUNTAS.map((p, i) => ({ pregunta: p.texto, respuesta: p.opciones[respuestas[i]]?.texto ?? "" }))
    const recomendaciones = res.areas.map((a) => ({ area: a, texto: RECOMENDACION[a].texto, plan: RECOMENDACION[a].plan }))

    // Guardar sin bloquear: si falla, el mensaje de WhatsApp ya lleva el resumen.
    try {
      fetch("/api/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          ...datos,
          calificacion: res.calificacion,
          nivel: res.nivel.nombre,
          puntos_por_area: res.porArea,
          respuestas: detalle,
          recomendaciones,
        }),
      }).catch(() => {})
    } catch {}

    const texto =
      `Hola, hice el test de Guelaguetza y saqué ${res.calificacion} de 100. Quiero ver mi propuesta completa.\n\n` +
      `Soy ${datos.nombre.trim()}, de ${datos.negocio.trim()}.\n` +
      `Giro: ${detalle[0].respuesta}. Meta: ${detalle[1].respuesta}.\n` +
      `Lo que me toca mejorar: ${res.areas.join(", ")}.`
    window.open(wa(texto), "_blank", "noopener,noreferrer")
  }

  const p = PREGUNTAS[paso]

  return (
    <section className="test" id="test" aria-labelledby="test-t">
      <div className="wrap test__grid">
        <div className="test__cabeza">
          <h2 id="test-t" data-reveal>
            ¿Qué tan listo está tu negocio para vender más?
          </h2>
          <p className="test__intro" data-reveal style={{ ["--i" as string]: 1 }}>
            Contesta 10 preguntas en 3 minutos y recibe al momento tu calificación y tres recomendaciones para tu
            negocio. Sin costo y sin compromiso.
          </p>
        </div>

        <div className="test__tablero" aria-live="polite">
          {fase === "inicio" && (
            <div className="test__inicio">
              <p className="test__cuenta" aria-hidden="true">
                10 preguntas
                <br />3 minutos
                <br />
                $0
              </p>
              <button type="button" className="btn btn--rosa btn--grande" onClick={empezar}>
                Empezar el test
              </button>
            </div>
          )}

          {fase === "preguntas" && (
            <div className="test__pregunta" key={paso}>
              <div
                className="test__barra"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={PREGUNTAS.length}
                aria-valuenow={paso}
                aria-valuetext={`Pregunta ${paso + 1} de ${PREGUNTAS.length}`}
              >
                <i style={{ width: `${(paso / PREGUNTAS.length) * 100}%` }} />
              </div>
              <h3 ref={tituloRef} tabIndex={-1}>
                {p.texto}
              </h3>
              <ul className="test__opciones">
                {p.opciones.map((o, i) => (
                  <li key={o.texto}>
                    <button
                      type="button"
                      aria-pressed={respuestas[paso] === i}
                      onClick={() => elegir(i)}
                    >
                      {o.texto}
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" className="test__atras" onClick={atras}>
                Regresar
              </button>
            </div>
          )}

          {fase === "resultado" && res && (
            <div className="test__resultado">
              <h3 ref={tituloRef} tabIndex={-1} className="test__nivel">
                {res.nivel.nombre}
              </h3>
              <p className="test__cal">
                <span className="test__num">{res.calificacion}</span>
                <span className="test__de">de 100</span>
              </p>
              <p className="test__msg">{res.nivel.mensaje}</p>
              <ul className="test__recs">
                {res.areas.map((a) => (
                  <li key={a}>
                    <b>{a}:</b> {RECOMENDACION[a].texto}
                  </li>
                ))}
              </ul>

              <form className="test__form" onSubmit={enviar} noValidate>
                <p className="test__oferta">
                  Sacaste {res.calificacion} de 100. Con tus respuestas te armamos una propuesta completa para tu negocio,
                  sin costo.
                </p>
                {(
                  [
                    ["nombre", "Tu nombre", "text", "name"],
                    ["negocio", "Nombre de tu negocio", "text", "organization"],
                    ["whatsapp", "Tu WhatsApp", "tel", "tel"],
                  ] as const
                ).map(([k, label, type, ac]) => (
                  <div className="campo" key={k}>
                    <label htmlFor={`t-${k}`}>{label}</label>
                    <input
                      id={`t-${k}`}
                      type={type}
                      inputMode={k === "whatsapp" ? "tel" : undefined}
                      autoComplete={ac}
                      value={datos[k]}
                      onChange={(e) => setDatos({ ...datos, [k]: e.target.value })}
                      aria-invalid={errores[k] ? true : undefined}
                      aria-describedby={errores[k] ? `t-${k}-e` : undefined}
                    />
                    {errores[k] ? (
                      <span className="campo__error" id={`t-${k}-e`}>
                        {errores[k]}
                      </span>
                    ) : null}
                  </div>
                ))}
                <button type="submit" className="btn btn--rosa btn--grande">
                  Ver mi propuesta completa por WhatsApp
                </button>
                <p className="test__privado">
                  Usamos tus datos solo para preparar tu propuesta. Lee el <a href="/privacidad">aviso de privacidad</a>.
                </p>
              </form>

              <button type="button" className="test__atras" onClick={empezar}>
                Hacer el test otra vez
              </button>
            </div>
          )}
        </div>
      </div>
      {fase === "resultado" ? <Revision /> : null}
    </section>
  )
}

// Paso opcional al final del test: la revisión de página que ya existía (lo que leen Google y la IA).
function Revision() {
  const [url, setUrl] = useState("")
  const [estado, setEstado] = useState<"listo" | "cargando" | "error">("listo")
  const [scores, setScores] = useState<{ seo: number; ai: number } | null>(null)

  const revisar = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url.trim()) return
    setEstado("cargando")
    setScores(null)
    try {
      const r = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "website", url: url.trim() }),
      })
      const j = await r.json()
      if (!r.ok || !j.scores) throw new Error()
      setScores(j.scores)
      setEstado("listo")
    } catch {
      setEstado("error")
    }
  }

  return (
    <div className="wrap revision">
      <h3>¿Ya tienes página? Revisa lo que ven Google y la IA</h3>
      <form onSubmit={revisar} className="revision__form">
        <label htmlFor="rev-url" className="sr-only">
          Dirección de tu página
        </label>
        <input
          id="rev-url"
          type="url"
          inputMode="url"
          placeholder="tunegocio.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button type="submit" className="btn btn--negro" disabled={estado === "cargando"}>
          {estado === "cargando" ? "Revisando…" : "Revisar mi página"}
        </button>
      </form>
      {estado === "error" ? (
        <p className="revision__msg">No pudimos abrir esa página. Revisa la dirección e inténtalo otra vez.</p>
      ) : null}
      {scores ? (
        <p className="revision__msg">
          Google: <b>{scores.seo} de 100</b>. Inteligencia artificial: <b>{scores.ai} de 100</b>. Pregúntanos por
          WhatsApp qué cambiar primero.
        </p>
      ) : null}
    </div>
  )
}
