import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { WHATSAPP_MESSAGES, whatsappLink } from '@/lib/site'

export function FinalCta() {
  return (
    <section aria-labelledby="cta-heading" className="bg-forest text-milk">
      <div className="mx-auto grid max-w-[1400px] gap-8 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-14 lg:px-10 lg:py-28">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sun">
            Ready when you are
          </p>
          <h2
            id="cta-heading"
            className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl"
          >
            Give your next meal&nbsp;
            <span className="text-sun">a little green.</span>
          </h2>
        </div>

        <div className="lg:justify-self-end">
          <p className="max-w-md text-base leading-relaxed text-milk/70">
            Build a box of your favourites or simply message us — we&apos;re
            happy to help you choose. Pickup in Ujwal Nagar; local delivery in
            Belagavi can be arranged on WhatsApp.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a
              href="/#greens"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-sun px-6 text-sm font-bold text-forest transition-colors hover:bg-sun/85 focus-visible:outline-sun sm:text-base"
            >
              Build your box
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.question)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-milk/25 px-6 text-sm font-bold text-milk transition-colors hover:bg-milk/10 focus-visible:outline-sun sm:text-base"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
