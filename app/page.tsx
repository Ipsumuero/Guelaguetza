import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
// import { Services } from "@/components/services" // Deprecated for now
import { DigitalSolutions } from "@/components/digital-solutions"
import { ClientsMarquee } from "@/components/clients-marquee"
import { ValueProposition } from "@/components/value-proposition"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { Chatbot } from "@/components/chatbot"
import { SeoAnalyzer } from "@/components/seo-analyzer"
import { Faq } from "@/components/faq"
import { WhatIsMarketing } from "@/components/what-is-marketing"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SeoAnalyzer />
        <ClientsMarquee />
        <DigitalSolutions />
        <WhatIsMarketing />
        <ValueProposition />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}
