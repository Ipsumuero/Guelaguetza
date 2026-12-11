import Link from "next/link"
import { EMAIL, FUNDADA, LINKS, wa } from "@/lib/contacto"

// El pie como las dos últimas filas de un tablero de carteles.
export function Pie() {
  const year = new Date().getFullYear()
  return (
    <footer className="pie" aria-label="Pie de página">
      <div className="pie__tablero">
        <div className="pt pt--frase">
          <p>Mercadotecnia, eventos, promociones y publicidad. León, Guanajuato, desde {FUNDADA}.</p>
          <small>
            © {year} Grupo Guelaguetza. <Link href="/privacidad">Aviso de privacidad</Link> ·{" "}
            <Link href="/terminos">Términos y condiciones</Link>
          </small>
        </div>
        <nav className="pt pt--nav" aria-label="Secciones">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            <li>
              <a href="#preguntas">Preguntas</a>
            </li>
          </ul>
        </nav>
        <div className="pt pt--ciudad">
          <p>León, Guanajuato</p>
          <p>Cobertura en todo México</p>
        </div>
        <div className="pt pt--correo">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
        <div className="pt pt--marca">
          <svg viewBox="0 0 1000 170" role="img" aria-label="Guelaguetza">
            <text x="0" y="135" fontSize="200" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="currentColor">
              Guelaguetza
            </text>
          </svg>
        </div>
        <a className="pt pt--invita" href={wa("Hola, vi su página y quiero platicar sobre mi marca.")} target="_blank" rel="noopener noreferrer">
          <span>Platiquemos por WhatsApp</span>
          <svg viewBox="0 0 48 48" width="56" height="56" aria-hidden="true">
            <path d="M8 40L40 8M16 8h24v24" fill="none" stroke="currentColor" strokeWidth="4" />
          </svg>
        </a>
      </div>
    </footer>
  )
}
