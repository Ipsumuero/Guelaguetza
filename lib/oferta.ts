// Planes y precios en un solo lugar: la sección de planes y el chat leen de aquí.
// Fuente: documento "Guelaguetza: nueva oferta y textos de la página" (dic 2026).

export type Plan = {
  id: "presencia" | "redes" | "video" | "integral"
  nombre: string
  precio: string
  periodo: string
  resultado: string
  incluye: string[]
  letra: string
  boton: string
  mensaje: string
}

export const PLANES: Plan[] = [
  {
    id: "presencia",
    nombre: "Presencia",
    precio: "$500",
    periodo: "al mes, sin costo de entrada",
    resultado: "Que te encuentren en Google y en la IA con una página que atiende a tus clientes todo el día.",
    incluye: [
      "Página adaptada a celular",
      "Dominio a tu nombre por un año",
      "Hosting mientras el plan esté activo",
      "Alta en Google y buscadores de IA",
      "WhatsApp, Google Maps y chatbot 24/7",
    ],
    letra: "Contrato de 12 meses con pago mensual. Tú nos das logo, fotos y textos.",
    boton: "Quiero mi página",
    mensaje: "Hola, me interesa el plan Presencia de $500 al mes.",
  },
  {
    id: "redes",
    nombre: "Redes",
    precio: "$3,500",
    periodo: "al mes",
    resultado: "Que tu negocio se vea activo y profesional en redes todo el mes.",
    incluye: [
      "25 diseños para redes sociales al mes",
      "Página web informativa y su mantenimiento",
      "Si contratas 6 meses por adelantado ($21,000), cada mes un video anuncio de hasta 1 minuto de regalo",
    ],
    letra: "El anuncio se edita con tu material; no grabamos. Si un mes no llega material, ese anuncio no se acumula.",
    boton: "Quiero el plan Redes",
    mensaje: "Hola, me interesa el plan Redes de $3,500 al mes.",
  },
  {
    id: "video",
    nombre: "Video",
    precio: "$6,900",
    periodo: "al mes",
    resultado: "Que tu marca se mueva donde la gente más mira: en video.",
    incluye: [
      "Edición de 15 videos cortos al mes",
      "Un anuncio de hasta 1 minuto al mes",
      "Página web informativa y su mantenimiento",
    ],
    letra: "Editamos con las fotos y videos que nos compartes; no incluye grabación.",
    boton: "Quiero el plan Video",
    mensaje: "Hola, me interesa el plan Video de $6,900 al mes.",
  },
  {
    id: "integral",
    nombre: "Integral",
    precio: "A convenir",
    periodo: "según la ciudad de la activación",
    resultado: "Para negocios que quieren arrancar o renovarse completos, en pantalla y en la calle.",
    incluye: [
      "Logo o branding si lo necesitas",
      "Página web",
      "Diagnóstico de tu negocio y propuesta estratégica de regalo",
      "Si te conviene: flyers y promotoría de 2 días para invitación o degustación",
    ],
    letra: "Cobertura nacional, sujeta a evaluación de la zona.",
    boton: "Cotizar el Integral",
    mensaje: "Hola, me interesa el paquete Integral. ¿Me ayudan a cotizarlo?",
  },
]

export const ANUNCIO = {
  nombre: "Anuncio en video",
  precio: "$2,900",
  periodo: "pago único",
  descripcion: "Un anuncio de hasta 1 minuto listo para pautar.",
  letra: "Se edita con tu material; no incluye grabación.",
  mensaje: "Hola, me interesa el anuncio en video de $2,900.",
}

export const NOTA_PLANES =
  "Precios en pesos mexicanos. Los videos se editan con el material que nos compartes; no incluyen grabación. Mejoras o cambios a las páginas se cobran aparte. Cobertura nacional, sujeta a evaluación de la zona."
