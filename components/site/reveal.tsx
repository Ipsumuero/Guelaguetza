"use client"

import { useEffect } from "react"

// Entradas por sección: cada pieza marcada con data-reveal sube 24px y aparece
// cuando entra en pantalla. Solo se ocultan cuando este script ya está listo,
// así que sin JavaScript (o con movimiento reducido) la página llega completa.
export function RevealController() {
  useEffect(() => {
    const root = document.documentElement
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
    if (!("IntersectionObserver" in window) || els.length === 0) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in")
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: "0px 0px 15% 0px", threshold: 0.01 },
    )

    // Lo que ya está a la vista no se esconde.
    const vh = window.innerHeight
    for (const el of els) {
      const r = el.getBoundingClientRect()
      if (r.top < vh * 0.92 && r.bottom > 0) el.classList.add("is-in")
      else io.observe(el)
    }
    root.classList.add("reveal-ready")

    // Red de seguridad: si algo no llegó a mostrarse, se muestra.
    const t = window.setTimeout(() => els.forEach((el) => el.classList.add("is-in")), 12000)
    return () => {
      io.disconnect()
      window.clearTimeout(t)
    }
  }, [])
  return null
}
