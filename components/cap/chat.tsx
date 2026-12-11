"use client"

import { useEffect, useRef, useState } from "react"
import { ANUNCIO, PLANES } from "@/lib/oferta"
import { wa } from "@/lib/contacto"

// Chat de la página: contesta lo básico a cualquier hora con la información de los planes
// y pasa al cliente a WhatsApp con un mensaje ya escrito. No usa ningún servicio de pago:
// las respuestas están aquí mismo y se eligen por tema o por palabras clave.

type Tema = {
  id: string
  boton: string
  claves: string[]
  respuesta: string
  wa?: string
  ir?: { href: string; label: string }
}

const [presencia, redes, video, integral] = PLANES

const TEMAS: Tema[] = [
  {
    id: "pagina",
    boton: "Quiero una página web",
    claves: ["pagina", "página", "web", "sitio", "dominio", "hosting", "google", "seo", "maps"],
    respuesta: `Con el plan ${presencia.nombre} tienes tu página por ${presencia.precio} al mes, sin costo de entrada: ${presencia.incluye.join(", ").toLowerCase()}. ${presencia.letra} La entregamos de 3 a 5 días hábiles después de recibir tu material.`,
    wa: presencia.mensaje,
  },
  {
    id: "redes",
    boton: "Redes sociales",
    claves: ["redes", "facebook", "instagram", "tiktok", "diseño", "diseños", "publicaciones", "post"],
    respuesta: `El plan ${redes.nombre} cuesta ${redes.precio} al mes e incluye 25 diseños para redes y tu página informativa con mantenimiento. Si contratas 6 meses por adelantado ($21,000), cada mes te regalamos un video anuncio de hasta 1 minuto.`,
    wa: redes.mensaje,
  },
  {
    id: "video",
    boton: "Videos y anuncios",
    claves: ["video", "videos", "anuncio", "reel", "reels", "grabar", "graban", "edición"],
    respuesta: `El plan ${video.nombre} cuesta ${video.precio} al mes: 15 videos cortos y un anuncio de hasta 1 minuto, más tu página informativa. Si solo necesitas un anuncio, cuesta ${ANUNCIO.precio} en un solo pago. Editamos con tu material; no grabamos.`,
    wa: video.mensaje,
  },
  {
    id: "eventos",
    boton: "Eventos y promociones",
    claves: ["evento", "eventos", "promocion", "promoción", "promotor", "promotores", "edecan", "edecanes", "degustacion", "degustación", "volanteo", "flyers", "valla", "activación"],
    respuesta:
      "Planeamos el evento o la promoción, ponemos al equipo (promotores, edecanes, degustación, volanteo, vallas móviles) y nos hacemos cargo de la operación, en León y en todo el país. Cada evento se cotiza a la medida.",
    wa: "Hola, quiero cotizar un evento o una promoción para mi marca.",
  },
  {
    id: "precios",
    boton: "Ver todos los precios",
    claves: ["precio", "precios", "costo", "cuesta", "cuánto", "cuanto", "plan", "planes", "paquete", "integral"],
    respuesta: `${presencia.nombre}: ${presencia.precio} al mes. ${redes.nombre}: ${redes.precio} al mes. ${video.nombre}: ${video.precio} al mes. Anuncio en video: ${ANUNCIO.precio}, pago único. ${integral.nombre}: precio a convenir, según la ciudad de la activación en calle.`,
    ir: { href: "#planes", label: "Ver los planes" },
    wa: "Hola, quiero saber qué plan me conviene.",
  },
  {
    id: "test",
    boton: "Hacer el test gratis",
    claves: ["test", "diagnóstico", "diagnostico", "auditoría", "auditoria", "gratis"],
    respuesta:
      "Son 10 preguntas en 3 minutos. Al terminar ves tu calificación y tres recomendaciones para tu negocio, sin costo.",
    ir: { href: "#test", label: "Empezar el test" },
  },
  {
    id: "persona",
    boton: "Hablar con una persona",
    claves: ["persona", "humano", "asesor", "llamar", "teléfono", "telefono", "whatsapp", "contacto"],
    respuesta: "Claro. Te paso a WhatsApp con el equipo para que te atiendan directo.",
    wa: "Hola, vi su página y quiero hablar con alguien del equipo.",
  },
]

