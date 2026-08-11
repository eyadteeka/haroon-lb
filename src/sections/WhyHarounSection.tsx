import { advantages } from '../data/advantages'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

export function WhyHarounSection() {
  return (
    <section id="why" className="section" aria-labelledby="why-title">
      <Container>
        <SectionHeading eyebrow="03 — ليش هارون؟" title={<span id="why-title">أربع أشياء تفرق فعلًا</span>} />
        <div className="advantages-grid">
          {advantages.map((advantage) => (
            <article key={advantage.title} className="advantage-card">
              <div className="advantage-card__icon">{advantage.icon}</div>
              <h3>{advantage.title}</h3>
              <p>{advantage.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
