import { useEffect } from 'react'
import { X } from 'lucide-react'

export default function DetailModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <div
        className="bg-white border border-gray-200 rounded-lg shadow-md max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-gray-200">
          <h3 id="detail-modal-title" className="text-xl font-bold text-gray-900">
            {item.detailTitle}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="p-1.5 rounded-md text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors duration-150"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          {item.detailImage && (
            <div className="bg-gray-50 rounded-md p-3 flex items-center justify-center">
              <img
                src={item.detailImage}
                alt={item.detailTitle}
                className="max-h-64 w-auto object-contain rounded"
              />
            </div>
          )}

          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{item.summary}</p>

          {item.details?.map((paragraph, idx) => (
            <p key={idx} className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="px-5 sm:px-6 py-4 bg-gray-50 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3">
          <a
            href="#contacts"
            onClick={onClose}
            className="bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium px-4 py-2 rounded-md transition-colors duration-150"
          >
            Контакты
          </a>
          <a
            href="tel:+74957456794"
            className="text-sm font-semibold text-gray-800 hover:text-primary-600 transition-colors duration-150"
          >
            тел./факс 8 (495) 745-67-94
          </a>
        </div>
      </div>
    </div>
  )
}
