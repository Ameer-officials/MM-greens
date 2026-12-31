import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { site, WHATSAPP_MESSAGES, whatsappLink } from '@/lib/site'

const exploreLinks = [
  { href: '/#greens', label: 'The greens' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/benefits', label: 'Microgreen benefits' },
  { href: '/cafe', label: 'Café & bulk supply' },
  { href: '/#our-story', label: 'Our story' },
  { href: '/#faq', label: 'FAQs' },
]

const orderLinks = [
  { href: '/#greens', label: 'Build your box', external: false },
  {
    href: whatsappLink(WHATSAPP_MESSAGES.order),
    label: 'Order on WhatsApp',
    external: true,
  },
  {
    href: whatsappLink(WHATSAPP_MESSAGES.bulk),
    label: 'Bulk & café orders',
    external: true,
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-milk">
      <div className="mx-auto max-w-[1400px] px-4 pb-8 pt-14 sm:px-6 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.7fr_0.8fr_1fr]">
          <div>
            <a
              href="/"
              className="inline-flex rounded-2xl bg-milk p-3 focus-visible:outline-sun"
              aria-label="MM Greens — home"
            >
              <Image
                src="/images/mm-greens-logo.webp"
                alt="MM Greens — Moondrop Microgreens"
                width={480}
                height={380}
                className="h-20 w-auto"
              />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-milk/60">
              Tiny greens, big on fresh. Grown in small batches in Ujwal Nagar,
              Belagavi — cut fresh and packed for your table.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-milk/45">
              Explore
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-milk/75 transition-colors hover:text-sun focus-visible:outline-sun"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-milk/45">
              Order
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {orderLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="text-sm font-medium text-milk/75 transition-colors hover:text-sun focus-visible:outline-sun"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-milk/45">
              Find us
            </h3>
            <address className="mt-4 text-sm not-italic leading-relaxed text-milk/75">
              MM Greens
              <br />
              Ujwal Nagar, Belagavi
              <br />
              Karnataka 590001, India
            </address>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-sun underline-offset-4 transition-colors hover:underline focus-visible:outline-sun"
            >
              Open in Maps
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <p className="mt-4 text-sm text-milk/50">Founder: {site.founder}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-milk/10 pt-6 text-xs text-milk/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} MM Greens · Moondrop Microgreens. All
            rights reserved.
          </p>
          <p>Grown with care in Belagavi.</p>
        </div>
      </div>
    </footer>
  )
}