type Msg = { de: "bot" | "tu"; texto: string; tema?: Tema; pregunta?: string }

const SALUDO = "Hola, soy el asistente de Guelaguetza. ¿Qué necesita tu negocio?"

function buscar(texto: string): Tema | undefined {
  const t = texto.toLowerCase()
  let mejor: Tema | undefined
  let n = 0
  for (const tema of TEMAS) {
    const c = tema.claves.filter((k) => t.includes(k)).length
    if (c > n) {
      n = c
      mejor = tema
    }
  }
  return mejor
}

export function Chat() {
  const [abierto, setAbierto] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([{ de: "bot", texto: SALUDO }])
  const [texto, setTexto] = useState("")
  const [visible, setVisible] = useState(false)
  const finRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // El botón aparece al pasar la portada, donde ya están las acciones principales.
  useEffect(() => {
    const f = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    f()
    window.addEventListener("scroll", f, { passive: true })
    return () => window.removeEventListener("scroll", f)
  }, [])

  useEffect(() => {
    finRef.current?.scrollIntoView({ block: "end" })
  }, [msgs, abierto])

  useEffect(() => {
    if (abierto) inputRef.current?.focus({ preventScroll: true })
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false)
    window.addEventListener("keydown", esc)
    return () => window.removeEventListener("keydown", esc)
  }, [abierto])

  const responder = (pregunta: string, tema?: Tema) => {
    const t = tema ?? buscar(pregunta)
    const bot: Msg = t
      ? { de: "bot", texto: t.respuesta, tema: t }
      : {
          de: "bot",
          texto: "Esa pregunta te la contesta mejor alguien del equipo. Te la paso por WhatsApp tal cual la escribiste.",
          pregunta,
        }
    setMsgs((m) => [...m, { de: "tu", texto: pregunta }, bot])
  }

  const enviar = (e: React.FormEvent) => {
    e.preventDefault()
    const q = texto.trim()
    if (!q) return
    setTexto("")
    responder(q)
  }

  return (
    <>
      <button
        type="button"
        className={`chat-boton${visible || abierto ? " is-visible" : ""}`}
        aria-expanded={abierto}
        aria-controls="chat-panel"
        onClick={() => setAbierto((a) => !a)}
      >
        {abierto ? "Cerrar" : "¿Dudas? Pregúntanos"}
      </button>

      <div className="chat" id="chat-panel" role="dialog" aria-label="Chat de Guelaguetza" hidden={!abierto}>
        <div className="chat__cabeza">
          <p>Asistente de Guelaguetza</p>
          <p className="chat__sub">Contesta al momento, las 24 horas</p>
        </div>
        <div className="chat__msgs" aria-live="polite">
          {msgs.map((m, i) => (
            <div className={`msg msg--${m.de}`} key={i}>
              <p>{m.texto}</p>
              {m.de === "bot" && (m.tema?.wa || m.pregunta || m.tema?.ir) ? (
                <div className="msg__acciones">
                  {m.tema?.ir ? (
                    <a href={m.tema.ir.href} onClick={() => setAbierto(false)}>
                      {m.tema.ir.label}
                    </a>
                  ) : null}
                  {m.tema?.wa || m.pregunta ? (
                    <a
                      className="msg__wa"
                      href={wa(m.pregunta ? `Hola, tengo una pregunta: ${m.pregunta}` : (m.tema?.wa as string))}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Seguir por WhatsApp
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          ))}
          <div className="chat__temas">
            {TEMAS.map((t) => (
              <button type="button" key={t.id} onClick={() => responder(t.boton, t)}>
                {t.boton}
              </button>
            ))}
          </div>
          <div ref={finRef} />
        </div>
        <form className="chat__form" onSubmit={enviar}>
          <label htmlFor="chat-input" className="sr-only">
            Escribe tu pregunta
          </label>
          <input
            ref={inputRef}
            id="chat-input"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Escribe tu pregunta"
            autoComplete="off"
          />
          <button type="submit">Enviar</button>
        </form>
      </div>
    </>
  )
}
