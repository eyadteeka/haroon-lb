import { ProductRangeDrawing } from '../components/illustrations'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

export function RangeSection() {
  return (
    <section className="section section--dark blueprint-grid--dark" aria-labelledby="range-title">
      <Container>
        <SectionHeading
          eyebrow="02 — المدى"
          align="center"
          title={<span id="range-title">من البلاطة لآخر وصلة</span>}
          description="ما تلف على محلين. اللي في الأرض واللي في الحيط واللي جوّه الحيط — كله عندنا."
        />
        <ProductRangeDrawing className="drawing range-drawing" />
      </Container>
    </section>
  )
}
