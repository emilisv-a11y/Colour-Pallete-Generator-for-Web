/* Starter kits: curated palette, font pairing, shape and section plan per industry.
   All fonts are Google Fonts with Latin Extended (Lithuanian letters). No AI involved: hand-picked. */

import type { SectionKind } from '../lib/divi'
import type { TypeSettings } from '../lib/typography'
import type { DesignSystem } from '../lib/system'
import type { EffectSettings, ShadowTint } from '../lib/effects'

export type KitGroup = 'food' | 'professional' | 'health' | 'shops'

export type StarterKit = {
  id: string
  group: KitGroup
  name: string
  for: string
  /** primary, secondary, accent, then a neutral (used for the generator palette and roles) */
  palette: string[]
  fonts: { heading: string; body: string }
  radius: number
  type: Partial<TypeSettings>
  effects: { shadowTint: ShadowTint; shadowStrength: number; buttons?: Partial<EffectSettings['buttons']> }
  plan: SectionKind[]
  layouts: string[]
  tips: string[]
  /** token values set by hand where the automatic ones don't fit the design */
  overrides?: DesignSystem['overrides']
  /** kits with their own design: page and Theme Builder parts preselected in the starter pack */
  site?: { page: string; header: string; footer: string }
}

export const KIT_GROUPS: { id: KitGroup; label: string }[] = [
  { id: 'food', label: 'Food & hospitality' },
  { id: 'professional', label: 'Professional services' },
  { id: 'health', label: 'Health & beauty' },
  { id: 'shops', label: 'Shops & creative' },
]

