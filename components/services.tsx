"use client"

import { motion } from "framer-motion"
import { Lightbulb, Target, Users, Megaphone } from "lucide-react"
import { FadeIn, StaggerContainer, staggerItemVariants } from "./animations"

const services = [
  {
    icon: Lightbulb,
    title: "Desarrollo de Proyectos",
    description:
      "Creamos estrategias integrales para el desarrollo y posicionamiento de tu marca.",
  },
  {
    icon: Target,
    title: "Mercadotecnia",
    description:
      "Diseñamos campañas efectivas que conectan con tu audiencia y generan resultados.",
  },
  {
    icon: Users,
    title: "Modelos y Edecanes",
    description:
      "Personal profesional y capacitado para representar tu marca en eventos.",
  },
  {
    icon: Megaphone,
    title: "Publicidad",
    description:
      "Estrategias publicitarias multicanal que maximizan el alcance de tu mensaje.",
  },
]

export function Services() {
  return (
    <section id="servicios" className="relative bg-white py-24 lg:py-32 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-primary blur-3xl" />
        <div className="absolute left-0 bottom-0 h-64 w-64 rounded-full bg-accent blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <FadeIn className="text-center">
          <h2 className="font-serif text-3xl font-bold uppercase tracking-widest text-primary sm:text-4xl">
            Servicios
          </h2>
          <motion.div
            className="mx-auto mt-4 h-0.5 bg-accent"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </FadeIn>

        <StaggerContainer staggerDelay={0.15} className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={staggerItemVariants}
              className="group text-center"
            >
              {/* Icon with animated border */}
              <motion.div
                className="relative mx-auto flex h-24 w-24 items-center justify-center"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Animated gradient border */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "conic-gradient(from 0deg, transparent, var(--primary), transparent)",
                    opacity: 0,
                  }}
                  whileHover={{
                    opacity: 1,
                    rotate: 360,
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                <div className="absolute inset-[2px] rounded-full bg-white" />
                <div className="relative flex h-full w-full items-center justify-center rounded-full border-2 border-primary/20 bg-white transition-all duration-300 group-hover:border-primary group-hover:bg-primary">
                  <service.icon className="h-10 w-10 text-primary transition-colors duration-300 group-hover:text-white" />
                </div>
              </motion.div>

              <motion.h3
                className="mt-6 text-sm font-bold uppercase tracking-widest text-primary"
                whileHover={{ letterSpacing: "0.2em" }}
                transition={{ duration: 0.3 }}
              >
                {service.title}
              </motion.h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </motion.div>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.6} className="mt-12 text-center">
          <motion.a
            href="#contacto"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-sm border-2 border-primary bg-primary px-8 py-3 text-sm font-semibold uppercase tracking-widest text-white transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10 transition-colors group-hover:text-primary">
              Conoce nuestros servicios
            </span>
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ y: "100%" }}
              whileHover={{ y: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>
        </FadeIn>
      </div>
    </section>
  )
}
