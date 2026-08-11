import type { ReactNode } from 'react'
import { businessInfo } from '../data/business'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

export function VisitSection() {
  const rows: Array<{ label: string; value: ReactNode }> = [
    { label: 'المحل', value: businessInfo.name },
    { label: 'الموقع', value: `${businessInfo.city} — ‏${businessInfo.streetPlaceholder}` },
    { label: 'الهاتف', value: <a href={businessInfo.phoneHref}>{businessInfo.phoneDisplay}</a> },
    { label: 'واتساب', value: <a href={businessInfo.whatsappUrl}>نفس الرقم</a> },
    { label: 'الدوام', value: businessInfo.hours },
    { label: 'الجمعة', value: businessInfo.fridayHours },
  ]

  return (
    <section id="visit" className="section blueprint-grid" aria-labelledby="visit-title">
      <Container className="visit-grid">
        <div>
          <SectionHeading
            eyebrow="05 — زورنا"
            title={<span id="visit-title">تعال بالمقاسات، وخذ سعر مكتوب</span>}
            description="جيب مقاسات الحمام أو المطبخ — ولو على ورقة — ونجهّزلك القائمة كاملة بالأسعار قبل ما تقرر أي شيء."
          />
          <div className="contact-actions">
            <Button href={businessInfo.whatsappUrl} target="_blank" rel="noreferrer">
              كلّمنا على واتساب
            </Button>
            <Button href={businessInfo.phoneHref} variant="secondary">
              اتصل بينا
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
