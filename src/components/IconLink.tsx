import type { ReactNode, AnchorHTMLAttributes } from 'react'

type IconLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  icon: ReactNode
  children: ReactNode
}

/** A clickable contact link (phone, location, mail…) with a leading icon. */
export default function IconLink({ icon, children, className = '', ...rest }: IconLinkProps) {
  return (
    <a
      {...rest}
      className={`inline-flex items-center gap-3 text-text-secondary hover:text-text-primary transition-colors duration-300 ${className}`}
    >
      <span className="flex items-center justify-center w-9 h-9 rounded-full border border-border shrink-0" aria-hidden="true">
        {icon}
      </span>
      <span className="font-body text-sm sm:text-base">{children}</span>
    </a>
  )
}
