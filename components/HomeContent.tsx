'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { useLocale } from '@/contexts/LocaleContext'
import { useFavorites } from '@/contexts/FavoritesContext'
import ToolCard from '@/components/ToolCard'
import { categories, tools, getToolById, type ToolItem } from '@/lib/tools-data'
import { useState } from 'react'

export function HomeContent() {
  const { t, locale } = useLocale()
  const { favoriteIds } = useFavorites()
  const [search, setSearch] = useState('')

  const favoriteTools = useMemo(
    () => favoriteIds.map((id) => getToolById(id)).filter((x): x is ToolItem => x != null),
    [favoriteIds]
  )

  const filteredTools = useMemo(() => {
    if (!search.trim()) return tools
    const q = search.toLowerCase().trim()
    return tools.filter(
      (tool) =>
        tool.nameZh.toLowerCase().includes(q) ||
        tool.nameEn.toLowerCase().includes(q) ||
        tool.descriptionZh.toLowerCase().includes(q) ||
        tool.descriptionEn.toLowerCase().includes(q)
    )
  }, [search])

  const categoryLabels: Record<string, string> = {
    developer: t('category.developer'),
    encode: t('category.encode'),
    data: t('category.data'),
    network: t('category.network'),
    reference: t('category.reference'),
    others: t('category.others'),
  }

  const randomTool = useMemo(() => tools[Math.floor(Math.random() * tools.length)], [])

  return (
    <>
      {/* Hero: 网站介绍 + 立即开始 + 查看全部功能 */}
      <section className="mx-auto max-w-3xl px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
          {t('home.title')}
        </h1>
        <p className="mt-3 text-gray-600 dark:text-gray-400">{t('home.subtitle')}</p>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-500">{t('home.intro')}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={`/tools/${randomTool.category}/${randomTool.id}`}
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
          >
            {t('home.getStarted')}
          </Link>
          <a
            href="#all-tools"
            className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
          >
            {t('home.viewAllTools')}
          </a>
        </div>
      </section>

      {/* 查看全部功能：按模块展示 */}
      <section id="all-tools" className="mx-auto max-w-5xl px-4 pb-12 pt-4">
        <div className="mb-6">
          <input
            type="search"
            placeholder={t('home.searchPlaceholder')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
            aria-label={t('home.searchPlaceholder')}
          />
        </div>

        <div className="mb-8">
          <h2 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
            {t('home.myFavorites')}
          </h2>
          {favoriteTools.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {favoriteTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          ) : (
            <p className="rounded-lg border border-dashed border-gray-300 bg-gray-50 py-6 text-center text-sm text-gray-500 dark:border-gray-600 dark:bg-gray-800/50 dark:text-gray-400">
              {t('home.noFavorites')}
            </p>
          )}
        </div>

        {!search.trim() && (
          <div className="mb-8">
            <h2 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
              {t('home.recommended')}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {tools.slice(0, 6).map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
            {search.trim() ? t('home.searchResults') : t('home.allCategories')}
          </h2>
          {search.trim() ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          ) : (
            <div className="space-y-8">
              {categories.map(({ id }) => {
                const categoryTools = tools.filter((tool) => tool.category === id)
                if (categoryTools.length === 0) return null
                return (
                  <div key={id}>
                    <h3 className="mb-2 text-base font-medium text-gray-700 dark:text-gray-300">
                      {categoryLabels[id]}
                    </h3>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {categoryTools.map((tool) => (
                        <ToolCard key={tool.id} tool={tool} />
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
