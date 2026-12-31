import { Faq } from '@/components/faq'
import { FinalCta } from '@/components/final-cta'
import { GreensMenu } from '@/components/greens-menu'
import { Hero } from '@/components/hero'
import { Partners } from '@/components/partners'
import { Pricing } from '@/components/pricing'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Story } from '@/components/story'
import { ValueStrip } from '@/components/value-strip'
import { faqs } from '@/lib/faq'
import { greens, packs } from '@/lib/greens'
import { site } from '@/lib/site'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': `${site.url}/#business`,
      name: site.name,
      alternateName: site.legalName,
      description: site.description,
      slogan: site.tagline,
      url: site.url,
      logo: `${site.url}/favicon.png`,
      image: `${site.url}/og-image.png`,
      telephone: site.phone,
      founder: { '@type': 'Person', name: site.founder },
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        postalCode: site.address.postalCode,
        addressCountry: 'IN',
      },
      areaServed: { '@type': 'City', name: 'Belagavi' },
      hasMap: site.mapsUrl,
      priceRange: '₹159–₹199',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Microgreens',
        itemListElement: greens.map((green) => ({
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: packs[0].price,
          priceSpecification: packs.map((pack) => ({
            '@type': 'UnitPriceSpecification',
            price: pack.price,
            priceCurrency: 'INR',
            referenceQuantity: {
              '@type': 'QuantitativeValue',
              value: pack.grams,
              unitCode: 'GRM',
            },
          })),
          itemOffered: {
            '@type': 'Product',
            name: `${green.name} microgreens`,
            category: 'Microgreens',
          },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${site.url}/#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ],
}

const jsonLdString = JSON.stringify(jsonLd).replace(/</g, '\\u003c')

export default function HomePage() {
  return (
    <>
      <a
        href="#greens"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-milk"
      >
        Skip to the greens
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <ValueStrip />
        <GreensMenu />
        <Pricing />
        <Story />
        <Partners />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString }}
      />
    </>
  )
}
