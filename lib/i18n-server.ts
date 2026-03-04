import type { Locale } from './i18n'
import zh from '@/messages/zh.json'
import en from '@/messages/en.json'

const messages: Record<Locale, Record<string, unknown>> = {
  zh: zh as Record<string, unknown>,
  en: en as Record<string, unknown>,
}

function getNested(obj: Record<string, unknown>, path: string): string | undefined {
  const parts = path.split('.')
  let cur: unknown = obj
  for (const p of parts) {
    if (cur == null || typeof cur !== 'object') return undefined
    cur = (cur as Record<string, unknown>)[p]
  }
  return typeof cur === 'string' ? cur : undefined
}

export function getTranslations(locale: Locale) {
  const msg = messages[locale] ?? messages.zh
  return (key: string): string => getNested(msg, key) ?? key
}
