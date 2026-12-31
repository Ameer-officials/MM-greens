import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { nutrientsByGreen } from '@/lib/benefits'

export function GreensNutrients() {
  return (
    <section
      aria-labelledby="nutrients-heading"
      className="bg-card py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-leaf">
              Greens, by the handful
            </p>
            <h2
              id="nutrients-heading"
              className="mt-4 font-display text-4xl font-extrabold leading-[0.97] tracking-[-0.03em] text-balance text-forest sm:text-5xl"
            >
              Different leaves,
              <br />
              different strengths.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground lg:justify-self-end lg:pb-1">
            Every variety in our box is grown from organic seeds and priced
            alike. What changes is the character — peppery radish, hearty
            sunflower, mellow amaranth. Here is what each one is best known
            for.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:gap-5">
          {nutrientsByGreen.map((green) => (
            <li
              key={green.id}
              className="flex gap-5 rounded-[1.75rem] border border-border bg-background p-4 sm:p-5"
            >
              <div className="relative size-24 shrink-0 overflow-hidden rounded-[1.25rem] bg-mint sm:size-28">
                <Image
                  src={green.image}
                  alt={`Fresh ${green.name} microgreens`}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 py-1">
                <h3 className="font-display text-xl font-bold leading-tight tracking-[-0.02em] text-forest">
                  {green.name}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {green.note}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {green.nutrients.map((nutrient) => (
                    <li
                      key={nutrient}
                      className="rounded-full bg-mint px-2.5 py-1 text-xs font-bold text-forest"
                    >
                      {nutrient}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Nutrient levels vary with variety, growing conditions and harvest
            time — these are the strengths each green is generally known for.
          </p>
          <a
            href="/#greens"
            className="inline-flex h-12 w-fit shrink-0 items-center gap-2 rounded-full bg-forest px-6 text-sm font-bold text-milk transition-colors hover:bg-leaf"
          >
            Build your box
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
