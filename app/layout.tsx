import React from "react"
import type { Metadata, Viewport } from 'next'
import { canIndex, ogAlt, siteDescription, siteTitle, siteUrl } from '@/lib/site'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = localFont({
  src: './fonts/InterVariable.woff2',
  weight: '400 800',
  style: 'normal',
  display: 'swap',
  variable: '--font-inter',
})

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#090B1B" }

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s | Alumnix" },
  description: siteDescription,
  applicationName: "Alumnix",
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website", url: siteUrl, siteName: "Alumnix", title: siteTitle,
    description: siteDescription, locale: "es_AR",
    images: [{ url: `${siteUrl}/opengraph-image`, width: 1200, height: 630, alt: ogAlt }],
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription, images: [{ url: `${siteUrl}/opengraph-image`, alt: ogAlt }] },
  robots: { index: canIndex(), follow: canIndex() },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Alumnix",
      alternateName: "Alumnix Gestión Escolar",
      inLanguage: "es-AR",
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Alumnix",
      url: siteUrl,
      logo: `${siteUrl}/brand/alumnix-logo.png`,
      areaServed: "AR",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        areaServed: "AR",
        availableLanguage: "Spanish",
        email: "contacto@alumnix.com.ar",
      },
    },
    {
      "@type": "SoftwareApplication",
      name: "Alumnix",
      url: siteUrl,
      inLanguage: "es-AR",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      description:
        "Plataforma de gestión escolar integral para instituciones educativas argentinas. Incluye notas, asistencia, sanciones, mensajería y calendario.",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-AR" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-primary focus:px-5 focus:py-3 focus:text-primary-foreground">Saltar al contenido</a>
        {children}
        {(process.env.VERCEL_ENV === "production" || process.env.VERCEL_ENV === "preview") && <Analytics />}
      </body>
    </html>
  )
}
