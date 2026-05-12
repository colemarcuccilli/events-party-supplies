import type { Product, Package, GalleryItem } from '../lib/types'

export const PRODUCTS: Product[] = [
  {
    id: 'foam-daddy',
    slug: 'foam-daddy-cannon',
    name: 'Foam Daddy Cannon',
    tagline: 'Our signature foam machine. The reason your guests will never shut up about your party.',
    description:
      "The Foam Daddy is no toy. We're talking a commercial-grade cannon that pumps out mountains of velvety, hypoallergenic foam strong enough to swallow a dance floor. Indoor or outdoor, day or night — instant party.",
    pricePerHour: 175,
    minHours: 2,
    category: 'foam',
    features: [
      'Hypoallergenic, skin & eye-safe solution',
      'Adjustable cannon distance up to 30 ft',
      'Foam coverage 20×20 ft per minute',
      'Indoor & outdoor capable',
      'Full setup, teardown & on-site attendant',
    ],
    capacity: '50–250 guests',
    spaceRequired: 'Minimum 20×20 ft, drainage friendly',
    image:
      'https://images.unsplash.com/photo-1533147670608-2a2f9775d72f?auto=format&fit=crop&w=1600&q=80',
    accent: 'from-blush-400 via-coral to-gold-500',
  },
  {
    id: 'mega-slide',
    slug: 'mega-inflatable-slide',
    name: 'Mega Inflatable Slide',
    tagline: 'A two-story rush of nostalgia for grown-ups (and a guaranteed grin from every kid).',
    description:
      "22 feet of vinyl mayhem in our signature blush, gold, and onyx palette. Dual lanes for racing, reinforced safety walls, and a top platform that doubles as the best photo op of the night.",
    pricePerHour: 225,
    minHours: 3,
    category: 'inflatable',
    features: [
      'Dual racing lanes, reinforced walls',
      '22 ft tall, custom blush/gold styling',
      'Quiet commercial blower included',
      'Insured & sanitized between events',
      'On-site safety attendant included',
    ],
    capacity: 'Up to 60 riders/hour',
    spaceRequired: '35×18 ft footprint, 22 ft overhead',
    image:
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1600&q=80',
    accent: 'from-rose to-gold-400',
  },
  {
    id: 'bounce-castle',
    slug: 'castle-bounce-house',
    name: 'Castle Bounce House',
    tagline: 'A regal pink-and-gold bounce kingdom built for serious party royalty.',
    description:
      'Princess vibes meet adult mischief. Our signature bounce castle is hand-styled with gold leaf accents and pulls double-duty for kids parties, sweet 16s, and wedding lawn games.',
    pricePerHour: 150,
    minHours: 3,
    category: 'inflatable',
    features: [
      'Themed décor & color-matched bunting',
      'Soft mesh windows for parent visibility',
      'Sanitized between bookings',
      'Stake or sandbag anchored',
      'Color-changing LED package optional',
    ],
    capacity: '10 jumpers at once',
    spaceRequired: '15×15 ft footprint',
    image:
      'https://images.unsplash.com/photo-1532635241-17e820acc59f?auto=format&fit=crop&w=1600&q=80',
    accent: 'from-blush-300 to-blush-500',
  },
  {
    id: 'shaved-ice',
    slug: 'flavored-ice-bar',
    name: 'Flavored Ice Bar',
    tagline: 'Hand-spun, hand-pressed flavored ice in eight signature syrups. Adults-only flavors on request.',
    description:
      "Pull up. Pick a syrup. Watch our attendant build you a cloud of snow that melts before it reaches the cup. We bring the cart, the snow machine, the syrups, the cups, the spoons — everything except the brain freeze.",
    pricePerHour: 145,
    minHours: 2,
    category: 'ice',
    features: [
      '8 signature syrups, including 3 adult-only',
      'Branded cart with rose & gold styling',
      'Compostable cups & spoons',
      'On-site attendant included',
      'Custom syrup pairing available',
    ],
    capacity: '60–120 servings/hour',
    spaceRequired: '6×6 ft + power outlet',
    image:
      'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=1600&q=80',
    accent: 'from-rose to-blush-200',
  },
  {
    id: 'glow-arch',
    slug: 'glow-balloon-arch',
    name: 'Glow Balloon Arch',
    tagline: 'Backlit balloon installations that make every camera click sound expensive.',
    description:
      'Custom-built on-site to your event palette. Choose classic blush + gold, neon pop, or full-chrome — we light the interior with hidden LEDs that sync to your DJ if you want them to.',
    pricePerHour: 95,
    minHours: 4,
    category: 'extras',
    features: [
      'Hand-built on-site to your colors',
      'Hidden LED package with DMX sync option',
      'Indoor or outdoor mount',
      '6 ft to 16 ft span available',
      'Tear down included',
    ],
    capacity: 'Photo backdrop / entry arch',
    spaceRequired: 'Depends on size selected',
    image:
      'https://images.unsplash.com/photo-1525268771113-32d9e9021a97?auto=format&fit=crop&w=1600&q=80',
    accent: 'from-gold-400 to-blush-400',
  },
  {
    id: 'photo-360',
    slug: '360-photo-booth',
    name: '360° Photo Booth',
    tagline: 'A slow-mo, glam-cam pedestal that turns every guest into the main character.',
    description:
      'Our 360 booth captures cinematic slow-mo orbits, applies your event logo and color grade in real time, and delivers shareable clips to phones in under 90 seconds.',
    pricePerHour: 195,
    minHours: 2,
    category: 'extras',
    features: [
      'Custom intro / outro & event logo',
      'Branded overlay & color grade',
      'Instant SMS / AirDrop delivery',
      'Studio lighting & velvet stanchions',
      'On-site attendant + props',
    ],
    capacity: '30–60 spins / hour',
    spaceRequired: '8×8 ft + power outlet',
    image:
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1600&q=80',
    accent: 'from-blush-500 via-coral to-gold-400',
  },
]

