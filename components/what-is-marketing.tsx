"use client"

import { motion } from "framer-motion"
import { Palette, Lightbulb, Target } from "lucide-react"

const pillars = [
    {
        icon: Lightbulb,
        title: "Estrategia",
        description: "No es solo publicar, es conectar. Creamos planes que alinean tus objetivos comerciales con las necesidades reales de tu audiencia.",
    },
    {
        icon: Palette,
        title: "Diseño",
        description: "La primera impresión cuenta. Desarrollamos identidades visuales impactantes que comunican la esencia y profesionalismo de tu marca.",
    },
    {
        icon: Target,
        title: "Resultados",
        description: "El marketing sin retorno es solo gasto. Nuestras acciones están enfocadas en generar métricas claras: más leads, más ventas, más crecimiento.",
    },
]

export function WhatIsMarketing() {
    return (
        <section className="py-24 bg-white relative overflow-hidden" id="marketing">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <span className="text-accent font-bold tracking-widest uppercase text-sm">
                            Aprendizaje
                        </span>
                        <h2 className="text-4xl font-bold text-primary sm:text-5xl leading-tight">
                            ¿Qué es realmente el <span className="text-accent">Marketing?</span>
                        </h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Muchas personas creen que el marketing es solo "vender" o "hacer publicidad". Pero en realidad, se trata de <strong>identificar y satisfacer necesidades</strong> creando valor.
                        </p>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Es el puente que conecta tu solución con quien más la necesita, asegurando resultados sostenibles. En Guelaguetza, no solo hacemos "cosas bonitas", construimos sistemas rentables que educan, atraen y resuelven problemas reales.
                        </p>

                        <div className="pt-8 grid gap-6">
                            {pillars.map((item, index) => {
                                const Icon = item.icon
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2 + (index * 0.1) }}
                                        className="flex gap-4"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
                                            <Icon className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-primary text-xl mb-1">{item.title}</h3>
                                            <p className="text-muted-foreground">{item.description}</p>
                                        </div>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </motion.div>

                    {/* Visual / Image Area */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary to-[#0f1b3d]"
                    >
                        {/* Abstract Shapes representing Strategy & Creativity */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[conic-gradient(at_center,_var(--tw-gradient-stops))] from-accent/20 via-primary/50 to-accent/20 animate-slow-spin opacity-60 blur-3xl" />

                        <div className="absolute inset-0 flex items-center justify-center p-8 text-center flex-col">
                            <blockquote className="text-3xl font-serif italic text-white/90 font-light mb-6">
                                "Marketing es satisfacer las necesidades de la sociedad de manera rentable."
                            </blockquote>
                            <cite className="text-accent font-bold not-italic tracking-wider uppercase text-sm">
                                — Philip Kotler
                            </cite>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
