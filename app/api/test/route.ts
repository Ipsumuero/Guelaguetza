import { NextResponse } from "next/server"

// Guarda cada test contestado en Supabase, en la tabla "test_respuestas" (ver supabase/test_respuestas.sql).
// Mientras no estén puestas las variables SUPABASE_URL y SUPABASE_KEY, no guarda nada y responde
// { guardado: false }; el visitante igual llega a WhatsApp con el resumen de sus respuestas.

const limpio = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "")

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Datos no válidos" }, { status: 400 })
  }

  const fila = {
    nombre: limpio(body.nombre, 120),
    negocio: limpio(body.negocio, 160),
    whatsapp: limpio(body.whatsapp, 30).replace(/[^\d+ ]/g, ""),
    calificacion: Math.max(0, Math.min(100, Number(body.calificacion) || 0)),
    nivel: limpio(body.nivel, 40),
    puntos_por_area: typeof body.puntos_por_area === "object" ? body.puntos_por_area : null,
    respuestas: Array.isArray(body.respuestas) ? body.respuestas.slice(0, 20) : null,
    recomendaciones: Array.isArray(body.recomendaciones) ? body.recomendaciones.slice(0, 5) : null,
  }
  if (!fila.nombre || !fila.negocio || !fila.whatsapp) {
    return NextResponse.json({ error: "Faltan datos de contacto" }, { status: 400 })
  }

  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_KEY
  if (!url || !key) return NextResponse.json({ guardado: false })

  try {
    const r = await fetch(`${url.replace(/\/$/, "")}/rest/v1/test_respuestas`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(fila),
    })
    return NextResponse.json({ guardado: r.ok }, { status: r.ok ? 200 : 502 })
  } catch {
    return NextResponse.json({ guardado: false }, { status: 502 })
  }
}
