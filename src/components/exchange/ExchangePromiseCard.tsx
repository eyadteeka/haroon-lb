import { ExchangeTerms } from './ExchangeTerms'

type ExchangePromiseCardProps = {
  badge: string
  description: string
  headingId: string
  terms: readonly string[]
  termsNote: string
  termsTitle: string
  titleLines: readonly [string, string]
}

export function ExchangePromiseCard({
  badge,
  description,
  headingId,
  terms,
  termsNote,
  termsTitle,
  titleLines,
}: ExchangePromiseCardProps) {
  return (
    <article className="exchange-promise">
      <div className="exchange-promise__content">
        <div className="exchange-promise__copy">
          <p className="exchange-promise__badge">{badge}</p>
          <h2 id={headingId}>
            <span>{titleLines[0]}</span>
            <span>{titleLines[1]}</span>
          </h2>
          <p className="exchange-promise__description">{description}</p>
        </div>

        <div className="exchange-promise__terms-panel">
          <p className="exchange-promise__terms-title">{termsTitle}</p>
          <ExchangeTerms terms={terms} />
          <p className="exchange-promise__terms-note">{termsNote}</p>
        </div>
      </div>
    </article>
  )
}
