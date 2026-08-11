import { categories } from '../data/categories'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

export function CategoriesSection() {
  return (
    <section id="cats" className="section" aria-labelledby="categories-title">
      <Container>
        <SectionHeading
          eyebrow="01 — الأصناف"
          title={<span id="categories-title">كل اللي يلزم البيت في محل واحد</span>}
          description="من السيراميك إلى الأنابيب، أعطينا المقاسات ونجهزولك القائمة كاملة."
        />
        <div className="category-grid">
          {categories.map((category) => {
            const Icon = category.icon

            return (
              <article key={category.id} className="category-card">
                <span className="category-card__icon" aria-hidden="true">
                  <Icon weight="thin" />
                </span>
                <span className="category-card__label">{category.title}</span>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
