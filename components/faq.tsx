"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, HelpCircle } from "lucide-react"

const faqs = [
    {
        question: "¿Qué incluye exactamente el Paquete Emprendedor de $2,500?",
        answer: "Todo lo necesario para iniciar: Diseño de Página Web Profesional (One Page o Landing Page), Hosting y Dominio GRATIS por 1 año, Integración con Google Maps, Botones de WhatsApp, y la configuración básica de SEO para aparecer en Google.",
    },
    {
        question: "¿El dominio y hosting son míos?",
        answer: "¡Sí, totalmente! El dominio (ej. tuempresa.com) se registra a tu nombre. Nosotros te damos el primer año gratis, y a partir del segundo año solo pagas la renovación anual estándar (aprox. $900 - $1,200 MXN dependiendo del proveedor).",
    },
    {
        question: "¿Tengo que pagar mensualidades?",
        answer: "No. El pago de $2,500 MXN es único por el diseño y desarrollo. No existen mensualidades forzosas con nosotros. Solo debes considerar la renovación anual de tus servicios de hosting y dominio.",
    },
    {
        question: "¿Cuánto tardan en entregar mi sitio web?",
        answer: "Una vez que nos entregas tu información (logo, fotos, textos), nuestro tiempo de entrega promedio es de 3 a 5 días hábiles. ¡Rapidísimo!",
    },
    {
        question: "¿Cómo funciona la auditoría con Inteligencia Artificial?",
        answer: "Nuestra herramienta analiza tu huella digital actual y optimizamos tu nuevo sitio con 'Datos Estructurados'. Esto facilita que IAs como ChatGPT o Gemini entiendan qué haces y puedan recomendarte cuando alguien pregunte por tus servicios.",
    }
]

export function Faq() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null)

    return (
        <section className="py-24 bg-secondary/30 relative overflow-hidden" id="faq">
            <div className="container mx-auto px-6 max-w-3xl relative z-10">
                <div className="text-center mb-16">
                    <span className="text-accent text-sm font-bold tracking-widest uppercase mb-2 block">
                        Resuelve tus dudas
                    </span>
                    <h2 className="text-3xl font-bold text-primary sm:text-4xl">
                        Preguntas Frecuentes
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="border border-border rounded-xl bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                        >
                            <button
                                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                            >
                                <span className="font-semibold text-foreground pr-8">{faq.question}</span>
                                <motion.div
                                    animate={{ rotate: activeIndex === index ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                                </motion.div>
                            </button>

                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-6 pb-6 text-muted-foreground leading-relaxed border-t border-border/50 pt-4">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-muted-foreground mb-4">¿Tienes más preguntas?</p>
                    <a
                        href="https://wa.me/524771397313?text=Hola,%20tengo%20una%20duda%20sobre%20el%20paquete%20web."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors"
                    >
                        <HelpCircle className="w-5 h-5" />
                        Escríbenos por WhatsApp
                    </a>
                </div>
            </div>
        </section>
    )
}
