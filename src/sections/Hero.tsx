import { Link } from 'react-router-dom'
import { ArrowDown } from 'lucide-react'
import { SITE } from '../constants/constants'

export default function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden flex items-end">
      <img
        src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1920&auto=format&fit=crop"
        alt="Salle de wonder_land plongée dans une lumière tamisée, tables en bois sombre et suspensions minimalistes"
        className="absolute inset-0 w-full h-full object-cover grayscale-[20%]"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-bg/20" />
      <div className="absolute inset-0 bg-bg/25" />

      <div className="relative container-px w-full pb-16 md:pb-24 pt-40">
        <p
          className="font-body text-xs md:text-sm tracking-[0.32em] uppercase text-accent mb-6 opacity-0 animate-[fadeUp_1s_ease-out_0.2s_forwards]"
        >
          Café &amp; Restaurant — Tunis
        </p>
        <h1 className="font-display text-[15vw] leading-[0.92] sm:text-7xl md:text-8xl lg:text-9xl text-text-primary opacity-0 animate-[fadeUp_1.1s_ease-out_0.4s_forwards]">
          wonder<span className="text-accent">_</span>land
        </h1>
        <p className="mt-7 max-w-md font-body text-base md:text-lg text-text-secondary leading-relaxed opacity-0 animate-[fadeUp_1s_ease-out_0.7s_forwards]">
          {SITE.tagline}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4 opacity-0 animate-[fadeUp_1s_ease-out_0.9s_forwards]">
          <Link
            to="/menu"
            className="font-body text-sm px-7 py-3.5 bg-text-primary text-bg hover:bg-accent transition-colors duration-300"
          >
            Découvrir le menu
          </Link>
          <a
            href="#a-propos"
            className="font-body text-sm px-7 py-3.5 border border-border-strong text-text-primary hover:border-text-primary transition-colors duration-300"
          >
            L'univers wonder_land
          </a>
        </div>
      </div>

      <a
        href="#a-propos"
        aria-label="Faire défiler vers la suite"
        className="hidden md:flex absolute bottom-10 right-10 items-center justify-center w-11 h-11 rounded-full border border-border-strong text-text-primary animate-bounce"
      >
        <ArrowDown size={16} strokeWidth={1.5} />
      </a>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}
