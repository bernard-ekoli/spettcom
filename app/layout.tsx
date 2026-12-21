import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import { heroImage, site } from '@/lib/site-data'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })

const title = `${site.name} | Sound, Lighting & LED Screen Rentals Across ${site.serviceArea}`

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.seoDescription,
  keywords: [
    'sound system rental Nigeria',
    'stage lighting Nigeria',
    'LED screen rental Nigeria',
    'event production Nigeria',
    'event technical support Nigeria',
    'musical instrument rental Nigeria',
    'sound engineering and stage lighting training Nigeria',
    'audiovisual technical consultancy Nigeria',
    'sound and lighting equipment maintenance Nigeria',
    'SPETTCOM',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    siteName: site.name,
    title,
    description: site.seoDescription,
    images: [{ url: heroImage.src, width: heroImage.width, height: heroImage.height, alt: heroImage.alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: site.seoDescription,
    images: [heroImage.src],
  },
  alternates: { canonical: '/' },
  icons: { icon: site.logo.src, apple: site.logo.src },
}

export const viewport: Viewport = {
  themeColor: '#850308',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${manrope.variable} scroll-smooth bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
