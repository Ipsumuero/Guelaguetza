// Test gratuito: preguntas, puntos y diagnóstico.
// Fuente: documento "Guelaguetza: nueva oferta y textos de la página", sección del test.

export type Area =
  | "Ventaja competitiva"
  | "Que te encuentren"
  | "Página web"
  | "Redes"
  | "Video"
  | "Marca"
  | "Atención"
  | "Medición"
  | "Calle"

export type Opcion = { texto: string; puntos?: number }
export type Pregunta = { id: string; texto: string; opciones: Opcion[]; area?: Area }

export const PREGUNTAS: Pregunta[] = [
  {
    id: "giro",
    texto: "¿A qué se dedica tu negocio?",
    opciones: [
      { texto: "Comida y bebidas" },
      { texto: "Tienda o comercio" },
      { texto: "Servicios profesionales" },
      { texto: "Salud y belleza" },
      { texto: "Calzado, piel o manufactura" },
      { texto: "Otro" },
    ],
  },
  {
    id: "meta",
    texto: "¿Qué quieres lograr en los próximos 6 meses?",
    opciones: [
      { texto: "Conseguir clientes nuevos" },
      { texto: "Que regresen los que ya tengo" },
      { texto: "Lanzar un producto o abrir sucursal" },
      { texto: "Llevar gente a mi local o a un evento" },
      { texto: "Todavía no lo tengo claro" },
    ],
  },
  {
    id: "origen",
    area: "Medición",
    texto: "¿Sabes de dónde llegan tus clientes nuevos?",
    opciones: [
      { texto: "Sí, lo mido", puntos: 3 },
      { texto: "Tengo una idea", puntos: 2 },
      { texto: "No estoy seguro", puntos: 1 },
      { texto: "No sé", puntos: 0 },
    ],
  },
  {
    id: "web",
    area: "Página web",
    texto: "¿Tienes página web?",
    opciones: [
      { texto: "Sí, y me trae clientes", puntos: 3 },
      { texto: "Sí, pero casi nadie la visita o está vieja", puntos: 1 },
      { texto: "Solo tengo redes", puntos: 1 },
      { texto: "No tengo", puntos: 0 },
    ],
  },
  {
    id: "maps",
    area: "Que te encuentren",
    texto: "Si alguien busca tu giro en Google Maps cerca de ti, ¿apareces?",
    opciones: [
      { texto: "Sí, entre los primeros", puntos: 3 },
      { texto: "Aparezco, pero abajo", puntos: 2 },
      { texto: "No sé", puntos: 1 },
      { texto: "No aparezco", puntos: 0 },
    ],
  },
  {
    id: "redes",
    area: "Redes",
    texto: "¿Cada cuándo publicas en redes sociales?",
    opciones: [
      { texto: "Varias veces por semana", puntos: 3 },
      { texto: "Una vez por semana", puntos: 2 },
      { texto: "Cuando me acuerdo", puntos: 1 },
      { texto: "No publico", puntos: 0 },
    ],
  },
  {
    id: "video",
    area: "Video",
    texto: "¿Usas video en tus redes o anuncios?",
    opciones: [
      { texto: "Seguido", puntos: 3 },
      { texto: "A veces", puntos: 2 },
      { texto: "Casi nunca", puntos: 1 },
      { texto: "Nunca", puntos: 0 },
    ],
  },
  {
    id: "marca",
    area: "Marca",
    texto: "¿Tu logo y tus colores se ven igual en todos lados?",
    opciones: [
      { texto: "Sí, tengo reglas claras", puntos: 3 },
      { texto: "Más o menos", puntos: 2 },
      { texto: "Cada cosa se ve distinta", puntos: 1 },
      { texto: "No tengo logo", puntos: 0 },
    ],
  },
  {
    id: "ventaja",
    area: "Ventaja competitiva",
    texto: "¿Por qué te eligen a ti y no a la competencia?",
    opciones: [
      { texto: "Lo tengo claro y lo digo en mi publicidad", puntos: 3 },
      { texto: "Lo sé, pero no lo comunico", puntos: 2 },
      { texto: "Creo que por precio", puntos: 1 },
      { texto: "No lo sé", puntos: 0 },
    ],
  },
  {
    id: "atencion",
    area: "Atención",
    texto: "¿Qué tan rápido contestas el mensaje de un cliente?",
    opciones: [
      { texto: "En minutos, a cualquier hora", puntos: 3 },
      { texto: "El mismo día", puntos: 2 },
      { texto: "Al día siguiente o más", puntos: 1 },
      { texto: "A veces se me pasan", puntos: 0 },
    ],
  },
]

