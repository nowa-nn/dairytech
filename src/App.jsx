import { useState, useEffect } from 'react'
import {
  ArrowRightSolid,
  ArrowDownSolid,
  ArrowLeftSolid,
  PhoneSolid,
  MailSolid,
  MapPinSolid,
  BuildingSolid,
  WrenchSolid,
  ExternalLinkSolid,
  CloseSolid,
} from './components/SolidIcons'
import TopCowBanner from './components/TopCowBanner'
import Header from './components/Header'
import Footer from './components/Footer'
import {
  siteMeta,
  homepageIntro,
  stagesContent,
  catalogSections,
  aboutContent,
  serviceContent,
  contactsContent,
  requisitesContent,
} from './data/siteContent'

function getInitialRoute() {
  const h = window.location.hash
  if (h === '#/service') return 'service'
  if (h === '#/contacts') return 'contacts'
  if (h === '#/requisites') return 'requisites'
  if (h.startsWith('#/catalog/')) return `catalog:${h.replace('#/catalog/', '')}`
  return 'home'
}

export default function App() {
  const [route, setRoute] = useState(getInitialRoute)
  const [activeStageModal, setActiveStageModal] = useState(null)
  const [logoFont, setLogoFont] = useState('serif')
  const [alternatingBg, setAlternatingBg] = useState(false)

  const logoFontClass = logoFont === 'serif' ? 'font-logo-serif' : 'font-serif'

  useEffect(() => {
    const onHashChange = () => setRoute(getInitialRoute())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (!activeStageModal) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveStageModal(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeStageModal])

  const navigateTo = (nextRoute, anchor) => {
    setRoute(nextRoute)
    if (nextRoute === 'home') {
      if (anchor && anchor.startsWith('#') && !anchor.startsWith('#/')) {
        window.history.replaceState(null, '', anchor)
        setTimeout(() => {
          const el = document.querySelector(anchor)
          if (el) el.scrollIntoView({ behavior: 'smooth' })
          else window.scrollTo({ top: 0, behavior: 'smooth' })
        }, 40)
      } else {
        window.history.replaceState(null, '', '#top')
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    } else if (nextRoute.startsWith('catalog:')) {
      const id = nextRoute.replace('catalog:', '')
      window.location.hash = `#/catalog/${id}`
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      window.location.hash = `#/${nextRoute}`
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const activeCatalogSection = route.startsWith('catalog:')
    ? catalogSections.find((s) => s.id === route.replace('catalog:', ''))
    : null

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <div id="top" />

      <Header currentRoute={route} onNavigate={navigateTo} logoFontClass={logoFontClass} />

      <TopCowBanner onNavigate={navigateTo} logoFontClass={logoFontClass} />

      <div className="relative z-10 flex-1 flex flex-col bg-gray-50">
        <main className="flex-1">
          {route === 'home' && (
            <>
              {/* Блок 1: Главный вводный блок + визитка (одинаковая высота на десктопе) */}
              <section className="bg-white border-b border-gray-200">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                    <div className="lg:col-span-8 flex flex-col justify-between space-y-4">
                      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-600 tracking-tight">
                        {homepageIntro.heading}
                      </h1>

                      {homepageIntro.paragraphs.map((p, idx) => (
                        <p key={idx} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                          {p}
                        </p>
                      ))}

                      <div className="pt-2 space-y-2.5">
                        <p className="text-base sm:text-lg font-bold text-primary-600 uppercase tracking-wide text-center py-1">
                          {homepageIntro.advantageHeading}
                        </p>
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                          {homepageIntro.advantageText}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-4 flex">
                      <div className="w-full h-full bg-gray-50 border border-gray-200 rounded-lg overflow-hidden shadow-sm flex flex-col">
                        {/* Изображение визитки на всю ширину карточки */}
                        <div className="relative w-full aspect-[248/158] bg-white border-b border-gray-200 shrink-0">
                          <img
                            src={homepageIntro.image}
                            alt={siteMeta.companyName}
                            className="w-full h-full object-fill block"
                          />
                          {/* HTML-логотип на визитке: капля + ДейриТек */}
                          <div className="absolute left-[42%] top-[33%] w-[28.5%] h-[23%] flex items-center justify-center gap-1 px-0.5 pointer-events-none select-none">
                            <img
                              src="images/kaplya-clean.png"
                              alt=""
                              className="h-[52%] w-auto object-contain shrink-0"
                            />
                            <span className={`${logoFontClass} font-bold text-primary-600 text-[11px] sm:text-[13px] lg:text-[12px] xl:text-[14px] leading-none whitespace-nowrap`}>
                              {siteMeta.brandShort}
                            </span>
                          </div>
                        </div>

                        <div className="flex-1 p-5 sm:p-6 flex items-center">
                          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                            {homepageIntro.cardCaption}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Блок 2: «Начало – половина дела» (синий фон немного бледнее шапок карточек) */}
              <section className="bg-[#2B78B8] border-b border-[#22649B] py-12 sm:py-16">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="mb-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">
                      «Начало – половина дела»
                    </h2>
                  </div>

                  <p className="text-base sm:text-lg leading-relaxed max-w-5xl mb-8 font-medium text-white/95">
                    {stagesContent.intro}
                  </p>

                  <div className="flex flex-col lg:flex-row items-stretch gap-4">
                    {stagesContent.items.map((stage, idx) => (
                      <div key={stage.id} className="contents">
                        <article className="flex-1 bg-white rounded-lg shadow-sm overflow-hidden flex flex-col">
                          {/* Синяя шапка карточки: крупнее, капсом, ровно на две строчки */}
                          <div className="bg-primary-600 text-white px-4 py-3.5 text-center min-h-[72px] lg:min-h-[84px] flex items-center justify-center">
                            <h3 className="text-base sm:text-lg xl:text-[19px] font-bold uppercase leading-snug tracking-wide">
                              {stage.titleLines ? (
                                <>
                                  {stage.titleLines[0]}
                                  <br />
                                  {stage.titleLines[1]}
                                </>
                              ) : (
                                stage.title
                              )}
                            </h3>
                          </div>

                          {/* Фото (одинаковый уровень) */}
                          <div className="h-52 bg-gray-100 overflow-hidden border-b border-gray-200 shrink-0">
                            <img
                              src={stage.image}
                              alt={stage.title}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* Краткий текст (одинаковый уровень) и кнопка попапа */}
                          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                            <p className="text-sm sm:text-base text-gray-800 leading-relaxed">
                              {stage.summary}
                            </p>

                            <div className="pt-2">
                              <button
                                type="button"
                                onClick={() => setActiveStageModal(stage)}
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors duration-150"
                              >
                                <span>Подробнее</span>
                                <ArrowRightSolid className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </article>

                        {/* Залитая стрелка между окошками */}
                        {idx < stagesContent.items.length - 1 && (
                          <div className="flex items-center justify-center shrink-0 py-1 lg:py-0 lg:px-1 text-white">
                            <ArrowRightSolid className="hidden lg:block w-8 h-8" />
                            <ArrowDownSolid className="block lg:hidden w-7 h-7" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Каталог оборудования (выровнено по уровням: картинка, заголовок, текст) */}
              <section id="catalog" className="scroll-mt-20 bg-white py-12 sm:py-16">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="mb-8">
                    <h2 className="text-2xl sm:text-3xl font-bold text-primary-600">
                      Каталог оборудования
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {catalogSections.map((section) => (
                      <div
                        key={section.id}
                        className="bg-white border-2 border-primary-600 hover:ring-2 hover:ring-primary-600 rounded-lg shadow-sm flex flex-col overflow-hidden transition-all duration-150"
                      >
                        <div className="h-48 bg-gray-100 flex items-center justify-center overflow-hidden border-b border-gray-100 shrink-0">
                          <img
                            src={section.image}
                            alt={section.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="text-xl font-bold text-primary-600 leading-snug mb-3 lg:min-h-[56px] flex items-start">
                              {section.title}
                            </h3>
                            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                              {section.summary}
                            </p>
                          </div>

                          <div className="pt-4 mt-5 border-t border-gray-100">
                            <a
                              href={`#/catalog/${section.id}`}
                              onClick={(e) => {
                                e.preventDefault()
                                navigateTo(`catalog:${section.id}`)
                              }}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors duration-150"
                            >
                              {section.actionLabel}
                              <ArrowRightSolid className="w-4 h-4" />
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Блок 3: О компании (прилипающее фото Аленки-коровки на десктопе, фон меняется при чередовании) */}
              <section
                id="about"
                className={`scroll-mt-20 border-y py-12 sm:py-16 transition-colors duration-200 ${
                  alternatingBg
                    ? 'bg-[#2B78B8] border-[#22649B]'
                    : 'bg-white border-gray-200'
                }`}
              >
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    <div className="lg:col-span-7">
                      <h2
                        className={`text-2xl sm:text-3xl font-bold mb-6 ${
                          alternatingBg ? 'text-white' : 'text-primary-600'
                        }`}
                      >
                        {aboutContent.heading}
                      </h2>

                      <div
                        className={`space-y-4 text-base leading-relaxed ${
                          alternatingBg ? 'text-white/95' : 'text-gray-700'
                        }`}
                      >
                        {aboutContent.paragraphs.map((paragraph, index) => (
                          <p key={index}>{paragraph}</p>
                        ))}
                        <p
                          className={`font-serif font-bold italic text-lg pt-2 ${
                            alternatingBg ? 'text-white' : 'text-primary-600'
                          }`}
                        >
                          {aboutContent.closingLine}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-5 lg:sticky lg:top-24">
                      <div
                        className={`overflow-hidden rounded-lg shadow-sm ${
                          alternatingBg
                            ? 'border border-white/30 bg-white/10'
                            : 'border border-gray-200 bg-gray-50'
                        }`}
                      >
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
            </>
          )}

          {/* Отдельная страница: Раздел каталога */}
          {activeCatalogSection && (
            <section className="py-10 sm:py-14">
              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                <button
                  type="button"
                  onClick={() => navigateTo('home', '#catalog')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700 mb-6"
                >
                  <ArrowLeftSolid className="w-4 h-4" />
                  Вернуться к каталогу на главной
                </button>

                <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-5 bg-gray-100">
                      <img
                        src={activeCatalogSection.image}
                        alt={activeCatalogSection.title}
                        className="w-full h-72 lg:h-full object-cover"
                      />
                    </div>
                    <div className="lg:col-span-7 p-6 sm:p-8 space-y-5">
                      <h1 className="text-2xl sm:text-3xl font-bold text-primary-600">
                        {activeCatalogSection.title}
                      </h1>
                      <p className="text-base text-gray-800 font-medium">
                        {activeCatalogSection.summary}
                      </p>

                      <ul className="space-y-2 text-sm sm:text-base text-gray-700">
                        {activeCatalogSection.items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-primary-600 font-bold">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2 space-y-3 text-sm sm:text-base text-gray-700 leading-relaxed">
                        {activeCatalogSection.description.map((desc, idx) => (
                          <p key={idx}>{desc}</p>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-gray-200">
                        <button
                          type="button"
                          onClick={() => navigateTo('contacts')}
                          className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-medium px-5 py-2.5 rounded-md transition-colors duration-150 text-sm sm:text-base"
                        >
                          Связаться со специалистом
                          <ArrowRightSolid className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Отдельная страница: Сервисное обслуживание оборудования */}
          {route === 'service' && (
            <section className="py-10 sm:py-14">
              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <button
                  type="button"
                  onClick={() => navigateTo('home', '#top')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700"
                >
                  <ArrowLeftSolid className="w-4 h-4" />
                  На главную
                </button>

                <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 sm:p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <WrenchSolid className="w-7 h-7 text-primary-600 shrink-0" />
                    <h1 className="text-2xl sm:text-3xl font-bold text-primary-600">
                      {serviceContent.heading}
                    </h1>
                  </div>

                  <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                    {serviceContent.intro}
                  </p>
                  <p className="text-base text-gray-700 leading-relaxed font-medium">
                    {serviceContent.warranty}
                  </p>

                  <div className="pt-2 space-y-4">
                    <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                      {serviceContent.manufacturersHeading}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {serviceContent.manufacturers.map((m) => (
                        <div
                          key={m.name}
                          className="border border-gray-200 rounded-md p-4 bg-gray-50 space-y-1"
                        >
                          <div className="font-bold text-primary-600">{m.name}</div>
                          <div className="text-sm text-gray-700">{m.scope}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200 space-y-3">
                    <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                      {serviceContent.sparePartsHeading}
                    </h2>
                    <p className="text-base text-gray-700 leading-relaxed">
                      {serviceContent.sparePartsText}
                    </p>
                    <a
                      href={serviceContent.sparePartsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-medium px-5 py-2.5 rounded-md transition-colors duration-150 text-sm sm:text-base"
                    >
                      Открыть каталоги запасных частей
                      <ExternalLinkSolid className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Отдельная страница: Контакты (один шрифт, синий заголовок крупнее, остальное серым, выровнено по уровням) */}
          {route === 'contacts' && (
            <section className="py-10 sm:py-14 font-sans">
              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <button
                  type="button"
                  onClick={() => navigateTo('home', '#top')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700"
                >
                  <ArrowLeftSolid className="w-4 h-4" />
                  На главную
                </button>

                <h1 className="text-2xl sm:text-3xl font-bold text-primary-600">
                  {contactsContent.heading}
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Карточка 1: Основной офис */}
                  <div className="bg-white border border-gray-200 shadow-sm rounded-lg p-6 flex flex-col gap-3 text-sm sm:text-base text-gray-600">
                    <h2 className="font-sans text-lg xl:text-xl font-bold text-primary-600 md:min-h-[32px] whitespace-nowrap">
                      {contactsContent.companyRussian} / {contactsContent.companyEnglish}
                    </h2>
                    <p className="flex items-start gap-2 md:min-h-[52px]">
                      <MapPinSolid className="w-4 h-4 text-gray-500 shrink-0 mt-1" />
                      <span>{contactsContent.mainAddress}</span>
                    </p>
                    <p className="flex items-center gap-2 md:min-h-[28px]">
                      <PhoneSolid className="w-4 h-4 text-gray-500 shrink-0" />
                      <a
                        href={`tel:${contactsContent.mainPhone.tel}`}
                        className="text-gray-600 hover:text-gray-900 transition-colors duration-150"
                      >
                        {contactsContent.mainPhone.display}
                      </a>
                    </p>
                    <p className="flex items-center gap-2 md:min-h-[28px]">
                      <MailSolid className="w-4 h-4 text-gray-500 shrink-0" />
                      <a
                        href={`mailto:${contactsContent.mainEmail}`}
                        className="text-gray-600 hover:text-gray-900 transition-colors duration-150"
                      >
                        {contactsContent.mainEmail}
                      </a>
                    </p>
                  </div>

                  {/* Карточки 2 и 3: Склады в Москве и Белгороде */}
                  {contactsContent.warehouses.map((wh) => (
                    <div
                      key={wh.title}
                      className="bg-white border border-gray-200 shadow-sm rounded-lg p-6 flex flex-col gap-3 text-sm sm:text-base text-gray-600"
                    >
                      <h2 className="font-sans text-lg xl:text-xl font-bold text-primary-600 md:min-h-[32px]">
                        {wh.title}
                      </h2>
                      <p className="flex items-start gap-2 md:min-h-[52px]">
                        <MapPinSolid className="w-4 h-4 text-gray-500 shrink-0 mt-1" />
                        <span>{wh.address}</span>
                      </p>
                      <div className="md:min-h-[28px] flex items-center">
                        {wh.phone && (
                          <p className="flex items-center gap-2">
                            <PhoneSolid className="w-4 h-4 text-gray-500 shrink-0" />
                            <a
                              href={`tel:${wh.phone.tel}`}
                              className="text-gray-600 hover:text-gray-900 transition-colors duration-150"
                            >
                              {wh.phone.display}
                            </a>
                          </p>
                        )}
                      </div>
                      <div className="md:min-h-[28px] flex items-center">
                        {wh.email && (
                          <p className="flex items-center gap-2">
                            <MailSolid className="w-4 h-4 text-gray-500 shrink-0" />
                            <a
                              href={`mailto:${wh.email}`}
                              className="text-gray-600 hover:text-gray-900 transition-colors duration-150"
                            >
                              {wh.email}
                            </a>
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => navigateTo('requisites')}
                    className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-medium px-5 py-2.5 rounded-md transition-colors duration-150 text-sm sm:text-base"
                  >
                    <BuildingSolid className="w-4 h-4" />
                    Перейти к реквизитам компании
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Отдельная страница: Наши реквизиты (RU + EN колонки, высота равна изображению) */}
          {route === 'requisites' && (
            <section className="py-10 sm:py-14">
              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                <button
                  type="button"
                  onClick={() => navigateTo('contacts')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700"
                >
                  <ArrowLeftSolid className="w-4 h-4" />
                  Вернуться в контакты
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  <div className="lg:col-span-7 h-full bg-white border border-gray-200 shadow-sm rounded-lg p-6 sm:p-8 flex flex-col justify-center">
                    <h1 className="flex items-center gap-2.5 text-2xl font-bold text-primary-600 mb-6">
                      <BuildingSolid className="w-6 h-6" />
                      {requisitesContent.heading}
                    </h1>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                      <dl className="space-y-2 text-sm sm:text-base text-gray-800">
                        {requisitesContent.lines.map((line, idx) => (
                          <div key={idx} className={idx === 0 ? 'font-bold text-gray-900' : ''}>
                            {line}
                          </div>
                        ))}
                      </dl>
                      <dl className="space-y-2 text-sm sm:text-base text-gray-800 md:border-l md:border-gray-200 md:pl-6">
                        {requisitesContent.linesEn.map((line, idx) => (
                          <div key={idx} className={idx === 0 ? 'font-bold text-gray-900' : ''}>
                            {line}
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>

                  <div className="lg:col-span-5 overflow-hidden rounded-lg border border-gray-200 shadow-sm bg-gray-50">
                    <img
                      src="images/about-calendar-2006.png"
                      alt="ДейриТек — Современные технологии производства молока"
                      className="block w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>
          )}
        </main>

        <Footer onNavigate={navigateTo} />
      </div>

      {/* Блеклый переключатель у правой границы экрана: шрифт лого и чередование фона блоков */}
      <aside
        aria-label="Настройки предпросмотра"
        className="fixed right-2 sm:right-3 top-1/2 -translate-y-1/2 z-40 opacity-45 hover:opacity-100 transition-opacity duration-150 bg-white/95 border border-gray-300 rounded-lg shadow-sm p-2.5 text-xs text-gray-700 space-y-2.5 max-w-[155px]"
      >
        <div className="space-y-1">
          <div className="font-semibold text-gray-600">Шрифт лого:</div>
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => setLogoFont('serif')}
              className={`px-2 py-1 rounded text-left transition-colors ${
                logoFont === 'serif'
                  ? 'bg-primary-600 text-white font-medium'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              С засечками
            </button>
            <button
              type="button"
              onClick={() => setLogoFont('sans')}
              className={`px-2 py-1 rounded text-left transition-colors ${
                logoFont === 'sans'
                  ? 'bg-primary-600 text-white font-medium'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Без засечек
            </button>
          </div>
        </div>

        <label className="flex items-start gap-1.5 pt-2 border-t border-gray-200 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={alternatingBg}
            onChange={(e) => setAlternatingBg(e.target.checked)}
            className="mt-0.5 rounded border-gray-300 text-primary-600 focus:ring-primary-600"
          />
          <span className="leading-tight">Чередовать фон блоков</span>
        </label>
      </aside>

      {/* Попап с подробной информацией об этапе работы */}
      {activeStageModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="stage-modal-title"
          onClick={() => setActiveStageModal(null)}
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-lg shadow-xl border border-gray-200 w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden"
          >
            <div className="bg-primary-600 text-white px-5 py-4 flex items-center justify-between gap-4">
              <h3 id="stage-modal-title" className="text-lg sm:text-xl font-bold leading-snug">
                {activeStageModal.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveStageModal(null)}
                aria-label="Закрыть"
                className="p-1.5 rounded-md text-white hover:bg-primary-700 transition-colors duration-150 shrink-0"
              >
                <CloseSolid className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-6 space-y-4">
              <div className="h-52 sm:h-60 bg-gray-100 rounded-md overflow-hidden border border-gray-200">
                <img
                  src={activeStageModal.image}
                  alt={activeStageModal.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-base font-medium text-gray-900 leading-relaxed">
                {activeStageModal.summary}
              </p>

              <div className="pt-2 border-t border-gray-200 space-y-3 text-sm sm:text-base text-gray-700 leading-relaxed">
                {activeStageModal.details.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
            </div>

            <div className="px-5 py-3 bg-gray-50 border-t border-gray-200 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveStageModal(null)}
                className="bg-primary-600 hover:bg-primary-700 text-white font-medium px-4 py-2 rounded-md text-sm transition-colors duration-150"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
