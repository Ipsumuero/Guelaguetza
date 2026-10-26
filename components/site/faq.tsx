import { wa } from "@/lib/contacto"

const FAQS = [
  {
    q: "¿Qué incluye el paquete de $2,500?",
    a: "Todo lo necesario para empezar: diseño de página web profesional (one page o landing page), hosting y dominio gratis por un año, integración con Google Maps, botones de WhatsApp y la configuración básica de SEO para aparecer en Google.",
  },
  {
    q: "¿El dominio y el hosting son míos?",
    a: "Sí. El dominio (por ejemplo, tuempresa.com) se registra a tu nombre. Te damos el primer año gratis y a partir del segundo solo pagas la renovación anual estándar, de aproximadamente $900 a $1,200 según el proveedor.",
  },
  {
    q: "¿Tengo que pagar mensualidades?",
    a: "No. Los $2,500 son un pago único por el diseño y el desarrollo. No hay mensualidades forzosas; solo considera la renovación anual de tu hosting y tu dominio.",
  },
  {
    q: "¿Cuánto tardan en entregar mi página?",
    a: "En cuanto nos mandas tu información (logo, fotos y textos), la entregamos en un promedio de 3 a 5 días hábiles.",
  },
  {
    q: "¿Cómo funciona la auditoría con IA?",
    a: "Nuestra herramienta revisa tu huella digital actual. Después optimizamos tu nueva página con datos estructurados, que ayudan a que ChatGPT o Gemini entiendan qué haces y te recomienden cuando alguien pregunta por tus servicios.",
  },
]

export function Faq() {
  return (
    <section className="section on-surface" id="preguntas" aria-labelledby="preguntas-t">
      <div className="wrap">
        <div className="faq__row">
          <h2 className="faq__q faq__head" id="preguntas-t" data-reveal>
            Preguntas frecuentes
          </h2>
        </div>
        {FAQS.map((f) => (
          <div className="faq__row" key={f.q}>
            <h3 className="faq__q">{f.q}</h3>
            <p className="faq__a">{f.a}</p>
          </div>
        ))}
        <div className="faq__row">
          <h3 className="faq__q">¿Tienes otra duda?</h3>
          <p className="faq__a">
            <a className="link" href={wa("Hola, tengo una duda sobre el paquete web.")} target="_blank" rel="noopener noreferrer">
              Escríbenos por WhatsApp
            </a>{" "}
            y te contestamos lo antes posible.
          </p>
        </div>
      </div>
    </section>
  )
}
