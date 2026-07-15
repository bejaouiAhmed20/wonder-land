type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  const isCenter = align === 'center'
  return (
    <div className={isCenter ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}>
      <p className="font-body text-xs tracking-[0.28em] uppercase text-accent mb-4">
        <span aria-hidden="true">_</span> {eyebrow}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.08] text-text-primary text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-5 font-body text-base md:text-lg text-text-secondary leading-relaxed text-balance">
          {description}
        </p>
      )}
    </div>
  )
}
