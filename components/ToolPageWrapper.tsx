'use client'

import { useEffect, useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { getToolById, type CategoryId } from '@/lib/tools-data'
import { addRecent } from '@/lib/recent'
import { FavoriteButton } from '@/components/FavoriteButton'

export function ToolPageWrapper({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ category: string; toolId: string }>
}) {
  const { locale } = useLocale()
  const [resolved, setResolved] = useState<{ category: string; toolId: string } | null>(null)

  useEffect(() => {
    params.then(setResolved)
  }, [params])

  useEffect(() => {
    if (resolved?.toolId) addRecent(resolved.toolId)
  }, [resolved?.toolId])

  if (!resolved) return <div className="px-6 py-6">{children}</div>

  const tool = getToolById(resolved.toolId)
  const category = resolved.category as CategoryId
  const name = tool ? (locale === 'zh' ? tool.nameZh : tool.nameEn) : resolved.toolId

  return (
    <div className="px-6 py-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">{name}</h1>
        {tool && <FavoriteButton toolId={tool.id} />}
      </div>
      {children}
    </div>
  )
}
