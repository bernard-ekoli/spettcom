/**
 * Central content file for the SPETTCOM website.
 *
 * ─────────────────────────────────────────────────────────────
 *  STILL TO FILL IN
 * ─────────────────────────────────────────────────────────────
 *  - social.facebook        → full Facebook page URL, e.g. 'https://facebook.com/spettcom'
 *  - site.url               → your live domain once published
 *
 *  Any link left empty ('') is hidden automatically across the site.
 *
 *  Adding a portfolio photo: put the file in /public/images, then add one
 *  object to the `portfolio` array below with its src, alt, width and height.
 */

export type SiteImage = {
  src: string
  alt: string
  width: number
  height: number
  /** CSS object-position used when the photo is cropped, e.g. '50% 30%'. */
  position?: string
}

const serviceArea = 'Nigeria'

export const site = {
  name: 'SPETTCOM Sounds & Lights',
  shortName: 'SPETTCOM',
  serviceArea,
  description:
    'Professional sound systems, stage lighting and LED screen rentals for concerts, weddings, conferences and church programmes nationwide.',
  seoDescription:
    `SPETTCOM offers sound, stage lighting and LED screen rentals, professional training, technical consultancy and equipment maintenance across ${serviceArea}.`,
  url: 'https://spettcom.vercel.app',
  logo: {
    src: '/images/spettcom-logo.jpeg',
    alt: 'SPETTCOM Sounds & Lights logo',
    width: 1080,
    height: 779,
  } satisfies SiteImage,
}

export const contact = {
  /** Digits only with country code, no "+" or spaces. Leave '' to hide WhatsApp links. */
  whatsappNumber: '2348036139595',
  whatsappDisplay: '+234 803 613 9595',
  callPhone: { display: '+234 816 373 6130', dial: '+2348163736130' },
  address: {
    street: 'No. 5 Adeyi Street, opposite Court of Appeal Quarters',
    locality: 'Kubwa',
    region: 'Abuja',
    country: 'Nigeria',
  },
  quoteMessage:
    "Hello SPETTCOM, I'd like to request a quote for an upcoming event.\n\nEvent type:\nDate:\nVenue, city and state:\nServices needed:",
}

export const social = {
  /** Full Facebook page URL. Leave '' to hide Facebook links. */
  facebook: '',
}

