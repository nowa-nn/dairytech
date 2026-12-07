import { siteMeta } from '../data/siteContent'

export default function TopCowBanner() {
  return (
    <div
      aria-label={`${siteMeta.companyName} — ${siteMeta.tagline}`}
      className="sticky top-[72px] z-0 w-full bg-white border-b border-gray-200 select-none"
    >
      <a href="#top" className="block w-full">
        {/* Мобильная версия */}
        <img
          src="images/head.jpg"
          alt={`${siteMeta.companyName} — ${siteMeta.tagline}`}
          className="block md:hidden w-full h-auto"
        />
        {/* Десктопная версия */}
        <img
          src="images/head-resized.png"
          alt={`${siteMeta.companyName} — ${siteMeta.tagline}`}
          className="hidden md:block w-full h-auto"
        />
      </a>
    </div>
  )
}
