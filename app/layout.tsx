import React from "react"
import type { Metadata, Viewport } from 'next'
import { Archivo, Chivo_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CookieConsentBanner } from '@/components/landing/cookie-consent-banner'
import {
  SHARE_IMAGE,
  SHARE_TITLE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  createStructuredData,
  serializeStructuredData,
} from '@/lib/site'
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

const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  // Código de Google Search Console. Sin la variable, la etiqueta no se agrega.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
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
    title: SHARE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    locale: 'es_AR',
    type: 'website',
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: SHARE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
}

export const viewport: Viewport = {
  themeColor: '#c3e0fc',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-AR" data-scroll-behavior="smooth" className={`${archivo.variable} ${chivoMono.variable}`}>
      <body className="font-sans antialiased">
        <CookieConsentBanner metaPixelId={metaPixelId} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeStructuredData(createStructuredData(SITE_URL)) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
