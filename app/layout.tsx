import React from "react"
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import './globals.css'

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: 'Guelaguetza | Agencia de Marketing Digital, Eventos y Promociones',
  description: 'Agencia de marketing digital con más de 30 años de experiencia en México. Expertos en estrategias digitales, organización de eventos, promociones y posicionamiento de marca. Creatividad y resultados.',
  applicationName: 'Guelaguetza Marketing',
  authors: [{ name: 'Guelaguetza' }],
  generator: 'Next.js',
  keywords: ['marketing digital', 'agencia de marketing', 'eventos corporativos', 'promociones', 'publicidad', 'León', 'Guanajuato', 'México', 'SEO', 'redes sociales'],
  referrer: 'origin-when-cross-origin',
  creator: 'Guelaguetza Team',
  publisher: 'Guelaguetza',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Guelaguetza',
  },
  openGraph: {
    title: 'Guelaguetza | Agencia de Marketing Digital y Eventos',
    description: 'Transformamos marcas en experiencias memorables. Más de 30 años impulsando negocios con estrategias integrales de marketing, eventos y promociones.',
    url: 'https://guelaguetza-marketing.com',
    siteName: 'Guelaguetza',
    locale: 'es_MX',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Guelaguetza | Estrategias que Transforman Marcas',
    description: 'Agencia líder en marketing digital, eventos y promociones en León, Gto.',
  },
}

export const viewport: Viewport = {
  themeColor: '#0f1b3d',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MarketingAgency",
  "name": "Guelaguetza",
  "image": "https://guelaguetza-marketing.com/logo.png",
  "@id": "https://guelaguetza-marketing.com",
  "url": "https://guelaguetza-marketing.com",
  "telephone": "+524771397313",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Libertad 209, Col. Centro",
    "addressLocality": "León",
    "addressRegion": "Guanajuato",
    "postalCode": "37000",
    "addressCountry": "MX"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 21.1236,
    "longitude": -101.6800
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday"
    ],
    "opens": "09:00",
    "closes": "18:00"
  },
  "sameAs": [
    "https://www.facebook.com/guelaguetza",
    "https://www.instagram.com/guelaguetza",
    "https://www.linkedin.com/company/guelaguetza"
  ],
  "priceRange": "$$",
  "description": "Agencia de marketing digital, eventos y promociones con más de 30 años de experiencia transformando marcas en experiencias memorables."
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${playfair.variable} font-sans antialiased`} suppressHydrationWarning>
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
