import { siteMeta, navItems, catalogSections, contactsContent } from '../data/siteContent'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 text-gray-700">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* О компании кратко */}
          <div className="space-y-2.5">
            <a href="#top" className="inline-flex items-center gap-3 group">
              <img
                src="images/kaplya.jpg"
                alt={siteMeta.brandShort}
                className="h-10 w-auto object-contain shrink-0"
              />
              <span className="text-lg font-bold text-dairy-800 group-hover:text-primary-600 transition-colors duration-150">
                {siteMeta.companyName}
              </span>
            </a>
            <p className="text-sm text-gray-600 leading-relaxed">{siteMeta.tagline}</p>
          </div>

          {/* Разделы сайта */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">ООО "ДейриТек"</h3>
            <ul className="space-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-gray-600 hover:text-primary-600 transition-colors duration-150"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Каталог оборудования */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Каталог оборудования</h3>
            <ul className="space-y-2 text-sm">
              {catalogSections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href="#catalog"
                    className="text-gray-600 hover:text-primary-600 transition-colors duration-150"
                  >
                    {sec.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Контакты */}
          <div className="space-y-2 text-sm">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">{contactsContent.heading}</h3>
            <p>
              <a
                href="tel:+74957456794"
                className="text-gray-800 font-medium hover:text-primary-600 transition-colors duration-150"
              >
                тел./факс 8 (495) 745-67-94
              </a>
            </p>
            <p>
              <a
                href="tel:+74959714942"
                className="text-gray-800 font-medium hover:text-primary-600 transition-colors duration-150"
              >
                тел. 8 (495) 971-49-42
              </a>
            </p>
            <p>
              <a
                href="mailto:info@dairytech.ru"
                className="text-dairy-700 hover:text-primary-600 transition-colors duration-150"
              >
                info@dairytech.ru
              </a>
            </p>
            <p className="text-gray-500 pt-1">
              103064, г. Москва, Фурманный пер., д.9/12, оф. 309
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>{siteMeta.copyright}</p>
          <p>ИНН 7701339595 КПП 770101001</p>
        </div>
      </div>
    </footer>
  )
}
