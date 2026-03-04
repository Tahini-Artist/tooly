import { notFound } from 'next/navigation'
import { categories } from '@/lib/tools-data'
import type { CategoryId } from '@/lib/tools-data'

export default async function CategoryLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  const validIds = categories.map((c) => c.id)
  if (!validIds.includes(category as CategoryId)) notFound()

  return <>{children}</>
}
