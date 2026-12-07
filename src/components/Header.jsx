import { useState } from 'react'
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react'
import { navItems, catalogSections } from '../data/siteContent'

export default function Header({ onSelectCatalogSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileCatalogOpen, setMobileCatalogOpen] = useState(false)
  const [desktopCatalogOpen, setDesktopCatalogOpen] = useState(false)

  const handleCatalogPick = (sectionId) => {
    if (onSelectCatalogSection) {
      onSelectCatalogSection(sectionId)
    }
    setDesktopCatalogOpen(false)
    setMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] gap-4 flex-nowrap">
          {/* Логотип-капля слева и текст ДейриТек на десктопе */}
          <a href="#top" aria-label="На главную" className="flex items-center gap-2.5 shrink-0">
            <img
              src="images/kaplya.jpg"
              alt="ДейриТек"
              className="h-10 sm:h-12 lg:h-14 w-auto object-contain"
            />
            <span className="hidden lg:inline font-bold text-xl text-dairy-800 whitespace-nowrap">
              ДейриТек
            </span>
          </a>

          {/* Десктопная навигация (все пункты в одну строку) */}
          <nav
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 flex-nowrap min-w-0"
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
                    className="inline-flex items-center gap-1 px-2.5 xl:px-3 py-2 rounded-md text-[13px] xl:text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition-colors duration-150 whitespace-nowrap"
                  >
                    {item.label}
                    <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                  </a>

                  {desktopCatalogOpen && (
                    <div className="absolute left-0 top-full pt-1 w-72 z-50">
                      <div className="bg-white border border-gray-200 rounded-md shadow-md py-1.5">
                        {catalogSections.map((sec) => (
                          <a
                            key={sec.id}
                            href="#catalog"
                            onClick={() => handleCatalogPick(sec.id)}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-600 transition-colors duration-150"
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
                  className="px-2.5 xl:px-3 py-2 rounded-md text-[13px] xl:text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          {/* Быстрые контакты (на планшете и десктопе) */}
          <div className="hidden md:flex items-center gap-4 xl:gap-5 text-sm shrink-0">
            <a
              href="tel:+74957456794"
              className="inline-flex items-center gap-1.5 font-semibold text-gray-900 hover:text-primary-600 transition-colors duration-150 whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-dairy-600 shrink-0" />
              8 (495) 745-67-94
            </a>
            <a
              href="mailto:info@dairytech.ru"
              className="hidden xl:inline-flex items-center gap-1.5 text-gray-600 hover:text-primary-600 transition-colors duration-150 whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-dairy-600 shrink-0" />
              info@dairytech.ru
            </a>
          </div>

          {/* Иконка телефона (на мобильном) и кнопка бургер-меню */}
          <div className="flex items-center gap-1 lg:hidden">
            <a
              href="tel:+74957456794"
              aria-label="8 (495) 745-67-94"
              className="md:hidden p-2 rounded-md text-dairy-700 hover:bg-gray-100 transition-colors duration-150"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Меню"
              className="p-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors duration-150"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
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
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex-1 px-3 py-2.5 rounded-md text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-primary-600 transition-colors duration-150"
                    >
                      {item.label}
                    </a>
                    <button
                      type="button"
                      onClick={() => setMobileCatalogOpen((prev) => !prev)}
                      aria-label={item.label}
                      className="p-2.5 rounded-md text-gray-500 hover:bg-gray-50 transition-colors duration-150"
                    >
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-150 ${
                          mobileCatalogOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                  {mobileCatalogOpen && (
                    <div className="pl-5 pr-2 py-1 space-y-1 border-l-2 border-gray-200 ml-3">
                      {catalogSections.map((sec) => (
                        <a
                          key={sec.id}
                          href="#catalog"
                          onClick={() => handleCatalogPick(sec.id)}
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
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-md text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-primary-600 transition-colors duration-150"
                >
                  {item.label}
                </a>
              )
            )}

            <div className="pt-3 mt-2 border-t border-gray-200 px-3 space-y-2 text-sm">
              <a
                href="tel:+74957456794"
                className="flex items-center gap-2 font-semibold text-gray-900"
              >
                <Phone className="w-4 h-4 text-dairy-600" />
                тел./факс 8 (495) 745-67-94
              </a>
              <a
                href="tel:+74959714942"
                className="flex items-center gap-2 font-medium text-gray-700"
              >
                <Phone className="w-4 h-4 text-dairy-600" />
                тел. 8 (495) 971-49-42
              </a>
              <a
                href="mailto:info@dairytech.ru"
                className="flex items-center gap-2 text-dairy-700"
              >
                <Mail className="w-4 h-4 text-dairy-600" />
                info@dairytech.ru
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
