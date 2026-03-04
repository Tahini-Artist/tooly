import { ToolPageWrapper } from '@/components/ToolPageWrapper'

export default function ToolLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ category: string; toolId: string }>
}) {
  return <ToolPageWrapper params={params}>{children}</ToolPageWrapper>
}
