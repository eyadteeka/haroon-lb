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
          description="من أول بلاطة الأرضية إلى آخر وصلة في الحمام. تجي بالمقاسات، ونجهّزلك القائمة كاملة."
        />
        <div className="category-grid">
          {categories.map((category) => (
            <article key={category.id} className="category-card">
              {category.icon}
              <span>{category.title}</span>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
