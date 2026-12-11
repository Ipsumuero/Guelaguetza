import Image from "next/image"
import { wa } from "@/lib/contacto"

// Dar y recibir: el significado del nombre, en un panel oscuro con la foto recortada en forma de flor.
export function Nosotros() {
  return (
    <section className="nosotros" id="nosotros" aria-labelledby="nosotros-t">
      <div className="panel" data-ink="claro">
        <div className="panel__izq">
          <h2 id="nosotros-t" data-reveal>
            Dar y recibir
          </h2>
          <figure className="panel__flor" data-reveal="foto">
            <Image
              src="/assets/archivo/equipo-promotores-2015.jpg"
              alt="Equipo de promotores y staff de Guelaguetza posando en el pasto, 2015"
              width={2400}
              height={1350}
              sizes="(max-width: 760px) 86vw, 38vw"
              loading="lazy"
            />
          </figure>
        </div>
        <div className="panel__der">
          <div data-reveal style={{ ["--i" as string]: 1 }}>
            <h3>Qué significa Guelaguetza</h3>
            <p>
              Viene del zapoteco guendalezaa: ofrenda, cooperación. En Oaxaca nombra la costumbre de dar algo de valor
              sabiendo que la comunidad lo devuelve.
            </p>
          </div>
          <div data-reveal style={{ ["--i" as string]: 2 }}>
            <h3>Cómo lo aplicamos</h3>
            <p>
              Tu marca ofrece algo que la gente necesita y el mercado te lo regresa en ventas. Por eso cuidamos tres
              cosas: estrategia, diseño y resultados.
            </p>
          </div>
          <a
            className="btn btn--rosa"
            href={wa("Hola, quiero platicar con Guelaguetza sobre mi marca.")}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
            style={{ ["--i" as string]: 3 }}
          >
            Platiquemos de tu marca
          </a>
        </div>
      </div>
    </section>
  )
}
