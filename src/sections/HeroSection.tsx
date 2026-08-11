import { businessInfo } from '../data/business'
import { HeroBathroomElevation, WhatsAppIcon } from '../components/illustrations'
import { BlueprintFrame } from '../components/ui/BlueprintFrame'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'

export function HeroSection() {
  return (
    <section id="top" className="section blueprint-grid hero" aria-labelledby="hero-title">
      <Container className="hero__grid">
        <div>
          <span className="section-tag hero__eyebrow">{businessInfo.location}</span>
          <h1 id="hero-title">
            جهّز حوشك
            <br />
            من مكان واحد
          </h1>
          <p className="hero__lede">
            سيراميك، أحواض، خلاطات، إكسسوارات، وأنابيب وملحقاتها. أعطينا المقاسات ونعطوك كل اللي تحتاجه بسعر مكتوب قبل ما تقرر.
          </p>
          <div className="hero__actions">
            <Button href={businessInfo.whatsappUrl} target="_blank" rel="noreferrer">
              <WhatsAppIcon aria-hidden="true" />
              اطلب السعر عبر واتساب
            </Button>
            <Button href="#cats" variant="secondary">
              شوف الأصناف
            </Button>
          </div>
          <p className="hero__note">{businessInfo.deliveryNote}</p>
        </div>
        <BlueprintFrame>
          <HeroBathroomElevation className="drawing" />
        </BlueprintFrame>
      </Container>
    </section>
  )
}
