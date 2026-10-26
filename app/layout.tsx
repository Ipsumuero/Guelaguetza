import React from "react"
import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import "./site.css"


export const metadata: Metadata = {
  metadataBase: new URL("https://guelaguetza-marketing.com"),
  title: "Guelaguetza | Mercadotecnia, eventos y promociones en León",
  description:
    "Agencia de mercadotecnia, eventos y promociones en León, Guanajuato, desde 1992. Páginas web, posicionamiento en Google y en IA, y una auditoría gratuita de tu presencia digital.",
  applicationName: "Guelaguetza Marketing",
  authors: [{ name: "Guelaguetza" }],
  generator: "Next.js",
  keywords: ["marketing digital", "agencia de marketing", "eventos corporativos", "promociones", "publicidad", "León", "Guanajuato", "México", "SEO", "posicionamiento en IA", "redes sociales"],
  referrer: "origin-when-cross-origin",
  creator: "Guelaguetza",
  publisher: "Guelaguetza",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Guelaguetza",
  },
  openGraph: {
    title: "Guelaguetza | Mercadotecnia, eventos y promociones",
    description:
      "Desde 1992 poniendo marcas frente a la gente. Ahora también en Google y en la inteligencia artificial.",
    url: "https://guelaguetza-marketing.com",
    siteName: "Guelaguetza",
    locale: "es_MX",
    type: "website",
    images: [{ url: "/assets/obra/valla-feria-guau-3x2.jpg", width: 1500, height: 1000, alt: "Valla móvil de Guelaguetza en una calle de León" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guelaguetza | Mercadotecnia, eventos y promociones",
    description: "Agencia de mercadotecnia, eventos y promociones en León, Gto.",
  },
}

export const viewport: Viewport = {
  themeColor: "#110d20",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MarketingAgency",
  name: "Guelaguetza",
  image: "https://guelaguetza-marketing.com/logo.png",
  "@id": "https://guelaguetza-marketing.com",
  url: "https://guelaguetza-marketing.com",
  telephone: "+524771397313",
  email: "info@guelaguetzaonline.com",
  foundingDate: "1992",
  areaServed: "MX",
  address: {
    "@type": "PostalAddress",
    addressLocality: "León",
    addressRegion: "Guanajuato",
    addressCountry: "MX",
  },
  sameAs: [
    "https://www.facebook.com/guelaguetza",
    "https://www.instagram.com/guelaguetza",
    "https://www.linkedin.com/company/guelaguetza",
  ],
  priceRange: "$$",
  description:
    "Agencia de mercadotecnia, eventos y promociones en León, Guanajuato, desde 1992.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        {/* Schibsted Grotesk (SIL Open Font License), servida desde /public/fonts */}
        <link rel="preload" href="/fonts/SchibstedGrotesk-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="site" suppressHydrationWarning>
        {/* Datos estructurados en el HTML del servidor, donde Google y los motores de IA sí los leen */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        {/* Las métricas de Vercel solo se cargan cuando el sitio corre en Vercel */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  )
}
