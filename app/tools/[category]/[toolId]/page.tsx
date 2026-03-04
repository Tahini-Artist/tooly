import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getToolById } from '@/lib/tools-data'
import { ToolRunner } from '@/components/ToolRunner'

export async function generateStaticParams() {
  const { tools } = await import('@/lib/tools-data')
  return tools.map((t) => ({ category: t.category, toolId: t.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; toolId: string }>
}): Promise<Metadata> {
  const { toolId } = await params
  const tool = getToolById(toolId)
  if (!tool) return { title: 'Tool | Tooly' }
  return {
    title: `${tool.nameEn} / ${tool.nameZh} | Tooly / 图利`,
    description: tool.descriptionEn + ' - ' + tool.descriptionZh,
  }
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ category: string; toolId: string }>
}) {
  const { toolId } = await params
  const tool = getToolById(toolId)
  if (!tool) notFound()
  return <ToolRunner toolId={toolId} /> 
}
