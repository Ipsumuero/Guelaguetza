// Preguntas frecuentes como fichas llenas: una abierta a la vez (details con el mismo name).
const FAQS = [
  {
    q: "¿Qué incluye el plan de $500 al mes?",
    a: "Tu página adaptada a celular, dominio a tu nombre por un año, hosting, alta en Google y buscadores de IA, WhatsApp, Google Maps y chatbot. No pagas nada al inicio, y el pago es mensual con cargo automático a tu tarjeta.",
  },
  { q: "¿Hay plazo mínimo?", a: "Sí, el plan Presencia es por 12 meses." },
  {
    q: "¿Ustedes graban los videos?",
    a: "No grabamos. Editamos con las fotos y videos que nos compartes y los convertimos en contenido listo para publicar.",
  },
  {
    q: "¿Qué pasa si un mes no les mando material?",
    a: "Te lo pedimos con tiempo. Si no llega, el anuncio de regalo de ese mes no se acumula.",
  },
  { q: "¿El dominio es mío?", a: "Sí, se registra a tu nombre y el primer año va incluido." },
  { q: "¿Cuánto tarda mi página?", a: "De 3 a 5 días hábiles después de que nos mandas logo, fotos y textos." },
  { q: "¿El test tiene costo?", a: "No. Es gratis y te da tu resultado al momento." },
  { q: "¿Atienden fuera de León?", a: "Sí, tenemos cobertura nacional, sujeta a evaluación de la zona." },
  { q: "¿Qué pasa si no pago un mes?", a: "Tu página se pone en pausa hasta que se regularice el pago." },
  {
    q: "¿Los cambios a mi página tienen costo?",
    a: "En los planes Redes y Video el mantenimiento va incluido; las mejoras o cambios se cotizan aparte.",
  },
]

export function Preguntas() {
  return (
    <section className="preguntas" id="preguntas" aria-labelledby="preguntas-t">
      <div className="wrap preguntas__grid">
        <h2 id="preguntas-t" data-reveal>
          Preguntas frecuentes
        </h2>
        <div className="fichas">
          {FAQS.map((f, i) => (
            <details className="ficha" name="faq" key={f.q} data-reveal style={{ ["--i" as string]: Math.min(i, 4) }}>
              <summary>
                <span>{f.q}</span>
                <i aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
