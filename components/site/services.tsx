"use client"

import { useState } from "react"

type Item = { name: string; desc: string }
type Group = { title: string; sum: string; items: Item[] }

const GROUPS: Group[] = [
  {
    title: "Tu página web",
    sum: "Una página rápida, hecha para convertir visitas en clientes y lista para el celular.",
    items: [
      { name: "Sitio web profesional", desc: "Sitios responsivos, rápidos y diseñados para convertir visitantes en clientes." },
      { name: "One page o landing page", desc: "Una sola página que explica lo que haces y lleva directo al contacto." },
      { name: "Diseño para celular", desc: "Se ve y funciona bien en cualquier pantalla, empezando por la del teléfono." },
      { name: "Dominio y hosting", desc: "El dominio se registra a tu nombre; el primer año va por nuestra cuenta." },
      { name: "Botones de WhatsApp", desc: "Que tu cliente te escriba con un toque, desde cualquier parte de la página." },
      { name: "Google Maps", desc: "Tu negocio ubicado en el mapa, para que lleguen sin preguntar." },
      { name: "Chatbot 24/7", desc: "Un asistente que atiende preguntas frecuentes a cualquier hora." },
    ],
  },
  {
    title: "Que te encuentren",
    sum: "Que Google, ChatGPT, Gemini y Perplexity sepan qué haces y te recomienden.",
    items: [
      { name: "SEO básico para Google", desc: "Títulos, descripciones y estructura para aparecer en Google." },
      { name: "Posicionamiento en IA (GEO)", desc: "Optimizamos tu marca para que ChatGPT, Gemini y Perplexity te recomienden." },
      { name: "Datos estructurados", desc: "La ficha técnica que le dice a la IA qué negocio eres, dónde estás y qué ofreces." },
      { name: "Estrategia de contenidos", desc: "Un plan de temas que posiciona tu autoridad en el sector." },
      { name: "Blogs", desc: "Artículos que responden lo que tus clientes buscan." },
      { name: "Copy persuasivo", desc: "Textos que explican y venden, escritos para tu cliente, no para ti." },
    ],
  },
  {
    title: "Que te vean",
    sum: "Comunidad en redes y anuncios en video que captan la atención en segundos.",
    items: [
      { name: "Facebook", desc: "Gestión estratégica de tu página y tu comunidad." },
      { name: "Instagram", desc: "Contenido y comunidad para la red donde tu cliente mira." },
      { name: "TikTok", desc: "Presencia en la red donde hoy se descubren negocios." },
      { name: "Gestión de comunidad", desc: "Respondemos, conversamos y cuidamos tu reputación." },
      { name: "Video marketing ads", desc: "Producción de anuncios audiovisuales profesionales que captan la atención en segundos." },
      { name: "Asesoría de estrategia", desc: "Te ayudamos a decidir qué hacer primero y dónde invertir." },
    ],
  },
]

export function Services() {
  const [cur, setCur] = useState<Item>(GROUPS[0].items[0])

  return (
    <section className="section on-surface" id="servicios" aria-labelledby="servicios-t">
      <div className="wrap grid12">
        <h2 className="svc__title" id="servicios-t" data-reveal>
          Servicios digitales
        </h2>
        <p className="svc__intro soft" data-reveal style={{ ["--i" as any]: 1 }}>
          Todo lo que tu negocio necesita para que lo encuentren en internet, en un solo lugar.
        </p>

        <div className="svc__cols">
          {GROUPS.map((g, gi) => (
            <div className="svc__col" key={g.title} data-reveal style={{ ["--i" as any]: gi + 1 }}>
              <h3>{g.title}</h3>
              <ul>
                {g.items.map((it) => (
                  <li key={it.name}>
                    <button
                      type="button"
                      aria-current={cur.name === it.name}
                      aria-describedby="svc-note"
                      onMouseEnter={() => setCur(it)}
                      onFocus={() => setCur(it)}
                      onClick={() => setCur(it)}
                    >
                      {it.name}
                    </button>
                  </li>
                ))}
              </ul>
              <p className="sum">{g.sum}</p>
            </div>
          ))}
          <div className="svc__note" id="svc-note" aria-live="polite">
            <b>{cur.name}</b>
            <p>{cur.desc}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
