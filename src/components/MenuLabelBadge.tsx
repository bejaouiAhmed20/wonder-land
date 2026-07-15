import type { MenuLabel } from '../data/menuData'

const STYLES: Record<MenuLabel, string> = {
  Populaire: 'border-accent/50 text-accent',
  Nouveau: 'border-text-primary/40 text-text-primary',
  Épicé: 'border-text-secondary/40 text-text-secondary',
  Végétarien: 'border-text-secondary/40 text-text-secondary',
  Signature: 'border-accent/50 text-accent',
}

export default function MenuLabelBadge({ label }: { label: MenuLabel }) {
  return (
    <span
      className={`inline-block rounded-full border px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase leading-none ${STYLES[label]}`}
    >
      {label}
    </span>
  )
}
