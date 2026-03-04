'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLocale } from '@/contexts/LocaleContext'
import { getToolsByCategory, type CategoryId } from '@/lib/tools-data'

export function ToolSidebar({ category }: { category: CategoryId }) {
  const pathname = usePathname()
  const { locale } = useLocale()
  const items = getToolsByCategory(category)

  return (
    <aside className="w-56 shrink-0 border-r border-gray-200 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-900/50">
      <div className="sticky top-[7rem] max-h-[calc(100vh-7rem)] overflow-auto py-4">
        <ul className="space-y-0.5 px-2">
          {items.map((tool) => {
            const href = `/tools/${category}/${tool.id}`
            const isActive = pathname === href
            const name = locale === 'zh' ? tool.nameZh : tool.nameEn
            return (
              <li key={tool.id}>
                <Link
                  href={href}
                  className={`block rounded-lg px-3 py-2 text-sm ${
                    isActive
                      ? 'bg-blue-50 font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                      : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                  }`}
                >
                  {name}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </aside>
  )
}
