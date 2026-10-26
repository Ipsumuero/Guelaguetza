import Image from "next/image"
import { LINKS, wa } from "@/lib/contacto"

const FOTO_ALT = "Valla móvil de Guelaguetza anunciando la Feria Guau en una calle de León"

export function Hero() {
  return (
    <header className="hero" id="inicio">
      <a className="skip" href="#contenido">Saltar al contenido</a>

      <nav className="nav" aria-label="Principal">
        <a className="nav__brand" href="#inicio" aria-label="Guelaguetza, inicio">
          <Image src="/logo-claro.png" alt="" width={1024} height={400} priority />
        </a>
        <ul className="nav__links">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <details className="nav__menu">
          <summary>Menú</summary>
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </details>
      </nav>

      {/* El nombre como monumento: como en el logo, la G del centro es otra cosa.
          Aquí es una foto del trabajo de la agencia en la calle. La letra sigue en el
          texto (oculta a la vista), así Google y los lectores de pantalla leen "Guelaguetza". */}
      <h1 className="hero__name">
        <span className="hero__l1">
          <span className="hero__word">Guela</span>
          <span className="hero__letter">
            <span className="sr-only">g</span>
            <Image
              src="/assets/obra/valla-feria-guau-cuadrada.jpg"
              alt=""
              aria-hidden="true"
              width={1200}
              height={1200}
              sizes="(max-width: 720px) 20vw, 14vw"
              priority
            />
          </span>
        </span>
        <span className="hero__word">uetza</span>
      </h1>

      <div className="hero__foot">
        <p className="hero__lede">
          <strong>Mercadotecnia, eventos y promociones en León.</strong> Desde 1992 poniendo marcas frente a la gente;
          ahora también en Google y en la inteligencia artificial.
        </p>
        <div className="hero__actions">
          <a className="link" href={wa("Hola, vi su página y me gustaría más información.")} target="_blank" rel="noopener noreferrer">
            Escríbenos por WhatsApp
          </a>
          <a className="btn" href="#auditoria">
            Audita tu negocio gratis <span className="arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <p className="sr-only">En la portada: {FOTO_ALT}.</p>
    </header>
  )
}
