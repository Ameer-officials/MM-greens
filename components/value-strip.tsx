import { BadgeCheck, Scissors, Sprout, Truck } from 'lucide-react'

const highlights = [
  {
    icon: BadgeCheck,
    title: '100% organic seeds',
    body: 'Goodness starts at the seed.',
  },
  {
    icon: Sprout,
    title: '10 varieties, one price list',
    body: 'Mix and match your box.',
  },
  {
    icon: Scissors,
    title: 'Cut fresh in small batches',
    body: 'Grown in Ujwal Nagar, Belagavi.',
  },
  {
    icon: Truck,
    title: 'Pickup or local delivery',
    body: 'Arranged with you on WhatsApp.',
  },
]

export function ValueStrip() {
  return (
    <section aria-label="Why MM Greens" className="bg-forest text-milk">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-x-8 gap-y-6 px-4 py-8 sm:grid-cols-2 sm:px-6 sm:py-10 lg:grid-cols-4 lg:px-10">
        {highlights.map(({ icon: Icon, title, body }) => (
          <div key={title} className="flex items-start gap-3.5">
            <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-milk/10 text-sun">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-base font-bold leading-snug tracking-[-0.01em] text-milk">
                {title}
              </p>
              <p className="mt-1 text-sm leading-snug text-milk/65">{body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
