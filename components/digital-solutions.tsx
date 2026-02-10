"use client"

import { motion } from "framer-motion"
import { Check, Code2, BrainCircuit, Globe, Megaphone, Video, Zap, MessageSquare } from "lucide-react"

const solutions = [
    {
        icon: Code2,
        title: "Desarrollo Web de Alto Impacto",
        description: "Sitios web responsivos, ultrarrápidos y diseñados para convertir visitantes en clientes.",
    },
    {
        icon: BrainCircuit,
        title: "Posicionamiento en IA (GEO)",
        description: "Optimizamos tu marca para que ChatGPT, Gemini y Perplexity te recomienden.",
    },
    {
        icon: Globe,
        title: "Estrategia de Contenidos Web",
        description: "Blogs y copy persuasivo que posicionan tu autoridad en el sector.",
    },
    {
        icon: Megaphone,
        title: "Dominio en Redes Sociales",
        description: "Gestión estratégica y creación de comunidad en Facebook, Instagram y TikTok.",
    },
    {
        icon: Video,
        title: "Video Marketing Ads",
        description: "Producción de anuncios audiovisuales profesionales que captan la atención en segundos.",
    },
]

export function DigitalSolutions() {
    return (
        <section className="py-24 bg-white relative overflow-hidden" id="soluciones">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold tracking-tight text-primary sm:text-5xl mb-4"
                    >
                        Soluciones Digitales 360°
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-muted-foreground"
                    >
                        Todo lo que tu negocio necesita para dominar el mercado digital, en un solo lugar.
                    </motion.p>
                </div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                    {solutions.map((item, index) => {
                        const Icon = item.icon
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                                className="bg-background border border-border p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group"
                            >
                                <div className="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                                    <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                                </div>
                                <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                            </motion.div>
                        )
                    })}
                </div>

                {/* Killer Offer */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="bg-gradient-to-br from-primary to-[#1a2b5e] rounded-3xl p-1 p-[2px] shadow-2xl relative overflow-hidden">
                        {/* Animated Border Gradient simulated */}
                        <div className="absolute inset-0 bg-gradient-to-r from-accent via-white/20 to-accent opacity-30 animate-pulse pointer-events-none" />

                        <div className="bg-[#0f1b3d] rounded-[22px] p-8 md:p-12 relative overflow-hidden">
                            {/* Badge */}
                            <div className="absolute top-6 right-6 md:top-8 md:right-8 bg-accent text-primary font-bold px-4 py-1.5 rounded-full text-sm uppercase tracking-wider animate-bounce shadow-[0_0_15px_rgba(255,215,0,0.4)]">
                                Oferta Limitada
                            </div>

                            <div className="grid md:grid-cols-2 gap-12 items-center">
                                <div>
                                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                                        Paquete Emprendedor Digital
                                    </h3>
                                    <p className="text-gray-300 text-lg mb-8">
                                        La herramienta definitiva para digitalizar tu negocio hoy.
                                    </p>

                                    <div className="space-y-4 mb-8">
                                        {[
                                            "Sitio Web Profesional y Responsivo",
                                            "Dominio y Hosting GRATIS (1 año)",
                                            "Alta en Motores de IA (GEO) y Google",
                                            "Chatbot Inteligente de Atención 24/7",
                                            "Asesoría de Estrategia Digital"
                                        ].map((feature, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, x: -20 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.2 + (i * 0.1) }}
                                                className="flex items-center gap-3"
                                            >
                                                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                                                    <Check className="w-4 h-4 text-green-400" />
                                                </div>
                                                <span className="text-gray-100 font-medium">{feature}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                <div className="text-center flex flex-col items-center justify-center bg-white/5 rounded-2xl p-8 border border-white/10">
                                    <span className="text-gray-400 text-lg decoration-red-500 decoration-2 line-through mb-1">
                                        Precio Regular: $5,000 MXN
                                    </span>
                                    <div className="text-5xl md:text-6xl font-black text-white mb-2 tracking-tight">
                                        $2,500 <span className="text-xl font-bold text-gray-400">MXN</span>
                                    </div>
                                    <p className="text-accent font-bold mb-8 text-sm uppercase tracking-widest">
                                        ¡Ahorras 50%!
                                    </p>

                                    <motion.a
                                        href="https://wa.me/524771397313?text=Hola,%20me%20interesa%20el%20Paquete%20Emprendedor%20Digital%20de%20$2,500.%20Quiero%20m%C3%A1s%20detalles."
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="w-full bg-accent hover:bg-yellow-400 text-primary font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(255,193,7,0.4)] transition-all flex items-center justify-center gap-2 text-lg"
                                    >
                                        <Zap className="w-5 h-5" />
                                        Lo Quiero Ahora
                                    </motion.a>

                                    <p className="mt-4 text-xs text-gray-500">
                                        *Aplican términos y condiciones. Renovación anual de hosting/dominio a precio regular.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
