import {
  HeartPulse,
  Salad,
  ShieldCheck,
  Sparkles,
  Sprout,
  type LucideIcon,
} from 'lucide-react'
import { benefits, type BenefitId } from '@/lib/benefits'
import { cn } from '@/lib/utils'

const icons: Record<BenefitId, LucideIcon> = {
  nutrients: Sparkles,
  antioxidants: ShieldCheck,
  protein: HeartPulse,
  flavour: Salad,
  fresh: Sprout,
}

export function BenefitList() {
  const [featured, ...rest] = benefits
  const FeaturedIcon = icons[featured.id]

  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="scroll-mt-24 bg-sun text-forest"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest/65">
              The benefits
            </p>
            <h2
              id="benefits-heading"
              className="mt-4 font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.035em] text-balance sm:text-5xl lg:text-6xl"
            >
              A handful goes
              <br />
              a long way.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-forest/75 lg:justify-self-end lg:pb-1">
            You do not need a bowlful for microgreens to count. A small handful
            over a meal adds colour, crunch and a real spread of vitamins and
            minerals — here are the five reasons we think they belong in your
            weekly shop.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <article className="flex flex-col rounded-[2rem] bg-forest p-7 text-milk shadow-[0_36px_70px_-34px_rgba(12,38,23,0.65)] sm:p-9 lg:col-span-2">
            <div className="flex items-start justify-between gap-4">
              <span className="flex size-12 items-center justify-center rounded-full bg-sun text-forest">
                <FeaturedIcon className="size-6" aria-hidden="true" />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-sun">
                Benefit 01
              </span>
            </div>
            <h3 className="mt-6 max-w-lg font-display text-3xl font-extrabold leading-[1] tracking-[-0.03em] text-balance sm:text-4xl">
              {featured.title}
            </h3>
            <p className="mt-3 text-base font-semibold text-sun">
              {featured.summary}
            </p>
            <p className="mt-4 max-w-xl flex-1 text-sm leading-relaxed text-milk/75 sm:text-base">
              {featured.body}
            </p>
          </article>

          {rest.map((benefit, index) => {
            const Icon = icons[benefit.id]
            return (
              <article
                key={benefit.id}
                className={cn(
                  'flex flex-col rounded-[2rem] border border-forest/10 bg-milk/70 p-7',
                  index === 0 && 'lg:col-span-1',
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex size-11 items-center justify-center rounded-full bg-forest text-sun">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-forest/45">
                    Benefit {String(index + 2).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold leading-tight tracking-[-0.02em]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm font-semibold leading-snug text-leaf">
                  {benefit.summary}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-forest/75">
                  {benefit.body}
                </p>
              </article>
            )
          })}
        </div>

        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-forest/65">
          General nutrition information, not medical advice. If you have a
          health condition or dietary restriction, check with your doctor or a
          registered dietitian.
        </p>
      </div>
    </section>
  )
}
