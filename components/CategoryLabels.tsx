'use client'

import { useLocale } from '@/contexts/LocaleContext'
import type { CategoryId } from '@/lib/tools-data'

export function CategoryLabels({ id }: { id: CategoryId }) {
  const { t } = useLocale()
  const key = `category.${id}` as const
  return <>{t(key)}</>
}
