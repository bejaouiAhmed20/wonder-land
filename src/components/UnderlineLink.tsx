import type { ReactNode, AnchorHTMLAttributes } from 'react'

type UnderlineLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode
}

/** External / plain anchor with the site's signature animated underline. */
export default function UnderlineLink({ children, className = '', ...rest }: UnderlineLinkProps) {
  return (
    <a
      {...rest}
      className={`group relative inline-flex items-center gap-2 text-text-primary ${className}`}
    >
      <span>{children}</span>
      <span className="absolute left-0 -bottom-0.5 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100" />
    </a>
  )
}
