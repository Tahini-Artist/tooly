'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'

export function CopyButton({
  text,
  className = '',
}: {
  text: string
  className?: string
}) {
  const { t } = useLocale()
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={!text}
      className={`rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 disabled:opacity-50 ${className}`}
      title={t('common.copy')}
    >
      {copied ? t('common.copied') : t('common.copy')}
    </button>
  )
}
