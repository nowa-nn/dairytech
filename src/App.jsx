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

const STAGE_THEMES = {
  white: {
    id: 'white',
    label: 'Белый фон',
    swatch: '#ffffff',
    sectionClass: 'bg-white border-b border-gray-200',
    headingClass: 'text-primary-600',
    introClass: 'text-gray-800',
    cardClass: 'bg-white border-2 border-primary-600',
    cardHeaderClass: 'bg-primary-600 text-white',
    arrowClass: 'text-primary-600',
  },
  blue: {
    id: 'blue',
    label: 'Синий фон с белыми шапками',
    swatch: '#005BA1',
    sectionClass: 'bg-primary-600 border-b border-primary-700',
    headingClass: 'text-white',
    introClass: 'text-white/95',
    cardClass: 'bg-white border border-white/80',
    cardHeaderClass: 'bg-white text-primary-600 border-b border-gray-200',
    arrowClass: 'text-white',
  },
  green: {
    id: 'green',
    label: 'Зелёный фон',
    swatch: '#2E8B3C',
    sectionClass: 'bg-[#2E8B3C] border-b border-[#236E2E]',
    headingClass: 'text-white',
    introClass: 'text-white/95',
    cardClass: 'bg-white border border-white/80',
    cardHeaderClass: 'bg-primary-600 text-white',
    arrowClass: 'text-white',
  },
  client: {
    id: 'client',
    label: 'Фон с примера заказчика',
    swatch: '#D9E282',
    sectionClass: 'bg-meadow-200 border-b border-gray-200',
    headingClass: 'text-primary-600',
    introClass: 'text-gray-900',
    cardClass: 'bg-white border-2 border-primary-600',
    cardHeaderClass: 'bg-primary-600 text-white',
    arrowClass: 'text-primary-600',
  },
}

const STAGE_THEME_ORDER = ['white', 'blue', 'green', 'client']

