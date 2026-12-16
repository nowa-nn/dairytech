import { useState } from 'react'
import { PhoneSolid, MailSolid, ChevronDownSolid, MenuSolid, CloseSolid } from './SolidIcons'
import { siteMeta, navItems, catalogSections } from '../data/siteContent'

export default function Header({ currentRoute, onNavigate, logoFontClass = 'font-logo-serif' }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileCatalogOpen, setMobileCatalogOpen] = useState(false)
  const [desktopCatalogOpen, setDesktopCatalogOpen] = useState(false)

  const handleNavClick = (e, route, href) => {
    e.preventDefault()
    onNavigate(route, href)
    setDesktopCatalogOpen(false)
    setMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] gap-4 flex-nowrap">
          {/* Логотип-капля слева и название ДейриТек на русском (Libertinus Serif, #005BA1) */}
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, 'home', '#top')}
            aria-label="На главную"
            className="flex items-center gap-2 shrink-0"
          >
            <img
              src="images/kaplya-clean.png"
              alt={siteMeta.brandShort}
              className="h-10 sm:h-11 lg:h-12 w-auto object-contain"
            />
            <span className={`hidden sm:inline ${logoFontClass} font-bold text-3xl text-primary-600 tracking-tight whitespace-nowrap`}>
              {siteMeta.brandShort}
            </span>
          </a>

          {/* Десктопная навигация */}
          <nav
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 flex-nowrap min-w-0 font-sans"
            aria-label="Основная навигация"
          >
            {navItems.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.label}
                  className="relative shrink-0"
                  onMouseEnter={() => setDesktopCatalogOpen(true)}
                  onMouseLeave={() => setDesktopCatalogOpen(false)}
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.route, item.href)}
                    className={`inline-flex items-center gap-1 px-2.5 xl:px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 whitespace-nowrap ${
                      currentRoute.startsWith('catalog:')
                        ? 'text-primary-600 bg-primary-50'
                        : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                    <ChevronDownSolid className="w-4 h-4 text-primary-600 shrink-0" />
                  </a>

                  {desktopCatalogOpen && (
                    <div className="absolute left-0 top-full pt-1 w-80 z-50">
                      <div className="bg-white border border-gray-200 rounded-md shadow-md py-1.5">
                        {catalogSections.map((sec) => (
                          <a
                            key={sec.id}
                            href={`#/catalog/${sec.id}`}
                            onClick={(e) => handleNavClick(e, `catalog:${sec.id}`)}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors duration-150"
                          >
                            {sec.title}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.route, item.href)}
                  className={`px-2.5 xl:px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    currentRoute === item.route && item.route !== 'home'
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          {/* Быстрые контакты справа */}
          <div className="hidden md:flex items-center gap-4 xl:gap-5 text-sm shrink-0">
            <a
              href={`tel:${siteMeta.phoneHref}`}
              className="inline-flex items-center gap-1.5 font-semibold text-gray-900 hover:text-primary-600 transition-colors duration-150 whitespace-nowrap"
            >
              <PhoneSolid className="w-4 h-4 text-primary-600 shrink-0" />
              {siteMeta.phoneDisplay}
            </a>
            <a
              href={`mailto:${siteMeta.email}`}
              className="hidden xl:inline-flex items-center gap-1.5 text-gray-600 hover:text-primary-600 transition-colors duration-150 whitespace-nowrap"
            >
              <MailSolid className="w-4 h-4 text-primary-600 shrink-0" />
              {siteMeta.email}
            </a>
          </div>

          {/* Мобильные кнопки */}
          <div className="flex items-center gap-1 lg:hidden">
            <a
              href={`tel:${siteMeta.phoneHref}`}
              aria-label={siteMeta.phoneDisplay}
              className="md:hidden p-2 rounded-md text-primary-600 hover:bg-gray-100 transition-colors duration-150"
            >
              <PhoneSolid className="w-5 h-5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Меню"
              className="p-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors duration-150"
            >
              {mobileMenuOpen ? <CloseSolid className="w-6 h-6" /> : <MenuSolid className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Мобильное и планшетное меню */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="max-w-[1440px] mx-auto px-4 py-3 space-y-1">
            {navItems.map((item) =>
              item.hasDropdown ? (
                <div key={item.label}>
                  <div className="flex items-center justify-between">
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.route, item.href)}
                      className="flex-1 px-3 py-2.5 rounded-md text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-primary-600 transition-colors duration-150"
                    >
                      {item.label}
                    </a>
                    <button
                      type="button"
                      onClick={() => setMobileCatalogOpen((prev) => !prev)}
                      aria-label={item.label}
                      className="p-2.5 rounded-md text-primary-600 hover:bg-gray-50 transition-colors duration-150"
                    >
                      <ChevronDownSolid
                        className={`w-5 h-5 transition-transform duration-150 ${
                          mobileCatalogOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                  {mobileCatalogOpen && (
                    <div className="pl-5 pr-2 py-1 space-y-1 border-l-2 border-primary-600 ml-3">
                      {catalogSections.map((sec) => (
                        <a
                          key={sec.id}
                          href={`#/catalog/${sec.id}`}
                          onClick={(e) => handleNavClick(e, `catalog:${sec.id}`)}
                          className="block px-3 py-2 rounded-md text-sm text-gray-600 hover:bg-gray-50 hover:text-primary-600 transition-colors duration-150"
                        >
                          {sec.title}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.route, item.href)}
                  className="block px-3 py-2.5 rounded-md text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-primary-600 transition-colors duration-150"
                >
                  {item.label}
                </a>
              )
            )}

            <div className="pt-3 mt-2 border-t border-gray-200 px-3 space-y-2 text-sm">
              <a
                href={`tel:${siteMeta.phoneHref}`}
                className="flex items-center gap-2 font-semibold text-gray-900"
              >
                <PhoneSolid className="w-4 h-4 text-primary-600" />
                тел. {siteMeta.phoneDisplay}
              </a>
              <a
                href={`mailto:${siteMeta.email}`}
                className="flex items-center gap-2 text-primary-600"
              >
                <MailSolid className="w-4 h-4 text-primary-600" />
                {siteMeta.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
