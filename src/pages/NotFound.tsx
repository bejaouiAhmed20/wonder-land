import { Link } from 'react-router-dom'
import { usePageSeo } from '../hooks/usePageSeo'

export default function NotFound() {
  usePageSeo('Page introuvable | wonder_land', "Cette page n'existe pas ou plus.")

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center container-px text-center pt-28">
      <p className="font-body text-xs tracking-[0.28em] uppercase text-accent mb-4">404</p>
      <h1 className="font-display text-4xl md:text-5xl text-text-primary">Page introuvable</h1>
      <p className="mt-4 max-w-sm font-body text-text-secondary">
        La page que vous cherchez n'existe pas, ou a été déplacée.
      </p>
      <Link
        to="/"
        className="mt-8 font-body text-sm px-6 py-3 border border-text-primary text-text-primary hover:bg-text-primary hover:text-bg transition-colors duration-300"
      >
        Retour à l'accueil
      </Link>
    </div>
  )
}
