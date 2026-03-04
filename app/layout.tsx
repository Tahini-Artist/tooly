import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import './globals.css'
import { LocaleProvider } from '@/contexts/LocaleContext'
import { FavoritesProvider } from '@/contexts/FavoritesContext'
import SiteHeader from '@/components/SiteHeader'
import Footer from '@/components/Footer'
import { LocaleHydrate } from '@/components/LocaleHydrate'
import { RecentPopover } from '@/components/RecentPopover'
import { ThemeProvider } from '@/components/ThemeProvider'
import zh from '@/messages/zh.json'
import en from '@/messages/en.json'
import type { Locale } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Tooly / 图利 - 在线工具箱',
  description: '综合性在线工具箱，开发与日常场景兼顾，支持中英双语。',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  const lang = cookieStore.get('tooly-lang')?.value
  const initialLocale: Locale = lang === 'en' ? 'en' : 'zh'
  const messages = { zh: zh as Record<string, unknown>, en: en as Record<string, unknown> }
  return (
    <html lang={initialLocale === 'zh' ? 'zh-CN' : 'en'} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
        <ThemeProvider>
        <LocaleProvider initialLocale={initialLocale} messages={messages}>
          <FavoritesProvider>
            <LocaleHydrate />
            <SiteHeader />
            <main className="flex-1 bg-gray-50 dark:bg-gray-900">{children}</main>
            <Footer />
            <RecentPopover />
          </FavoritesProvider>
        </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
