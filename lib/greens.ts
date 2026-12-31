import { formatOrderLocation, type OrderLocation } from '@/lib/location'

export type PackId = '60g' | '80g' | '100g'

export type Pack = {
  id: PackId
  grams: number
  price: number
  name: string
  note: string
  badge?: string
}

export const packs: Pack[] = [
  {
    id: '60g',
    grams: 60,
    price: 159,
    name: 'The taster',
    note: 'A little bowlful — enough for a couple of meals.',
  },
  {
    id: '80g',
    grams: 80,
    price: 189,
    name: 'The everyday',
    note: 'A generous handful for salads, sandwiches and toppers.',
  },
  {
    id: '100g',
    grams: 100,
    price: 199,
    name: 'The generous pack',
    note: 'Just ₹10 more than 80g, for 25% more greens. The easy pick.',
    badge: 'Best value',
  },
]

export type GreenCategory = 'mild' | 'peppery' | 'hearty'

export const categories: { id: GreenCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All greens' },
  { id: 'mild', label: 'Mild & mellow' },
  { id: 'peppery', label: 'Peppery & bold' },
  { id: 'hearty', label: 'Nutty & hearty' },
]

export const categoryLabels: Record<GreenCategory, string> = {
  mild: 'Mild & mellow',
  peppery: 'Peppery & bold',
  hearty: 'Nutty & hearty',
}

export type Green = {
  id: string
  name: string
  shortName: string
  image: string
  category: GreenCategory
  tagline: string
  description: string
  bestWith: string[]
}

export const greens: Green[] = [
  {
    id: 'sunflower',
    name: 'Sunflower',
    shortName: 'Sunflower',
    image: '/images/sunflower.webp',
    category: 'hearty',
    tagline: 'Nutty, crunchy, snackable.',
    description:
      'Thick, juicy stems and a mild nutty flavour. The one that turns a plain bowl into a proper meal.',
    bestWith: ['Salads', 'Sandwiches', 'Chaat'],
  },
  {
    id: 'broccoli',
    name: 'Broccoli',
    shortName: 'Broccoli',
    image: '/images/broccoli.webp',
    category: 'peppery',
    tagline: 'Mild, peppery, mighty.',
    description:
      'Delicate dark-green leaves with a gentle peppery finish. A little goes a long way.',
    bestWith: ['Soups', 'Eggs', 'Salads'],
  },
  {
    id: 'radish-purple',
    name: 'Radish (Purple)',
    shortName: 'Radish Purple',
    image: '/images/radish-purple.webp',
    category: 'peppery',
    tagline: 'Bold, peppery, brilliant.',
    description:
      'Deep violet stems with a lively peppery kick. The quickest way to make a plate look and taste louder.',
    bestWith: ['Toast', 'Tacos', 'Salads'],
  },
  {
    id: 'radish-pink',
    name: 'Radish (Pink)',
    shortName: 'Radish Pink',
    image: '/images/radish-pink.webp',
    category: 'peppery',
    tagline: 'Zesty, rosy, crisp.',
    description:
      'Rosy pink stems and a clean, spicy finish. Pretty on the plate, punchy on the palate.',
    bestWith: ['Wraps', 'Chaat', 'Salads'],
  },
  {
    id: 'wheat-grass',
    name: 'Wheat Grass',
    shortName: 'Wheat Grass',
    image: '/images/wheat-grass.webp',
    category: 'mild',
    tagline: 'Earthy, sweet, clean.',
    description:
      'Tender green blades with a fresh, grassy sweetness. Snap off a shot or blend into your morning juice.',
    bestWith: ['Juices', 'Smoothies', 'Shots'],
  },
  {
    id: 'cabbage',
    name: 'Cabbage',
    shortName: 'Cabbage',
    image: '/images/cabbage.webp',
    category: 'mild',
    tagline: 'Crisp, mellow, easy.',
    description:
      'Soft, rounded leaves and slim sweet stems. Mild enough to pile on without thinking twice.',
    bestWith: ['Slaws', 'Wraps', 'Stir-fries'],
  },
  {
    id: 'amaranth',
    name: 'Amaranth',
    shortName: 'Amaranth',
    image: '/images/amaranth.webp',
    category: 'mild',
    tagline: 'Earthy, tender, ruby-red.',
    description:
      'Jewel-toned leaves with a soft, earthy flavour. A beautiful finish for warm dishes and dal.',
    bestWith: ['Dal', 'Stir-fries', 'Garnishes'],
  },
  {
    id: 'matki',
    name: 'Matki',
    shortName: 'Matki',
    image: '/images/matki.webp',
    category: 'hearty',
    tagline: 'Nutty moth bean, with a bite.',
    description:
      'Sprouted matki with plump beans and little green shoots. Hearty, nutty and made for chaat.',
    bestWith: ['Bhel', 'Chaat', 'Salads'],
  },
  {
    id: 'lobia',
    name: 'Lobia',
    shortName: 'Lobia',
    image: '/images/lobia.webp',
    category: 'hearty',
    tagline: 'Hearty, beany, satisfying.',
    description:
      'Sprouted black-eyed peas with tender leaves. The most filling way to add a little green.',
    bestWith: ['Chaat', 'Curries', 'Wraps'],
  },
  {
    id: 'moong',
    name: 'Moong',
    shortName: 'Moong',
    image: '/images/moong.webp',
    category: 'mild',
    tagline: 'Fresh, mild, classic.',
    description:
      'Sprouted green gram with crisp little shoots. Familiar, fuss-free and lovely in everything.',
    bestWith: ['Chaat', 'Sprout bowls', 'Stir-fries'],
  },
]

