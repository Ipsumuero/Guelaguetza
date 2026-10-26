import { CIUDAD, EMAIL, TELEFONOS, WHATSAPP_VISIBLE, wa } from "@/lib/contacto"

export function Contact() {
  return (
    <section className="on-field contact" id="contacto" aria-labelledby="contacto-t">
      <h2 className="contact__ask" id="contacto-t" data-reveal>
        Cuéntanos qué necesita tu marca. Te contestamos por WhatsApp.
      </h2>

      <a
        className="contact__num"
        href={wa("Hola, vi su página y quiero platicar sobre mi marca.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Escribir por WhatsApp al ${WHATSAPP_VISIBLE}`}
        data-reveal
        style={{ ["--i" as any]: 1 }}
      >
        <span className="contact__num-label">WhatsApp directo</span>
        {WHATSAPP_VISIBLE}
      </a>

      <div className="contact__foot">
        <div>
          <b>Teléfonos</b>
          {TELEFONOS.map((t) => (
            <span key={t}>
              <a href={`tel:+52${t.replace(/\D/g, "")}`}>{t}</a>
              <br />
            </span>
          ))}
        </div>
        <div>
          <b>Correo</b>
          <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Contacto desde la página")}`}>{EMAIL}</a>
        </div>
        <div>
          <b>Desde {CIUDAD}</b>
          Cobertura en todo México.
        </div>
      </div>
      <span />
    </section>
  )
}