export const PACKAGES: Package[] = [
  {
    id: 'sparkler',
    name: 'The Sparkler',
    tagline: 'For intimate backyards and birthdays that punch above their weight.',
    price: 750,
    includes: [
      '2 hrs Foam Daddy Cannon',
      'Glow balloon arch (6 ft)',
      'On-site attendant',
      'Setup + teardown',
    ],
    best_for: 'Up to 50 guests · Kid & teen birthdays',
  },
  {
    id: 'showstopper',
    name: 'The Showstopper',
    tagline: 'Our most-booked package. The neighbors will ask. Repeatedly.',
    price: 1450,
    includes: [
      '3 hrs Foam Daddy Cannon',
      'Mega inflatable slide (3 hr)',
      'Flavored ice bar (2 hr)',
      '2 attendants + setup/teardown',
    ],
    best_for: '50–150 guests · Sweet 16s, grad parties, summer bashes',
    highlight: true,
  },
  {
    id: 'main-character',
    name: 'The Main Character',
    tagline: 'A full takeover with photo, foam, ice, and a balloon moment for the gram.',
    price: 2650,
    includes: [
      '4 hrs Foam Daddy Cannon',
      '360° photo booth (3 hr)',
      'Mega slide + castle bounce',
      'Flavored ice bar (3 hr)',
      'Custom 12 ft glow balloon arch',
      '3 attendants + full event coordination',
    ],
    best_for: '150–300 guests · Weddings, corporate, milestone events',
  },
]

export const GALLERY: GalleryItem[] = [
  { id: 'g1', title: 'Maya turns 21', category: 'foam', image: 'https://images.unsplash.com/photo-1533147670608-2a2f9775d72f?auto=format&fit=crop&w=1000&q=80', blurb: 'Foam Daddy + 360 booth, rooftop in Fort Wayne' },
  { id: 'g2', title: "The Patel wedding", category: 'wedding', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80', blurb: '16 ft balloon arch + flavored ice cart' },
  { id: 'g3', title: 'Friday Foam Fest', category: 'foam', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80', blurb: 'Two Foam Daddys, one parking lot, zero regrets' },
  { id: 'g4', title: 'Backyard slide takeover', category: 'inflatable', image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80', blurb: 'Mega slide + castle bounce, sweet 16' },
  { id: 'g5', title: 'Snowflake cart pop-up', category: 'ice', image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=1000&q=80', blurb: 'Custom mango-chili syrup for a wedding cocktail hour' },
  { id: 'g6', title: 'Corporate launch glow up', category: 'corporate', image: 'https://images.unsplash.com/photo-1525268771113-32d9e9021a97?auto=format&fit=crop&w=1000&q=80', blurb: '12 ft DMX-synced glow arch + 360 booth' },
  { id: 'g7', title: 'Sweet sixteen in pink', category: 'birthday', image: 'https://images.unsplash.com/photo-1464347744102-11db6282f854?auto=format&fit=crop&w=1000&q=80', blurb: 'Castle bounce, balloon wall, foam finale' },
  { id: 'g8', title: 'Lakeside brunch foam', category: 'foam', image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80', blurb: 'Champagne brunch with a daytime foam moment' },
]
