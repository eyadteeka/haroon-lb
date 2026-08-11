import type { ReactNode } from 'react'
import { businessInfo } from '../data/business'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

export function VisitSection() {
  const rows: Array<{ label: string; value: ReactNode }> = [
    { label: 'المحل', value: businessInfo.name },
    { label: 'الموقع', value: `${businessInfo.location} — ${businessInfo.addressDetail}` },
    { label: 'الهاتف', value: <a href={businessInfo.phoneHref}>{businessInfo.phoneDisplay}</a> },
    { label: 'واتساب', value: <a href={businessInfo.whatsappUrl}>{businessInfo.phoneDisplay}</a> },
    { label: 'الدوام', value: businessInfo.hours },
    { label: 'الجمعة', value: businessInfo.fridayHours },
  ]

  return (
    <section id="visit" className="section blueprint-grid" aria-labelledby="visit-title">
      <Container className="visit-grid">
        <div>
          <SectionHeading
            eyebrow="05 — زورونا"
            title={<span id="visit-title">أعطينا المقاسات ونعطوك السعر المناسب</span>}
            description="جيب مقاس الحمام أو المطبخ أو الحوش بالكامل، ونجهزولك فاتورة مبدئية بالسعر المناسب ليك."
          />
          <div className="contact-actions">
            <Button href={businessInfo.whatsappUrl} target="_blank" rel="noreferrer">
              تواصل معنا عبر واتساب
            </Button>
            <Button href={businessInfo.phoneHref} variant="secondary">
              اتصل بنا
            </Button>
          </div>
        </div>
        <div className="title-block" aria-label="بيانات التواصل">
          {rows.map(({ label, value }) => (
            <div className="title-block__row" key={label}>
              <div className="title-block__label">{label}</div>
              <div className="title-block__value">{value}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
