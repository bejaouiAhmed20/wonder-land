export type NavItem = {
  label: string
  href: string
  isRoute?: boolean
}

/** Primary header navigation. `href` starting with "/" is a route, "#" is an in-page anchor. */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Accueil', href: '/', isRoute: true },
  { label: 'À propos', href: '/#a-propos' },
  { label: 'Menu', href: '/menu', isRoute: true },
  { label: 'Galerie', href: '/#galerie' },
  { label: 'Localisation', href: '/#localisation' },
]

export const FOOTER_LINKS: NavItem[] = [
  { label: 'Accueil', href: '/', isRoute: true },
  { label: 'Menu', href: '/menu', isRoute: true },
  { label: 'À propos', href: '/#a-propos' },
  { label: 'Galerie', href: '/#galerie' },
]
