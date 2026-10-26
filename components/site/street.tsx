import Image from "next/image"
import { wa } from "@/lib/contacto"

// Filas: tipo · qué es · valor. Todo sale de lo que la agencia ya dice de sí misma.
const ROWS: { k: string; d: string; v: string; gap?: boolean }[] = [
  { k: "Eventos", d: "Experiencias de marca con personal altamente calificado.", v: "Todo México" },
  { k: "Promociones", d: "Campañas para ganar participación en el mercado.", v: "Todo México" },
  { k: "Publicidad", d: "Medios en la calle, como nuestras vallas móviles.", v: "En la calle" },
  { k: "Operación", d: "Nos encargamos de toda la gestión operativa y laboral.", v: "Incluida", gap: true },
  { k: "Posicionamiento", d: "Tu marca como referencia de su sector, la primera que viene a la mente.", v: "Top of mind" },
  { k: "Ventas", d: "Estrategias de conversión probadas para incrementar tus ingresos.", v: "Más ingresos" },
]

export function Street() {
  return (
    <section className="section" id="eventos" aria-labelledby="eventos-t">
      <div className="wrap grid12">
        <h2 className="h-section street__title" id="eventos-t" data-reveal>
          Eventos y promociones
        </h2>
        <p className="lead street__intro" data-reveal style={{ ["--i" as any]: 1 }}>
          En la calle sabemos hacer que te vean. Para empresas e instituciones que buscan más participación en el
          mercado: planeamos el evento o la promoción, ponemos al equipo y nos hacemos cargo de la operación, en León y
          en todo el país.
        </p>

        <div className="street__body">
          <figure className="street__photo" data-reveal>
            <div className="frame">
              <Image
                src="/assets/obra/valla-feria-guau-firma.jpg"
                alt="Detalle de una valla móvil anunciando la Feria Guau, con la firma de Guelaguetza al pie"
                width={960}
                height={1200}
                sizes="(max-width: 720px) 72vw, 30vw"
              />
            </div>
            <figcaption>Valla móvil para la Feria Guau, en León. Al pie del anuncio, nuestra firma.</figcaption>
          </figure>

          <p className="street__word">Servicios</p>
            <table className="street__table" data-reveal style={{ ["--i" as any]: 1 }}>
              <caption className="sr-only">Servicios de eventos y promociones</caption>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.k} className={r.gap ? "gap" : undefined}>
                    <th scope="row">{r.k}</th>
                    <td className="d">{r.d}</td>
                    <td className="v">{r.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="street__cta" data-reveal style={{ ["--i" as any]: 2 }}>
              <a
                className="link"
                href={wa("Hola, quiero cotizar un evento o una promoción para mi marca.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Cotiza tu evento o promoción por WhatsApp →
              </a>
            </p>
        </div>
      </div>
    </section>
  )
}
