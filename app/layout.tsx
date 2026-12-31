import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, DM_Sans } from 'next/font/google'
import { site } from '@/lib/site'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'MM Greens | Fresh Microgreens in Belagavi',
    template: '%s | MM Greens',
  },
  description: site.description,
  applicationName: 'MM Greens',
  keywords: [
    'microgreens Belagavi',
    'microgreens Belgaum',
    'MM Greens',
    'Moondrop Microgreens',
    'sunflower microgreens',
    'broccoli microgreens',
    'radish microgreens',
    'wheat grass Belagavi',
    'organic seeds',
    'Ujwal Nagar Belagavi',
  ],
  authors: [{ name: site.founder }],
  creator: site.founder,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: site.url,
    siteName: 'MM Greens',
    title: 'MM Greens | Tiny greens. Big on fresh.',
    description: site.description,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'MM Greens — tiny greens, big on fresh. Microgreens grown in Belagavi, packs from ₹159.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MM Greens | Tiny greens. Big on fresh.',
    description: site.description,
    images: ['/og-image.png'],
  },
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png' }],
    apple: '/apple-icon.png',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#12351f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-IN" className="bg-background">
      <body
        className={`${bricolage.variable} ${dmSans.variable} bg-background font-sans text-foreground antialiased`}
      >
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