export type CartEntry = {
  id: string
  pack: PackId
  qty: number
}

export const MAX_QTY = 20

export type BulkTier = {
  id: string
  name: string
  minPacks: number
  maxPacks?: number
  discount: number
  audience: string
}

export const bulkTiers: BulkTier[] = [
  {
    id: 'starter',
    name: 'Kitchen starter',
    minPacks: 6,
    maxPacks: 7,
    discount: 10,
    audience:
      'Home kitchens, tiffin services and small cafés trying us out.',
  },
  {
    id: 'regular',
    name: 'Café regular',
    minPacks: 8,
    maxPacks: 11,
    discount: 15,
    audience: 'Cafés and restaurants plating greens through the week.',
  },
  {
    id: 'volume',
    name: 'Full tray',
    minPacks: 12,
    discount: 20,
    audience: 'Busy kitchens, caterers and stores buying in volume.',
  },
]

export function tierRange(tier: BulkTier) {
  return tier.maxPacks
    ? `${tier.minPacks}–${tier.maxPacks} packs`
    : `${tier.minPacks}+ packs`
}

export function rupees(amount: number) {
  return `₹${new Intl.NumberFormat('en-IN').format(amount)}`
}

export function getPack(packId: PackId) {
  return packs.find((pack) => pack.id === packId) ?? packs[0]
}

export function perGram(pack: Pack) {
  return pack.price / pack.grams
}

export function cartCount(cart: CartEntry[]) {
  return cart.reduce((sum, item) => sum + item.qty, 0)
}

export function cartSubtotal(cart: CartEntry[]) {
  return cart.reduce((sum, item) => {
    const green = greens.find((g) => g.id === item.id)
    if (!green) return sum
    return sum + getPack(item.pack).price * item.qty
  }, 0)
}

export function bulkTierFor(count: number) {
  return (
    [...bulkTiers].reverse().find((tier) => count >= tier.minPacks) ?? null
  )
}

export function nextBulkTier(count: number) {
  return bulkTiers.find((tier) => count < tier.minPacks) ?? null
}

export function cartDiscountPercent(cart: CartEntry[]) {
  return bulkTierFor(cartCount(cart))?.discount ?? 0
}

export function cartDiscount(cart: CartEntry[]) {
  return Math.round((cartSubtotal(cart) * cartDiscountPercent(cart)) / 100)
}

export function cartTotal(cart: CartEntry[]) {
  return cartSubtotal(cart) - cartDiscount(cart)
}

export function quickOrderMessage(green: Green) {
  return `Hi MM Greens! I'd like to order ${green.name} microgreens. Could you help me with pack size and availability?`
}

export function buildOrderMessage(
  cart: CartEntry[],
  location?: OrderLocation | null,
) {
  const lines = cart.flatMap((item) => {
    const green = greens.find((g) => g.id === item.id)
    if (!green) return []
    const pack = getPack(item.pack)
    return [
      `• ${green.name} — ${pack.id} × ${item.qty} — ${rupees(pack.price * item.qty)}`,
    ]
  })

  const count = cartCount(cart)
  const subtotal = cartSubtotal(cart)
  const tier = bulkTierFor(count)
  const discount = cartDiscount(cart)
  const total = subtotal - discount

  return [
    tier
      ? "Hi MM Greens! I'd like to place a bulk / café order:"
      : "Hi MM Greens! I'd like to order:",
    '',
    ...lines,
    '',
    tier
      ? `Subtotal: ${count} ${count === 1 ? 'pack' : 'packs'} — ${rupees(subtotal)}`
      : `Total: ${count} ${count === 1 ? 'pack' : 'packs'} — ${rupees(total)}`,
    ...(tier
      ? [
          `Bulk discount (${tier.discount}% off, ${tierRange(tier)}): −${rupees(discount)}`,
          `Total after discount: ${rupees(total)}`,
        ]
      : []),
    '',
    'Name:',
    'Pickup or delivery address in Belagavi:',
    ...(location ? ['', formatOrderLocation(location)] : []),
  ].join('\n')
}
