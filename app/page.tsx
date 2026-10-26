import { Hero } from "@/components/site/hero"
import { Audit } from "@/components/site/audit"
import { Clients } from "@/components/site/clients"
import { Street } from "@/components/site/street"
import { Archive } from "@/components/site/archive"
import { Services } from "@/components/site/services"
import { Offer } from "@/components/site/offer"
import { About } from "@/components/site/about"
import { Faq } from "@/components/site/faq"
import { Contact } from "@/components/site/contact"
import { SiteFooter } from "@/components/site/footer"
import { RevealController } from "@/components/site/reveal"
import { Chatbot } from "@/components/chatbot"

// Rediseño 2026. Los componentes anteriores (navbar, hero, digital-solutions, etc.)
// siguen en /components por si se quieren consultar, pero ya no se usan aquí.
export default function Home() {
  return (
    <>
      <Hero />
      <main id="contenido">
        <Audit />
        <Clients />
        <Street />
        <Archive />
        <Services />
        <Offer />
        <About />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <Chatbot />
      <RevealController />
    </>
  )
}
