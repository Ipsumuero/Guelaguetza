"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"

const categories = ["Todos", "Branding", "Web", "Redes Sociales", "BTL", "Publicidad"]

const projects = [
  {
    title: "FEMSA Digital Hub",
    category: "Web",
    description: "Plataforma digital integral para el ecosistema FEMSA",
    gradient: "from-blue-600/20 to-indigo-600/20",
  },
  {
    title: "Henkel Rebranding",
    category: "Branding",
    description: "Renovación de identidad visual para mercado latinoamericano",
    gradient: "from-amber-500/20 to-orange-500/20",
  },
  {
    title: "LG Social Campaign",
    category: "Redes Sociales",
    description: "Campaña 360° con más de 5M de impresiones en 30 días",
    gradient: "from-pink-500/20 to-rose-500/20",
  },
  {
    title: "Grupo Modelo Activación",
    category: "BTL",
    description: "Experiencia inmersiva en los principales festivales de México",
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "P&G Performance Ads",
    category: "Publicidad",
    description: "Campaña de performance con ROAS de 8.5x",
    gradient: "from-violet-500/20 to-purple-500/20",
  },
  {
    title: "Startup MX Landing",
    category: "Web",
    description: "Landing page de alta conversión para startup fintech",
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
]

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("Todos")
  const filtered =
    activeFilter === "Todos"
      ? projects
      : projects.filter((p) => p.category === activeFilter)

  return (
    <section id="portafolio" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Portafolio
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-secondary-foreground sm:text-4xl lg:text-5xl text-balance">
            Proyectos que transforman marcas
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Resultados reales para empresas reales. Conoce cómo hemos ayudado a
            marcas líderes a alcanzar sus objetivos digitales.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${activeFilter === cat
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card text-muted-foreground hover:bg-primary/10 hover:text-foreground"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <div
              key={project.title}
              className="group cursor-pointer overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-accent/40 hover:shadow-xl hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={`flex h-48 items-center justify-center bg-gradient-to-br ${project.gradient}`}
              >
                <span className="font-serif text-2xl font-bold text-foreground/30 group-hover:text-foreground/50 transition-colors">
                  {project.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-card-foreground group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {project.description}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <span className="mt-4 inline-block rounded-md bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                  {project.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
