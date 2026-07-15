import { Link } from 'react-router-dom'
import { SITE } from '../constants/constants'

type LogoProps = {
  className?: string
  light?: boolean
}

export default function Logo({ className = '', light = true }: LogoProps) {
  return (
    <Link
      to="/"
      aria-label={`${SITE.name} — retour à l'accueil`}
      className={`font-display text-xl md:text-2xl tracking-tight select-none ${light ? 'text-text-primary' : 'text-bg'} ${className}`}
    >
      wonder<span className="text-accent">_</span>land
    </Link>
  )
}
