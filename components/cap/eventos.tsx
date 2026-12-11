import Image from "next/image"
import { wa } from "@/lib/contacto"

// Eventos y promociones archivados como carpetas: al bajar, cada carpeta se apila sobre la anterior.
const CARPETAS = [
  {
    nombre: "Eventos",
    tipo: "Ferias, funciones y lanzamientos",
    texto:
      "Experiencias de marca con personal altamente calificado: planeamos el evento, ponemos al equipo y nos hacemos cargo de la operación. Desde un circuito canino frente al Templo Expiatorio hasta una función de box en Celaya.",
    src: "/assets/archivo/circuito-canino-expiatorio-2016.jpg",
    w: 2400,
    h: 1187,
    alt: "Circuito canino montado en la plaza frente al Templo Expiatorio de León, con gente y perros recorriéndolo",
    cap: "Circuito canino frente al Templo Expiatorio, León, 2016.",
    color: "var(--tinta)",
    tab: "var(--naranja)",
    tabInk: "var(--negro)",
  },
  {
    nombre: "Promociones",
    tipo: "Promotoría y degustación",
    texto:
      "Campañas para ganar participación en el mercado: promotores, edecanes, módulos en tienda, volanteo y degustaciones, con toda la gestión operativa y laboral a nuestro cargo.",
    src: "/assets/archivo/box-celaya.jpg",
    w: 1024,
    h: 768,
    alt: "Dos boxeadores, el réferi y dos edecanes con bata roja sobre el ring",
    cap: "Función de box en Celaya.",
    color: "var(--naranja)",
    tab: "var(--tinta)",
    tabInk: "var(--papel)",
  },
  {
    nombre: "Publicidad en calle",
    tipo: "Vallas móviles y zanqueros",
    texto:
      "Medios que caminan y ruedan por la ciudad: vallas móviles, zanqueros y lonas en los cruceros donde pasa tu cliente. Con la firma de Guelaguetza al pie.",
    src: "/assets/obra/valla-feria-guau-cuadrada.jpg",
    w: 1200,
    h: 1200,
    alt: "Valla móvil de la Feria Guau vista de frente en una calle de León",
    cap: "Valla móvil para la Feria Guau, León.",
    color: "var(--cielo-2)",
    tab: "var(--arena)",
    tabInk: "var(--negro)",
  },
  {
    nombre: "Montajes",
    tipo: "Toldos, mobiliario y proyecciones",
    texto:
      "Toldos árabes, mobiliario vestido para banquete y proyecciones de luz sobre fachadas. Nos encargamos de que el lugar se vea a la altura de tu marca.",
    src: "/assets/archivo/toldo-arabe.jpg",
    w: 1400,
    h: 1043,
    alt: "Interior de un toldo árabe blanco con mesas y sillas vestidas para un banquete",
    cap: "Montaje de toldo árabe para un evento.",
    color: "var(--arena)",
    tab: "var(--cielo-2)",
    tabInk: "var(--negro)",
  },
]

export function Eventos() {
  return (
    <section className="eventos" id="eventos" aria-labelledby="eventos-t">
      <div className="wrap eventos__cabeza">
        <h2 id="eventos-t" data-reveal>
          Eventos y promociones
        </h2>
        <p data-reveal style={{ ["--i" as string]: 1 }}>
          Para empresas e instituciones que buscan más participación en el mercado, en León y en todo el país.
        </p>
      </div>
      <div className="carpetas">
        {CARPETAS.map((c, i) => (
          <article
            className="carpeta"
            key={c.nombre}
            style={{ background: c.color, ["--n" as string]: i, ["--color" as string]: c.color }}
          >
            <div className="carpeta__ceja" style={{ background: c.tab, color: c.tabInk }}>
              <h3>{c.nombre}</h3>
            </div>
            <p className="carpeta__tipo">{c.tipo}</p>
            <div className="wrap carpeta__dentro">
              <figure className="carpeta__foto">
                <Image src={c.src} alt={c.alt} width={c.w} height={c.h} sizes="(max-width: 760px) 100vw, 55vw" loading="lazy" />
                <figcaption>{c.cap}</figcaption>
              </figure>
              <div className="carpeta__texto">
                <p>{c.texto}</p>
                <a
                  className="link"
                  href={wa(`Hola, quiero cotizar ${c.nombre.toLowerCase()} para mi marca.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Cotiza tu evento por WhatsApp
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
