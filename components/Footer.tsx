'use client'

import Link from 'next/link'
import { useLocale } from '@/contexts/LocaleContext'

export default function Footer() {
  const { t } = useLocale()
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-gray-200 bg-gray-50 py-6 dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto max-w-5xl px-4 text-center text-sm text-gray-600 dark:text-gray-400">
        <Link href="/" className="hover:underline">
          {t('brandEn')} / {t('brand')}
        </Link>
        {' · '}
        {year}
        {' · '}
        <Link href="/blog" className="hover:underline">
          {t('nav.blog')}
        </Link>
      </div>
    </footer>
  )
}
