"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Marquee } from "./animations"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        >
          <source
            src="/assets/video-footer.mp4"
            type="video/mp4"
          />
        </video>
        {/* Overlay */}
        <div className="absolute inset-0 bg-primary/90" />
      </div>

      {/* Marquee Section */}
      <div className="relative border-b border-white/10 py-6">
        <Marquee speed={25} className="text-white/20">
          <span className="mx-8 text-3xl font-bold uppercase tracking-widest lg:text-5xl">
            Mercadotecnia
          </span>
          <span className="mx-8 text-accent">●</span>
          <span className="mx-8 text-3xl font-bold uppercase tracking-widest lg:text-5xl">
            Eventos
          </span>
          <span className="mx-8 text-accent">●</span>
          <span className="mx-8 text-3xl font-bold uppercase tracking-widest lg:text-5xl">
            Promociones
          </span>
          <span className="mx-8 text-accent">●</span>
          <span className="mx-8 text-3xl font-bold uppercase tracking-widest lg:text-5xl">
            Publicidad
          </span>
          <span className="mx-8 text-accent">●</span>
        </Marquee>
      </div>

      {/* Footer Content */}
      <div className="relative py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-center text-center">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Image
                src="/logo.png"
                alt="Guelaguetza"
                width={180}
                height={80}
                className="h-16 w-auto brightness-0 invert"
              />
            </motion.div>

            {/* Address and info */}
            <motion.p
              className="mt-6 text-sm text-primary-foreground/60"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Guelaguetza | León, Guanajuato, México
            </motion.p>
            <motion.p
              className="mt-2 text-sm text-primary-foreground/60"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Todos Los Derechos Reservados {currentYear}
            </motion.p>

            {/* Legal links */}
            <motion.div
              className="mt-4 flex gap-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Link
                href="/privacidad"
                className="text-xs text-primary-foreground/40 transition-colors hover:text-accent"
              >
                Aviso de privacidad
              </Link>
              <Link
                href="/terminos"
                className="text-xs text-primary-foreground/40 transition-colors hover:text-accent"
              >
                Términos y condiciones
              </Link>
            </motion.div>

            {/* Scroll to top */}
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="mt-8 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/60 transition-all hover:border-accent hover:text-accent"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}
