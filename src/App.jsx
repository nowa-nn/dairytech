import { useState } from 'react'
import { ArrowRight, Phone, Mail, MapPin, Building2 } from 'lucide-react'
import TopCowBanner from './components/TopCowBanner'
import Header from './components/Header'
import Footer from './components/Footer'
import {
  siteMeta,
  homepageIntro,
  catalogSections,
  featuredBlocks,
  aboutContent,
  contactsContent,
} from './data/siteContent'

export default function App() {
  const [highlightedCatalogId, setHighlightedCatalogId] = useState(null)

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* Якорь верхней точки документа */}
      <div id="top" />

      {/* Прилипающий к верхней границе экрана хедер */}
      <Header onSelectCatalogSection={setHighlightedCatalogId} />

      {/* Баннер с коровой и логотипом ПОД хедером (без повторения правого края) — остается на месте при прокрутке */}
      <TopCowBanner />

      {/* Непрозрачный основной слой контента, перекрывающий стационарный баннер при скролле */}
      <div className="relative z-10 flex-1 flex flex-col bg-gray-50">
        <main className="flex-1">
          {/* Главный вводный блок (текст с главной страницы + ключевое предложение из раздела О компании) */}
          <section className="bg-white border-b border-gray-200">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
                    {siteMeta.companyName} — {siteMeta.tagline.toLowerCase()}
                  </h1>

                  <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                    {homepageIntro.mainText}
                  </p>

                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {homepageIntro.offerText}{' '}
                    <span className="font-medium text-gray-800">{homepageIntro.turnkeyText}</span>
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href="#catalog"
                      className="bg-primary-600 hover:bg-primary-700 text-white font-medium px-5 py-2.5 rounded-md transition-colors duration-150 text-sm sm:text-base"
                    >
                      Каталог оборудования
                    </a>
                    <a
                      href="#contacts"
                      className="bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 font-medium px-5 py-2.5 rounded-md transition-colors duration-150 text-sm sm:text-base"
                    >
                      Контакты
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <div className="bg-gray-50 rounded-lg p-5 sm:p-6 space-y-4">
                    <div className="overflow-hidden rounded-md bg-white flex items-center justify-center">
                      <img
                        src={homepageIntro.image}
                        alt={siteMeta.companyName}
                        className="w-full h-44 object-cover object-center"
                      />
                    </div>
                    <div className="space-y-2 text-sm text-gray-700">
                      <p>
                        ООО «ДейриТек» зарегистрировано 03 июля 2003г., а уже 10 июля 2003г. был
                        заключен первый Контракт на поставку сельскохозяйственной техники.
                      </p>
                      <p className="text-gray-600">
                        Гарантия на все поставленное оборудование – 12 месяцев с момента монтажа и
                        максимум до 18 месяцев с момента отгрузки.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Раздел: Каталог оборудования */}
          <section id="catalog" className="scroll-mt-20 py-12 sm:py-16">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  Каталог оборудования
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {catalogSections.map((section) => {
                  const isHighlighted = highlightedCatalogId === section.id
                  return (
                    <div
                      key={section.id}
                      onClick={() => setHighlightedCatalogId(section.id)}
                      className={`bg-white border rounded-lg shadow-sm flex flex-col overflow-hidden transition-colors duration-150 ${
                        isHighlighted ? 'border-primary-600' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="h-44 bg-gray-100 flex items-center justify-center overflow-hidden border-b border-gray-100">
                        <img
                          src={section.image}
                          alt={section.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-dairy-800 mb-3">
                            {section.title}
                          </h3>

                          <ul className="space-y-2 text-sm text-gray-700">
                            {section.items.map((subItem) => (
                              <li key={subItem.label} className="flex items-start gap-2">
                                <span className="text-dairy-600 select-none leading-5">•</span>
                                <span className="leading-5">{subItem.label}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-4 mt-5 border-t border-gray-100">
                          <a
                            href="#contacts"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-dairy-700 hover:text-primary-600 transition-colors duration-150"
                          >
                            {section.actionLabel}
                            <ArrowRight className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>

          {/* Три блока главной страницы старого сайта: Новинки, Всегда в наличии, Акции */}
          <section className="pb-12 sm:pb-16">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {featuredBlocks.map((block) => (
                  <article
                    key={block.id}
                    className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col justify-between p-6"
                  >
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 mb-3">
                        {block.sectionTitle}
                      </h2>

                      <div className="h-48 bg-gray-50 rounded-md mb-4 flex items-center justify-center overflow-hidden">
                        <img
                          src={block.image}
                          alt={block.itemTitle}
                          className={
                            block.id === 'vsegda'
                              ? 'w-full h-full object-cover'
                              : 'w-full h-full object-contain p-3'
                          }
                        />
                      </div>

                      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                        <button
                          type="button"
                          className="text-left hover:text-primary-600 transition-colors duration-150"
                        >
                          {block.itemTitle}
                        </button>
                      </h3>

                      <p className="text-sm text-gray-600 leading-relaxed line-clamp-4">
                        {block.summary}
                      </p>
                    </div>

                    <div className="pt-4 mt-5 border-t border-gray-100">
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors duration-150"
                      >
                        Перейти в раздел
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Раздел: О компании (дословная справка со старого сайта) */}
          <section id="about" className="scroll-mt-20 bg-white border-y border-gray-200 py-12 sm:py-16">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-7">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                    {aboutContent.heading}
                  </h2>
                  <h3 className="text-base sm:text-lg font-medium text-dairy-700 mb-6">
                    {aboutContent.referenceHeading}
                  </h3>

                  <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                    {aboutContent.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-lg border border-gray-200 shadow-sm bg-gray-50">
                    <img
                      src="images/about-photo.jpg"
                      alt={aboutContent.heading}
                      className="block w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Раздел: Контакты */}
          <section id="contacts" className="scroll-mt-20 py-12 sm:py-16">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  {contactsContent.heading}
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Адреса и телефоны подразделений */}
                <div className="lg:col-span-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {contactsContent.offices.map((office, idx) => (
                      <div
                        key={idx}
                        className={`bg-white border border-gray-200 shadow-sm rounded-lg p-5 space-y-2.5 text-sm ${
                          idx === 0 ? 'sm:col-span-2' : ''
                        }`}
                      >
                        {office.address && (
                          <p className="flex items-start gap-2 text-gray-800 font-medium">
                            <MapPin className="w-4 h-4 text-dairy-600 shrink-0 mt-0.5" />
                            <span>{office.address}</span>
                          </p>
                        )}

                        <div className="space-y-1.5">
                          {office.phones.map((ph) => (
                            <p key={ph.display} className="flex items-center gap-2">
                              <Phone className="w-4 h-4 text-dairy-600 shrink-0" />
                              <a
                                href={`tel:${ph.tel}`}
                                className="font-semibold text-gray-900 hover:text-primary-600 transition-colors duration-150"
                              >
                                {ph.display}
                              </a>
                            </p>
                          ))}
                        </div>

                        <p className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-dairy-600 shrink-0" />
                          <a
                            href={`mailto:${office.email}`}
                            className="text-dairy-700 hover:text-primary-600 transition-colors duration-150"
                          >
                            {office.email}
                          </a>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Реквизиты */}
                <div className="lg:col-span-5">
                  <div className="bg-white border border-gray-200 shadow-sm rounded-lg p-6">
                    <h3 className="flex items-center gap-2 text-base font-bold text-gray-900 mb-4">
                      <Building2 className="w-5 h-5 text-dairy-600" />
                      {contactsContent.requisitesHeading}
                    </h3>
                    <dl className="space-y-2 text-sm text-gray-700">
                      {contactsContent.requisites.map((line, idx) => (
                        <div
                          key={idx}
                          className={idx === 0 ? 'font-semibold text-gray-900' : ''}
                        >
                          {line}
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  )
}
