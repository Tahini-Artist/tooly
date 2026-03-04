'use client'

import Link from 'next/link'
import { useLocale } from '@/contexts/LocaleContext'
import { useFavorites } from '@/contexts/FavoritesContext'
import type { ToolItem } from '@/lib/tools-data'

export default function ToolCard({
  tool,
  showFavorite = true,
}: {
  tool: ToolItem
  showFavorite?: boolean
}) {
  const { t, locale } = useLocale()
  const { isFavorite, toggleFavorite } = useFavorites()
  const fav = isFavorite(tool.id)
  const name = locale === 'zh' ? tool.nameZh : tool.nameEn
  const desc = locale === 'zh' ? tool.descriptionZh : tool.descriptionEn

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!showFavorite) return
    toggleFavorite(tool.id)
  }

  return (
    <Link
      href={`/tools/${tool.category}/${tool.id}`}
      className="group flex items-start justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-gray-300 hover:shadow dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600"
    >
      <div className="min-w-0 flex-1">
        <h3 className="font-medium text-gray-900 dark:text-white">{name}</h3>
        <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{desc}</p>
      </div>
      {showFavorite && (
        <button
          type="button"
          onClick={handleFavorite}
          className="shrink-0 rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-amber-500 dark:hover:bg-gray-700 dark:hover:text-amber-400"
          title={fav ? t('tool.favorited') : t('tool.addToFavorites')}
          aria-label={fav ? t('tool.favorited') : t('tool.favorite')}
        >
          <span className="text-lg">{fav ? '★' : '☆'}</span>
        </button>
      )}
    </Link>
  )
}
