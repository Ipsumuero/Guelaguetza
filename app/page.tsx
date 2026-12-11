import { Portada } from "@/components/cap/portada"
import { Marcas } from "@/components/cap/marcas"
import { Archivo } from "@/components/cap/archivo"
import { Calle } from "@/components/cap/calle"
import { Test } from "@/components/cap/test"
import { Planes } from "@/components/cap/planes"
import { Servicios } from "@/components/cap/servicios"
import { Eventos } from "@/components/cap/eventos"
import { Nosotros } from "@/components/cap/nosotros"
import { Preguntas } from "@/components/cap/preguntas"
import { Contacto } from "@/components/cap/contacto"
import { Pie } from "@/components/cap/pie"
import { Chat } from "@/components/cap/chat"
import { RevealController } from "@/components/site/reveal"

// Rediseño "capítulos de color" (dic 2026): cada sección es un cartel de un solo color,
// con los colores de la calle: el cielo y el naranja de la valla y de los uniformes de los promotores.
export default function Home() {
  return (
    <>
      <Portada />
      <main id="contenido">
        <Marcas />
        <Archivo />
        <Calle />
        <Test />
        <Planes />
        <Servicios />
        <Eventos />
        <Nosotros />
        <Preguntas />
        <Contacto />
      </main>
      <Pie />
      <Chat />
      <RevealController />
    </>
  )
}
