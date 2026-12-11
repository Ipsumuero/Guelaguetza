import { ANUNCIO, NOTA_PLANES, PLANES } from "@/lib/oferta"
import { wa } from "@/lib/contacto"

// Planes que suben como barras: el plan más grande es literalmente más alto.
// Cada plan dice primero el resultado y después lo que incluye.
export function Planes() {
  return (
    <section className="planes" id="planes" aria-labelledby="planes-t" data-ink="claro">
      <div className="wrap">
        <div className="escalera">
          <h2 className="planes__titulo" id="planes-t" data-reveal>
            Elige cómo quieres crecer
          </h2>
          {PLANES.map((p, i) => (
            <article className={`escalon escalon--${p.id}`} key={p.id} data-reveal style={{ ["--i" as string]: i }}>
              <div className="escalon__cuerpo">
                <h3>{p.nombre}</h3>
                <p className="escalon__precio">{p.precio}</p>
                <p className="escalon__periodo">{p.periodo}</p>
                <p className="escalon__resultado">{p.resultado}</p>
                <ul>
                  {p.incluye.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p className="escalon__letra">{p.letra}</p>
              </div>
              <a className="escalon__boton" href={wa(p.mensaje)} target="_blank" rel="noopener noreferrer">
                {p.boton}
              </a>
            </article>
          ))}
        </div>

        <div className="boleto" data-reveal>
          <div className="boleto__main">
            <h3>{ANUNCIO.nombre}</h3>
            <p>{ANUNCIO.descripcion}</p>
            <p>{ANUNCIO.letra}</p>
          </div>
          <div className="boleto__talon">
            <p className="boleto__precio">{ANUNCIO.precio}</p>
            <p>{ANUNCIO.periodo}</p>
            <a className="boleto__boton" href={wa(ANUNCIO.mensaje)} target="_blank" rel="noopener noreferrer">
              Lo quiero
            </a>
          </div>
        </div>

        <p className="planes__nota">{NOTA_PLANES}</p>
      </div>
    </section>
  )
}
