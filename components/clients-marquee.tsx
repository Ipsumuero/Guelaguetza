"use client"

import Image from "next/image"
import { Marquee } from "@/components/animations"

const clients = [
    { name: "Sony", logo: "/clients/Logo Sony.JPG" },
    { name: "LG", logo: "/clients/lg.png" },
    { name: "Pepsico", logo: "/clients/pepsico.png" },
    { name: "P&G", logo: "/clients/pg.png" },
    { name: "Telcel", logo: "/clients/telcel.png" },
    { name: "Ferrero", logo: "/clients/ferrero.png" },
    { name: "Bayer", logo: "/clients/bayer.png" },
    { name: "Herdez", logo: "/clients/herdez.png" },
    { name: "Halls", logo: "/clients/halls.jpg" },
    { name: "Henkel", logo: "/clients/henkel.png" },
    { name: "Chupa Chups", logo: "/clients/Chupa-chups_logo.png" },
    { name: "Smart Fit", logo: "/clients/smart-fit-logo-0.png" },
    { name: "Femsa", logo: "/clients/femsa.png" },
    { name: "Philip Morris", logo: "/clients/piliph morris.png" },
    { name: "Promoda", logo: "/clients/promoda.png" },
    { name: "Svetia", logo: "/clients/svetia.png" },
    { name: "Clip", logo: "/clients/clip.jpg" },
    { name: "Molino La Fama", logo: "/clients/Molino la fama.png" },
    { name: "Lyncott", logo: "/clients/twitter_logo_Lyncott.png" },
]

export function ClientsMarquee() {
    return (
        <section className="py-16 bg-white overflow-hidden border-b border-gray-100">
            <div className="container mx-auto px-6 mb-10 text-center">
                <p className="text-lg md:text-xl font-medium text-muted-foreground uppercase tracking-widest">
                    La confianza se construye con resultados
                </p>
                <h3 className="text-2xl md:text-3xl font-bold text-primary mt-2">
                    Grandes marcas confían su legado en nosotros
                </h3>
            </div>

            <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
                <Marquee speed={40} className="[--duration:40s]">
                    {clients.map((client, index) => (
                        <div
                            key={index}
                            className="mx-8 flex items-center justify-center grayscale transition-all duration-300 hover:grayscale-0 opacity-70 hover:opacity-100"
                        >
                            <div className="relative h-16 w-32 md:h-20 md:w-40">
                                <Image
                                    src={client.logo}
                                    alt={`${client.name} logo`}
                                    fill
                                    className="object-contain"
                                    sizes="(max-width: 768px) 100px, 150px"
                                />
                            </div>
                        </div>
                    ))}
                </Marquee>

                {/* Gradients for smooth fade effect at edges */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white dark:from-background"></div>
                <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-white dark:from-background"></div>
            </div>
        </section>
    )
}
