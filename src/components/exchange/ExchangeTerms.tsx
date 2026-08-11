type ExchangeTermsProps = {
  terms: readonly string[]
}

export function ExchangeTerms({ terms }: ExchangeTermsProps) {
  return (
    <ul className="exchange-terms">
      {terms.map((term) => (
        <li key={term}>
          <span className="exchange-terms__mark" aria-hidden="true" />
          <span>{term}</span>
        </li>
      ))}
    </ul>
  )
}
