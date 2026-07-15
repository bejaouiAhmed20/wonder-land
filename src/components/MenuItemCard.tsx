import type { MenuItem } from '../data/menuData'
import MenuLabelBadge from './MenuLabelBadge'

export default function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <article className="group flex gap-4 sm:gap-5 py-6 border-b border-border last:border-b-0">
      {item.image && (
        <div className="relative w-20 h-20 sm:w-28 sm:h-28 shrink-0 overflow-hidden rounded-sm bg-surface">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            width={112}
            height={112}
            className="w-full h-full object-cover grayscale-[35%] transition-transform duration-700 ease-out group-hover:scale-110 group-hover:grayscale-0"
          />
        </div>
      )}

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg sm:text-xl text-text-primary leading-snug">
            {item.name}
          </h3>
          <span className="shrink-0 font-body text-sm sm:text-base text-accent whitespace-nowrap pt-1">
            {item.price} DT
          </span>
        </div>
        <p className="mt-1.5 font-body text-sm text-text-secondary leading-relaxed pr-2">
          {item.description}
        </p>
        {item.labels && item.labels.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.labels.map((label) => (
              <MenuLabelBadge key={label} label={label} />
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
