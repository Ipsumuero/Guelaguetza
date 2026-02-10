import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Guelaguetza transformó completamente nuestra presencia digital. Su equipo entendió nuestra visión desde el primer día y los resultados hablan por sí solos: 300% de crecimiento en leads calificados.",
    name: "María Elena Torres",
    role: "Directora de Marketing, FEMSA",
    initials: "MT",
  },
  {
    quote:
      "Lo que más valoramos es su enfoque estratégico. No solo ejecutan, sino que piensan en el largo plazo. Llevan 8 años siendo nuestros aliados y cada año superan los resultados del anterior.",
    name: "Carlos Rodríguez Leal",
    role: "VP de Comunicación, Grupo Modelo",
    initials: "CR",
  },
  {
    quote:
      "Su creatividad y profesionalismo son excepcionales. La campaña que diseñaron para nuestro lanzamiento regional superó todas las expectativas en engagement y conversión.",
    name: "Ana Patricia Vega",
    role: "Brand Manager, Henkel México",
    initials: "AV",
  },
]

export function Testimonials() {
  return (
    <section id="testimonios" className="bg-primary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Testimonios
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl text-balance">
            Lo que dicen nuestros clientes
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-primary-foreground/60">
            La confianza de nuestros clientes es nuestro mayor logro
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {testimonials.map((t, index) => (
            <div
              key={t.name}
              className="group rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-8 transition-all duration-300 hover:bg-primary-foreground/10 hover:border-accent/30"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <Quote className="h-8 w-8 text-accent/60 transition-transform duration-300 group-hover:scale-110" />
              <p className="mt-5 text-base leading-relaxed text-primary-foreground/80">
                "{t.quote}"
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground transition-transform duration-300 group-hover:scale-105">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-primary-foreground">
                    {t.name}
                  </p>
                  <p className="text-sm text-primary-foreground/50">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
