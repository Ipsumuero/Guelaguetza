import Link from "next/link"
import { EMAIL, FUNDADA, LINKS, WHATSAPP_VISIBLE, wa } from "@/lib/contacto"

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="on-field footer" aria-label="Pie de página">
      <div className="footer__cols">
        <div>
          <b>Grupo Guelaguetza</b>
          Mercadotecnia, eventos, promociones y publicidad. León, Guanajuato, desde {FUNDADA}.
        </div>
        <div>
          <b>Secciones</b>
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <b>Escríbenos</b>
          <a href={wa("Hola, vi su página y me gustaría más información.")} target="_blank" rel="noopener noreferrer">
            WhatsApp {WHATSAPP_VISIBLE}
          </a>
          <br />
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
        <div>
          <b>Legal</b>
          <ul>
            <li>
              <Link href="/privacidad">Aviso de privacidad</Link>
            </li>
            <li>
              <Link href="/terminos">Términos y condiciones</Link>
            </li>
          </ul>
        </div>
      </div>
      <span />

      {/* El nombre vuelve a todo lo ancho, ajustado al margen con un viewBox */}
      <svg className="footer__mark" viewBox="0 0 1000 176" role="img" aria-label="Guelaguetza">
        <text x="-6" y="150" fontSize="212" textLength="1008" lengthAdjust="spacingAndGlyphs" fill="currentColor">
          Guelaguetza
        </text>
      </svg>

      <div className="footer__legal">
        <span>© {year} Grupo Guelaguetza. Todos los derechos reservados.</span>
        <span>León, Guanajuato, México</span>
      </div>
    </footer>
  )
}
