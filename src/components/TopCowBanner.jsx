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

        {/* Воспроизведенный на HTML логотип с каплей, названием и слоганом (Libertinus Serif, #005BA1) */}
        <div className="absolute left-[2.5%] sm:left-[4%] md:left-[12%] lg:left-[14%] bottom-[7%] sm:bottom-[9%] md:bottom-[10%] w-[48%] sm:w-[45%] md:w-[34%] lg:w-[31%] pointer-events-none">
          <div className="flex items-center gap-1 sm:gap-2 md:gap-2.5">
            <img
              src="images/kaplya-clean.png"
              alt=""
              className="h-[22px] sm:h-[34px] md:h-[40px] lg:h-[50px] xl:h-[58px] w-auto object-contain shrink-0"
            />
            <span className={`${logoFontClass} font-bold text-primary-600 leading-none tracking-tight text-[20px] sm:text-[32px] md:text-[36px] lg:text-[46px] xl:text-[56px]`}>
              {siteMeta.brandShort}
            </span>
          </div>
          <div className="w-full h-[1px] md:h-[1.5px] bg-primary-600/75 my-0.5 sm:my-1 md:my-1.5" />
          <div className={`${logoFontClass} italic font-bold text-primary-600 leading-[1.12] text-[8.5px] sm:text-[13px] md:text-[14px] lg:text-[18px] xl:text-[22px]`}>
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
