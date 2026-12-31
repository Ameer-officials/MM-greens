import { Sprout } from 'lucide-react'
import { comparisons, growFacts, lifecycle } from '@/lib/benefits'

export function WhatAreMicrogreens() {
  return (
    <section
      id="what-are-microgreens"
      aria-labelledby="what-heading"
      className="scroll-mt-24 bg-background py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-leaf">
              The basics
            </p>
            <h2
              id="what-heading"
              className="mt-4 font-display text-4xl font-extrabold leading-[0.97] tracking-[-0.03em] text-balance sm:text-5xl"
            >
              What exactly is a microgreen?
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              A microgreen is a young vegetable or herb seedling, harvested
              just after its first leaves open — only a week or two after
              germination. You eat the whole thing: the tiny leaves, the tender
              stem, and all.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Because the plant is still packed with everything it needs to
              grow, those few centimetres concentrate flavour and nutrients
              into a fraction of the size. That is the whole idea behind
              microgreens — more goodness, gram for gram.
            </p>

            <div className="mt-7 flex gap-4 rounded-[1.75rem] bg-mint p-6">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-forest text-sun">
                <Sprout className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-lg font-bold leading-snug tracking-[-0.01em] text-forest">
                  In one line
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-forest/80 sm:text-base">
                  The young shoot of a vegetable or herb, grown from seed, cut
                  at 1–3 inches and eaten raw — leaf, stem and all.
                </p>
              </div>
            </div>

            <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-border pt-6">
              {growFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-lg font-bold leading-tight tracking-[-0.01em] text-forest sm:text-xl">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-[2rem] border border-border bg-card p-6 shadow-[0_30px_70px_-44px_rgba(18,53,31,0.4)] sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">
              Easily confused
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-forest sm:text-3xl">
              Microgreens vs. sprouts vs. mature greens
            </h3>

            <ul className="mt-6 flex flex-col gap-4">
              {comparisons.map((row, index) => (
                <li
                  key={row.name}
                  className={
                    index === 0
                      ? 'rounded-[1.4rem] bg-forest p-5 text-milk'
                      : 'rounded-[1.4rem] border border-border bg-background p-5'
                  }
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-display text-lg font-bold tracking-[-0.01em]">
                      {row.name}
                    </p>
                    <span
                      className={
                        index === 0
                          ? 'rounded-full bg-sun px-3 py-1 text-xs font-bold text-forest'
                          : 'rounded-full bg-mint px-3 py-1 text-xs font-bold text-forest'
                      }
                    >
                      {row.time}
                    </span>
                  </div>
                  <p
                    className={
                      index === 0
                        ? 'mt-2 text-sm leading-relaxed text-milk/75'
                        : 'mt-2 text-sm leading-relaxed text-muted-foreground'
                    }
                  >
                    {row.grown}. You eat the {row.eaten.toLowerCase()}.
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              In short: sprouts are germinated seeds, mature greens are the
              full-grown plant, and microgreens sit in between — grown in soil
              and cut young for peak flavour and nutrition.
            </p>
          </div>
        </div>

        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {lifecycle.map((step, index) => (
            <li
              key={step.stage}
              className="rounded-[1.75rem] border border-border bg-card p-6"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-sun font-display text-sm font-extrabold text-forest">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold leading-snug tracking-[-0.01em] text-forest">
                {step.stage}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
