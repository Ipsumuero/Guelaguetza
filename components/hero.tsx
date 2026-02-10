"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { FadeIn, TextReveal, FloatingElement, MagneticButton } from "./animations"

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
          poster="/video-poster.jpg"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-set-of-plateaus-702-large.mp4"
            type="video/mp4"
          />
        </video>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary/90" />
      </div>

      {/* Decorative floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingElement duration={4} distance={15} className="absolute left-[10%] top-[20%]">
          <div className="h-2 w-2 rounded-full bg-accent/40" />
        </FloatingElement>
        <FloatingElement duration={5} distance={20} className="absolute right-[15%] top-[30%]">
          <div className="h-3 w-3 rounded-full bg-accent/30" />
        </FloatingElement>
        <FloatingElement duration={3.5} distance={12} className="absolute left-[20%] bottom-[30%]">
          <div className="h-1.5 w-1.5 rounded-full bg-white/30" />
        </FloatingElement>
        <FloatingElement duration={6} distance={18} className="absolute right-[25%] bottom-[20%]">
          <div className="h-2.5 w-2.5 rounded-full bg-accent/25" />
        </FloatingElement>
      </div>

      {/* Content */}
      <div className="relative flex min-h-screen items-center">
        <div className="mx-auto w-full max-w-7xl px-6 pt-32 pb-20">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <FadeIn delay={0.2}>
              <motion.div
                className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 backdrop-blur-sm"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className="h-2 w-2 rounded-full bg-accent"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-xs font-medium tracking-wide text-accent uppercase">
                  30+ años transformando marcas
                </span>
              </motion.div>
            </FadeIn>

            {/* Headline with text reveal */}
            <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              <TextReveal
                text="Transformamos marcas en experiencias memorables"
                delay={0.4}
              />
            </h1>

            {/* Subheadline */}
            <FadeIn delay={1.2}>
              <p className="mt-6 text-lg leading-relaxed text-white/70 lg:text-xl">
                Agencia de marketing con más de 30 años de experiencia. Combinamos creatividad, tecnología y estrategia para llevar tu marca al siguiente nivel.
              </p>
            </FadeIn>

            {/* CTAs */}
            <FadeIn delay={1.5}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
                <MagneticButton>
                  <Link
                    href="#auditoria"
                    className="group relative inline-flex items-center justify-center overflow-hidden rounded-sm bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-widest text-primary transition-all"
                  >
                    <span className="relative z-10">Auditoría Gratuita</span>
                    <motion.div
                      className="absolute inset-0 bg-white"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="absolute inset-0 z-10 flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      Auditoría Gratuita
                    </span>
                  </Link>
                </MagneticButton>
                <MagneticButton>
                  <Link
                    href="#contacto"
                    className="inline-flex items-center justify-center rounded-sm border-2 border-white/30 bg-transparent px-8 py-4 text-sm font-semibold uppercase tracking-widest text-white transition-all hover:border-accent hover:text-accent backdrop-blur-sm"
                  >
                    Contáctanos
                  </Link>
                </MagneticButton>
              </div>
            </FadeIn>
          </div>

          {/* Scroll indicator */}
          <FadeIn delay={2} className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <motion.div
              className="flex flex-col items-center gap-2"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <span className="text-xs uppercase tracking-widest text-white/50">Scroll</span>
              <div className="h-8 w-0.5 bg-gradient-to-b from-white/50 to-transparent" />
            </motion.div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