// Desempate: gana la que va primero en esta lista.
const ORDEN: Area[] = [
  "Ventaja competitiva",
  "Que te encuentren",
  "Página web",
  "Redes",
  "Video",
  "Marca",
  "Atención",
  "Medición",
]

export const RECOMENDACION: Record<Area, { texto: string; plan: string }> = {
  "Ventaja competitiva": {
    texto: "Escribe en una frase por qué te eligen y úsala en todo lo que publiques.",
    plan: "Integral (propuesta estratégica)",
  },
  "Que te encuentren": {
    texto: "Completa tu ficha de Google con fotos, horario y teléfono, y pide reseñas a tus clientes.",
    plan: "Presencia",
  },
  "Página web": {
    texto: "Una página sencilla con WhatsApp y mapa convierte búsquedas en clientes.",
    plan: "Presencia",
  },
  Redes: {
    texto: "Publicar poco pero cada semana funciona mejor que mucho de vez en cuando.",
    plan: "Redes",
  },
  Video: {
    texto: "Un video corto mostrando tu producto o tu equipo llega a más gente que una foto.",
    plan: "Video o Anuncio suelto",
  },
  Marca: {
    texto: "Usa siempre el mismo logo, colores y letra para que te reconozcan.",
    plan: "Integral (branding)",
  },
  Atención: {
    texto: "Un chatbot contesta al instante y te pasa al cliente listo por WhatsApp.",
    plan: "Presencia",
  },
  Medición: {
    texto: "Durante una semana pregunta a cada cliente nuevo cómo te encontró y anótalo.",
    plan: "Ninguno, es un consejo gratis",
  },
  Calle: {
    texto: "Una degustación o volanteo bien ubicado lleva gente a tu puerta.",
    plan: "Integral (calle)",
  },
}

export const NIVELES = [
  { min: 70, nombre: "Listo para crecer", mensaje: "Tu base está firme. Ahora toca invertir en publicidad para llegar a más gente." },
  { min: 40, nombre: "En camino", mensaje: "Vas bien, pero hay clientes que todavía no te encuentran. Estas tres cosas harían la diferencia." },
  { min: 0, nombre: "Por despegar", mensaje: "Hay mucho que puedes ganar con pasos sencillos. Empieza por estas tres cosas." },
]

export type Resultado = {
  calificacion: number
  nivel: (typeof NIVELES)[number]
  porArea: Partial<Record<Area, number>>
  areas: Area[]
}

/** respuestas[i] es el índice de la opción elegida en PREGUNTAS[i]. */
export function calcular(respuestas: number[]): Resultado {
  const porArea: Partial<Record<Area, number>> = {}
  let puntos = 0
  PREGUNTAS.forEach((p, i) => {
    if (!p.area) return
    const v = p.opciones[respuestas[i]]?.puntos ?? 0
    porArea[p.area] = v
    puntos += v
  })
  const calificacion = Math.round((puntos * 100) / 24)
  const nivel = NIVELES.find((n) => calificacion >= n.min) ?? NIVELES[NIVELES.length - 1]

  const areas = [...ORDEN]
    .sort((a, b) => (porArea[a] ?? 0) - (porArea[b] ?? 0) || ORDEN.indexOf(a) - ORDEN.indexOf(b))
    .slice(0, 3)

  // Quien quiere llevar gente a su local o a un evento recibe la recomendación de calle en tercer lugar.
  if (respuestas[1] === 3) areas[2] = "Calle"

  return { calificacion, nivel, porArea, areas }
}
