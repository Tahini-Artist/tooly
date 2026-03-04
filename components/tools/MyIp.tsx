'use client'

import { useState, useEffect } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

export function MyIp() {
  const { t } = useLocale()
  const [ip, setIp] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : ''

  useEffect(() => {
    let cancelled = false
    fetch('https://api.ipify.org?format=json')
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setIp(data.ip)
      })
      .catch(() => {
        if (!cancelled) setError('无法获取 IP')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => { cancelled = true }
  }, [])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {ip && <CopyButton text={ip} />}
      </div>
      {loading && <p className="text-sm text-gray-500">加载中…</p>}
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      {ip && (
        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">IP</label>
            <p className="rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">{ip}</p>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">User-Agent</label>
            <div className="flex items-start gap-2">
              <pre className="flex-1 overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">{ua}</pre>
              <CopyButton text={ua} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
