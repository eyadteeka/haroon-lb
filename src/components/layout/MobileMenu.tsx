type NavigationItem = {
  href: string
  id: string
  label: string
}

type MobileMenuProps = {
  activeSection: string
  items: readonly NavigationItem[]
  menuId: string
  onNavigate: () => void
  whatsappUrl: string
}

export function MobileMenu({ activeSection, items, menuId, onNavigate, whatsappUrl }: MobileMenuProps) {
  return (
    <div id={menuId} className="mobile-menu">
      <nav className="container mobile-nav" aria-label="التنقل الرئيسي على الهاتف">
        {items.map((item) => (
          <a
            key={item.id}
            href={item.href}
            aria-current={activeSection === item.id ? 'true' : undefined}
            onClick={onNavigate}
          >
            {item.label}
          </a>
        ))}
        <a className="button button--primary mobile-nav__whatsapp" href={whatsappUrl} onClick={onNavigate} target="_blank" rel="noreferrer">
          واتساب
        </a>
      </nav>
    </div>
  )
}
