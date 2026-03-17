import { Link } from '@inertiajs/react'
import type { LinkObject } from '@/types/data'
import { useTranslation } from '@/hooks/use-translate'

interface PaginationProps {
  links: LinkObject[]
}

export default function Pagination({ links }: PaginationProps) {
  if (!links || links.length === 0) return null

  const { t } = useTranslation()

  const translateLabel = (label: string) => {
    if (label.includes('Previous')) return t('app.previous')
    if (label.includes('Next')) return t('app.next')
    return label
  }

  return (
    <nav className="flex justify-center gap-1 mt-4">
      {links.map((link, index) => {
        const label = translateLabel(link.label)

        if (!link.url) {
          return (
            <span
              key={index}
              className="px-3 py-1 text-gray-400 rounded cursor-not-allowed"
            >
              {label}
            </span>
          )
        }

        return (
          <Link
            key={index}
            href={link.url}
            className={`px-3 py-1 rounded ${
              link.active
                ? 'border'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}