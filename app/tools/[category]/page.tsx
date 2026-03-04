import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getToolsByCategory, categories } from '@/lib/tools-data'
import ToolCard from '@/components/ToolCard'
import { CategoryLabels } from '@/components/CategoryLabels'
import { CategoryPageHint } from '@/components/CategoryPageHint'

const CATEGORY_TITLES: Record<string, string> = {
  developer: 'Developer Tools / 开发工具',
  encode: 'Encode & Crypto / 编码与加密',
  data: 'Data & Format / 数据与格式',
  network: 'Network / 网络与请求',
  reference: 'Reference / 文档与对照表',
  others: 'Others / 其他',
}

export async function generateStaticParams() {
  return categories.map((c) => ({ category: c.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>
}): Promise<Metadata> {
  const { category } = await params
  const title = CATEGORY_TITLES[category] ?? category
  return { title: `${title} | Tooly / 图利` }
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  const validIds = categories.map((c) => c.id)
  if (!validIds.includes(category as typeof validIds[number])) notFound()

  const items = getToolsByCategory(category as typeof validIds[number])
  return (
    <div className="px-6 py-6">
      <h1 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
        <CategoryLabels id={category as typeof validIds[number]} />
      </h1>
      <CategoryPageHint />
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  )
}
