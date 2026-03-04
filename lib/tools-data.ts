import toolsGenerated from './tools-data.generated.json'

export type CategoryId = 'developer' | 'encode' | 'data' | 'network' | 'reference' | 'others'

export interface ToolItem {
  id: string
  nameZh: string
  nameEn: string
  category: CategoryId
  descriptionZh: string
  descriptionEn: string
}

export const categories: { id: CategoryId; order: number }[] = [
  { id: 'developer', order: 1 },
  { id: 'encode', order: 2 },
  { id: 'data', order: 3 },
  { id: 'network', order: 4 },
  { id: 'reference', order: 5 },
  { id: 'others', order: 6 },
]

export const tools: ToolItem[] = toolsGenerated as ToolItem[]

export function getToolsByCategory(category: CategoryId): ToolItem[] {
  return tools.filter((t) => t.category === category)
}

export function getToolById(id: string): ToolItem | undefined {
  return tools.find((t) => t.id === id)
}

export function getCategoryIdOrder(id: CategoryId): number {
  return categories.find((c) => c.id === id)?.order ?? 99
}
