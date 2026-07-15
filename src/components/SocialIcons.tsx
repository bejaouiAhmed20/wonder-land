import { InstagramIcon, FacebookIcon } from './BrandIcons'
import { SOCIAL_LINKS } from '../constants/socialLinks'

const ICONS = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
}

export default function SocialIcons({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {SOCIAL_LINKS.map((social) => {
        const Icon = ICONS[social.icon as keyof typeof ICONS]
        if (!Icon) return null
        return (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={social.label}
            className="flex items-center justify-center w-10 h-10 rounded-full border border-border text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors duration-300"
          >
            <Icon size={17} strokeWidth={1.5} />
          </a>
        )
      })}
    </div>
  )
}
