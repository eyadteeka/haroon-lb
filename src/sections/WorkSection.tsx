import { BathroomPlan, KitchenElevation, PatioPlan } from '../components/illustrations'
import { workItems } from '../data/workItems'
import { BlueprintFrame } from '../components/ui/BlueprintFrame'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

const illustrationByKey = {
  bathroom: BathroomPlan,
  kitchen: KitchenElevation,
  patio: PatioPlan,
}

export function WorkSection() {
  return (
    <section id="work" className="section blueprint-grid" aria-labelledby="work-title">
      <Container>
        <SectionHeading
          eyebrow="04 — شغلنا"
          title={<span id="work-title">حمام، مطبخ، وفناء</span>}
          description="نفس المنطق في الثلاثة: مقاسات صحيحة، تناسق كامل، وقطع تكميلية ما تنساها إلا بعد ما توصل البيت."
        />
        <div className="work-grid">
          {workItems.map((item) => {
            const Illustration = illustrationByKey[item.illustration]

            return (
              <BlueprintFrame key={item.title} className="work-card">
                <Illustration className="drawing" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </BlueprintFrame>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
