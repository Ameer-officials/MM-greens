export type Partner = {
  /** Business name shown as the card heading. */
  name: string
  /** Short category and area, e.g. "Café · Ujwal Nagar". */
  category: string
  /** One-line offer or reason to visit. Keep it around 90 characters. */
  offer: string
  /** Where the card links. Use an https:// or tel: URL, or "#" to disable the link. */
  href: string
  /** Optional link text. Defaults to "Visit partner". */
  ctaLabel?: string
  /** Optional logo file in /public, e.g. "/images/partners/cafe.webp". Initials show if omitted. */
  logo?: string
}

/** The home page never shows more than this many partners at once. */
export const MAX_PARTNERS = 2

/**
 * Paid local partners, shown between "Our story" and "FAQs" on the home page.
 * Add up to two entries to go live; the section stays hidden while this is empty.
 */
export const partners: Partner[] = []

/** Displayed only in local development while `partners` is empty, so the layout is visible. */
export const placeholderPartners: Partner[] = [
  {
    name: 'Sample Café',
    category: 'Café · Ujwal Nagar',
    offer: '10% off your first breakfast order when you mention MM Greens.',
    href: '#',
    ctaLabel: 'Sample card — edit lib/partners.ts',
  },
  {
    name: 'Sample Fitness Studio',
    category: 'Gym · Belagavi',
    offer: 'One free trial class for MM Greens customers this month.',
    href: '#',
    ctaLabel: 'Sample card — edit lib/partners.ts',
  },
]
