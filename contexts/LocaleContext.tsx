'use client'

import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { Locale } from '@/lib/i18n'

const STORAGE_KEY = 'tooly-lang'
const COOKIE_NAME = 'tooly-lang'
const COOKIE_MAX_AGE = 365 * 24 * 60 * 60 // 1 year

type Messages = Record<string, unknown>

const LocaleContext = createContext<{
  locale: Locale
  setLocale: (l: Locale) => void
  t: (key: string) => string
} | null>(null)

function getNested(obj: Messages, path: string): string | undefined {
  const parts = path.split('.')
  let cur: unknown = obj
  for (const p of parts) {
    if (cur == null || typeof cur !== 'object') return undefined
    cur = (cur as Record<string, unknown>)[p]
  }
  return typeof cur === 'string' ? cur : undefined
}

export function LocaleProvider({
  children,
  initialLocale,
  messages,
}: {
  children: React.ReactNode
  initialLocale: Locale
  messages: { zh: Messages; en: Messages }
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    try {
      localStorage.setItem(STORAGE_KEY, locale)
      document.cookie = `${COOKIE_NAME}=${locale}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`
    } catch {
      // ignore
    }
  }, [mounted, locale])

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l)
  }, [])

  const t = useCallback(
    (key: string) => {
      const msg = messages[locale]
      return getNested(msg as Messages, key) ?? key
    },
    [locale, messages]
  )

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider')
  return ctx
}
