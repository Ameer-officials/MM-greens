import type { Metadata } from 'next'
import { BulkOrders } from '@/components/bulk-orders'
import { BulkSavings } from '@/components/bulk-savings'
import { FinalCta } from '@/components/final-cta'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Café & bulk microgreen supply in Belagavi',
  description:
    'Bulk microgreens for cafés, restaurants, cloud kitchens and stores in Belagavi. 10% off 6–7 packs, 15% off 8–11 packs and 20% off 12+ packs, with weekly standing orders cut fresh to your schedule.',
  alternates: { canonical: '/cafe' },
  openGraph: {
    title: 'Café & bulk microgreen supply | MM Greens',
    description:
      'Bulk microgreens for cafés and kitchens in Belagavi — 10% off 6–7 packs, 15% off 8–11 packs, 20% off 12+ packs. Order on WhatsApp.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'MM Greens — microgreens grown in Belagavi, packs from ₹159.',
      },
    ],
  },
}

export default function CafePage() {
  return (
    <>
      <a
        href="#bulk"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-milk"
      >
        Skip to bulk pricing
      </a>
      <SiteHeader />
      <main>
        <BulkOrders />
        <BulkSavings />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
