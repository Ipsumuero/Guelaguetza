"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Globe, AlertTriangle, CheckCircle, Smartphone, Cpu, ShieldCheck, MapPin, Facebook, Instagram, Linkedin, MessageCircle, Video, Store } from "lucide-react"

interface AnalysisResult {
    url?: string
    businessName?: string
    mode: "website" | "no-website"
    scores: {
        seo: number
        ai: number
    }
    details: any
}

export function SeoAnalyzer() {
    const [mode, setMode] = useState<"website" | "no-website">("website")

    // Website Mode State
    const [url, setUrl] = useState("")

    // No-Website Mode State
    const [businessName, setBusinessName] = useState("")
    const [businessType, setBusinessType] = useState("")
    const [selectedSocials, setSelectedSocials] = useState<string[]>([])

    const [isLoading, setIsLoading] = useState(false)
    const [result, setResult] = useState<AnalysisResult | null>(null)
    const [error, setError] = useState("")

    const socialOptions = [
        { id: "facebook", label: "Facebook", icon: Facebook },
        { id: "instagram", label: "Instagram", icon: Instagram },
        { id: "tiktok", label: "TikTok", icon: Video },
        { id: "linkedin", label: "LinkedIn", icon: Linkedin },
        { id: "maps", label: "Google Maps", icon: MapPin },
        { id: "youtube", label: "YouTube", icon: Video },
    ]

    const toggleSocial = (id: string) => {
        setSelectedSocials(prev =>
            prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
        )
    }

    const handleAnalyze = async (e: React.FormEvent) => {
        e.preventDefault()
        if (mode === "website" && !url) return
        if (mode === "no-website" && !businessName) return

        setIsLoading(true)
        setError("")
        setResult(null)

        try {
            const body = mode === "website"
                ? { mode, url }
                : { mode, businessName, businessType, socials: selectedSocials }

            const res = await fetch("/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            })

            if (!res.ok) throw new Error("No se pudo realizar el análisis.")

            const data = await res.json()
            setResult(data)
        } catch (err: any) {
            setError(err.message || "Ocurrió un error inesperado.")
        } finally {
            setIsLoading(false)
        }
    }

    const getScoreColor = (score: number) => {
        if (score >= 80) return "text-green-500"
        if (score >= 50) return "text-yellow-500"
        return "text-red-500"
    }

    const getRecommendation = (result: AnalysisResult) => {
        const score = result.scores.ai

        if (result.mode === "no-website") {
            if (score >= 50) return {
                title: "Influencer sin Casa Propia",
                desc: "Tienes una gran comunidad prestada, pero tu negocio depende de algoritmos externos.",
                cta: "Crear mi Hub Digital",
                color: "bg-yellow-600 hover:bg-yellow-700",
                whatsappMessage: `Hola, mi negocio ${result.businessName} tiene presencia en redes pero no tengo web. Quiero centralizar mis ventas.`
            }
            if (score >= 20) return {
                title: "Vives en Casa Ajena",
                desc: "Tus clientes te encuentran en redes, pero no tienes un activo digital propio.",
                cta: "Profesionalizar mi negocio",
                color: "bg-orange-600 hover:bg-orange-700",
                whatsappMessage: `Hola, soy ${result.businessName}. Tengo redes pero necesito una página web profesional.`
            }
            return {
                title: "Fantasma Digital",
                desc: "Tu negocio es invisible para Google y la Inteligencia Artificial.",
                cta: "Existir en Internet Hoy",
                color: "bg-red-600 hover:bg-red-700 animate-pulse",
                whatsappMessage: `URGENTE: Mi negocio ${result.businessName} no aparece en internet. Necesito ayuda inmediata.`
            }
        }

        // Website Mode Recommendations
        if (score >= 80)
            return {
                title: "¡Excelente Base Técnica!",
                desc: "Estás listo para campañas de alto impacto.",
                cta: "Consultar servicios de pauta",
                color: "bg-blue-600 hover:bg-blue-700",
                whatsappMessage:
                    "Hola, mi sitio web tiene un score alto (80+). Me interesa potenciarlo con pauta publicitaria.",
            }
        if (score >= 50)
            return {
                title: "Tienes presencia, pero pierdes oportunidades.",
                desc: "Tu básico está bien, falta estrategia avanzada.",
                cta: "Llevar estrategia al siguiente nivel",
                color: "bg-yellow-600 hover:bg-yellow-700",
                whatsappMessage:
                    "Hola, mi sitio web tiene un score medio. Me gustaría optimizar mi estrategia digital.",
            }
        return {
            title: "⚠️ Invisible para la Inteligencia Artificial",
            desc: "Tu competencia aparece en ChatGPT, tú no.",
            cta: "Quiero aparecer en la IA Hoy",
            color: "bg-red-600 hover:bg-red-700 animate-pulse",
            whatsappMessage: "URGENTE: Mi sitio web no es visible para la IA. Necesito ayuda.",
        }
    }

    return (
        <section className="py-24 bg-secondary/30 relative overflow-hidden" id="auditoria">
            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-3xl mx-auto text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-accent text-sm font-bold tracking-widest uppercase">
                            Auditoría Gratuita
                        </span>
                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            ¿Tu negocio es visible para la IA?
                        </h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Analiza en tiempo real si tu negocio está optimizado para la era digital.
                        </p>
                    </motion.div>
                </div>

                <div className="max-w-2xl mx-auto">
                    {/* Toggle Mode */}
                    <div className="flex justify-center mb-8">
                        <div className="bg-background rounded-full p-1 border border-border shadow-sm inline-flex">
                            <button
                                onClick={() => { setMode("website"); setResult(null); }}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${mode === "website" ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground"
                                    }`}
                            >
                                Tengo Página Web
                            </button>
                            <button
                                onClick={() => { setMode("no-website"); setResult(null); }}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${mode === "no-website" ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground"
                                    }`}
                            >
                                No tengo Página Web
                            </button>
                        </div>
                    </div>

                    <form onSubmit={handleAnalyze} className="bg-card p-6 rounded-2xl border border-border shadow-lg">
                        {mode === "website" ? (
                            <div className="relative flex items-center">
                                <Globe className="absolute left-4 text-muted-foreground w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Ej: tu-negocio.com"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    className="w-full pl-12 pr-32 py-4 rounded-xl border border-border bg-background shadow-inner focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                                />
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="absolute right-2 top-2 bottom-2 bg-primary text-primary-foreground px-6 rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors disabled:opacity-70"
                                >
                                    {isLoading ? "Analizando..." : "Auditar"}
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Nombre del Negocio</label>
                                        <div className="relative">
                                            <Store className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                            <input
                                                type="text"
                                                placeholder="Ej: Taquería El Pastor"
                                                value={businessName}
                                                onChange={(e) => setBusinessName(e.target.value)}
                                                className="w-full pl-10 px-4 py-2 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent outline-none"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Giro / Actividad</label>
                                        <input
                                            type="text"
                                            placeholder="Ej: Restaurante, Consultorio..."
                                            value={businessType}
                                            onChange={(e) => setBusinessType(e.target.value)}
                                            className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-sm font-medium">¿Dónde tienes presencia actualmente?</label>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                        {socialOptions.map((social) => {
                                            const Icon = social.icon
                                            const isSelected = selectedSocials.includes(social.id)
                                            return (
                                                <button
                                                    key={social.id}
                                                    type="button"
                                                    onClick={() => toggleSocial(social.id)}
                                                    className={`flex items-center gap-2 p-3 rounded-lg border transition-all ${isSelected
                                                            ? "border-accent bg-accent/10 text-accent-foreground"
                                                            : "border-border bg-background text-muted-foreground hover:bg-secondary"
                                                        }`}
                                                >
                                                    <Icon className="w-4 h-4" />
                                                    <span className="text-xs font-medium">{social.label}</span>
                                                </button>
                                            )
                                        })}
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
                                >
                                    {isLoading ? (
                                        <>
                                            <Search className="w-4 h-4 animate-spin" />
                                            Rastreando Huella Digital...
                                        </>
                                    ) : (
                                        "Analizar Presencia Digital"
                                    )}
                                </button>
                            </div>
                        )}
                    </form>

                    {error && (
                        <div className="mt-4 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm text-center">
                            {error}
                        </div>
                    )}
                </div>

                <AnimatePresence>
                    {result && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="mt-12 max-w-4xl mx-auto grid md:grid-cols-2 gap-8"
                        >
                            {/* Score Cards */}
                            <div className="bg-card p-8 rounded-2xl shadow-xl border border-border">
                                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                    <Search className="w-5 h-5 text-accent" />
                                    Resultados del Análisis
                                </h3>

                                <div className="space-y-6">
                                    {/* SEO Score */}
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <span className="font-medium text-muted-foreground">Competitividad Digital</span>
                                            <span className={`font-bold ${getScoreColor(result.scores.seo)}`}>
                                                {result.scores.seo}/100
                                            </span>
                                        </div>
                                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${result.scores.seo}%` }}
                                                transition={{ duration: 1, delay: 0.2 }}
                                                className={`h-full ${result.scores.seo >= 80 ? "bg-green-500" : result.scores.seo >= 50 ? "bg-yellow-500" : "bg-red-500"
                                                    }`}
                                            />
                                        </div>
                                    </div>

                                    {/* AI Score (or Footprint) */}
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <span className="font-medium text-muted-foreground">
                                                {result.mode === 'website' ? "Visibilidad IA (GEO)" : "Huella Digital"}
                                            </span>
                                            <span className={`font-bold ${getScoreColor(result.scores.ai)}`}>
                                                {result.scores.ai}/100
                                            </span>
                                        </div>
                                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${result.scores.ai}%` }}
                                                transition={{ duration: 1, delay: 0.4 }}
                                                className={`h-full ${result.scores.ai >= 80 ? "bg-green-500" : result.scores.ai >= 50 ? "bg-yellow-500" : "bg-red-500"
                                                    }`}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8 space-y-3">
                                    {result.mode === 'website' ? (
                                        <>
                                            <div className="flex items-center gap-3 text-sm">
                                                {result.details.jsonLd.present ? (
                                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                                ) : (
                                                    <AlertTriangle className="w-4 h-4 text-red-500" />
                                                )}
                                                <span className={result.details.jsonLd.present ? "text-foreground" : "text-muted-foreground"}>
                                                    Datos Estructurados (JSON-LD)
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-3 text-sm">
                                                {result.details.openGraph.present ? (
                                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                                ) : (
                                                    <AlertTriangle className="w-4 h-4 text-red-500" />
                                                )}
                                                <span className={result.details.openGraph.present ? "text-foreground" : "text-muted-foreground"}>
                                                    Open Graph (Redes Sociales)
                                                </span>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="flex items-center gap-3 text-sm">
                                                <CheckCircle className="w-4 h-4 text-accent" />
                                                <span className="text-foreground">Análisis de Redes Sociales Completado</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-sm">
                                                {result.scores.ai > 20 ? (
                                                    <CheckCircle className="w-4 h-4 text-yellow-500" />
                                                ) : (
                                                    <AlertTriangle className="w-4 h-4 text-red-500" />
                                                )}
                                                <span className="text-muted-foreground">
                                                    {result.scores.ai > 20 ? "Presencia externa detectada" : "Sin presencia online detectada"}
                                                </span>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Recommendation CTA */}
                            <div className="bg-primary text-primary-foreground p-8 rounded-2xl shadow-xl flex flex-col justify-center items-center text-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-accent/10 opacity-20 pointer-events-none" />

                                {result.scores.ai < 50 ? (
                                    <AlertTriangle className="w-16 h-16 text-red-500 mb-4" />
                                ) : result.scores.ai < 80 ? (
                                    <Cpu className="w-16 h-16 text-yellow-500 mb-4" />
                                ) : (
                                    <ShieldCheck className="w-16 h-16 text-green-500 mb-4" />
                                )}

                                <h3 className="text-2xl font-bold mb-2">
                                    {getRecommendation(result).title}
                                </h3>
                                <p className="text-primary-foreground/80 mb-8">
                                    {getRecommendation(result).desc}
                                </p>

                                <a
                                    href={`https://wa.me/524771397313?text=${encodeURIComponent(
                                        getRecommendation(result).whatsappMessage
                                    )}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`px-8 py-4 rounded-full font-bold text-white shadow-lg transition-all transform hover:scale-105 ${getRecommendation(result).color
                                        }`}
                                >
                                    {getRecommendation(result).cta}
                                </a>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    )
}
