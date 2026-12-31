const WHATSAPP_CHAT_ID = '918296043339'

export const site = {
  name: 'MM Greens',
  legalName: 'Moondrop Microgreens',
  founder: 'Ameer-M',
  tagline: 'Tiny greens. Big on fresh.',
  description:
    'Fresh, small-batch microgreens grown from organic seeds in Ujwal Nagar, Belagavi — sunflower, radish, broccoli, matki, lobia and more in 60g, 80g and 100g packs. Order on WhatsApp.',
  url: 'https://greens.planetmoondrop.com',
  phone: '+918296043339',
  address: {
    street: 'Ujwal Nagar',
    city: 'Belagavi',
    region: 'Karnataka',
    postalCode: '590001',
    country: 'India',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ujwal+Nagar%2C+Belagavi%2C+Karnataka+590001',
} as const

export const WHATSAPP_MESSAGES = {
  order:
    "Hi MM Greens! I'd like to order some microgreens. Could you help me pick?",
  question:
    "Hi MM Greens! I have a question about your microgreens.",
  partner:
    "Hi MM Greens! I'd like to feature my business as a local partner on your website. Could you share the details?",
  bulk:
    "Hi MM Greens! I'm interested in bulk / café supply of microgreens for my kitchen or business. Could you share your bulk discounts and weekly delivery details?",
  recurring:
    "Hi MM Greens! I'd like to set up a weekly standing order for my café or kitchen. Could you help me with varieties, quantity and your bulk pricing?",
  extras:
    "Hi MM Greens! I'm looking for a microgreen variety that isn't listed on your website. Do you have it?",
} as const

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_CHAT_ID}?text=${encodeURIComponent(message)}`
}