export default function App() {
  const [route, setRoute] = useState(getInitialRoute)
  const [stageThemeKey, setStageThemeKey] = useState('white')
  const [activeStageModal, setActiveStageModal] = useState(null)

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

  const stageTheme = STAGE_THEMES[stageThemeKey]

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <div id="top" />

      <Header currentRoute={route} onNavigate={navigateTo} />

      <TopCowBanner onNavigate={navigateTo} />

      <div className="relative z-10 flex-1 flex flex-col bg-gray-50">
        <main className="flex-1">
          {route === 'home' && (
            <>
              {/* Блок 1: Главный вводный блок + визитка на всю ширину карточки */}
              <section className="bg-white border-b border-gray-200">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    <div className="lg:col-span-8 space-y-4">
                      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-600 tracking-tight">
                        {homepageIntro.heading}
                      </h1>

                      {homepageIntro.paragraphs.map((p, idx) => (
                        <p key={idx} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                          {p}
                        </p>
                      ))}

                      <div className="pt-2 space-y-2">
                        <h2 className="text-base sm:text-lg font-bold text-primary-600 uppercase tracking-wide">
                          {homepageIntro.advantageHeading}
                        </h2>
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                          {homepageIntro.advantageText}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-4">
                      <div className="bg-gray-50 border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                        {/* Изображение визитки на всю ширину карточки */}
                        <div className="relative w-full aspect-[248/158] bg-white border-b border-gray-200">
                          <img
                            src={homepageIntro.image}
                            alt={siteMeta.companyName}
                            className="w-full h-full object-fill block"
                          />
                          {/* HTML-логотип на визитке: капля + ДейриТек без мелкого текста */}
                          <div className="absolute left-[42%] top-[33%] w-[28.5%] h-[23%] flex items-center justify-center gap-1 px-0.5 pointer-events-none select-none">
                            <img
                              src="images/kaplya-clean.png"
                              alt=""
                              className="h-[52%] w-auto object-contain shrink-0"
                            />
                            <span className="font-serif font-bold text-primary-600 text-[11px] sm:text-[13px] lg:text-[12px] xl:text-[14px] leading-none whitespace-nowrap">
                              {siteMeta.brandShort}
                            </span>
                          </div>
                        </div>

                        <div className="p-5 sm:p-6">
                          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                            {homepageIntro.cardCaption}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Блок 2: Этапы работы с блеклым переключателем фона у правой границы экрана и попапом */}
              <section className={`relative py-12 sm:py-16 transition-colors duration-200 ${stageTheme.sectionClass}`}>
                {/* Блеклый переключатель цвета фона блока у правой границы экрана */}
                <div
                  aria-label="Выбор фона блока Этапы работы"
                  className="absolute right-2 sm:right-3 top-4 sm:top-6 z-20 flex flex-col gap-1.5 p-1.5 rounded-md bg-white/70 border border-gray-300/70 opacity-45 hover:opacity-100 transition-opacity duration-150"
                >
                  {STAGE_THEME_ORDER.map((key) => {
                    const t = STAGE_THEMES[key]
                    const isActive = stageThemeKey === key
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setStageThemeKey(key)}
                        title={t.label}
                        aria-label={t.label}
                        aria-pressed={isActive}
                        style={{ backgroundColor: t.swatch }}
                        className={`w-5 h-5 rounded-full border transition-transform duration-150 ${
                          isActive
                            ? 'border-gray-900 ring-2 ring-primary-600/60 scale-110'
                            : 'border-gray-400 hover:scale-105'
                        }`}
                      />
                    )
                  })}
                </div>

                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="mb-4 pr-10">
                    <h2 className={`text-2xl sm:text-3xl font-bold ${stageTheme.headingClass}`}>
                      Этапы работы
                    </h2>
                  </div>

                  <p className={`text-base sm:text-lg leading-relaxed max-w-5xl mb-8 pr-10 font-medium ${stageTheme.introClass}`}>
                    {stagesContent.intro}
                  </p>

                  <div className="flex flex-col lg:flex-row items-stretch gap-4">
                    {stagesContent.items.map((stage, idx) => (
                      <div key={stage.id} className="contents">
                        <article
                          className={`flex-1 rounded-lg shadow-sm overflow-hidden flex flex-col ${stageTheme.cardClass}`}
                        >
                          {/* Шапка карточки */}
                          <div className={`px-4 py-3 text-center ${stageTheme.cardHeaderClass}`}>
                            <h3 className="text-base sm:text-lg font-bold leading-snug">
                              {stage.title}
                            </h3>
                          </div>

                          {/* Фото */}
                          <div className="h-52 bg-gray-100 overflow-hidden border-b border-gray-200">
                            <img
                              src={stage.image}
                              alt={stage.title}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* Краткий текст и кнопка открытия попапа */}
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
                          <div className={`flex items-center justify-center shrink-0 py-1 lg:py-0 lg:px-1 ${stageTheme.arrowClass}`}>
                            <ArrowRightSolid className="hidden lg:block w-8 h-8" />
                            <ArrowDownSolid className="block lg:hidden w-7 h-7" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Каталог оборудования (4 раздела с переходом на отдельные страницы) */}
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
                        className="bg-white border border-gray-200 hover:border-primary-600 rounded-lg shadow-sm flex flex-col overflow-hidden transition-colors duration-150"
                      >
                        <div className="h-48 bg-gray-100 flex items-center justify-center overflow-hidden border-b border-gray-100">
                          <img
                            src={section.image}
                            alt={section.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="text-lg font-bold text-primary-600 mb-2.5">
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

              {/* Блок 3: О компании (новый текст + фото Аленка-коровка + фото календарь 2006) */}
              <section id="about" className="scroll-mt-20 bg-white border-y border-gray-200 py-12 sm:py-16">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    <div className="lg:col-span-7">
                      <h2 className="text-2xl sm:text-3xl font-bold text-primary-600 mb-6">
                        {aboutContent.heading}
                      </h2>

                      {/* На мобильной версии второе изображение (календарь 2006) размещается сразу под заголовком */}
                      <div className="block lg:hidden mb-6 overflow-hidden rounded-lg border border-gray-200 shadow-sm bg-gray-50">
                        <img
                          src="images/about-calendar-2006.png"
                          alt="ДейриТек — Современные технологии производства молока"
                          className="block w-full h-auto object-cover"
                        />
                      </div>

                      <div className="space-y-4 text-base text-gray-700 leading-relaxed">
                        {aboutContent.paragraphs.map((paragraph, index) => (
                          <p key={index}>{paragraph}</p>
                        ))}
                        <p className="font-serif font-bold italic text-primary-600 text-lg pt-2">
                          {aboutContent.closingLine}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-5 space-y-6">
                      {/* На десктопной версии календарь 2006 сверху, Аленка-коровка под ним */}
                      <div className="hidden lg:block overflow-hidden rounded-lg border border-gray-200 shadow-sm bg-gray-50">
                        <img
                          src="images/about-calendar-2006.png"
                          alt="ДейриТек — Современные технологии производства молока"
                          className="block w-full h-auto object-cover"
                        />
                      </div>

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

          {/* Отдельная страница: Контакты */}
          {route === 'contacts' && (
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

                <h1 className="text-2xl sm:text-3xl font-bold text-primary-600">
                  {contactsContent.heading}
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white border border-gray-200 shadow-sm rounded-lg p-6 space-y-3">
                    <div className="text-lg font-bold text-gray-900">
                      {contactsContent.companyEnglish}
                    </div>
                    <div className="text-base font-semibold text-primary-600">
                      {contactsContent.companyRussian}
                    </div>
                    <p className="flex items-center gap-2 pt-1">
                      <PhoneSolid className="w-4 h-4 text-primary-600 shrink-0" />
                      <a
                        href={`tel:${contactsContent.mainPhone.tel}`}
                        className="font-semibold text-gray-900 hover:text-primary-600"
                      >
                        {contactsContent.mainPhone.display}
                      </a>
                    </p>
                    <p className="flex items-center gap-2">
                      <MailSolid className="w-4 h-4 text-primary-600 shrink-0" />
                      <a
                        href={`mailto:${contactsContent.mainEmail}`}
                        className="text-primary-600 hover:text-primary-700"
                      >
                        {contactsContent.mainEmail}
                      </a>
                    </p>
                  </div>

                  {contactsContent.warehouses.map((wh) => (
                    <div
                      key={wh.title}
                      className="bg-white border border-gray-200 shadow-sm rounded-lg p-6 space-y-3"
                    >
                      <h2 className="text-lg font-bold text-primary-600">{wh.title}</h2>
                      <p className="flex items-start gap-2 text-sm sm:text-base text-gray-700">
                        <MapPinSolid className="w-4 h-4 text-primary-600 shrink-0 mt-1" />
                        <span>{wh.address}</span>
                      </p>
                      {wh.phone && (
                        <p className="flex items-center gap-2 text-sm sm:text-base">
                          <PhoneSolid className="w-4 h-4 text-primary-600 shrink-0" />
                          <a
                            href={`tel:${wh.phone.tel}`}
                            className="font-semibold text-gray-900 hover:text-primary-600"
                          >
                            {wh.phone.display}
                          </a>
                        </p>
                      )}
                      {wh.email && (
                        <p className="flex items-center gap-2 text-sm sm:text-base">
                          <MailSolid className="w-4 h-4 text-primary-600 shrink-0" />
                          <a
                            href={`mailto:${wh.email}`}
                            className="text-primary-600 hover:text-primary-700"
                          >
                            {wh.email}
                          </a>
                        </p>
                      )}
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

          {/* Отдельная страница: Наши реквизиты */}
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

                <div className="bg-white border border-gray-200 shadow-sm rounded-lg p-6 sm:p-8 max-w-2xl">
                  <h1 className="flex items-center gap-2.5 text-2xl font-bold text-primary-600 mb-6">
                    <BuildingSolid className="w-6 h-6" />
                    {requisitesContent.heading}
                  </h1>
                  <dl className="space-y-2.5 text-base text-gray-800">
                    {requisitesContent.lines.map((line, idx) => (
                      <div key={idx} className={idx === 0 ? 'font-bold text-gray-900' : ''}>
                        {line}
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </section>
          )}
        </main>

        <Footer onNavigate={navigateTo} />
      </div>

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
