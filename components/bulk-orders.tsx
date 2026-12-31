import { ArrowUpRight, Check, MessageCircle, Repeat } from 'lucide-react'
import { bulkTiers, packs, rupees, tierRange } from '@/lib/greens'
import { WHATSAPP_MESSAGES, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

const lowestPackPrice = Math.min(...packs.map((pack) => pack.price))

const standingPerks = [
  'Your bulk tier discount locked in every week',
  'A reserved harvest slot — cut fresh for your delivery day',
  'Change varieties, quantity or skip a week on WhatsApp',
]

export function BulkOrders() {
  return (
    <section
      id="bulk"
      aria-labelledby="bulk-heading"
      className="scroll-mt-24 bg-forest-deep text-milk"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-14">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sun">
              Bulk &amp; café orders
            </p>
            <h2
              id="bulk-heading"
              className="mt-4 font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.035em] text-balance sm:text-5xl lg:text-6xl"
            >
              Stock your kitchen.
              <br />
              The more you order,{' '}
              <span className="text-sun">the less you pay.</span>
            </h2>
          </div>
          <div className="max-w-md lg:justify-self-end lg:pb-1">
            <p className="text-base leading-relaxed text-milk/70">
              Cafés, restaurants, cloud kitchens, tiffin services and stores
              across Belagavi — we cut fresh for your weekly schedule, and
              your discount grows with every pack you add.
            </p>
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.bulk)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-sun px-6 text-sm font-bold text-forest transition-colors hover:bg-sun/85 focus-visible:outline-sun sm:text-base"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Get a bulk quote on WhatsApp
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {bulkTiers.map((tier, index) => {
            const fromPrice = Math.round(
              (lowestPackPrice * (100 - tier.discount)) / 100,
            )
            const topTier = index === bulkTiers.length - 1
            return (
              <li
                key={tier.id}
                className={cn(
                  'flex flex-col rounded-[1.75rem] border p-7 sm:p-8',
                  topTier
                    ? 'border-sun/50 bg-sun/10'
                    : 'border-milk/10 bg-milk/[0.04]',
                )}
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-milk/55">
                  {tierRange(tier)}
                </p>
                <p
                  className={cn(
                    'mt-5 font-display text-6xl font-extrabold leading-none tracking-[-0.05em] sm:text-7xl',
                    topTier ? 'text-sun' : 'text-milk',
                  )}
                >
                  {tier.discount}%
                  <span className="ml-2 text-2xl font-bold tracking-normal sm:text-3xl">
                    off
                  </span>
                </p>

                <div className="mt-6 flex-1">
                  <h3 className="font-display text-xl font-bold tracking-[-0.01em]">
                    {tier.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-milk/65">
                    {tier.audience}
                  </p>
                </div>

                <p className="mt-6 border-t border-milk/10 pt-4 text-sm font-semibold text-milk/80">
                  From {rupees(fromPrice)} per pack
                </p>
              </li>
            )
          })}
        </ol>

        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-milk/55">
          Mix and match any varieties and pack sizes — the discount applies to
          your whole order and is worked out automatically in your box once
          you reach {bulkTiers[0].minPacks} packs. Every tier up is simply
          more packs, never a different price list.
        </p>

        <div className="mt-10 grid gap-7 rounded-[2rem] bg-sun p-7 text-forest sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-forest/70">
              <Repeat className="size-4" aria-hidden="true" />
              Weekly standing orders
            </p>
            <h3 className="mt-3 max-w-xl font-display text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] text-balance sm:text-4xl lg:text-5xl">
              Your recurring order, on repeat.
            </h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-forest/80">
              Most of our cafés and kitchens keep a standing weekly order. Tell
              us your day, varieties and quantity once — we harvest for you,
              and you keep your bulk tier price every single week.
            </p>
          </div>
          <div>
            <ul className="flex flex-col gap-3">
              {standingPerks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-start gap-3 text-sm font-semibold leading-relaxed sm:text-base"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-forest text-sun">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.recurring)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-forest px-6 text-sm font-bold text-milk transition-colors hover:bg-forest-deep focus-visible:outline-forest sm:text-base"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Start a weekly order
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
