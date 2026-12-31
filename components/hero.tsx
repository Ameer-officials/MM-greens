import Image from 'next/image'
import { ArrowDown, MessageCircle, UtensilsCrossed } from 'lucide-react'
import { WHATSAPP_MESSAGES, whatsappLink } from '@/lib/site'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1400px] items-center gap-x-12 gap-y-7 px-4 pb-16 pt-5 sm:px-6 sm:pb-20 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-y-0 lg:px-10 lg:pb-24 lg:pt-16">
        <div className="relative z-10 max-w-[680px] lg:col-start-1 lg:row-start-1">
          <p className="inline-flex items-center gap-2 rounded-full border border-leaf/20 bg-mint px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-forest">
            <span className="size-1.5 rounded-full bg-leaf" aria-hidden="true" />
            Grown in Ujwal Nagar, Belagavi
          </p>

          <h1 className="mt-6 font-display text-[clamp(3rem,9.4vw,6.9rem)] font-extrabold leading-[0.9] tracking-[-0.05em] text-forest lg:text-[clamp(3rem,7vw,5.5rem)] xl:text-[clamp(4rem,7.6vw,6.9rem)]">
            Tiny greens.
            <br />
            Big on{' '}
            <span className="mt-1 inline-block -rotate-2 rounded-[0.24em] bg-sun px-3 pb-[0.06em] pr-4 leading-[0.98] text-forest sm:px-4">
              fresh.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Sunflower, radish, broccoli, matki and more — grown in small batches
            in Belagavi and packed fresh for your table. Pick your greens, choose
            a pack, and order straight on WhatsApp.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[540px] lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mr-0 lg:max-w-none lg:self-center">
          <div
            aria-hidden="true"
            className="absolute -right-5 -top-6 size-44 rounded-full bg-sun sm:size-60 lg:-right-8 lg:-top-9 lg:size-64"
          />
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2.25rem] rounded-tr-[5rem] bg-mint shadow-[0_36px_80px_-40px_rgba(18,53,31,0.55)] sm:aspect-[4/5]">
            <Image
              src="/images/hero-tray.webp"
              alt="A tray of freshly harvested sunflower, radish and broccoli microgreens"
              fill
              priority
              sizes="(min-width: 1024px) 44vw, 92vw"
              className="object-cover"
            />
          </div>

          <div className="absolute bottom-4 left-4 w-[196px] -rotate-3 rounded-[1.4rem] bg-sun p-4 text-forest shadow-[0_18px_36px_-18px_rgba(12,38,23,0.6)] sm:bottom-6 sm:left-6 sm:w-[224px] sm:p-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-forest/70">
              Any variety
            </p>
            <p className="mt-1 flex items-baseline gap-1.5">
              <span className="text-sm font-bold text-forest/70">from</span>
              <span className="font-display text-5xl font-extrabold leading-none tracking-[-0.05em]">
                ₹159
              </span>
            </p>
            <p className="mt-2 flex flex-wrap gap-x-2 gap-y-0.5 text-sm font-medium leading-snug text-forest/75">
              <span className="whitespace-nowrap">60g pack</span>
              <span className="whitespace-nowrap">80g ₹189</span>
              <span className="whitespace-nowrap">100g ₹199</span>
            </p>
          </div>
        </div>

        <div className="relative z-10 max-w-[680px] lg:col-start-1 lg:row-start-2 lg:mt-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#greens"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-forest px-7 text-sm font-bold text-milk transition-colors hover:bg-leaf sm:text-base"
            >
              Build your box
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.order)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-forest/15 bg-card px-6 text-sm font-bold text-forest transition-colors hover:border-leaf hover:bg-mint sm:text-base"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Order on WhatsApp
            </a>
          </div>

          <a
            href="/cafe"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-forest/15 bg-card py-2 pl-3 pr-4 text-sm font-bold text-forest transition-colors hover:border-leaf hover:bg-mint"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sun text-forest">
              <UtensilsCrossed className="size-4" aria-hidden="true" />
            </span>
            Café, restaurant or shop? Get up to 20% off with bulk orders
          </a>
        </div>

        <dl className="relative z-10 grid max-w-lg grid-cols-3 gap-4 border-t border-forest/10 pt-6 sm:gap-5 lg:col-start-1 lg:row-start-3 lg:mt-10">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Every variety
            </dt>
            <dd className="mt-1.5 font-display text-base font-bold leading-tight tracking-[-0.01em] text-forest sm:text-lg">
              100% organic seeds
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              All one price
            </dt>
            <dd className="mt-1.5 font-display text-base font-bold leading-tight tracking-[-0.01em] text-forest sm:text-lg">
              10 varieties
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Packs from
            </dt>
            <dd className="mt-1.5 font-display text-base font-bold leading-tight tracking-[-0.01em] text-forest sm:text-lg">
              ₹159
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