export const STARTER_KITS: StarterKit[] = [
  {
    id: 'restaurant',
    group: 'food',
    name: 'Bistro',
    for: 'Restaurants, wine bars, fine dining',
    palette: ['#4a1024', '#f3a9a4', '#24402f', '#7a5f65'],
    fonts: { heading: 'Piazzolla', body: 'Instrument Sans' },
    radius: 0,
    type: { minBase: 17, maxBase: 17, minRatio: 1.22, maxRatio: 1.35, stepsUp: 5, smallRatio: 1.125 },
    effects: { shadowTint: 'brand', shadowStrength: 0.8 },
    overrides: {
      light: { text: '#4a1024', surface: '#fdeeec' },
      dark: {
        primary: '#f3a9a4', 'primary-text': '#f3a9a4', 'on-primary': '#3a0c1c', 'primary-hover': '#f8c4c0', 'primary-active': '#fbdad7',
        secondary: '#4a1024', 'on-secondary': '#fdeeec', 'secondary-hover': '#6b1a36', 'secondary-active': '#7e2446',
        accent: '#24402f', 'on-accent': '#e6f0e6', 'accent-hover': '#1c3325', 'accent-active': '#1c3325',
      },
    },
    plan: ['secondary', 'accent', 'surface', 'light', 'surface', 'secondary', 'dark'],
    layouts: ['bistro-hero', 'bistro-week', 'bistro-menu', 'bistro-quote', 'bistro-bread', 'bistro-room', 'bistro-visit'],
    site: { page: 'bistro-home', header: 'header-bistro', footer: 'footer-bistro' },
    tips: [
      'Swap the photos for the client’s own: one finished plate, their bread, their longest table.',
      'Ask the client to confirm every promise: the reply within two hours, the loaf on Friday, the set menu price.',
      'Only offer “Request a table”. Divi’s form sends a message; it can’t check which tables are free.',
      'Change “This week” weekly, or delete the band.',
    ],
  },
  {
    id: 'cafe',
    group: 'food',
    name: 'Corner café',
    for: 'Cafés, bakeries, guesthouses',
    palette: ['#c2603f', '#e7b75f', '#5e7d5c', '#6b5f55'],
    fonts: { heading: 'Fraunces', body: 'DM Sans' },
    radius: 14,
    type: { minBase: 16, maxBase: 18, minRatio: 1.2, maxRatio: 1.25 },
    effects: { shadowTint: 'brand', shadowStrength: 1 },
    plan: ['brand', 'light', 'subtle', 'light', 'dark'],
    layouts: ['hero', 'features', 'faq', 'cta'],
    tips: ['Warm, rounded shapes feel friendly: keep the 14px radius on cards and buttons.', 'Show the menu as cards with prices rather than a PDF.', 'Add a map and address to the footer.'],
  },
  {
    id: 'law',
    group: 'professional',
    name: 'Counsel',
    for: 'Law firms, notaries, financial advisers',
    palette: ['#a8261c', '#0f3d42', '#17707a', '#4b6062'],
    fonts: { heading: 'Brygada 1918', body: 'Hanken Grotesk' },
    radius: 3,
    type: { minBase: 17, maxBase: 17, minRatio: 1.22, maxRatio: 1.35, stepsUp: 5, smallRatio: 1.125, headingWeight: 500 },
    effects: { shadowTint: 'neutral', shadowStrength: 0.7 },
    overrides: {
      light: { text: '#0f3d42', surface: '#e3ecea', 'primary-text': '#17707a', 'error-text': '#a01c1c' },
      dark: { 'primary-text': '#8cc9cc', secondary: '#0f3d42', 'on-secondary': '#e3ecea', 'secondary-hover': '#0a2c30', 'secondary-active': '#0a2c30' },
    },
    plan: ['light', 'light', 'secondary', 'light', 'surface', 'dark'],
    layouts: ['law-hero', 'law-prices', 'law-steps', 'law-people', 'law-contact'],
    site: { page: 'law-home', header: 'header-law', footer: 'footer-law' },
    tips: [
      'Write the problem list in the clients’ own words, and give every line its own price.',
      'Keep the red for the main button only.',
      'Ask the firm to confirm every promise: the free call, the reply times, “You pay only after you accept the price”.',
      'Add real portraits. Four phone photos in the same light beat stock pictures.',
    ],
  },
  {
    id: 'consultant',
    group: 'professional',
    name: 'Clear advice',
    for: 'Accountants, consultants, real estate',
    palette: ['#1d6b5f', '#f2a541', '#3a5ba0', '#4b5563'],
    fonts: { heading: 'Manrope', body: 'Inter' },
    radius: 10,
    type: { minBase: 16, maxBase: 18, minRatio: 1.2, maxRatio: 1.25 },
    effects: { shadowTint: 'brand', shadowStrength: 1 },
    plan: ['subtle', 'light', 'surface', 'light', 'brand', 'dark'],
    layouts: ['hero', 'features', 'pricing', 'faq', 'cta'],
    tips: ['Show packages with the pricing table; clear prices reduce back-and-forth emails.', 'Use the orange accent for one key call to action per page.', 'Add client logos or numbers ("120 businesses helped") near the top.'],
  },
  {
    id: 'spa',
    group: 'health',
    name: 'Calm spa',
    for: 'Wellness, spas, beauty salons',
    palette: ['#8c6a5d', '#c9b29b', '#7f9c8a', '#6e6862'],
    fonts: { heading: 'Cormorant Garamond', body: 'Mulish' },
    radius: 20,
    type: { minBase: 16, maxBase: 18, minRatio: 1.25, maxRatio: 1.333 },
    effects: { shadowTint: 'brand', shadowStrength: 0.6 },
    plan: ['subtle', 'light', 'surface', 'light', 'brand'],
    layouts: ['hero', 'features', 'pricing', 'testimonials', 'cta'],
    tips: ['Soft, muted colours and plenty of white space feel relaxing.', 'Cormorant needs size: keep headings large and body text in Mulish.', 'Put "Book now" in the header and after every treatment list.'],
  },
  {
    id: 'clinic',
    group: 'health',
    name: 'Bright clinic',
    for: 'Dentists, clinics, physiotherapy, fitness',
    palette: ['#0f7c90', '#ef7b45', '#3bb273', '#52606d'],
    fonts: { heading: 'Nunito', body: 'Nunito Sans' },
    radius: 12,
    type: { minBase: 17, maxBase: 18, minRatio: 1.2, maxRatio: 1.25 },
    effects: { shadowTint: 'neutral', shadowStrength: 0.9, buttons: { s: 40, m: 48, l: 56 } },
    plan: ['brand', 'light', 'surface', 'light', 'subtle', 'dark'],
    layouts: ['hero', 'features', 'faq', 'testimonials', 'cta'],
    tips: ['Larger buttons and body text help older patients.', 'Answer common worries in the FAQ (price, pain, waiting time).', 'Teal reads as clean and medical; orange keeps it friendly.'],
  },
  {
    id: 'shop',
    group: 'shops',
    name: 'Fresh shop',
    for: 'Online shops, fashion, gifts',
    palette: ['#e63e6d', '#1b1b3a', '#ffb627', '#5c5f6b'],
    fonts: { heading: 'Poppins', body: 'Inter' },
    radius: 8,
    type: { minBase: 16, maxBase: 17, minRatio: 1.2, maxRatio: 1.25 },
    effects: { shadowTint: 'brand', shadowStrength: 1.2 },
    plan: ['brand', 'light', 'surface', 'dark', 'light'],
    layouts: ['hero', 'features', 'testimonials', 'faq', 'cta'],
    tips: ['Product photos on plain light backgrounds make the brand colour pop.', 'Use the yellow accent for sale badges only.', 'Keep "Add to cart" in the primary colour everywhere.'],
  },
  {
    id: 'portfolio',
    group: 'shops',
    name: 'Studio',
    for: 'Photographers, designers, construction & trades',
    palette: ['#111827', '#d4a017', '#2563eb', '#6b7280'],
    fonts: { heading: 'Space Grotesk', body: 'Work Sans' },
    radius: 0,
    type: { minBase: 16, maxBase: 18, minRatio: 1.25, maxRatio: 1.414 },
    effects: { shadowTint: 'black', shadowStrength: 0.8 },
    plan: ['dark', 'light', 'dark', 'light', 'brand'],
    layouts: ['hero', 'features', 'testimonials', 'cta'],
    tips: ['Let the work speak: big images, little colour.', 'Sharp corners and a bold type scale feel confident.', 'For trades, swap the gallery for before/after photos and a quote form.'],
  },
]
