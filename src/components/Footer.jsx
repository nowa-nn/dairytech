import { siteMeta, navItems, catalogSections } from '../data/siteContent'

export default function Footer({ onNavigate }) {
  const handleClick = (e, route, href) => {
    e.preventDefault()
    onNavigate(route, href)
  }

  return (
    <footer className="bg-white border-t border-gray-200 font-sans text-gray-600">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12">
          {/* Разделы сайта */}
          <div>
            <h3 className="font-sans text-sm font-bold text-gray-700 mb-3">
              {siteMeta.companyName}
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleClick(e, item.route, item.href)}
                    className="text-gray-600 hover:text-gray-900 transition-colors duration-150"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#/requisites"
                  onClick={(e) => handleClick(e, 'requisites')}
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-150"
                >
                  Реквизиты
                </a>
              </li>
            </ul>
          </div>

          {/* Каталог оборудования */}
          <div>
            <h3 className="font-sans text-sm font-bold text-gray-700 mb-3">
              Каталог оборудования
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {catalogSections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#/catalog/${sec.id}`}
                    onClick={(e) => handleClick(e, `catalog:${sec.id}`)}
                    className="text-gray-600 hover:text-gray-900 transition-colors duration-150"
                  >
                    {sec.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Контакты */}
          <div className="space-y-2 text-sm text-gray-600">
            <h3 className="font-sans text-sm font-bold text-gray-700 mb-3">Контакты</h3>
            <p>
              <a
                href={`tel:${siteMeta.phoneHref}`}
                className="text-gray-600 hover:text-gray-900 transition-colors duration-150"
              >
                тел. {siteMeta.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${siteMeta.email}`}
                className="text-gray-600 hover:text-gray-900 transition-colors duration-150"
              >
                {siteMeta.email}
              </a>
            </p>
            <p className="text-gray-600 pt-1">
              105005, г. Москва, ул. Бауманская, д. 16, стр. 1
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>{siteMeta.copyright}</p>
          <a
            href="#/requisites"
            onClick={(e) => handleClick(e, 'requisites')}
            className="text-gray-600 hover:text-gray-900 transition-colors duration-150"
          >
            Реквизиты ООО «ДейриТек»
          </a>
        </div>
      </div>
    </footer>
  )
}
