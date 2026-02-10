"use client"

import { motion } from "framer-motion"
import { CheckCircle } from "lucide-react"
import Image from "next/image"
import { FadeIn, StaggerContainer, staggerItemVariants } from "./animations"

const benefits = [
  "Incrementamos tus ingresos mediante estrategias probadas de conversión.",
  "Posicionamos tu marca como autoridad en tu sector (Top of Mind).",
  "Creamos experiencias de marca con personal altamente calificado.",
  "Nos encargamos de toda la gestión operativa y laboral.",
  "Te entregamos un activo digital (Web + IA) que trabaja 24/7 por ti.",
]

export function ValueProposition() {
  return (
    <section id="nosotros" className="relative overflow-hidden">
      {/* Background with diagonal split */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-full w-1/2 bg-gradient-to-br from-gray-100 to-gray-200" />
        <div className="absolute right-0 top-0 h-full w-1/2 bg-primary" />
      </div>

      {/* Decorative swirl on primary side with parallax effect */}
      <motion.div
        className="absolute right-0 top-0 h-full w-1/2 overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <motion.svg
          className="absolute -right-20 top-1/2 h-[600px] w-[600px] -translate-y-1/2 text-white/5"
          viewBox="0 0 400 400"
          fill="none"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          <path
            d="M200 20 Q380 80 320 200 Q260 320 200 380 Q140 320 80 200 Q20 80 200 20"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M200 60 Q340 100 290 200 Q240 300 200 340 Q160 300 110 200 Q60 100 200 60"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
          />
        </motion.svg>
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left: Image area with reveal animation */}
          <FadeIn direction="left">
            <div className="relative">
              <motion.div
                className="aspect-square overflow-hidden rounded-lg bg-gray-300 relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                <Image
                  src="/assets/image-value-prop.jpg"
                  alt="Guelaguetza Valor de Propuesta"
                  fill
                  className="object-cover object-left"
                />
              </motion.div>

              {/* Decorative floating element */}
              <motion.div
                className="absolute -right-4 -bottom-4 h-24 w-24 rounded-full bg-accent/20"
                animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
          </FadeIn>

          {/* Right: Content */}
          <div className="text-white relative z-10 p-8 lg:p-0 rounded-2xl lg:rounded-none bg-primary lg:bg-transparent">
            <FadeIn direction="right">
              <p className="text-sm font-medium uppercase tracking-widest text-white/60">
                Sobre nosotros
              </p>
              <h2 className="mt-4 font-serif text-3xl font-bold leading-tight lg:text-4xl">
                En Grupo Guelaguetza ofrecemos servicios especializados en eventos y promociones
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-white/80">
                Para atender las necesidades de empresas e instituciones que buscan mayor participación en el mercado.
              </p>
            </FadeIn>

            <FadeIn delay={0.3} direction="right">
              <h3 className="mt-8 text-lg font-bold">Beneficios:</h3>
            </FadeIn>

            <StaggerContainer staggerDelay={0.1} className="mt-4 space-y-3">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  variants={staggerItemVariants}
                  className="flex items-start gap-3 list-none"
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  </motion.div>
                  <span className="text-sm text-white/80">{benefit}</span>
                </motion.li>
              ))}
            </StaggerContainer>

            <FadeIn delay={0.6} direction="right">
              <motion.a
                href="#contacto"
                className="mt-8 inline-flex items-center justify-center rounded-sm border-2 border-white bg-transparent px-8 py-3 text-sm font-semibold uppercase tracking-widest text-white transition-all hover:bg-white hover:text-primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Conoce más sobre nosotros
              </motion.a>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
