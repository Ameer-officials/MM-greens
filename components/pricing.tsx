import { ArrowDown } from 'lucide-react'
import { packs, perGram, rupees } from '@/lib/greens'
import { cn } from '@/lib/utils'

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 bg-sun text-forest">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest/65">
              The price list
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.035em] text-balance sm:text-5xl lg:text-6xl">
              One price list.
              <br />
              Every variety.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-forest/75 lg:justify-self-end lg:pb-1">
            Sunflower or broccoli, radish or matki — every green costs the same
            per pack. Mix and match as many varieties as you like. The bigger
            the pack, the better the deal — and café or kitchen orders of 6+
            packs earn 10–20% off in bulk.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3 md:gap-0 md:border-t-2 md:border-forest">
          {packs.map((pack, index) => {
            const featured = pack.id === '100g'
            return (
              <div
                key={pack.id}
                className={cn(
                  'flex flex-col',
                  featured
                    ? 'rounded-[2rem] bg-forest p-6 text-milk shadow-[0_36px_70px_-34px_rgba(12,38,23,0.65)] sm:p-8 md:-my-5 md:px-8 md:py-10'
                    : 'border-t-2 border-forest pt-6 md:border-t-0 md:px-8 md:py-7',
                  index === 0 && 'md:pl-0',
                  index === 1 && 'md:border-l md:border-dashed md:border-forest/35',
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-display text-2xl font-bold tracking-[-0.02em]">
                    {pack.id}
                  </p>
                  {pack.badge ? (
                    <span className="rounded-full bg-sun px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-forest">
                      {pack.badge}
                    </span>
                  ) : null}
                </div>
                <p
                  className={cn(
                    'mt-1 text-sm font-semibold',
                    featured ? 'text-milk/70' : 'text-forest/65',
                  )}
                >
                  {pack.name}
                </p>

                <p
                  className={cn(
                    'mt-5 font-display text-6xl font-extrabold leading-none tracking-[-0.05em] sm:text-7xl',
                    featured && 'text-sun',
                  )}
                >
                  {rupees(pack.price)}
                </p>
                <p
                  className={cn(
                    'mt-2 text-sm font-semibold',
                    featured ? 'text-milk/70' : 'text-forest/65',
                  )}
                >
                  ₹{perGram(pack).toFixed(2)} per gram
                </p>
                <p
                  className={cn(
                    'mt-4 max-w-xs flex-1 text-sm leading-relaxed',
                    featured ? 'text-milk/80' : 'text-forest/75',
                  )}
                >
                  {pack.note}
                </p>

                <a
                  href="#greens"
                  className={cn(
                    'mt-7 inline-flex h-11 w-fit items-center gap-2 rounded-full border px-5 text-sm font-bold transition-colors',
                    featured
                      ? 'border-sun bg-sun text-forest hover:bg-sun/85'
                      : 'border-forest/30 text-forest hover:bg-forest hover:text-sun',
                  )}
                >
                  Pick your greens
                  <ArrowDown className="size-4" aria-hidden="true" />
                </a>
              </div>
            )
          })}
        </div>

        <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl text-sm leading-relaxed text-forest/75">
            100g is the easy pick: pay just ₹10 more than the 80g pack and take
            home 25% more greens — the lowest price per gram. Pickup is
            available in Ujwal Nagar; local delivery in Belagavi can be
            arranged on WhatsApp.
          </p>
          <a
            href="/cafe"
            className="inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-full bg-forest px-5 text-sm font-bold text-sun transition-colors hover:bg-forest-deep"
          >
            Café &amp; bulk discounts
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
