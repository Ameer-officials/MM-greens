export type BenefitId =
  | 'nutrients'
  | 'antioxidants'
  | 'protein'
  | 'flavour'
  | 'fresh'

export type Benefit = {
  id: BenefitId
  title: string
  summary: string
  body: string
}

export const benefits: Benefit[] = [
  {
    id: 'nutrients',
    title: 'Nutrient-dense by design',
    summary: 'A few grams of leaf carry a serious vitamin and mineral load.',
    body: 'Microgreens pack vitamins A, C, E and K, folate and minerals like iron, potassium and magnesium into their short leaves and stems. Research has found that several varieties carry higher concentrations of some vitamins and antioxidants than the same vegetable grown to full size.',
  },
  {
    id: 'antioxidants',
    title: 'Colour that works for you',
    summary: 'Deep greens, pinks and purples mean antioxidants.',
    body: 'The vivid pigments in radish, amaranth and broccoli greens — carotenoids, anthocyanins and chlorophyll — are antioxidants that help your body handle everyday oxidative stress.',
  },
  {
    id: 'protein',
    title: 'Plant protein and fibre',
    summary: 'The hearty varieties eat a little more like a food than a garnish.',
    body: 'Sunflower, matki, lobia and moong bring plant protein and fibre alongside their leaves, so a handful adds staying power to salads, chaat and bowls.',
  },
  {
    id: 'flavour',
    title: 'Big flavour, less salt',
    summary: 'Peppery, nutty, bright — a handful lifts a dish on its own.',
    body: 'Radish and broccoli bring a peppery kick and sunflower a nutty crunch. When the greens do the talking, you can lean less on heavy dressings, sauces and salt.',
  },
  {
    id: 'fresh',
    title: 'Fresh means more of what is good',
    summary: 'Cut locally and eaten raw, heat-sensitive vitamins stay intact.',
    body: 'We cut fresh in Ujwal Nagar and never store packs for long. Eaten raw soon after harvest, vitamins like C and folate — which break down with heat and time — stay where you want them: on your plate.',
  },
]

export const growFacts = [
  { label: 'Tall at harvest', value: '1–3 in' },
  { label: 'Seed to plate', value: '7–14 days' },
  { label: 'Grown at home', value: 'Small batches' },
]

export const lifecycle = [
  {
    stage: 'Organic seed',
    detail: 'Good seeds start every tray — the same promise on our pack.',
  },
  {
    stage: 'Germination',
    detail: 'Two to three days in a warm, dark start until roots take hold.',
  },
  {
    stage: 'First leaves',
    detail: 'The first pair of leaves opens — the moment flavour builds.',
  },
  {
    stage: 'Fresh cut',
    detail: 'Harvested at 7–14 days, cut above the root and packed.',
  },
]

export const comparisons = [
  {
    name: 'Microgreens',
    grown: 'Grown in soil, cut above the root',
    eaten: 'Leaves and tender stem, raw',
    time: '7–14 days',
  },
  {
    name: 'Sprouts',
    grown: 'Germinated in water, no soil',
    eaten: 'Whole sprout, seed and root included',
    time: '2–5 days',
  },
  {
    name: 'Mature greens',
    grown: 'Full-grown vegetables in the field',
    eaten: 'Leaves or heads after weeks of growth',
    time: 'Weeks to months',
  },
]

export const nutrientsByGreen = [
  {
    id: 'sunflower',
    name: 'Sunflower',
    image: '/images/sunflower.webp',
    nutrients: ['Plant protein', 'Iron', 'Vitamin E'],
    note: 'Hearty, nutty and the most satisfying mouthful in the box.',
  },
  {
    id: 'broccoli',
    name: 'Broccoli',
    image: '/images/broccoli.webp',
    nutrients: ['Vitamin C', 'Vitamin K', 'Folate'],
    note: 'Mild and peppery, with glucoraphanin — the compound behind broccoli’s reputation.',
  },
  {
    id: 'radish-purple',
    name: 'Radish (Purple)',
    image: '/images/radish-purple.webp',
    nutrients: ['Vitamin C', 'Anthocyanins', 'Potassium'],
    note: 'Deep violet stems — colour that signals antioxidants.',
  },
  {
    id: 'wheat-grass',
    name: 'Wheat Grass',
    image: '/images/wheat-grass.webp',
    nutrients: ['Chlorophyll', 'Vitamin A', 'Iron'],
    note: 'Earthy and sweet — the classic for juices and shots.',
  },
  {
    id: 'amaranth',
    name: 'Amaranth',
    image: '/images/amaranth.webp',
    nutrients: ['Vitamin K', 'Folate', 'Manganese'],
    note: 'Ruby leaves that add a soft, earthy finish to warm dishes.',
  },
  {
    id: 'matki',
    name: 'Matki',
    image: '/images/matki.webp',
    nutrients: ['Plant protein', 'Fibre', 'Folate'],
    note: 'Sprouted moth bean with plump beans and green shoots.',
  },
]
