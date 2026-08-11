import { Container } from '../components/ui/Container'

export function ExchangePolicySection() {
  return (
    <section className="section" aria-labelledby="exchange-title">
      <Container>
        <div className="promise">
          <div className="promise__grid">
            <div>
              <h2 id="exchange-title">
                ما ناسبك عند التركيب؟
                <br />
                رجّعه واستبدله.
              </h2>
              <p className="section-lede">
                أكبر خوف عند شراء السيراميك والأدوات الصحية هو إنك تشتري وتكتشف بعدين إن المقاس غلط أو اللون ما ضبط. عندنا هذا الخوف محلول ومكتوب.
              </p>
            </div>
            <ul>
              <li>خلال ‏7 أيام من تاريخ الشراء</li>
              <li>القطعة سليمة وغير مركّبة</li>
              <li>مع الفاتورة الأصلية</li>
              <li>الشروط مطبوعة على كل فاتورة — مش كلام</li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
