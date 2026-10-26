"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X, Send, Phone } from "lucide-react"

interface Message {
    id: number
    text: string
    isBot: boolean
    options?: ChatOption[]
}

interface ChatOption {
    id: string
    label: string
    response: string
    followUpOptions?: ChatOption[]
}

const marketingTips: ChatOption[] = [
    {
        id: "redes",
        label: "Redes Sociales",
        response: "¡Las redes sociales son clave! Aquí algunos tips:\n\n• Publica consistentemente (3-5 veces por semana)\n• Usa contenido visual atractivo\n• Interactúa con tu audiencia respondiendo comentarios\n• Aprovecha las Stories y Reels para mayor alcance\n• Analiza tus métricas para optimizar",
    },
    {
        id: "seo",
        label: "SEO y Posicionamiento",
        response: "El SEO es fundamental para ser encontrado:\n\n• Investiga palabras clave relevantes para tu negocio\n• Optimiza títulos y descripciones de tu web\n• Crea contenido de valor regularmente\n• Mejora la velocidad de carga de tu sitio\n• Consigue enlaces de calidad hacia tu web",
    },
    {
        id: "publicidad",
        label: "Publicidad Digital",
        response: "Maximiza tu inversión en publicidad:\n\n• Define claramente tu público objetivo\n• Empieza con presupuestos pequeños y escala\n• A/B testing en todos tus anuncios\n• Usa retargeting para recuperar visitantes\n• Mide el ROI de cada campaña",
    },
    {
        id: "branding",
        label: "Branding",
        response: "Tu marca es tu identidad:\n\n• Define tu propuesta de valor única\n• Mantén consistencia en todos los canales\n• Cuenta una historia que conecte emocionalmente\n• Invierte en diseño profesional\n• Escucha y adapta según el feedback de clientes",
    },
    {
        id: "email",
        label: "Email Marketing",
        response: "El email sigue siendo muy efectivo:\n\n• Construye tu lista de forma orgánica\n• Segmenta a tu audiencia\n• Personaliza los asuntos de tus emails\n• Ofrece valor, no solo promociones\n• Automatiza secuencias de bienvenida y seguimiento",
    },
]

const WHATSAPP_NUMBER = "524771397313"
const WHATSAPP_MESSAGE = "Hola, me gustaría recibir asesoría de marketing digital"

export function Chatbot() {
    const [isOpen, setIsOpen] = useState(false)
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            text: "¡Hola! Soy el asistente de Guelaguetza. ¿En qué tema de marketing digital te gustaría recibir tips?",
            isBot: true,
            options: marketingTips,
        },
    ])
    const [isTyping, setIsTyping] = useState(false)
    // El botón aparece cuando ya pasó la portada (ahí la acción principal está abajo a la derecha).
    const [pastHero, setPastHero] = useState(false)
    useEffect(() => {
        const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.75)
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])
    const messagesEndRef = useRef<HTMLDivElement>(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const handleOptionClick = (option: ChatOption) => {
        // Add user message
        const userMessage: Message = {
            id: Date.now(),
            text: option.label,
            isBot: false,
        }
        setMessages((prev) => [...prev, userMessage])

        // Show typing indicator
        setIsTyping(true)

        // Add bot response after delay
        setTimeout(() => {
            setIsTyping(false)
            const botMessage: Message = {
                id: Date.now() + 1,
                text: option.response,
                isBot: true,
            }
            setMessages((prev) => [...prev, botMessage])

            // Add follow-up message with options
            setTimeout(() => {
                const followUpMessage: Message = {
                    id: Date.now() + 2,
                    text: "¿Te gustaría saber sobre otro tema? O si prefieres asesoría personalizada, ¡contáctanos por WhatsApp!",
                    isBot: true,
                    options: marketingTips,
                }
                setMessages((prev) => [...prev, followUpMessage])
            }, 500)
        }, 1000)
    }

    const openWhatsApp = () => {
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
        window.open(url, "_blank")
    }

    const resetChat = () => {
        setMessages([
            {
                id: 1,
                text: "¡Hola! Soy el asistente de Guelaguetza. ¿En qué tema de marketing digital te gustaría recibir tips?",
                isBot: true,
                options: marketingTips,
            },
        ])
    }

    return (
        <>
            {/* Floating Chat Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="chat-fab fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl"
                data-hidden={!pastHero && !isOpen}
                tabIndex={!pastHero && !isOpen ? -1 : 0}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={isOpen ? "Cerrar chat" : "Abrir chat"}
            >
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div
                            key="close"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <X className="h-6 w-6" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="chat"
                            initial={{ rotate: 90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: -90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <MessageCircle className="h-6 w-6" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] overflow-hidden rounded-2xl bg-card shadow-2xl border border-border"
                    >
                        {/* Header */}
                        <div className="bg-primary px-4 py-4 text-primary-foreground">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                                    <MessageCircle className="h-5 w-5 text-accent-foreground" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">Asistente Guelaguetza</h3>
                                    <p className="text-xs opacity-80">Tips de Marketing Digital</p>
                                </div>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="h-[350px] overflow-y-auto p-4 space-y-4 bg-background">
                            {messages.map((message) => (
                                <motion.div
                                    key={message.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
                                >
                                    <div
                                        className={`max-w-[85%] rounded-2xl px-4 py-3 ${message.isBot
                                                ? "bg-secondary text-secondary-foreground rounded-bl-md"
                                                : "bg-primary text-primary-foreground rounded-br-md"
                                            }`}
                                    >
                                        <p className="text-sm whitespace-pre-line">{message.text}</p>

                                        {/* Options */}
                                        {message.options && (
                                            <div className="mt-3 flex flex-wrap gap-2">
                                                {message.options.map((option) => (
                                                    <button
                                                        key={option.id}
                                                        onClick={() => handleOptionClick(option)}
                                                        className="rounded-full bg-accent/20 px-3 py-1.5 text-xs font-medium text-accent-foreground hover:bg-accent/30 transition-colors border border-accent/30"
                                                    >
                                                        {option.label}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}

                            {/* Typing Indicator */}
                            {isTyping && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex justify-start"
                                >
                                    <div className="bg-secondary rounded-2xl rounded-bl-md px-4 py-3">
                                        <div className="flex gap-1">
                                            <motion.div
                                                className="h-2 w-2 rounded-full bg-muted-foreground"
                                                animate={{ y: [0, -5, 0] }}
                                                transition={{ duration: 0.5, repeat: Infinity, delay: 0 }}
                                            />
                                            <motion.div
                                                className="h-2 w-2 rounded-full bg-muted-foreground"
                                                animate={{ y: [0, -5, 0] }}
                                                transition={{ duration: 0.5, repeat: Infinity, delay: 0.1 }}
                                            />
                                            <motion.div
                                                className="h-2 w-2 rounded-full bg-muted-foreground"
                                                animate={{ y: [0, -5, 0] }}
                                                transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }}
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Footer with WhatsApp Button */}
                        <div className="border-t border-border bg-card p-4">
                            <button
                                onClick={openWhatsApp}
                                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 font-medium text-white hover:bg-[#20BD5A] transition-colors"
                            >
                                <Phone className="h-5 w-5" />
                                <span>Contactar por WhatsApp</span>
                            </button>
                            <button
                                onClick={resetChat}
                                className="mt-2 w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Reiniciar conversación
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
