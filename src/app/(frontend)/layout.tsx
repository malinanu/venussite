import React from 'react'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import './styles.css'

const DEFAULT_URL = 'https://venusproductions.com.au'
const DEFAULT_TITLE = 'Venus Productions — Sri Lankan stories, on screen and on stage'
const DEFAULT_DESCRIPTION =
  'Venus Productions creates Sri Lankan films and teledramas, and brings celebrated Sri Lankan artists to live concert and stage drama audiences across Australia.'
const DEFAULT_KEYWORDS =
  'Venus Productions, Sri Lankan films, teledramas, Sri Lankan concerts Australia, Melbourne stage dramas, Natath Ayek Sura Mathin, Red Soil'

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = (process.env.NEXT_PUBLIC_SERVER_URL || DEFAULT_URL).replace(/\/+$/, '')

  let siteName = 'Venus Productions'
  let title = DEFAULT_TITLE
  let description = DEFAULT_DESCRIPTION
  let keywords = DEFAULT_KEYWORDS
  let ogImageUrl = '/assets/45f2f2c9ae8a68ded0adf847272c6242.jpg'
  let iconUrl = '/icon.png'
  let googleVerification: string | undefined

  try {
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })
    const siteSettings = await payload.findGlobal({ slug: 'site-settings', depth: 1 })

    siteName = siteSettings.siteName || siteName
    title = siteSettings.seoTitle || DEFAULT_TITLE
    description = siteSettings.seoDescription || siteSettings.tagline || DEFAULT_DESCRIPTION
    keywords = siteSettings.seoKeywords || DEFAULT_KEYWORDS
    ogImageUrl = getMediaUrl(siteSettings.ogImage, ogImageUrl)
    iconUrl = getMediaUrl(siteSettings.logoIcon, iconUrl)
    googleVerification = siteSettings.googleSiteVerification || undefined
  } catch {
    // Fallback to defaults if database is unavailable during build
  }

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${siteName}`,
    },
    description,
    keywords: keywords
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean),
    authors: [{ name: siteName, url: siteUrl }],
    creator: siteName,
    publisher: siteName,
    alternates: {
      canonical: '/',
    },
    openGraph: {
      type: 'website',
      locale: 'en_AU',
      url: siteUrl,
      siteName,
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${siteName} — Sri Lankan stories, on screen and on stage`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
    icons: {
      icon: [
        { url: '/icon.png', type: 'image/png' },
        { url: iconUrl, type: 'image/png' },
      ],
      shortcut: '/icon.png',
      apple: '/apple-icon.png',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    ...(googleVerification
      ? {
          verification: {
            google: googleVerification,
          },
        }
      : {}),
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Jost:wght@400;500;600&family=Noto+Serif+Sinhala:wght@500;700&display=swap"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
