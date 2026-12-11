const MARCAS = [
  "Telcel",
  "Pepsico",
  "Sony",
  "LG",
  "P&G",
  "Ferrero",
  "Bayer",
  "Herdez",
  "Halls",
  "Henkel",
  "Chupa Chups",
  "Smart Fit",
  "Femsa",
  "Philip Morris",
  "Promoda",
  "Svetia",
  "Clip",
  "Molino La Fama",
  "Lyncott",
]

// Una sola línea de nombres que corre de borde a borde, como una manta en la calle.
export function Marcas() {
  const pista = (oculta: boolean) => (
    <ul className="marcas__pista" aria-hidden={oculta || undefined}>
      {MARCAS.map((m) => (
        <li key={m}>{m}</li>
      ))}
    </ul>
  )
  return (
    <section className="marcas" aria-labelledby="marcas-t">
      <h2 className="sr-only" id="marcas-t">
        Marcas con las que hemos trabajado
      </h2>
      <div className="marcas__banda">
        <div className="marcas__tren">
          {pista(false)}
          {pista(true)}
        </div>
      </div>
      <p className="marcas__nota" data-reveal>
        Hemos trabajado con 19 marcas nacionales e internacionales, de Telcel a Pepsico, en ferias, lanzamientos,
        módulos y promoción en tienda.
      </p>
    </section>
  )
}
