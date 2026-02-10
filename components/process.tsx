import { Search, Compass, Zap, RefreshCw, TrendingUp } from "lucide-react"

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Descubrimiento",
    description:
      "Analizamos tu marca, tu mercado y tu competencia para entender el panorama completo.",
  },
  {
    icon: Compass,
    number: "02",
    title: "Estrategia",
    description:
      "Definimos objetivos claros, KPIs medibles y un roadmap detallado para alcanzarlos.",
  },
  {
    icon: Zap,
    number: "03",
    title: "Ejecución",
    description:
      "Nuestro equipo multidisciplinario da vida a la estrategia con creatividad y precisión.",
  },
  {
    icon: RefreshCw,
    number: "04",
    title: "Optimización",
    description:
      "Monitoreamos resultados en tiempo real y ajustamos para maximizar el rendimiento.",
  },
  {
    icon: TrendingUp,
    number: "05",
    title: "Crecimiento",
    description:
      "Escalamos las estrategias exitosas para acelerar el crecimiento de tu marca.",
  },
]

export function Process() {
  return (
    <section id="proceso" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Proceso
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Cómo trabajamos contigo
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Un proceso probado que garantiza resultados. Desde la estrategia
            hasta la ejecución, te acompañamos en cada paso.
          </p>
        </div>

        <div className="relative mt-16">
          {/* Connection line */}
          <div className="absolute left-0 right-0 top-[3.25rem] hidden h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent lg:block" />

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <div key={step.number} className="relative text-center group">
                <div className="relative mx-auto flex h-[6.5rem] w-[6.5rem] items-center justify-center">
                  <div className="absolute inset-0 rounded-2xl border border-border bg-card transition-all duration-300 group-hover:border-accent/40 group-hover:shadow-lg" />
                  <div className="relative flex flex-col items-center">
                    <step.icon className="h-7 w-7 text-accent transition-transform duration-300 group-hover:scale-110" />
                    <span className="mt-1 text-xs font-bold text-muted-foreground">
                      {step.number}
                    </span>
                  </div>
                </div>
                <h3 className="mt-5 text-base font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
