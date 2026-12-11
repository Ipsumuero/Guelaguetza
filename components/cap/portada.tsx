import Image from "next/image"
import { LINKS, wa } from "@/lib/contacto"

// Portada: la valla móvil de la Feria Guau, a lo grande, y al lado la columna de colores
// que es a la vez el menú y un adelanto de la página: cada color es el de su capítulo.
export function Portada() {
  return (
    <header className="portada" id="inicio">
      <a className="skip" href="#contenido">Saltar al contenido</a>

      <div className="portada__vista">
        <Image
          className="portada__foto"
          src="/assets/obra/valla-feria-guau-3x2.jpg"
          alt="Valla móvil de Guelaguetza anunciando la Feria Guau, estacionada en una calle de León"
          fill
          priority
          sizes="(max-width: 760px) 100vw, 84vw"
        />
        <a className="portada__marca" href="#inicio" aria-label="Grupo Guelaguetza, inicio">
          <Image src="/logo-claro.png" alt="" width={1024} height={400} priority />
        </a>

        <div className="portada__texto">
          <h1 className="portada__titulo">
            Calle y pantalla <span className="nowrap">desde 1992</span>
          </h1>
          <p className="portada__lede">
            Tú atiendes tu negocio. Nosotros nos encargamos de que te encuentren: mercadotecnia, eventos y promociones
            en León, y hoy también en Google y en la inteligencia artificial.
          </p>
          <div className="portada__acciones">
            <a className="btn btn--rosa" href="#test">
              Haz el test gratis
            </a>
            <a
              className="btn btn--claro"
              href={wa("Hola, vi su página y me gustaría más información.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      </div>

      <nav className="portada__menu" aria-label="Principal">
        <ul>
          {LINKS.map((l) => (
            <li key={l.href} style={{ background: l.color, color: l.ink }}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
