import { CIUDAD, EMAIL, TELEFONOS, WHATSAPP_VISIBLE, wa } from "@/lib/contacto"

// Cierre y contacto: el dato en renglones grandes, como letras de manta.
export function Contacto() {
  return (
    <section className="contacto" id="contacto" aria-labelledby="contacto-t" data-ink="claro">
      <div className="wrap contacto__cabeza">
        <div>
          <h2 id="contacto-t" data-reveal>
            Deja que te encuentren
          </h2>
          <p data-reveal style={{ ["--i" as string]: 1 }}>
            Tu negocio ya hace lo difícil. Haz el test o escríbenos, y te contestamos por WhatsApp.
          </p>
        </div>
        <div className="contacto__acciones" data-reveal style={{ ["--i" as string]: 1 }}>
          <a className="btn btn--claro" href="#test">
            Haz el test gratis
          </a>
        </div>
      </div>

      <ul className="renglones">
        <li>
          <a href={wa("Hola, vi su página y quiero platicar sobre mi marca.")} target="_blank" rel="noopener noreferrer">
            WhatsApp {WHATSAPP_VISIBLE}
          </a>
        </li>
        <li>
          <a href={`tel:+52${TELEFONOS[0].replace(/\D/g, "")}`}>Tel. {TELEFONOS[0]}</a>
        </li>
        <li>
          <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Contacto desde la página")}`}>{EMAIL}</a>
        </li>
        <li>
          <span>{CIUDAD}</span>
        </li>
        <li className="renglones__hola">
          <a href={wa("Hola, vi su página y me gustaría más información.")} target="_blank" rel="noopener noreferrer">
            <span>Hola</span>
            <span className="redondo" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path d="M5 12h13M12 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="3" />
              </svg>
            </span>
            <span className="sr-only">: escríbenos por WhatsApp</span>
          </a>
        </li>
      </ul>
    </section>
  )
}