export const fullAddress = `${contact.address.street}, ${contact.address.locality}, ${contact.address.region}, ${contact.address.country}`

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`

const isValidWhatsApp = /^\d{8,15}$/.test(contact.whatsappNumber)
const isValidFacebook = /^https:\/\/(www\.|m\.)?(facebook|fb)\.com\/.+/.test(social.facebook)

export const facebookUrl = isValidFacebook ? social.facebook : null

export function whatsappLink(message: string = contact.quoteMessage) {
  if (!isValidWhatsApp) return null
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/** WhatsApp chat when configured, otherwise the on-page contact section. */
export function quoteLink(message?: string) {
  const href = whatsappLink(message)
  return href ? { href, external: true as const } : { href: '#contact', external: false as const }
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
]

export const images = {
  lineArray: {
    src: '/images/line-array-outdoor.jpg',
    alt: 'SPETTCOM line array speakers raised on a lift tower beside a subwoofer stack at an outdoor event',
    width: 1500,
    height: 2000,
    position: '50% 30%',
  },
  console: {
    src: '/images/mixing-console.jpg',
    alt: 'Behringer WING digital mixing console in its road case',
    width: 1500,
    height: 1948,
    position: '50% 62%',
  },
  technician: {
    src: '/images/technician-setup.jpg',
    alt: 'SPETTCOM technician wiring a stack of line array speakers and subwoofers inside an event hall',
    width: 720,
    height: 1600,
    position: '40% 55%',
  },
  lighting: {
    src: '/images/lighting-rig.jpg',
    alt: 'Stage lighting rig of LED par cans and strobe panels glowing purple and blue on a tripod stand',
    width: 1500,
    height: 2000,
    position: '50% 40%',
  },
  led: {
    src: '/images/led-screen-truss.jpg',
    alt: 'LED video wall hung from an aluminium truss above a stage with coloured lighting',
    width: 1500,
    height: 2000,
    position: '30% 45%',
  },
  liveBand: {
    src: '/images/outdoor-live-band.jpg',
    alt: 'Live band performing on an outdoor stage with SPETTCOM subwoofers, moving head lights and red drapes',
    width: 2000,
    height: 1500,
    position: '50% 50%',
  },
} satisfies Record<string, SiteImage>

export const heroImage = images.lineArray

export const about = {
  eyebrow: 'About SPETTCOM',
  heading: 'The technical crew behind events that sound and look right.',
  paragraphs: [
    'From our base in Kubwa, Abuja, SPETTCOM Sounds & Lights serves clients across all 36 states of Nigeria and the Federal Capital Territory.',
    'We supply and operate sound systems, stage lighting, LED screens and instruments for concerts, live recordings, conferences, weddings, church programmes, corporate events and outdoor shows.',
    'Our own equipment and an experienced on-site team mean clear sound, well-lit stages and an event that runs without technical surprises.',
    'We also offer hands-on training, technical consultancy and equipment maintenance for individuals, churches and organisations.',
  ],
  eventTypes: [
    'Concerts',
    'Live recordings',
    'Conferences',
    'Weddings',
    'Church programmes',
    'Corporate events',
    'Outdoor shows',
  ],
  image: images.technician,
}

export type Service = {
  id: string
  title: string
  summary: string
  enquiryFields?: string[]
}

export const eventServices: Service[] = [
  {
    id: 'sound',
    title: 'Professional Sound System Rentals',
    summary:
      'Line arrays, subwoofers and stage monitors sized to your venue, from intimate halls to open fields.',
  },
  {
    id: 'lighting',
    title: 'Stage and Event Lighting',
    summary: 'Moving heads, wash, par and strobe fixtures programmed to set the mood and light performers well.',
  },
  {
    id: 'led',
    title: 'LED Screen Rentals',
    summary: 'Bright modular LED walls on truss for visuals, live camera feeds, presentations and branded backdrops.',
  },
  {
    id: 'instruments',
    title: 'Musical Instruments and Microphones',
    summary: 'Drum kits, amplifiers, keyboards and wired or wireless microphones ready for your band and speakers.',
  },
  {
    id: 'stage',
    title: 'Stage Setup and Installation',
    summary: 'Truss, speaker towers and cabling installed safely and neatly, with a clean load-in and load-out.',
  },
  {
    id: 'engineering',
    title: 'On-site Sound Engineering',
    summary: 'Experienced engineers on digital consoles mixing your event live from soundcheck to the final song.',
  },
]

export const supportServices = [
  {
    id: 'training',
    title: 'Professional Training',
    summary:
      'Hands-on training in sound engineering, audio mixing, stage lighting, equipment operation and live event production for individuals, churches and organisations.',
    enquiryFields: ['Training topic', 'Number of participants', 'Location'],
  },
  {
    id: 'consultancy',
    title: 'Technical Consultancy',
    summary:
      'We advise churches, event centres and corporate organisations on sound system selection, equipment procurement, venue acoustics, lighting and audiovisual system planning.',
    enquiryFields: ['Venue or organisation', 'Project location', 'Advice needed'],
  },
  {
    id: 'maintenance',
    title: 'Equipment Maintenance',
    summary:
      'We troubleshoot, service and maintain sound systems, lighting equipment and audiovisual installations to keep them reliable and extend their working life.',
    enquiryFields: ['Equipment or system', 'Issue or service needed', 'Location'],
  },
] as const satisfies Service[]

export const services = [...eventServices, ...supportServices]

export function serviceEnquiry({ title, enquiryFields }: Service) {
  if (!enquiryFields) {
    return `Hello SPETTCOM, I'd like a quote for ${title.toLowerCase()}.\n\nEvent type:\nDate:\nVenue, city and state:`
  }
  return `Hello SPETTCOM, I'd like to enquire about ${title}.\n\n${enquiryFields.map((field) => `${field}:`).join('\n')}`
}

export const serviceImages: (SiteImage & { caption: string })[] = [
  { ...images.lighting, caption: 'Stage and event lighting' },
  { ...images.led, caption: 'LED screen and truss' },
  { ...images.console, caption: 'Sound engineering' },
]

export type PortfolioItem = SiteImage & {
  title: string
  category: string
}

/** How many photos show before the "Load more" button appears. */
export const portfolioInitialCount = 12

/** The first item is shown as the large featured photograph. */
export const portfolio: PortfolioItem[] = [
  { ...images.liveBand, title: 'Live band on the outdoor stage', category: 'Outdoor show' },
  { ...images.lineArray, title: 'Flown line array system', category: 'Sound system' },
  { ...images.led, title: 'LED wall on truss', category: 'LED screen' },
  { ...images.lighting, title: 'Par and strobe lighting', category: 'Stage lighting' },
  { ...images.technician, title: 'Speaker stack setup', category: 'Installation' },
  { ...images.console, title: 'Digital mixing console', category: 'Sound engineering' },
]
