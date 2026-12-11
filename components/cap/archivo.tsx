import Image from "next/image"

// Desde 1992: cada foto del archivo tiene su propio capítulo, sobre el tono más oscuro de la misma foto.
const CAPITULOS = [
  {
    id: "corona",
    titulo: "Desde 1992 haciendo que las marcas se vean",
    texto:
      "Equipo de edecanes para Corona. Ese mismo oficio de poner una marca frente a la gente es el que ahora ponemos en tu página y tus redes.",
    src: "/assets/archivo/edecanes-corona.jpg",
    w: 720,
    h: 480,
    alt: "Equipo de edecanes con uniforme azul de Corona posando de noche frente a un stand de la marca",
    campo: "#181716",
  },
  {
    id: "telcel",
    titulo: "Módulos en tienda",
    texto: "Módulo de Telcel con promotores, atendiendo a la gente en el punto de venta.",
    src: "/assets/archivo/modulo-telcel.jpg",
    w: 1400,
    h: 1050,
    alt: "Dos promotores con camisa blanca atendiendo un módulo azul de Telcel",
    campo: "#22291f",
  },
  {
    id: "equipo",
    titulo: "Gente en la calle",
    texto: "Parte de nuestro equipo de promotores y staff, en 2015.",
    src: "/assets/archivo/equipo-promotores-2015.jpg",
    w: 2400,
    h: 1350,
    alt: "Grupo grande de promotores con playeras naranjas y chalecos azules posando en el pasto",
    campo: "#2b2540",
  },
  {
    id: "palacio",
    titulo: "La ciudad como pantalla",
    texto: "Proyección de luz y color sobre la fachada del Palacio Municipal de León, en 2010.",
    src: "/assets/archivo/proyeccion-palacio-municipal-2010.jpg",
    w: 2400,
    h: 1512,
    alt: "Proyección de luz y color sobre la fachada del Palacio Municipal de León, de noche, con público al frente",
    campo: "#170804",
  },
]

export function Archivo() {
  return (
    <section className="archivo" id="experiencia" aria-labelledby="corona-t">
      {CAPITULOS.map((c, i) => (
        <article className="archivo__cap" key={c.id} style={{ background: c.campo }} data-ink="claro">
          {i === 0 ? (
            <h2 className="archivo__titulo" id={`${c.id}-t`} data-reveal>
              {c.titulo}
            </h2>
          ) : (
            <h3 className="archivo__titulo" data-reveal>
              {c.titulo}
            </h3>
          )}
          <figure className="archivo__foto" data-reveal="foto">
            <Image src={c.src} alt={c.alt} width={c.w} height={c.h} sizes="(max-width: 760px) 88vw, 52vw" loading="lazy" />
          </figure>
          <p className="archivo__texto" data-reveal style={{ ["--i" as string]: 1 }}>
            {c.texto}
          </p>
          {i === 0 ? (
            <a className="archivo__liga" href="#eventos">
              Ver eventos y promociones
            </a>
          ) : null}
        </article>
      ))}
    </section>
  )
}
