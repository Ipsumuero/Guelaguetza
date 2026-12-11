import Image from "next/image"
import { FUNDADA } from "@/lib/contacto"

// Calle y pantalla: un mosaico de piezas distintas (título, foto, cifra, lista, frases), como una pared de carteles.
export function Calle() {
  return (
    <section className="calle" id="calle-y-pantalla" aria-labelledby="calle-t">
      <div className="wrap mosaico">
        <div className="tile tile--titulo" data-reveal>
          <h2 id="calle-t">Calle y pantalla: lo que una app no hace por ti</h2>
        </div>

        <figure className="tile tile--foto" data-reveal="foto">
          <Image
            src="/assets/archivo/zanqueros-paseo-del-moral-2013.jpg"
            alt="Dos zanqueros sostienen una lona promocional en un crucero de avenida, junto a los autos"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
            loading="lazy"
          />
          <figcaption>Zanqueros en Paseo del Moral, León, 2013.</figcaption>
        </figure>

        <div className="tile tile--frase tile--naranja" data-reveal style={{ ["--i" as string]: 1 }}>
          <p>Hoy cualquiera puede generar un diseño en segundos. Lo difícil es saber qué decir, a quién y cuándo.</p>
        </div>

        <div className="tile tile--cifra" data-reveal style={{ ["--i" as string]: 2 }}>
          <p className="cifra">{new Date().getFullYear() - FUNDADA}</p>
          <p>años en la calle, desde {FUNDADA}.</p>
        </div>

        <div className="tile tile--lista" data-reveal style={{ ["--i" as string]: 1 }}>
          <ul>
            <li>
              <b>Criterio:</b> elegimos qué publicar y qué no, pensando en tus ventas.
            </li>
            <li>
              <b>Constancia:</b> tu marca aparece cada mes sin que tengas que acordarte.
            </li>
            <li>
              <b>Conocemos León:</b> sabemos cómo compra la gente de aquí.
            </li>
            <li>
              <b>Calle y pantalla:</b> si hace falta, te llevamos promotores, flyers o degustaciones, no solo
              publicaciones.
            </li>
            <li>
              <b>Resultados primero:</b> medimos contactos y ventas, no cuántos diseños entregamos.
            </li>
          </ul>
        </div>

        <figure className="tile tile--foto2" data-reveal="foto" style={{ ["--i" as string]: 2 }}>
          <Image
            src="/assets/obra/valla-feria-guau-firma.jpg"
            alt="Detalle de una valla móvil anunciando la Feria Guau, con la firma de Guelaguetza al pie"
            fill
            sizes="(max-width: 760px) 50vw, 25vw"
            loading="lazy"
          />
        </figure>

        <div className="tile tile--frase tile--cielo" data-reveal style={{ ["--i" as string]: 3 }}>
          <p>Sostenerlo mes con mes es lo que hacemos.</p>
        </div>
      </div>
    </section>
  )
}
