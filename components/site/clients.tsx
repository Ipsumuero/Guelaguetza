"use client"

import { useState } from "react"
import Image from "next/image"

// Logotipos recortados a su contenido (public/clientes); "f" iguala su peso visual.
const CLIENTS = [
  { name: "Sony", logo: "/clientes/sony.png", w: 600, h: 141, f: 0.48 },
  { name: "LG", logo: "/clientes/lg.png", w: 600, h: 284, f: 0.69 },
  { name: "Pepsico", logo: "/clientes/pepsico.png", w: 600, h: 172, f: 0.54 },
  { name: "P&G", logo: "/clientes/pg.png", w: 600, h: 261, f: 0.66 },
  { name: "Telcel", logo: "/clientes/telcel.png", w: 600, h: 132, f: 0.47 },
  { name: "Ferrero", logo: "/clientes/ferrero.png", w: 600, h: 83, f: 0.4 },
  { name: "Bayer", logo: "/clientes/bayer.png", w: 225, h: 225, f: 0.95 },
  { name: "Herdez", logo: "/clientes/herdez.png", w: 173, h: 173, f: 0.95 },
  { name: "Halls", logo: "/clientes/halls.png", w: 398, h: 183, f: 0.68 },
  { name: "Henkel", logo: "/clientes/henkel.png", w: 530, h: 300, f: 0.75 },
  { name: "Chupa Chups", logo: "/clientes/chupa-chups.png", w: 304, h: 300, f: 0.95 },
  { name: "Smart Fit", logo: "/clientes/smart-fit.png", w: 252, h: 300, f: 0.95 },
  { name: "Femsa", logo: "/clientes/femsa.png", w: 500, h: 139, f: 0.53 },
  { name: "Philip Morris", logo: "/clientes/philip-morris.png", w: 600, h: 104, f: 0.45 },
  { name: "Promoda", logo: "/clientes/promoda.png", w: 300, h: 300, f: 0.95 },
  { name: "Svetia", logo: "/clientes/svetia.png", w: 318, h: 116, f: 0.6 },
  { name: "Clip", logo: "/clientes/clip.png", w: 299, h: 300, f: 0.9 },
  { name: "Molino La Fama", logo: "/clientes/molino-la-fama.png", w: 181, h: 146, f: 0.9 },
  { name: "Lyncott", logo: "/clientes/lyncott.png", w: 500, h: 206, f: 0.64 },
]

export function Clients() {
  const [on, setOn] = useState<string | null>(null)
  const last = CLIENTS.length - 1

  return (
    <section className="section on-field" id="clientes" aria-labelledby="clientes-t">
      <div className="wrap grid12">
        <div className="clients__names" data-reveal>
          <h2 id="clientes-t">Han confiado en nosotros:</h2>{" "}
          {CLIENTS.map((c, i) => (
            <span key={c.name}>
              <span className="nm" data-on={on === c.name} onMouseEnter={() => setOn(c.name)} onMouseLeave={() => setOn(null)}>
                {c.name}
              </span>
              {i < last - 1 ? ", " : i === last - 1 ? " y " : "."}
            </span>
          ))}
        </div>

        <ul className="logos" aria-label="Logotipos de clientes">
          {CLIENTS.map((c, i) => (
            <li
              key={c.name}
              data-on={on === c.name}
              data-reveal
              style={{ ["--i" as any]: i % 6 }}
              onMouseEnter={() => setOn(c.name)}
              onMouseLeave={() => setOn(null)}
            >
              <Image src={c.logo} alt={c.name} width={c.w} height={c.h} sizes="200px" style={{ height: `calc(var(--logo-h) * ${c.f})` }} />
            </li>
          ))}
        </ul>

        <p className="clients__count">
          19 marcas nacionales e internacionales, desde 1992, en mercadotecnia, eventos y promociones.
        </p>
      </div>
    </section>
  )
}
