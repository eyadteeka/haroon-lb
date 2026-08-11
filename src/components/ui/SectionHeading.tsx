import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'start' | 'center'
}

export function SectionHeading({ eyebrow, title, description, align = 'start' }: SectionHeadingProps) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <span className="section-tag">{eyebrow}</span>
      <h2>{title}</h2>
      {description ? <p className="section-lede">{description}</p> : null}
    </div>
  )
}
