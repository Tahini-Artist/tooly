import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cookies } from 'next/headers'
import ReactMarkdown from 'react-markdown'
import { getPostBySlug, getPostSlugs } from '@/lib/blog'
import { getTranslations } from '@/lib/i18n-server'
import type { Locale } from '@/lib/i18n'

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const cookieStore = await cookies()
  const lang = cookieStore.get('tooly-lang')?.value
  const locale: Locale = lang === 'en' ? 'en' : 'zh'
  const post = getPostBySlug(slug, locale)
  if (!post) return { title: 'Not Found' }
  return {
    title: `${post.title} | Tooly / 图利 Blog`,
    description: post.description ?? post.title,
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const cookieStore = await cookies()
  const lang = cookieStore.get('tooly-lang')?.value
  const locale: Locale = lang === 'en' ? 'en' : 'zh'
  const t = getTranslations(locale)
  const post = getPostBySlug(slug, locale)
  if (!post) notFound()

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      <nav className="mb-6 text-sm text-gray-500 dark:text-gray-400">
        <Link href="/" className="hover:underline">
          {t('blog.home')}
        </Link>
        <span className="mx-2">/</span>
        <Link href="/blog" className="hover:underline">
          {t('blog.title')}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900 dark:text-white">{post.title}</span>
      </nav>
      <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">
        {post.title}
      </h1>
      <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">{post.date}</p>
      <div className="prose prose-gray dark:prose-invert max-w-none">
        <ReactMarkdown
          components={{
            a: ({ href, children, ...props }) =>
              href?.startsWith('/') ? (
                <Link href={href} {...props}>
                  {children}
                </Link>
              ) : (
                <a href={href} {...props}>
                  {children}
                </a>
              ),
          }}
        >
          {post.content}
        </ReactMarkdown>
      </div>
    </article>
  )
}
