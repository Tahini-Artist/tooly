'use client'

import Link from 'next/link'
import { useLocale } from '@/contexts/LocaleContext'
import { locales, localeNames, type Locale } from '@/lib/i18n'

export default function Navbar() {
  const { locale, setLocale, t } = useLocale()

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur dark:border-gray-800 dark:bg-gray-950/95">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-semibold text-gray-900 dark:text-white">
          {t('brand')} <span className="text-gray-500 dark:text-gray-400">/ {t('brandEn')}</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            {t('nav.tools')}
          </Link>
          <Link
            href="/blog"
            className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            {t('nav.blog')}
          </Link>
          <div className="flex gap-1 rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-gray-700 dark:bg-gray-800">
            {locales.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setLocale(loc as Locale)}
                className={`rounded-md px-2 py-1 text-sm ${
                  locale === loc
                    ? 'bg-white font-medium text-gray-900 shadow dark:bg-gray-700 dark:text-white'
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                {localeNames[loc as Locale]}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  )
}
