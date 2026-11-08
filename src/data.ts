export interface Piece {
  id: string
  name: string
  line: 'Tailoring' | 'Ceremony' | 'Statement'
  image: string
  price: string
  fabric: string
  cut: string
  description: string
}

export const pieces: Piece[] = [
  {
    id: 'uhuru',
    name: 'Uhuru Tuxedo',
    line: 'Ceremony',
    image: '/assets/7259.jpg',
    price: 'From $1,480',
    fabric: 'Cobalt tropical wool · black silk peak lapel',
    cut: 'One-button · jetted pockets · draped trouser',
    description:
      'Independence, tailored. A saturated cobalt body framed by a midnight silk peak lapel — cut for the man who enters the room like a declaration.',
  },
  {
    id: 'equinox',
    name: 'Equinox Ivory',
    line: 'Statement',
    image: '/assets/7264.jpg',
    price: 'From $1,320',
    fabric: 'Ivory wool-silk · hand-braided frog closures',
    cut: 'Shawl collar · double frog fastening · slim sleeve',
    description:
      'A white jacket that refuses to whisper. Hand-braided closures trace the front like orbital paths — ceremony wear for the equinox of your story.',
  },
  {
    id: 'meridian',
    name: 'Meridian Blazer',
    line: 'Tailoring',
    image: '/assets/7249.jpg',
    price: 'From $980',
    fabric: 'Stone-grey high-twist wool · satin facing',
    cut: 'One-button · soft shoulder · flap pockets',
    description:
      'The quiet longitude of a perfect day. A monochrome study in balance — soft shoulder, clean skirt, and a lapel that rolls exactly once.',
  },
  {
    id: 'nairobi-navy',
    name: 'Nairobi Navy',
    line: 'Tailoring',
    image: '/assets/7266.jpg',
    price: 'From $1,150',
    fabric: 'Deep navy worsted · polka-dot silk square',
    cut: 'Notch lapel · half canvas · natural drape',
    description:
      'The city after rain, woven into cloth. A navy so deep it reads as night, lifted by a constellation of silk dots at the chest.',
  },
  {
    id: 'harmattan',
    name: 'Harmattan Two-Piece',
    line: 'Tailoring',
    image: '/assets/7298.jpg',
    price: 'From $1,640',
    fabric: 'Midnight navy wool · silver-grey trouser cloth',
    cut: 'Two-button · ticket pocket · contrasting trouser',
    description:
      'Named for the dry wind that crosses continents. A navy jacket paired with silver-grey trousers — movement rendered in worsted.',
  },
  {
    id: 'sankofa',
    name: 'Sankofa Double-Breasted',
    line: 'Statement',
    image: '/assets/7300.jpg',
    price: 'From $1,720',
    fabric: 'Silver glen-check flannel · horn buttons',
    cut: '6×2 double-breasted · side adjusters · full canvas',
    description:
      'Go back and fetch it. Heritage glen check re-engineered with a futuristic silhouette — the past and the future buttoned into one front.',
  },
  {
    id: 'kente-grid',
    name: 'Kente Grid Blazer',
    line: 'Tailoring',
    image: '/assets/7333.jpg',
    price: 'From $1,080',
    fabric: 'Charcoal Prince-of-Wales check · wool-silk',
    cut: 'One-button · wide peak · unstructured body',
    description:
      'A grid is a loom is a circuit. Prince-of-Wales check read as woven code — ancestral pattern, contemporary voltage.',
  },
  {
    id: 'obsidian',
    name: 'Obsidian Ceremony',
    line: 'Ceremony',
    image: '/assets/8136.jpg',
    price: 'From $1,890',
    fabric: 'Black barathea · grosgrain peak · silk bow',
    cut: 'Double-breasted · covered buttons · satin stripe',
    description:
      'Volcanic glass, spun into evening. A double-breasted black-tie instrument with a hand-tied bow — for nights that become legend.',
  },
  {
    id: 'azure-griot',
    name: 'Azure Griot',
    line: 'Statement',
    image: '/assets/97813.jpg',
    price: 'From $1,240',
    fabric: 'Royal azure hopsack · open weave',
    cut: 'Two-button · patch pockets · soft construction',
    description:
      'The storyteller’s jacket. Azure hopsack that breathes like oral tradition — vivid, warm, and impossible to ignore.',
  },
  {
    id: 'midnight-pinstripe',
    name: 'Midnight Pinstripe',
    line: 'Tailoring',
    image: '/assets/7301.jpg',
    price: 'From $1,560',
    fabric: 'Charcoal chalk-stripe wool · 130s',
    cut: 'Two-button · roped shoulder · tapered trouser',
    description:
      'Chalk lines drawn at walking speed. The house signature pinstripe — cut close, finished sharp, made for the street as much as the boardroom.',
  },
]

export const craftSteps = [
  {
    index: '01',
    title: 'The Cloth Speaks First',
    image: '/assets/7267.jpg',
    text: 'Every commission begins in silence — bolts of wool, silk and linen auditioned by hand. The houndstooth, the check, the plain weave: each cloth is chosen for how it will move on your body, not on a hanger.',
  },
  {
    index: '02',
    title: 'A Universe Inside',
    image: '/assets/7246.jpg',
    text: 'Turn the jacket over and a second sky appears. Hand-set linings, dotted constellations of silk, a label stitched like a signature. The inside of a SidneyMemusi garment is finished for no one but you.',
  },
  {
    index: '03',
    title: 'Hardware of Heritage',
    image: '/assets/8138.jpg',
    text: 'Covered buttons, horn, braided frogs — every fastening is a decision. Six buttons on a double-breasted front are placed by eye and by mathematics, the way beadwork is placed on a ceremonial collar.',
  },
]

export const lookbook = [
  { image: '/assets/7301.jpg', caption: 'Street Orbit — Nairobi CBD' },
  { image: '/assets/26658.webp', caption: 'The Designer at Rest' },
  { image: '/assets/8137.jpg', caption: 'Obsidian, Three-Quarter View' },
  { image: '/assets/7267.jpg', caption: 'Houndstooth Constellation' },
  { image: '/assets/7246.jpg', caption: 'The Inner Sky' },
  { image: '/assets/26659.webp', caption: 'Atelier Pause' },
]

export const testimonials = [
  {
    quote:
      'Sidney measured me once and somehow knew how I wanted to feel for the rest of my life. The Uhuru Tuxedo stopped conversation at my wedding — in the best way.',
    name: 'Brian K.',
    role: 'Groom · Uhuru Tuxedo',
  },
  {
    quote:
      'I have worn Savile Row and I have worn SidneyMemusi. Only one of them made me feel like the future was tailored specifically for me.',
    name: 'Wanjiru M.',
    role: 'Creative Director · Sankofa DB',
  },
  {
    quote:
      'The lining. He asked what music I loved and stitched a constellation inside the jacket. Nobody sees it but me — and that is exactly the point.',
    name: 'David O.',
    role: 'Architect · Nairobi Navy',
  },
  {
    quote:
      'Three fittings, zero compromises. The pinstripe fits like it was grown on me. I get stopped on the street at least once a week.',
    name: 'Kelvin T.',
    role: 'Entrepreneur · Midnight Pinstripe',
  },
]

export const navLinks = [
  { id: 'atelier', label: 'Atelier' },
  { id: 'collection', label: 'Collection' },
  { id: 'craft', label: 'Craft' },
  { id: 'lookbook', label: 'Lookbook' },
  { id: 'bespoke', label: 'Bespoke' },
]