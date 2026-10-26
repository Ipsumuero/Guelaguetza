import { wa } from "@/lib/contacto"

export function Offer() {
  return (
    <section className="section on-gold" id="paquete" aria-labelledby="paquete-t">
      <div className="wrap offer">
        <h2 className="offer__line" id="paquete-t" data-reveal>
          Tu página web <span className="offer__price">$2,500</span>
        </h2>

        <div className="offer__foot">
          <p className="offer__includes" data-reveal style={{ ["--i" as any]: 1 }}>
            Paquete Emprendedor Digital, pago único y sin mensualidades: página profesional adaptada al celular, dominio
            y hosting gratis el primer año, alta en Google y en motores de IA, chatbot de atención 24/7 y asesoría de
            estrategia. Lista en 3 a 5 días hábiles.
          </p>
          <div className="offer__act" data-reveal style={{ ["--i" as any]: 2 }}>
            <a
              className="btn btn--ink"
              href={wa("Hola, me interesa el Paquete Emprendedor Digital de $2,500. Quiero más detalles.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              La quiero <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a className="link" href="#preguntas">
              Ver preguntas frecuentes
            </a>
          </div>
          <p className="offer__fine">
            Precio en pesos mexicanos. Precio regular <s>$5,000</s>, oferta por tiempo limitado. A partir del segundo año
            solo pagas la renovación de dominio y hosting a precio regular (aprox. $900 a $1,200 al año). Aplican términos
            y condiciones.
          </p>
        </div>
      </div>
    </section>
  )
}
