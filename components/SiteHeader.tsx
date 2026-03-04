'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLocale } from '@/contexts/LocaleContext'
import { locales, localeNames, type Locale } from '@/lib/i18n'
import { categories, getToolsByCategory, type CategoryId } from '@/lib/tools-data'
import { CategoryLabels } from '@/components/CategoryLabels'
import { ThemeToggle } from '@/components/ThemeToggle'

function ToolboxIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  )
}

export default function SiteHeader() {
  const { locale, setLocale, t } = useLocale()
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
      <div className="flex h-14 items-center justify-between gap-6 px-4">
        {/* 左侧：图标 + 站点名 */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-gray-900 dark:text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800">
            <ToolboxIcon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          </span>
          <span className="text-lg font-semibold">
            {t('brand')} <span className="text-gray-500 dark:text-gray-400">/ {t('brandEn')}</span>
          </span>
        </Link>

        {/* 右侧：一排大目录（悬停弹出子功能） */}
        <nav className="flex flex-1 items-center justify-end gap-1">
          <Link
            href="/"
            className={`rounded-lg px-3 py-2 text-sm font-medium ${
              pathname === '/'
                ? 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white'
            }`}
          >
            {locale === 'zh' ? '首页' : 'Home'}
          </Link>

          {categories.map(({ id }) => (
            <CategoryDropdown
              key={id}
              categoryId={id}
              isActive={pathname.startsWith(`/tools/${id}`)}
            />
          ))}

          <Link
            href="/blog"
            className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
          >
            {t('nav.blog')}
          </Link>

          <ThemeToggle />

          <div className="flex gap-1 rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-gray-700 dark:bg-gray-800">
            {locales.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setLocale(loc as Locale)}
                className={`rounded-md px-2 py-1.5 text-sm ${
                  locale === loc
                    ? 'bg-white font-medium text-gray-900 shadow dark:bg-gray-700 dark:text-white'
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                {localeNames[loc as Locale]}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  )
}

function CategoryDropdown({
  categoryId,
  isActive,
}: {
  categoryId: CategoryId
  isActive: boolean
}) {
  const { locale } = useLocale()
  const tools = getToolsByCategory(categoryId)

  return (
    <div className="relative group">
      <button
        type="button"
        className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium ${
          isActive
            ? 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white'
        }`}
        aria-haspopup="true"
        aria-expanded="false"
      >
        <CategoryLabels id={categoryId} />
        <svg className="h-4 w-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className="invisible absolute left-0 top-full z-50 min-w-[12rem] pt-1 opacity-0 transition-[visibility,opacity] duration-150 group-hover:visible group-hover:opacity-100">
        <div className="rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-800">
          {tools.map((tool) => {
            const name = locale === 'zh' ? tool.nameZh : tool.nameEn
            return (
              <Link
                key={tool.id}
                href={`/tools/${categoryId}/${tool.id}`}
                className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                {name}
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
