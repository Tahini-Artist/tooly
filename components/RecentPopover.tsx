'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useLocale } from '@/contexts/LocaleContext'
import { getRecent, clearRecent } from '@/lib/recent'
import { getToolById, type ToolItem } from '@/lib/tools-data'

export function RecentPopover() {
  const { t, locale } = useLocale()
  const [open, setOpen] = useState(false)
  const [recentIds, setRecentIds] = useState<string[]>([])

  useEffect(() => {
    setRecentIds(getRecent())
  }, [open])

  const recentTools = recentIds
    .map((id) => getToolById(id))
    .filter((x): x is ToolItem => x != null)

  const handleClear = () => {
    clearRecent()
    setRecentIds([])
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gray-800 text-white shadow-lg hover:bg-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600"
        title={t('home.recent')}
        aria-label={t('home.recent')}
      >
        <span className="text-lg">🕐</span>
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/30"
            aria-hidden
            onClick={() => setOpen(false)}
          />
          <div className="fixed bottom-20 right-6 z-50 w-[min(360px,calc(100vw-2rem))] rounded-xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
            <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white">{t('home.recent')}</h3>
              <div className="flex gap-2">
                {recentTools.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-400"
                  >
                    {t('home.clearRecent')}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-400"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="max-h-64 overflow-auto p-2">
              {recentTools.length === 0 ? (
                <p className="py-4 text-center text-sm text-gray-500 dark:text-gray-400">
                  {t('home.noRecent')}
                </p>
              ) : (
                <ul className="space-y-1">
                  {recentTools.map((tool) => {
                    const name = locale === 'zh' ? tool.nameZh : tool.nameEn
                    return (
                      <li key={tool.id}>
                        <Link
                          href={`/tools/${tool.category}/${tool.id}`}
                          onClick={() => setOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                        >
                          {name}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          </div>
        </>
      )}
    </>
  )
}
