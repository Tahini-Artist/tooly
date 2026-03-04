'use client'

import { useLocale } from '@/contexts/LocaleContext'

export function CategoryPageHint() {
  const { t } = useLocale()
  return (
    <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
      {t('categoryPage.hint')}
    </p>
  )
}
