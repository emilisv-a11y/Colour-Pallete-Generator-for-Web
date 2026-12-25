/* Starter kits: curated palette, font pairing, shape and section plan per industry.
   All fonts are Google Fonts with Latin Extended (Lithuanian letters). No AI involved: hand-picked. */

import type { SectionKind } from '../lib/divi'
import type { TypeSettings } from '../lib/typography'
import type { DesignSystem } from '../lib/system'
import type { EffectSettings, ShadowTint } from '../lib/effects'

export type KitGroup = 'food' | 'professional' | 'health' | 'shops' | 'tech' | 'sport' | 'cars'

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
  { id: 'tech', label: 'Software & technology' },
  { id: 'sport', label: 'Sports clubs' },
  { id: 'cars', label: 'Cars' },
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
    plan: ['secondary', 'dark', 'light', 'accent', 'dark', 'light', 'dark'],
    layouts: ['bistro-hero', 'bistro-evening', 'bistro-menu', 'bistro-bread', 'bistro-room', 'bistro-visit'],
    site: { page: 'bistro-home', header: 'header-bistro', footer: 'footer-bistro' },
    tips: [
      'Swap the pictures for the client’s own. For the evening, take four photos of one table from the same spot, from first bread to last candle.',
      'Ask the client to confirm every promise: the reply within two hours, one booking per table a night, the loaf on Friday, the set menu price.',
      'Only offer “Request a table”. Divi’s form sends a message; it can’t check which tables are free.',
      'Change “This week” weekly, or delete it.',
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
    plan: ['secondary', 'light', 'light', 'surface', 'light', 'surface', 'secondary'],
    layouts: ['law-hero', 'law-clause', 'law-prices', 'law-steps', 'law-people', 'law-contact'],
    site: { page: 'law-home', header: 'header-law', footer: 'footer-law' },
    tips: [
      'In the long clause, the words in bold must still make a sentence of their own. Change them in the text module.',
      'Write the problem list in the clients’ own words, and give every line its own price.',
      'Keep the red for the main button only.',
      'Ask the firm to confirm every promise: the free call, the reply times, “You pay only after you accept it”.',
      'Add real portraits above the names. Four phone photos in the same light beat stock pictures.',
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
    id: 'saas',
    group: 'tech',
    name: 'Pamaina',
    for: 'Apps, SaaS, online tools',
    palette: ['#2a1a4a', '#ffd23f', '#ffb3c9', '#5d5178'],
    fonts: { heading: 'Gabarito', body: 'Albert Sans' },
    radius: 14,
    type: { minBase: 17, maxBase: 17, minRatio: 1.22, maxRatio: 1.35, stepsUp: 5, smallRatio: 1.125 },
    effects: { shadowTint: 'brand', shadowStrength: 0.8 },
    overrides: {
      light: { 'accent-text': '#9c4562', text: '#2a1a4a', surface: '#f5f2fb' },
      dark: { primary: '#ffd23f', 'primary-text': '#ffd23f', 'on-primary': '#2a1a4a', 'primary-hover': '#ffe07a', 'primary-active': '#ffe9a0', secondary: '#ffd23f', 'on-secondary': '#2a1a4a', 'secondary-hover': '#ffe07a', 'secondary-active': '#ffe9a0' },
    },
    plan: ['secondary', 'light', 'accent', 'light', 'light', 'dark'],
    layouts: ['saas-hero', 'saas-try', 'saas-month', 'saas-price', 'saas-fit', 'saas-go'],
    site: { page: 'saas-home', header: 'header-saas', footer: 'footer-saas' },
    tips: [
      'Open with one real problem a customer has on a real day, not with a list of features.',
      'The rota demo and the price slider are Code modules: names and the price (data-price) are plain text inside.',
      'The trial form sends an email. Someone has to answer it, or connect the client’s own sign-up instead.',
    ],
  },
  {
    id: 'led',
    group: 'tech',
    name: 'Pikselis',
    for: 'LED screen installers, AV and event technology',
    palette: ['#16123f', '#efedfb', '#3a2fc0', '#5b5880'],
    fonts: { heading: 'Host Grotesk', body: 'Host Grotesk' },
    radius: 26,
    type: { minBase: 17, maxBase: 17, minRatio: 1.22, maxRatio: 1.35, stepsUp: 5, smallRatio: 1.125 },
    effects: { shadowTint: 'brand', shadowStrength: 0.8 },
    overrides: {
      light: { 'secondary-text': '#56527a', text: '#16123f', surface: '#efedfb' },
      dark: { bg: '#07051d', surface: '#141036', primary: '#d6d1ff', 'primary-text': '#d6d1ff', 'on-primary': '#16123f', 'primary-hover': '#e6e3ff', 'primary-active': '#f2f0ff' },
    },
    plan: ['light', 'dark', 'light', 'light', 'light', 'surface', 'dark'],
    layouts: ['led-hero', 'led-zoom', 'led-pitch', 'led-work', 'led-cost', 'led-quote'],
    site: { page: 'led-home', header: 'header-led', footer: 'footer-led' },
    tips: [
      'Replace the three screen pictures with the client’s own finished jobs. They are illustrations.',
      'The dots spell the word in the text module “Labas” and use the picture under it: change either in Divi.',
      'Check the viewing distances, the price range and the two-year repair promise with the client.',
    ],
  },
  {
    id: 'club',
    group: 'sport',
    name: 'Kregždė',
    for: 'Sports clubs, youth teams, leagues',
    palette: ['#cbbcf7', '#165845', '#f28a4b', '#4d6b61'],
    fonts: { heading: 'Unbounded', body: 'Onest' },
    radius: 26,
    type: { minBase: 17, maxBase: 17, minRatio: 1.2, maxRatio: 1.28, stepsUp: 5, smallRatio: 1.125, headingWeight: 600 },
    effects: { shadowTint: 'brand', shadowStrength: 0.8 },
    overrides: {
      light: { 'primary-text': '#6a55a0', 'accent-text': '#a14a00', text: '#0b3d30', surface: '#f1ecfe', 'on-primary': '#0b3d30' },
      dark: { bg: '#062a20', surface: '#0b3d30', primary: '#cbbcf7', 'on-primary': '#0b3d30', secondary: '#165845', 'on-secondary': '#ffffff', 'secondary-hover': '#11493a', 'secondary-active': '#0d3b2f' },
    },
    plan: ['secondary', 'light', 'light', 'subtle', 'light', 'accent', 'dark'],
    layouts: ['club-hero', 'club-results', 'club-teams', 'club-first', 'club-join', 'club-help'],
    site: { page: 'club-home', header: 'header-club', footer: 'footer-club' },
    tips: [
      'The next match and the results are edited by hand: agree who does it every Sunday evening.',
      'Ask parents before you show any child’s photo or full name.',
      'The volunteer notes open an email. Put in an address someone reads.',
    ],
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
    id: 'putos',
    group: 'shops',
    name: 'Putos',
    for: 'Online shops: cosmetics, gifts, food, small ranges',
    palette: ['#23261f', '#c9beb0', '#cdbab2', '#5b5f53'],
    fonts: { heading: 'Marcellus', body: 'Figtree' },
    radius: 0,
    type: { minBase: 17, maxBase: 17, minRatio: 1.22, maxRatio: 1.35, stepsUp: 5, smallRatio: 1.125, headingWeight: 400 },
    effects: { shadowTint: 'neutral', shadowStrength: 0.7 },
    overrides: {
      light: { text: '#23261f', surface: '#f3f0eb', 'secondary-text': '#6d5f4e', 'text-muted': '#5b5f53', 'on-secondary': '#23261f', 'on-accent': '#23261f' },
      dark: {
        bg: '#171915', surface: '#23261f', text: '#efece4', 'text-muted': '#b9bcae',
        primary: '#efece4', 'primary-text': '#efece4', 'on-primary': '#23261f', 'primary-hover': '#ffffff', 'primary-active': '#ffffff',
        secondary: '#c9beb0', 'on-secondary': '#23261f', accent: '#cdbab2', 'on-accent': '#23261f',
      },
    },
    plan: ['secondary', 'light', 'light', 'accent', 'surface', 'light', 'dark'],
    layouts: ['putos-hero', 'putos-made', 'putos-soaps', 'putos-wear', 'putos-box', 'putos-post'],
    site: { page: 'putos-home', header: 'header-putos', footer: 'footer-putos' },
    tips: [
      'Install WooCommerce first. It does the basket, the checkout and the payments; this kit is the shop window.',
      'Give each product the same name as on the page (“Rose clay”), and its link works. Otherwise change the link under the picture.',
      'Prices on the page are typed text: when you change one in WooCommerce, change it here too.',
      'The soap pictures are 3D illustrations. Photograph the client’s products on one plain background, in the same light.',
      'Ask the client to confirm delivery prices, the free delivery limit, returns and how long a product lasts.',
    ],
  },
  {
    id: 'lentyna',
    group: 'shops',
    name: 'Lentyna',
    for: 'Shops in town: homeware, books, clothes, flowers',
    palette: ['#33161a', '#ead9d0', '#f0b79c', '#6f504e'],
    fonts: { heading: 'Familjen Grotesk', body: 'Familjen Grotesk' },
    radius: 0,
    type: { minBase: 18, maxBase: 18, minRatio: 1.22, maxRatio: 1.35, stepsUp: 5, smallRatio: 1.125, headingWeight: 500 },
    effects: { shadowTint: 'neutral', shadowStrength: 0.7 },
    overrides: {
      light: { text: '#33161a', surface: '#f7f0ec', 'secondary-text': '#7d5647', 'accent-text': '#94502f', 'text-muted': '#6f504e', 'on-secondary': '#33161a', 'on-accent': '#33161a' },
      dark: {
        bg: '#1d0b0e', surface: '#33161a', text: '#f6ebe5', 'text-muted': '#cdb3ab',
        primary: '#f0b79c', 'primary-text': '#f0b79c', 'on-primary': '#33161a', 'primary-hover': '#f7cfbb', 'primary-active': '#fbe0d3',
        secondary: '#33161a', 'on-secondary': '#f6ebe5', 'secondary-hover': '#4a2228', 'secondary-active': '#4a2228',
      },
    },
    plan: ['secondary', 'light', 'light', 'dark', 'light', 'secondary'],
    layouts: ['lentyna-hero', 'lentyna-new', 'lentyna-help', 'lentyna-visit', 'lentyna-keep'],
    site: { page: 'lentyna-home', header: 'header-lentyna', footer: 'footer-lentyna' },
    tips: [
      '“Open today until…” is read from the opening hours table: seven rows, Monday first, written like “10 to 18” or “Closed”. Change the table and the line follows.',
      'It doesn’t know about public holidays. Change that day in the table, and change it back after.',
      'Swap the six new things monthly, or delete the section. An old “new” shelf looks closed.',
      'Ask the shop to confirm every promise: free wrapping, taking a lamp home, delivery day and price, keeping things for two days.',
    ],
  },
  {
    id: 'rida',
    group: 'cars',
    name: 'Rida',
    for: 'Car dealers, used cars, garages, classic cars',
    palette: ['#15171a', '#eceef0', '#8a9099', '#5c626b'],
    fonts: { heading: 'Encode Sans Expanded', body: 'Encode Sans' },
    radius: 0,
    type: { minBase: 17, maxBase: 17, minRatio: 1.22, maxRatio: 1.35, stepsUp: 5, smallRatio: 1.125, headingWeight: 300 },
    effects: { shadowTint: 'neutral', shadowStrength: 0.7 },
    overrides: {
      light: { text: '#15171a', surface: '#eceef0', 'secondary-text': '#565c65', 'accent-text': '#565c65', 'error-text': '#a01c1c', 'text-muted': '#565c65' },
      dark: { bg: '#0f1012', surface: '#1a1c1f', text: '#f2f3f4', 'text-muted': '#b3b8bf', primary: '#eceef0', 'primary-text': '#eceef0', 'on-primary': '#15171a', 'primary-hover': '#ffffff', 'primary-active': '#ffffff', secondary: '#eceef0', 'on-secondary': '#15171a' },
    },
    plan: ['dark', 'light', 'dark', 'light', 'surface', 'dark'],
    layouts: ['rida-hero', 'rida-stock', 'rida-drive', 'rida-check', 'rida-book'],
    site: { page: 'rida-home', header: 'header-rida', footer: 'footer-rida' },
    tips: [
      'Replace every car picture with the dealer’s own cars before launch. These are stock photos and some show real makes: they must not look like cars for sale.',
      'The list is edited by hand. When a car sells, change it here and in the “Which car?” list of the form.',
      'Only keep “Known faults” if the dealer will really write them down for every car.',
      'Ask the dealer to confirm the seven days, the 500 km and the two-day check. Those are promises customers can hold them to.',
    ],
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
