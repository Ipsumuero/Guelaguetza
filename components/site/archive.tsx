import Image from "next/image"

type Foto = { src: string; w: number; h: number; alt: string; cap: string }

// Fotos del archivo de la empresa (carpeta "fotos historicas"), sin datos EXIF.
const ROWS: { kind: "full" | "half" | "third"; fotos: Foto[] }[] = [
  {
    kind: "full",
    fotos: [
      {
        src: "/assets/archivo/circuito-canino-expiatorio-2016.jpg",
        w: 2400,
        h: 1187,
        alt: "Circuito canino montado en la plaza frente al Templo Expiatorio de León, con gente y perros recorriéndolo",
        cap: "Circuito canino frente al Templo Expiatorio, León, 2016.",
      },
    ],
  },
  {
    kind: "half",
    fotos: [
      {
        src: "/assets/archivo/box-celaya.jpg",
        w: 1024,
        h: 768,
        alt: "Dos boxeadores, el réferi y dos edecanes con bata roja sobre el ring",
        cap: "Función de box en Celaya.",
      },
      {
        src: "/assets/archivo/edecanes-corona.jpg",
        w: 720,
        h: 480,
        alt: "Equipo de edecanes con uniforme azul de Corona posando de noche frente a un stand de la marca",
        cap: "Equipo de edecanes para Corona.",
      },
    ],
  },
  {
    kind: "third",
    fotos: [
      {
        src: "/assets/archivo/modulo-telcel.jpg",
        w: 1400,
        h: 1050,
        alt: "Dos promotores con camisa blanca atendiendo un módulo azul de Telcel",
        cap: "Módulo de Telcel con promotores.",
      },
      {
        src: "/assets/archivo/zanqueros-paseo-del-moral-2013.jpg",
        w: 1400,
        h: 1050,
        alt: "Dos zanqueros sostienen una lona promocional en un crucero de avenida, junto a los autos",
        cap: "Zanqueros en Paseo del Moral, León, 2013.",
      },
      {
        src: "/assets/archivo/toldo-arabe.jpg",
        w: 1400,
        h: 1043,
        alt: "Interior de un toldo árabe blanco con mesas y sillas vestidas para un banquete",
        cap: "Montaje de toldo árabe para un evento.",
      },
    ],
  },
  {
    kind: "half",
    fotos: [
      {
        src: "/assets/archivo/proyeccion-palacio-municipal-2010.jpg",
        w: 2400,
        h: 1512,
        alt: "Proyección de luz y color sobre la fachada del Palacio Municipal de León, de noche, con público al frente",
        cap: "Proyección sobre el Palacio Municipal de León, 2010.",
      },
      {
        src: "/assets/archivo/equipo-promotores-2015.jpg",
        w: 2400,
        h: 1350,
        alt: "Grupo grande de promotores con playeras naranjas y azules posando en el pasto",
        cap: "Parte de nuestro equipo de promotores, 2015.",
      },
    ],
  },
]

const SIZES = { full: "100vw", half: "(max-width: 720px) 100vw, 50vw", third: "(max-width: 720px) 100vw, 33vw" }

export function Archive() {
  return (
    <section className="section" id="archivo" aria-labelledby="archivo-t">
      <div className="wrap">
        <div className="arch__head">
          <h2 className="h-section" id="archivo-t" data-reveal>
            Desde 1992
          </h2>
          <p className="lead soft" data-reveal style={{ ["--i" as any]: 1 }}>
            Ferias, funciones de box, lanzamientos, módulos y promotoría en tienda. Algunas de las plazas, calles y
            tiendas donde hemos puesto marcas frente a la gente.
          </p>
        </div>

        {ROWS.map((row, ri) => (
          <div className={`arch__row arch__row--${row.kind}`} key={ri}>
            {row.fotos.map((f, fi) => (
              <figure className="arch__fig" key={f.src} data-reveal style={{ ["--i" as any]: fi }}>
                <div className="arch__frame">
                  <Image src={f.src} alt={f.alt} width={f.w} height={f.h} sizes={SIZES[row.kind]} loading="lazy" />
                </div>
                <figcaption>{f.cap}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
