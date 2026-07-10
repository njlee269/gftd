export type ArtworkStatus = 'available' | 'sold' | 'in-review'

export interface AiPrice {
  suggested: number
  low: number
  high: number
  factors: { label: string; weight: number; note: string }[]
}

export interface Artwork {
  id: string
  title: string
  artist: string
  artistHandle: string
  year: number
  image: string
  story: string
  medium: string
  category: 'canvas' | 'crochet' | 'drawing'
  size: { w: number; h: number; d: number } // cm
  price: number // KRW
  status: ArtworkStatus
  aiPrice: AiPrice
}

const ai = (suggested: number, sizeNote: string, compNote: string): AiPrice => ({
  suggested,
  low: Math.round(suggested * 0.85),
  high: Math.round(suggested * 1.2),
  factors: [
    { label: 'Materials & labor', weight: 0.3, note: 'Canvas, acrylic, studio time' },
    { label: 'Size & format', weight: 0.2, note: sizeNote },
    { label: 'Artist trajectory', weight: 0.25, note: 'Sales velocity, collector repeat rate' },
    { label: 'Comparable sales', weight: 0.25, note: compNote },
  ],
})

export const artworks: Artwork[] = [
  {
    id: 'i-will-be-okay',
    title: 'I WILL BE OKAY',
    artist: 'JL',
    artistHandle: '@ongod.studio',
    year: 2024,
    image: 'art/art-07.jpg',
    story:
      'flower boi holding on to the one thing that grew back. Painted after a long winter. He is the reason this whole platform exists.',
    medium: 'Acrylic on canvas',
    category: 'canvas',
    size: { w: 45.5, h: 45.5, d: 3.5 },
    price: 240000,
    status: 'available',
    aiPrice: ai(240000, 'S10 square, wall-ready', '3 comps sold ₩200–280k, 30d'),
  },
  {
    id: 'imma-make-it-happen',
    title: 'IMMA MAKE IT HAPPEN.',
    artist: 'JL',
    artistHandle: '@ongod.studio',
    year: 2024,
    image: 'art/art-15.jpg',
    story:
      'Sky writing for people who talk to themselves on the walk home. A promise, not a quote.',
    medium: 'Acrylic on canvas',
    category: 'canvas',
    size: { w: 53, h: 45.5, d: 3.5 },
    price: 220000,
    status: 'available',
    aiPrice: ai(220000, 'F10 landscape', 'Text pieces trend +12% this quarter'),
  },
  {
    id: 'reality',
    title: 'REALITY',
    artist: 'JL',
    artistHandle: '@ongod.studio',
    year: 2024,
    image: 'art/art-02.jpg',
    story:
      'Seven letters scattered until the word almost disappears. Wine rings, fingerprints, evidence. You find the word, you keep it.',
    medium: 'Mixed media on canvas',
    category: 'canvas',
    size: { w: 53, h: 65, d: 3.5 },
    price: 380000,
    status: 'sold',
    aiPrice: ai(380000, 'F15 portrait, statement scale', 'Abstract text comps ₩350–420k'),
  },
  {
    id: 'luv-be-cray-z',
    title: 'LUV BE CRAY Z BUT I LUV IT',
    artist: 'JL',
    artistHandle: '@ongod.studio',
    year: 2024,
    image: 'art/art-04.jpg',
    story:
      'Stick figures carrying hearts that are clearly too heavy for them. They keep carrying them anyway. That is the whole point.',
    medium: 'Acrylic on canvas',
    category: 'canvas',
    size: { w: 45.5, h: 53, d: 3.5 },
    price: 260000,
    status: 'available',
    aiPrice: ai(260000, 'F10 portrait', 'Heart motif pieces sell 2.1x faster'),
  },
  {
    id: 'be-confident',
    title: 'NOT TO BE PLAYED WITH',
    artist: 'JL',
    artistHandle: '@ongod.studio',
    year: 2024,
    image: 'art/art-01.jpg',
    story:
      'Be confident without being arrogant. Be ambitious without being thirsty. Be kind — but let it be known.',
    medium: 'Ink on paper, framed',
    category: 'drawing',
    size: { w: 40, h: 50, d: 2 },
    price: 180000,
    status: 'available',
    aiPrice: ai(180000, 'Works on paper, framed', 'Manifesto pieces ₩150–210k'),
  },
  {
    id: 'god-sees-it-all',
    title: 'GOD SEES IT ALL',
    artist: 'JL',
    artistHandle: '@ongod.studio',
    year: 2024,
    image: 'art/art-08.jpg',
    story:
      'So he proly saw that too. A flower for everything we thought nobody noticed.',
    medium: 'Acrylic on canvas',
    category: 'canvas',
    size: { w: 53, h: 65, d: 3.5 },
    price: 320000,
    status: 'available',
    aiPrice: ai(320000, 'F15 portrait', 'Pink-field comps ₩290–360k'),
  },
  {
    id: 'big-kids',
    title: "WE'RE ALL JUST BIG KIDS",
    artist: 'JL',
    artistHandle: '@ongod.studio',
    year: 2024,
    image: 'art/art-09.jpg',
    story:
      'Layers of every color I owned, then the truth written in a box so it doesn\'t escape.',
    medium: 'Acrylic on canvas',
    category: 'canvas',
    size: { w: 53, h: 65, d: 3.5 },
    price: 340000,
    status: 'available',
    aiPrice: ai(340000, 'F15, heavy texture', 'Color-field text comps ₩320–380k'),
  },
  {
    id: 'trippin',
    title: 'SHE MUST BE TRIPPIN BALLS',
    artist: 'JL',
    artistHandle: '@ongod.studio',
    year: 2024,
    image: 'art/art-06.jpg',
    story:
      'Sometimes the caption is the painting. Brush too big on purpose so the words run off the edge, like she did.',
    medium: 'Acrylic on canvas',
    category: 'canvas',
    size: { w: 53, h: 45.5, d: 3.5 },
    price: 210000,
    status: 'sold',
    aiPrice: ai(210000, 'F10 landscape', 'Humor text comps sell out <14d'),
  },
  {
    id: 'peace-in-chaos',
    title: 'PEACE IN CHAOS',
    artist: 'JL',
    artistHandle: '@ongod.studio',
    year: 2024,
    image: 'art/art-13.jpg',
    story:
      "I'm trying to find peace in chaos. Four rooms of one feeling — the pink one is the loudest.",
    medium: 'Acrylic on canvas',
    category: 'canvas',
    size: { w: 53, h: 65, d: 3.5 },
    price: 350000,
    status: 'available',
    aiPrice: ai(350000, 'F15, multi-panel composition', 'Comps ₩330–390k'),
  },
  {
    id: 'that-feeling',
    title: 'THAT FEELING',
    artist: 'JL',
    artistHandle: '@ongod.studio',
    year: 2024,
    image: 'art/art-16.jpg',
    story:
      'The one you can\'t name. Oil pastel rainbow over a bird that landed and a hand that didn\'t reach in time.',
    medium: 'Oil pastel & acrylic on canvas',
    category: 'canvas',
    size: { w: 53, h: 65, d: 3.5 },
    price: 300000,
    status: 'available',
    aiPrice: ai(300000, 'F15 portrait', 'Pastel text comps ₩270–340k'),
  },
  {
    id: 'try-your-best',
    title: 'YOU CANT LOSE.',
    artist: 'JL',
    artistHandle: '@ongod.studio',
    year: 2023,
    image: 'art/art-11.jpg',
    story:
      'If you actually try your best you can\'t lose. First piece that ever sold. Painted it for myself, shipped it to a stranger, cried a little.',
    medium: 'Acrylic on canvas',
    category: 'canvas',
    size: { w: 45.5, h: 53, d: 3.5 },
    price: 280000,
    status: 'sold',
    aiPrice: ai(280000, 'F10 portrait', 'Artist\'s first-sale premium'),
  },
  {
    id: 'some-r-real',
    title: 'SOME R REAL SOME R FAKE',
    artist: 'JL',
    artistHandle: '@ongod.studio',
    year: 2024,
    image: 'art/art-05.jpg',
    story:
      'Two-point perspective study that turned into a trust issue. Pencil first, then the marker said what the pencil couldn\'t.',
    medium: 'Pencil & marker on paper',
    category: 'drawing',
    size: { w: 42, h: 29.7, d: 0.1 },
    price: 140000,
    status: 'available',
    aiPrice: ai(140000, 'A3 work on paper', 'Drawing comps ₩110–160k'),
  },
  {
    id: 'loops',
    title: 'UNTITLED (LOOPS)',
    artist: 'JL',
    artistHandle: '@ongod.studio',
    year: 2024,
    image: 'art/art-12.jpg',
    story:
      'Five attempts at drawing a perfect oval with an imperfect life. The red one is the honest one.',
    medium: 'Oil stick on canvas',
    category: 'canvas',
    size: { w: 53, h: 65, d: 3.5 },
    price: 310000,
    status: 'available',
    aiPrice: ai(310000, 'F15, gestural abstraction', 'Comps ₩280–350k'),
  },
  {
    id: 'checker-bag-sage',
    title: 'CHECKER BAG — SAGE',
    artist: 'JL',
    artistHandle: '@ongod.studio',
    year: 2024,
    image: 'art/art-10.jpg',
    story:
      'Hand-crocheted over three evenings and two seasons of a show I don\'t remember. One of one. Fits a sketchbook, a tangerine, and your feelings.',
    medium: 'Hand crochet, cotton yarn',
    category: 'crochet',
    size: { w: 34, h: 38, d: 8 },
    price: 95000,
    status: 'available',
    aiPrice: ai(95000, 'Wearable one-of-one', 'Hand-crochet comps ₩80–120k'),
  },
  {
    id: 'checker-bag-open',
    title: 'CHECKER BAG — FIELD',
    artist: 'JL',
    artistHandle: '@ongod.studio',
    year: 2024,
    image: 'art/art-10.jpg',
    story:
      'Same family as SAGE, looser gauge, bigger heart. The flap button is a tiny flower because of course it is.',
    medium: 'Hand crochet, cotton yarn',
    category: 'crochet',
    size: { w: 36, h: 40, d: 9 },
    price: 98000,
    status: 'available',
    aiPrice: ai(98000, 'Wearable one-of-one', 'Hand-crochet comps ₩80–120k'),
  },
  {
    id: 'eightball',
    title: '8-BALL TAPESTRY',
    artist: 'JL',
    artistHandle: '@ongod.studio',
    year: 2024,
    image: 'art/art-10.jpg',
    story:
      'Crocheted homage to the logo that raised a generation. Every stitch counted twice. Hang it or wear it over your shoulders when the game is on the line.',
    medium: 'Hand crochet, cotton yarn',
    category: 'crochet',
    size: { w: 60, h: 42, d: 1 },
    price: 160000,
    status: 'available',
    aiPrice: ai(160000, 'Textile wall piece', 'Streetwear textile comps ₩140–190k'),
  },
]

export const krw = (n: number) => '₩' + n.toLocaleString('ko-KR')

export const GFTD_FEE = 0.15
