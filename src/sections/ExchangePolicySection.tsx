import { Container } from '../components/ui/Container'
import { ExchangePromiseCard } from '../components/exchange/ExchangePromiseCard'
import { exchangePolicy } from '../data/exchangePolicy'

export function ExchangePolicySection() {
  return (
    <section className="section" aria-labelledby="exchange-title">
      <Container>
        <ExchangePromiseCard headingId="exchange-title" {...exchangePolicy} />
      </Container>
    </section>
  )
}
