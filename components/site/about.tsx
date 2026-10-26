export function About() {
  return (
    <section className="section" id="nosotros" aria-labelledby="nosotros-t">
      <div className="wrap about">
        <dl className="about__facts" data-reveal>
          <div>
            <dt>Fundada</dt>
            <dd>1992</dd>
          </div>
          <div>
            <dt>Casa</dt>
            <dd>León, Guanajuato</dd>
          </div>
          <div>
            <dt>Cobertura</dt>
            <dd>Todo México</dd>
          </div>
        </dl>

        <div className="about__text">
          <h2 className="h-section" id="nosotros-t" data-reveal>
            Dar y recibir
          </h2>
          <p className="about__para" data-reveal style={{ ["--i" as any]: 1 }}>
            <em>Guelaguetza</em> viene del zapoteco <em>guendalezaa</em>: ofrenda, cooperación. En Oaxaca nombra la
            costumbre de dar algo de valor sabiendo que la comunidad lo devuelve. Así entendemos la mercadotecnia, que
            Philip Kotler definió como satisfacer las necesidades de la sociedad de manera rentable: tu marca ofrece algo
            que la gente necesita y el mercado te lo regresa en ventas.
          </p>
        </div>

        <div className="about__row2">
          <p className="about__word">Cómo trabajamos</p>
          <div className="about__lists">
            <div data-reveal>
              <h3>Lo que cuidamos</h3>
              <ul>
                <li>
                  <b>Estrategia.</b> <span>No es solo publicar, es conectar tus objetivos con lo que tu público necesita.</span>
                </li>
                <li>
                  <b>Diseño.</b> <span>Identidades visuales que comunican lo que eres a primera vista.</span>
                </li>
                <li>
                  <b>Resultados.</b> <span>Más contactos, más ventas, más crecimiento; el marketing sin retorno es solo gasto.</span>
                </li>
              </ul>
            </div>
            <div data-reveal style={{ ["--i" as any]: 1 }}>
              <h3>Lo que te entregamos</h3>
              <ul>
                <li>Estrategias de conversión probadas para incrementar tus ingresos.</li>
                <li>Tu marca como autoridad de su sector.</li>
                <li>Experiencias de marca con personal altamente calificado.</li>
                <li>Toda la gestión operativa y laboral, a nuestro cargo.</li>
                <li>Un activo digital, web e IA, que trabaja por ti las 24 horas.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
