import { ArrowUpRight, Check, MessageCircle } from 'lucide-react'
import { bulkTiers, packs, rupees, tierRange } from '@/lib/greens'
import { WHATSAPP_MESSAGES, whatsappLink } from '@/lib/site'

const examplePack = packs.find((pack) => pack.id === '100g') ?? packs[0]

const examples = bulkTiers.map((tier) => {
  const subtotal = examplePack.price * tier.minPacks
  const discount = Math.round((subtotal * tier.discount) / 100)
  return { tier, subtotal, discount, total: subtotal - discount }
})

const steps = [
  {
    title: 'Send your list',
    body: 'Tell us the varieties, pack sizes and how many packs you need each week. Mix any combinations — it all counts toward the same tier.',
  },
  {
    title: 'We harvest to your schedule',
    body: 'Your order is grown and cut fresh for your chosen day, never pulled from old stock.',
  },
  {
    title: 'Pickup or delivery in Belagavi',
    body: 'Collect from Ujwal Nagar or arrange local delivery on WhatsApp. Pay after we confirm the order.',
  },
]

const perks = [
  'One flat price list for every variety and pack size',
  'Discount calculated automatically on your whole order',
  'Pause, change varieties or adjust quantity on WhatsApp',
]

export function BulkSavings() {
  return (
    <section
      id="how-bulk-works"
      aria-labelledby="how-bulk-heading"
      className="scroll-mt-24 bg-background py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-leaf">
              How a bulk order works
            </p>
            <h2
              id="how-bulk-heading"
              className="mt-4 font-display text-4xl font-extrabold leading-[0.97] tracking-[-0.03em] text-balance sm:text-5xl"
            >
              Order once. We plan the harvest around you.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
              Bulk pricing is simple arithmetic — the more packs in your order,
              the bigger the slice comes off. No contracts, no minimum weekly
              commitment unless you want a standing order.
            </p>

            <ol className="mt-8 flex flex-col gap-5">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sun font-display text-sm font-extrabold text-forest">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold leading-snug tracking-[-0.01em]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <ul className="mt-8 flex flex-col gap-2.5">
              {perks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-start gap-3 text-sm font-semibold leading-relaxed text-forest"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-leaf text-milk">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink(WHATSAPP_MESSAGES.recurring)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-forest px-6 text-sm font-bold text-milk transition-colors hover:bg-leaf"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Plan a weekly order
              </a>
              <a
                href="/#greens"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-forest/15 px-6 text-sm font-bold text-forest transition-colors hover:border-leaf hover:bg-mint"
              >
                Build a box first
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] bg-card p-6 shadow-[0_30px_70px_-42px_rgba(18,53,31,0.45)] sm:p-8">
            <div className="flex flex-col gap-2 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">
                  Worked examples
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-forest sm:text-3xl">
                  What the discount looks like
                </h3>
              </div>
              <p className="text-sm font-semibold text-muted-foreground">
                Example: {examplePack.id} packs at {rupees(examplePack.price)}
              </p>
            </div>

            <ul className="divide-y divide-border">
              {examples.map(({ tier, subtotal, discount, total }) => (
                <li key={tier.id} className="py-5 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-lg font-bold tracking-[-0.01em] text-forest">
                        {tier.minPacks} × {examplePack.id} packs
                      </p>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {tier.name} · {tierRange(tier)}
                      </p>
                    </div>
                    <span className="rounded-full bg-sun px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-forest">
                      {tier.discount}% off
                    </span>
                  </div>
                  <div className="mt-3 flex items-end justify-between gap-4">
                    <p className="text-sm text-muted-foreground">
                      <span className="tabular-nums line-through">
                        {rupees(subtotal)}
                      </span>{' '}
                      <span className="font-semibold text-leaf">
                        you save {rupees(discount)}
                      </span>
                    </p>
                    <p className="font-display text-3xl font-extrabold leading-none tracking-[-0.03em] text-forest tabular-nums">
                      {rupees(total)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-6 rounded-2xl bg-mint px-4 py-3 text-sm leading-relaxed text-forest/80">
              Examples use 100g packs for easy maths — the discount applies to
              any mix of varieties and 60g, 80g or 100g packs in the same
              order.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
