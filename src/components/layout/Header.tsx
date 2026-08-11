import { useEffect, useId, useRef, useState } from 'react'
import { businessInfo } from '../../data/business'
import { useActiveSection } from '../../hooks/useActiveSection'
import { BrandMark } from '../illustrations'
import { Container } from '../ui/Container'
import { MobileMenu } from './MobileMenu'

const navigationItems = [
  { href: '#cats', id: 'cats', label: 'الأصناف' },
  { href: '#why', id: 'why', label: 'ليش هارون؟' },
  { href: '#work', id: 'work', label: 'شغلنا' },
  { href: '#visit', id: 'visit', label: 'زورونا' },
] as const

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const activeSection = useActiveSection(navigationItems.map((item) => item.id))

  const closeMenu = (restoreFocus = false) => {
    setIsMenuOpen(false)

    if (restoreFocus) {
      window.requestAnimationFrame(() => buttonRef.current?.focus())
    }
  }

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu(true)
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isMenuOpen])

  return (
    <header className={`site-header${isMenuOpen ? ' mobile-menu-open' : ''}`}>
      <Container className="site-header__bar">
        <a className="brand" href="#top" aria-label="هارون — العودة إلى بداية الصفحة">
          <BrandMark className="brand__mark" />
          <span>
            <span className="brand__name">هارون</span>
            <span className="brand__descriptor">للسيراميك والمواد الصحية</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="التنقل الرئيسي">
          {navigationItems.map((item) => (
            <a key={item.id} href={item.href} aria-current={activeSection === item.id ? 'true' : undefined}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="button button--primary header-whatsapp" href={businessInfo.whatsappUrl} target="_blank" rel="noreferrer">
          واتساب
        </a>

        <button
          ref={buttonRef}
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          aria-controls={menuId}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="menu-toggle__bars" aria-hidden="true" />
        </button>
      </Container>

      {isMenuOpen ? (
        <MobileMenu
          activeSection={activeSection}
          items={navigationItems}
          menuId={menuId}
          onNavigate={() => closeMenu()}
          whatsappUrl={businessInfo.whatsappUrl}
        />
      ) : null}
    </header>
  )
}
