import { siteMeta } from '../data/siteContent'

export default function TopCowBanner({ onNavigate, logoFontClass = 'font-logo-serif' }) {
  return (
    <div
      aria-label={`${siteMeta.companyName} — ${siteMeta.tagline}`}
      className="sticky top-[72px] z-0 w-full bg-white border-b border-gray-200 select-none"
    >
      <a
        href="#top"
        onClick={(e) => {
          if (onNavigate) {
            e.preventDefault()
            onNavigate('home', '#top')
          }
        }}
        className="relative block w-full overflow-hidden"
      >
        {/* Мобильная версия (чистое фото без лого и без нижней серой полосы) */}
        <img
          src="images/head-mobile-clean.png"
          alt={`${siteMeta.companyName} — ${siteMeta.tagline}`}
          className="block md:hidden w-full h-auto"
        />
        {/* Десктопная версия (чистое фото без лого) */}
        <img
          src="images/head-desktop-clean.png"
          alt={`${siteMeta.companyName} — ${siteMeta.tagline}`}
          className="hidden md:block w-full h-auto"
        />

        {/* Воспроизведенный на HTML логотип с каплей, названием и слоганом (увеличенный, с засечками, #005BA1) */}
        <div className="absolute left-[2.5%] sm:left-[4%] md:left-[8%] lg:left-[10%] bottom-[6%] sm:bottom-[8%] md:bottom-[9%] w-[52%] sm:w-[49%] md:w-[40%] lg:w-[37%] pointer-events-none">
          <div className="flex items-center gap-1.5 sm:gap-2.5 md:gap-3">
            <img
              src="images/kaplya-clean.png"
              alt=""
              className="h-[26px] sm:h-[40px] md:h-[48px] lg:h-[60px] xl:h-[70px] w-auto object-contain shrink-0"
            />
            <span className={`${logoFontClass} font-bold text-primary-600 leading-none tracking-tight text-[24px] sm:text-[38px] md:text-[44px] lg:text-[56px] xl:text-[68px]`}>
              {siteMeta.brandShort}
            </span>
          </div>
          <div className="w-full h-[1px] md:h-[2px] bg-primary-600/75 my-0.5 sm:my-1 md:my-1.5" />
          <div className={`${logoFontClass} italic font-bold text-primary-600 leading-[1.12] text-[9.5px] sm:text-[14px] md:text-[16px] lg:text-[21px] xl:text-[26px]`}>
            <div className="text-left pl-[4%]">Современные технологии</div>
            <div className="text-right pr-[2%]">производства молока</div>
          </div>
        </div>

        {/* Надпись под травой справа — видна и на мобайле, и на десктопе */}
        <span className={`block absolute bottom-[2px] sm:bottom-[4px] md:bottom-[5px] right-[2.5%] sm:right-[3%] md:right-[4%] ${logoFontClass} italic font-bold text-primary-600 leading-none text-[9px] sm:text-[13px] md:text-[14px] lg:text-[18px] xl:text-[21px] pointer-events-none`}>
          {siteMeta.sinceText}
        </span>
      </a>
    </div>
  )
}
