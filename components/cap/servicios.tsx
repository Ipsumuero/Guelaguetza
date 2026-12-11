import { wa } from "@/lib/contacto"

// Servicios como un cartel: palabras enormes a la izquierda, el dato chico a la derecha.
const LINEAS = [
  { nombre: "Páginas web", dato: "Desde $500 al mes", href: "#planes" },
  { nombre: "Redes", dato: "25 diseños al mes", href: "#planes" },
  { nombre: "Video", dato: "15 videos al mes", href: "#planes" },
  { nombre: "Google e IA", dato: "Incluido en cada página", href: "#planes" },
  { nombre: "Eventos", dato: "Todo México", href: "#eventos" },
  { nombre: "Videojuegos", dato: "Cotización a la medida", href: "wa:Hola, quiero cotizar un videojuego para una activación de marca." },
  { nombre: "Apps", dato: "Cotización a la medida", href: "wa:Hola, quiero cotizar una app o herramienta web a la medida." },
]

export function Servicios() {
  return (
    <section className="servicios" id="servicios" aria-labelledby="servicios-t">
      <div className="wrap">
        <h2 className="servicios__titulo" id="servicios-t" data-reveal>
          Lo que hacemos
        </h2>
        <ul className="cartel">
          {LINEAS.map((l, i) => {
            const externo = l.href.startsWith("wa:")
            return (
              <li key={l.nombre} data-reveal style={{ ["--i" as string]: i }}>
                <a
                  href={externo ? wa(l.href.slice(3)) : l.href}
                  target={externo ? "_blank" : undefined}
                  rel={externo ? "noopener noreferrer" : undefined}
                >
                  <span className="cartel__nombre">{l.nombre}</span>
                  <span className="cartel__dato">{l.dato}</span>
                </a>
              </li>
            )
          })}
        </ul>
        <p className="servicios__nota" data-reveal>
          ¿Buscas algo distinto? Hacemos videojuegos con tu marca para ferias, eventos o redes, y apps y herramientas web
          a la medida para tu negocio o tus clientes. Cotización a la medida: cuéntanos tu idea por WhatsApp.
        </p>
      </div>
    </section>
  )
}
