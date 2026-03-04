import Link from 'next/link'
import { cookies } from 'next/headers'
import { getAllPosts } from '@/lib/blog'
import { getTranslations } from '@/lib/i18n-server'
import type { Locale } from '@/lib/i18n'

export const metadata = {
  title: 'Blog | Tooly / 图利',
  description: 'Tooly 图利 博客 - 工具使用与开发小技巧',
}

export default async function BlogListPage() {
  const cookieStore = await cookies()
  const lang = cookieStore.get('tooly-lang')?.value
  const locale: Locale = lang === 'en' ? 'en' : 'zh'
  const t = getTranslations(locale)
  const posts = getAllPosts(locale)

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
        {t('blog.title')}
      </h1>
      <p className="mb-8 text-gray-500 dark:text-gray-400">
        {t('blog.subtitle')}
      </p>
      {posts.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">{t('blog.noPosts')}</p>
      ) : (
        <ul className="space-y-6">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-gray-200 pb-6 dark:border-gray-700">
              <Link
                href={`/blog/${post.slug}`}
                className="block font-medium text-gray-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
              >
                {post.title}
              </Link>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {post.date}
                {post.description && <> · {post.description}</>}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
