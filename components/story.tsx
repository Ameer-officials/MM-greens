import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

const steps = [
  {
    title: 'Pick your greens',
    body: 'Choose your varieties and pack sizes, then send your box to us on WhatsApp.',
  },
  {
    title: 'We cut and pack them fresh',
    body: 'We confirm availability and get your order cut, packed and ready.',
  },
  {
    title: 'Pickup or local delivery',
    body: 'Collect from Ujwal Nagar, or arrange delivery in Belagavi on WhatsApp.',
  },
]

export function Story() {
  return (
    <section id="our-story" className="scroll-mt-24 bg-card py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 lg:px-10">
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-mint shadow-[0_30px_70px_-42px_rgba(18,53,31,0.45)]">
            <Image
              src="/images/grower-tray.webp"
              alt="Hands holding a wooden tray of freshly grown microgreens beside a sunny window"
              fill
              sizes="(min-width: 1024px) 50vw, 92vw"
              className="object-cover"
            />
          </div>

          <div className="mt-4 flex w-fit items-center gap-4 rounded-2xl border border-border bg-milk px-4 py-3 shadow-[0_18px_40px_-28px_rgba(18,53,31,0.45)] sm:absolute sm:-bottom-5 sm:right-5 sm:mt-0">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                Founder
              </p>
              <p className="mt-0.5 font-display text-lg font-bold leading-tight">
                Ameer-M
              </p>
            </div>
            <span className="h-9 w-px bg-border" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                Grown in
              </p>
              <p className="mt-0.5 text-sm font-semibold leading-tight">
                Ujwal Nagar, Belagavi
              </p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-leaf">
            From our trays to your table
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.97] tracking-[-0.03em] text-balance sm:text-5xl">
            Small-batch greens, grown close to home.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            MM Greens is an independent microgreens grower in Ujwal Nagar,
            Belagavi. We start with organic seeds, grow in small batches, and
            cut fresh so every pack reaches you crisp and full of flavour.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            No long journeys, no tired leaves. Just honest, locally grown greens
            — ready to wake up your everyday meals.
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

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="/#greens"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-forest px-6 text-sm font-bold text-milk transition-colors hover:bg-leaf"
            >
              Build your box
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="/cafe"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-forest/15 px-6 text-sm font-bold text-forest transition-colors hover:border-leaf hover:bg-mint"
            >
              <ArrowUpRight className="size-4" aria-hidden="true" />
              Bulk &amp; café discounts
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
