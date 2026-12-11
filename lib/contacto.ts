// Datos de contacto en un solo lugar: si cambia un número, se cambia aquí.
export const WHATSAPP = "524771397313"
export const WHATSAPP_VISIBLE = "477 139 7313"
export const EMAIL = "info@guelaguetzaonline.com"
export const TELEFONOS = ["(477) 637 94 35", "(477) 637 94 36"]
export const CIUDAD = "León, Guanajuato"
export const FUNDADA = 1992

export function wa(text: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`
}

// Navegación: cada enlace lleva el color del capítulo al que lleva (de claro a oscuro).
export const LINKS = [
  { label: "Test gratis", href: "#test", color: "var(--cielo)", ink: "var(--negro)" },
  { label: "Servicios", href: "#servicios", color: "var(--arena)", ink: "var(--negro)" },
  { label: "Eventos", href: "#eventos", color: "var(--naranja)", ink: "var(--negro)" },
  { label: "Contacto", href: "#contacto", color: "var(--rosa)", ink: "var(--blanco)" },
  { label: "Planes", href: "#planes", color: "var(--tinta)", ink: "var(--papel)" },
]
