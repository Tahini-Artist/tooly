'use client'

import { useLocale } from '@/contexts/LocaleContext'
import { useFavorites } from '@/contexts/FavoritesContext'

export function FavoriteButton({ toolId }: { toolId: string }) {
  const { t } = useLocale()
  const { isFavorite, toggleFavorite } = useFavorites()
  const fav = isFavorite(toolId)

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(toolId)}
      className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
      title={fav ? t('tool.favorited') : t('tool.addToFavorites')}
    >
      <span className="text-lg">{fav ? '★' : '☆'}</span>
      <span>{fav ? t('tool.favorited') : t('tool.favorite')}</span>
    </button>
  )
}
