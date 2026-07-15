/**
 * constants.ts — restaurant identity, contact details and configuration.
 * Edit here to update information anywhere it appears on the site.
 */

export const SITE = {
  name: 'wonder_land',
  displayName: 'wonder_land',
  tagline: 'Un monde noir et blanc, entre café et gourmandise.',
  shortDescription:
    "Café-restaurant au cœur de Tunis, wonder_land réinvente les rituels du quotidien dans un décor minéral, entre lumière naturelle et matières brutes.",
} as const

export const CONTACT = {
  phoneDisplay: '+216 71 234 567',
  phoneHref: 'tel:+21671234567',
  email: 'bonjour@wonderland-cafe.tn',
  emailHref: 'mailto:bonjour@wonderland-cafe.tn',
  address: '12 Avenue Habib Bourguiba, Tunis, Tunisie',
  mapsHref: 'https://maps.google.com/?q=Avenue+Habib+Bourguiba+Tunis',
  mapsEmbedSrc:
    'https://www.google.com/maps?q=Avenue+Habib+Bourguiba+Tunis&output=embed',
} as const

export const HOURS = [
  { day: 'Lundi — Jeudi', time: '8h00 – 23h00' },
  { day: 'Vendredi — Samedi', time: '8h00 – 00h30' },
  { day: 'Dimanche', time: '9h00 – 22h00' },
] as const

export const SEO = {
  home: {
    title: 'wonder_land | Café & Restaurant',
    description:
      "wonder_land, café-restaurant à Tunis. Petit-déjeuner, plats, pizzas, burgers, cafés de spécialité et cocktails sans alcool dans un cadre élégant et intemporel.",
  },
  menu: {
    title: 'Menu | wonder_land',
    description:
      'Découvrez la carte complète de wonder_land : petit-déjeuner, entrées, plats, pizzas, burgers, pâtes, salades, desserts, cafés et boissons.',
  },
  about: {
    title: 'À propos | wonder_land',
    description:
      "L'histoire, l'esprit et le lieu de wonder_land, café-restaurant noir et blanc au cœur de Tunis.",
  },
} as const
