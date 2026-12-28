import React from "react"
import type { Metadata, Viewport } from 'next'
import { Archivo, Chivo_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CookieConsentBanner } from '@/components/landing/cookie-consent-banner'
import './globals.css'

// Archivo y Chivo Mono son de Omnibus-Type, fundición de Buenos Aires.
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  variable: '--font-archivo',
})

const chivoMono = Chivo_Mono({
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-chivo-mono',
})

const siteTitle = 'CodeBalance — Agencia de desarrollo, marketing y finanzas'
const siteDescription =
  'CodeBalance combina desarrollo web, marketing y estrategia financiera para ayudar a empresas y emprendedores a crecer en el mundo digital.'
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')
const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-64x64.png', sizes: '64x64', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  openGraph: {
    url: '/',
    title: siteTitle,
    description: siteDescription,
    siteName: 'CodeBalance',
    locale: 'es_AR',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1600,
        height: 630,
        alt: 'CodeBalance',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: '/og-image.png',
        alt: 'CodeBalance',
      },
    ],
  },
}

export const viewport: Viewport = {
  themeColor: '#c3e0fc',
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'CodeBalance',
  description: siteDescription,
  url: siteUrl,
  logo: `${siteUrl}/icon-64x64.png`,
  telephone: '+54 9 362 533 5330',
  sameAs: [
    'https://www.instagram.com/codebalance_/',
    'https://wa.me/5493625335330',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-AR" className={`${archivo.variable} ${chivoMono.variable}`}>
      <body className="font-sans antialiased">
        <CookieConsentBanner metaPixelId={metaPixelId} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
