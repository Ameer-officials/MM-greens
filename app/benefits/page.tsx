import type { Metadata } from 'next'
import { BenefitList } from '@/components/benefit-list'
import { BenefitsHero } from '@/components/benefits-hero'
import { FinalCta } from '@/components/final-cta'
import { GreensNutrients } from '@/components/greens-nutrients'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { WhatAreMicrogreens } from '@/components/what-are-microgreens'

export const metadata: Metadata = {
  title: 'Microgreen benefits: what they are & why they matter',
  description:
    'What are microgreens? Young vegetable seedlings harvested 7–14 days after germination — nutrient-dense, rich in antioxidants, plant protein and flavour. Learn the benefits and which MM Greens varieties to try in Belagavi.',
  alternates: { canonical: '/benefits' },
  openGraph: {
    title: 'Microgreen benefits: what they are & why they matter | MM Greens',
    description:
      'Nutrient-dense, antioxidant-rich and full of flavour. A simple guide to what microgreens are and why a handful earns its place on your plate.',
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

export default function BenefitsPage() {
  return (
    <>
      <a
        href="#what-are-microgreens"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-milk"
      >
        Skip to what microgreens are
      </a>
      <SiteHeader />
      <main>
        <BenefitsHero />
        <WhatAreMicrogreens />
        <BenefitList />
        <GreensNutrients />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
