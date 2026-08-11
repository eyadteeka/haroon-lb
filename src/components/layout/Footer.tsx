import { businessInfo } from '../../data/business'
import { Container } from '../ui/Container'

export function Footer() {
  return (
    <footer className="site-footer">
      <Container className="site-footer__content">
        <div>
          <strong>هارون</strong> — للسيراميك والمواد الصحية · {businessInfo.city}
          <div className="site-footer__line">من التأسيس إلى التشطيب</div>
        </div>
        <div className="site-footer__copyright">© ‏2026 — كل الحقوق محفوظة</div>
      </Container>
    </footer>
  )
}
