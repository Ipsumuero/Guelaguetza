"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { MapPin, Phone, Mail } from "lucide-react"
import { FadeIn, StaggerContainer, staggerItemVariants } from "./animations"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    message: "",
  })
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  const inputClasses = `w-full rounded-sm border-0 bg-white px-4 py-3 text-sm text-foreground shadow-sm placeholder:text-muted-foreground focus:outline-none transition-all duration-300`

  return (
    <section id="contacto" className="relative overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-200 via-gray-100 to-gray-200" />

      {/* Decorative animated swirl */}
      <motion.div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.04 }}
        viewport={{ once: true }}
      >
        <motion.svg
          className="absolute right-0 top-0 h-[800px] w-[800px] text-primary"
          viewBox="0 0 400 400"
          fill="none"
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        >
          <path
            d="M200 20 Q380 80 320 200 Q260 320 200 380 Q140 320 80 200 Q20 80 200 20"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
        </motion.svg>
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <FadeIn className="text-center">
          <h2 className="font-serif text-4xl font-bold uppercase tracking-widest text-primary lg:text-5xl">
            Contacto
          </h2>
          <motion.div
            className="mx-auto mt-4 h-0.5 bg-accent"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <p className="mt-6 text-muted-foreground">
            Agradecemos el que nos envíe sus comentarios, preguntas y/o sugerencias.
            <br />
            Por favor llene la siguiente forma con sus datos:
          </p>
        </FadeIn>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          {/* Left: Contact Info */}
          <StaggerContainer staggerDelay={0.1}>
            <div className="space-y-8">
              {[
                {
                  icon: MapPin,
                  title: "Ubicación",
                  content: "León, Guanajuato, México",
                },
                {
                  icon: Phone,
                  title: "Teléfonos",
                  content: "Fijo: (477) 637 94 35\n       (477) 637 94 36\nNextel: (477) 250 24 76",
                },
                {
                  icon: Mail,
                  title: "Correo Electrónico",
                  content: "info@guelaguetzaonline.com",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  variants={staggerItemVariants}
                  className="flex items-start gap-4 group"
                >
                  <motion.div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <item.icon className="h-5 w-5" />
                  </motion.div>
                  <div>
                    <h3 className="font-bold uppercase tracking-wide text-primary group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground whitespace-pre-line">
                      {item.content}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </StaggerContainer>

          {/* Right: Contact Form */}
          <FadeIn direction="right">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <motion.div
                  animate={{
                    scale: focusedField === "name" ? 1.02 : 1,
                    boxShadow: focusedField === "name" ? "0 4px 20px rgba(0,0,0,0.1)" : "0 1px 3px rgba(0,0,0,0.1)",
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <input
                    type="text"
                    name="name"
                    placeholder="Tu nombre"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    className={inputClasses}
                  />
                </motion.div>
                <motion.div
                  animate={{
                    scale: focusedField === "email" ? 1.02 : 1,
                    boxShadow: focusedField === "email" ? "0 4px 20px rgba(0,0,0,0.1)" : "0 1px 3px rgba(0,0,0,0.1)",
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <input
                    type="email"
                    name="email"
                    placeholder="Correo Electrónico"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    className={inputClasses}
                  />
                </motion.div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <motion.div
                  animate={{
                    scale: focusedField === "phone" ? 1.02 : 1,
                    boxShadow: focusedField === "phone" ? "0 4px 20px rgba(0,0,0,0.1)" : "0 1px 3px rgba(0,0,0,0.1)",
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Número de Teléfono"
                    value={formData.phone}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("phone")}
                    onBlur={() => setFocusedField(null)}
                    className={inputClasses}
                  />
                </motion.div>
                <motion.div
                  animate={{
                    scale: focusedField === "city" ? 1.02 : 1,
                    boxShadow: focusedField === "city" ? "0 4px 20px rgba(0,0,0,0.1)" : "0 1px 3px rgba(0,0,0,0.1)",
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <input
                    type="text"
                    name="city"
                    placeholder="Ciudad y Estado"
                    value={formData.city}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("city")}
                    onBlur={() => setFocusedField(null)}
                    className={inputClasses}
                  />
                </motion.div>
              </div>
              <motion.div
                animate={{
                  scale: focusedField === "message" ? 1.01 : 1,
                  boxShadow: focusedField === "message" ? "0 4px 20px rgba(0,0,0,0.1)" : "0 1px 3px rgba(0,0,0,0.1)",
                }}
                transition={{ duration: 0.2 }}
              >
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Mensaje"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  className={`${inputClasses} resize-none`}
                />
              </motion.div>
              <div className="flex justify-end">
                <motion.button
                  type="submit"
                  className="group relative overflow-hidden rounded-sm bg-primary px-8 py-3 text-sm font-semibold uppercase tracking-widest text-white"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10">Enviar</span>
                  <motion.div
                    className="absolute inset-0 bg-accent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              </div>
            </form>
          </FadeIn>
        </div>

        {/* Coverage Map Placeholder */}
        <FadeIn delay={0.3} className="mt-16">
          <motion.div
            className="relative h-[400px] overflow-hidden rounded-2xl bg-primary flex flex-col items-center justify-center text-center p-8 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#0b4681] to-[#052b52]"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
          >
            {/* Abstract map representation since generation failed */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <svg viewBox="0 0 400 300" className="w-full h-full">
                <path d="M100,50 L300,50 L350,150 L250,250 L100,220 L50,150 Z" fill="currentColor" stroke="white" strokeWidth="1" />
              </svg>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="relative z-10"
            >
              <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 uppercase tracking-tighter">
                Cobertura total a nivel nacional
              </h3>
              <p className="text-accent font-medium tracking-widest uppercase text-sm">
                Llegamos a todo México con soluciones de marketing efectivas
              </p>
            </motion.div>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  )
}
