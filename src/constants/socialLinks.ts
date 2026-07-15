export type SocialLink = {
  label: string
  href: string
  icon: 'instagram' | 'facebook' | 'mail' | 'phone' | 'map-pin'
}

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Instagram', href: 'https://instagram.com/wonderland.cafe', icon: 'instagram' },
  { label: 'Facebook', href: 'https://facebook.com/wonderland.cafe', icon: 'facebook' },
]
