export const products = [
  {
    id: 'golden-barrier-serum',
    name: 'Golden Barrier Serum',
    category: 'Serums',
    price: 48,
    image: '/images/serum-bottle.svg',
    rating: 4.9,
    reviews: 1284,
    tagline: 'Calms, restores and seals in moisture',
    description:
      'A lightweight golden serum with ceramides and squalane that strengthens your skin barrier, calms redness and keeps skin soft and hydrated all day.',
    ingredients: ['Ceramide NP', 'Squalane', 'Niacinamide 4%', 'Rosehip Oil'],
    sizes: [
      { label: '30 ml', price: 48 },
      { label: '50 ml', price: 68 },
    ],
  },
  {
    id: 'moisture-repair-cream',
    name: 'Moisture Repair Cream',
    category: 'Moisturizers',
    price: 67,
    image: '/images/sole.png',
    rating: 4.8,
    reviews: 962,
    tagline: 'Hydrates, replenishes and softens',
    description:
      'A rich but non-greasy cream that melts into skin, replenishing lost moisture overnight and leaving a smooth, healthy glow by morning.',
    ingredients: ['Hyaluronic Acid', 'Shea Butter', 'Oat Extract', 'Panthenol'],
    sizes: [
      { label: '50 ml', price: 67 },
      { label: '100 ml', price: 98 },
    ],
  },
  {
    id: 'overnight-renewal-oil',
    name: 'Overnight Renewal Oil',
    category: 'Face Oils',
    price: 54,
    image: '/images/hero.jpg',
    rating: 4.7,
    reviews: 538,
    tagline: 'Repairs and brightens while you sleep',
    description:
      'A silky blend of botanical oils and gentle vitamin C that works overnight to fade dullness and restore a soft, even radiance.',
    ingredients: ['Vitamin C (THD)', 'Jojoba Oil', 'Bakuchiol', 'Vitamin E'],
    sizes: [
      { label: '30 ml', price: 54 },
    ],
  },
]

export const getProduct = (id) => products.find((p) => p.id === id)
