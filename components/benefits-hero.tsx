import Image from 'next/image'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

export function BenefitsHero() {
  return (
    <section className="relative overflow-hidden bg-forest text-milk">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-10 lg:pb-24 lg:pt-20">
        <div className="relative z-10 max-w-[640px]">
          <p className="inline-flex items-center gap-2 rounded-full border border-sun/30 bg-milk/5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-sun">
            <span className="size-1.5 rounded-full bg-sun" aria-hidden="true" />
            Microgreens, explained
          </p>

          <h1 className="mt-6 font-display text-[clamp(3rem,8.4vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.045em] text-balance">
            Small leaves.
            <br />
            <span className="text-sun">Serious goodness.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-milk/75 sm:text-lg">
            Microgreens are the young seedlings of everyday vegetables and
            herbs, harvested days after sprouting at their most concentrated.
            Here is what they actually are — and why a handful earns its place
            on your plate.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="/#greens"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-sun px-7 text-sm font-bold text-forest transition-colors hover:bg-sun/85 focus-visible:outline-sun sm:text-base"
            >
              Explore the greens
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#what-are-microgreens"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-milk/25 px-6 text-sm font-bold text-milk transition-colors hover:bg-milk/10 focus-visible:outline-sun sm:text-base"
            >
              Start with the basics
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[540px] lg:mr-0 lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -left-6 top-10 size-40 rounded-full bg-sun sm:size-56 lg:-left-10 lg:size-60"
          />
          <div className="relative grid grid-cols-5 gap-4">
            <div className="relative col-span-3 aspect-[3/4] overflow-hidden rounded-[2rem] rounded-tl-[4.5rem] bg-mint shadow-[0_36px_80px_-40px_rgba(0,0,0,0.6)]">
              <Image
                src="/images/sunflower.webp"
                alt="Fresh sunflower microgreens with thick, juicy stems"
                fill
                priority
                sizes="(min-width: 1024px) 30vw, 55vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-2 flex flex-col gap-4 pt-10">
              <div className="relative aspect-square overflow-hidden rounded-[1.6rem] bg-mint shadow-[0_24px_50px_-32px_rgba(0,0,0,0.6)]">
                <Image
                  src="/images/radish-pink.webp"
                  alt="Rosy pink radish microgreens"
                  fill
                  sizes="(min-width: 1024px) 20vw, 36vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-[1.6rem] bg-mint shadow-[0_24px_50px_-32px_rgba(0,0,0,0.6)]">
                <Image
                  src="/images/broccoli.webp"
                  alt="Delicate dark-green broccoli microgreens"
                  fill
                  sizes="(min-width: 1024px) 20vw, 36vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="relative mt-4 flex w-fit items-center gap-4 rounded-2xl bg-milk px-4 py-3 text-forest shadow-[0_20px_45px_-24px_rgba(0,0,0,0.6)] sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                Seed to plate
              </p>
              <p className="mt-0.5 font-display text-xl font-bold leading-tight">
                7–14 days
              </p>
            </div>
            <span className="h-9 w-px bg-border" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                Varieties grown
              </p>
              <p className="mt-0.5 font-display text-xl font-bold leading-tight">
                10
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
