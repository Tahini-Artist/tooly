'use client'

import { useEffect } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { defaultLocale, type Locale } from '@/lib/i18n'

const STORAGE_KEY = 'tooly-lang'

export function LocaleHydrate() {
  const { setLocale } = useLocale()

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Locale | null
      if (stored === 'zh' || stored === 'en') setLocale(stored)
    } catch {
      // ignore
    }
  }, [setLocale])

  return null
}
