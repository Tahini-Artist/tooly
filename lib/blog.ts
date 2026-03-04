import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { Locale } from './i18n'

const BLOG_DIR = path.join(process.cwd(), 'content/blog')

export interface BlogPostMeta {
  slug: string
  title: string
  titleZh?: string
  date: string
  description?: string
  descriptionZh?: string
}

export interface BlogPost extends BlogPostMeta {
  content: string
}

/** 从文件名得到逻辑 slug（welcome.zh.mdx / welcome.en.mdx / welcome.mdx -> welcome） */
function toBaseSlug(filename: string): string {
  const base = filename.replace(/\.(mdx|md)$/, '')
  return base.replace(/\.(zh|en)$/, '')
}

function getSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return []
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.mdx') || f.endsWith('.md'))
  const slugs = new Set<string>()
  for (const f of files) slugs.add(toBaseSlug(f))
  return Array.from(slugs)
}

export function getPostSlugs(): string[] {
  return getSlugs()
}

/** 按 locale 优先查找文件：slug.zh.mdx -> slug.mdx；slug.en.mdx -> slug.mdx */
function findPostPath(slug: string, locale?: Locale): string | null {
  const candidates: string[] = []
  if (locale) {
    candidates.push(path.join(BLOG_DIR, `${slug}.${locale}.mdx`))
    candidates.push(path.join(BLOG_DIR, `${slug}.${locale}.md`))
  }
  candidates.push(path.join(BLOG_DIR, `${slug}.mdx`))
  candidates.push(path.join(BLOG_DIR, `${slug}.md`))
  for (const p of candidates) {
    if (fs.existsSync(p)) return p
  }
  return null
}

function pickTitle(meta: BlogPostMeta, locale: Locale): string {
  if (locale === 'zh' && meta.titleZh) return meta.titleZh
  return meta.title ?? meta.slug
}

function pickDescription(meta: BlogPostMeta, locale: Locale): string | undefined {
  if (locale === 'zh' && meta.descriptionZh) return meta.descriptionZh
  return meta.description
}

export function getPostBySlug(slug: string, locale?: Locale): BlogPost | null {
  const filePath = findPostPath(slug, locale)
  if (!filePath) return null
  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)
  const meta: BlogPostMeta = {
    slug,
    title: data.title ?? slug,
    titleZh: data.titleZh,
    date: data.date ?? '',
    description: data.description,
    descriptionZh: data.descriptionZh,
  }
  const lang: Locale = locale ?? 'zh'
  return {
    ...meta,
    title: pickTitle(meta, lang),
    description: pickDescription(meta, lang),
    content,
  }
}

export function getAllPosts(locale?: Locale): BlogPostMeta[] {
  const lang: Locale = locale ?? 'zh'
  return getSlugs()
    .map((slug) => {
      const post = getPostBySlug(slug, lang)
      if (!post) return null
      const { content: _, ...meta } = post
      return meta
    })
    .filter((x): x is BlogPostMeta => x != null)
    .sort((a, b) => (b.date > a.date ? 1 : -1))
}
