export type Product = {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  pricePerHour: number
  minHours: number
  category: 'foam' | 'inflatable' | 'ice' | 'extras'
  features: string[]
  capacity: string
  spaceRequired: string
  image: string
  accent: string
}

export type Package = {
  id: string
  name: string
  tagline: string
  price: number
  includes: string[]
  best_for: string
  highlight?: boolean
}

export type Booking = {
  id: string
  createdAt: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  customerName: string
  email: string
  phone: string
  eventDate: string
  startTime: string
  hours: number
  packageId?: string
  productIds: string[]
  guestCount: number
  venue: string
  notes: string
  estimatedTotal: number
}

export type GalleryItem = {
  id: string
  title: string
  category: 'foam' | 'inflatable' | 'ice' | 'wedding' | 'corporate' | 'birthday'
  image: string
  blurb: string
}
