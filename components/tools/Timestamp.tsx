'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

export function Timestamp() {
  const { t } = useLocale()
  const [timestamp, setTimestamp] = useState('')
  const [dateStr, setDateStr] = useState('')
  const [result, setResult] = useState<{ type: 'ts' | 'date'; value: string } | null>(null)

  const tsToDate = () => {
    const num = timestamp.trim() ? parseInt(timestamp.trim(), 10) : Math.floor(Date.now() / 1000)
    if (Number.isNaN(num)) {
      setResult({ type: 'date', value: 'Invalid number' })
      return
    }
    const ms = num < 1e12 ? num * 1000 : num
    const d = new Date(ms)
    setResult({ type: 'date', value: d.toISOString() })
  }

  const dateToTs = () => {
    const str = dateStr.trim() || new Date().toISOString()
    const d = new Date(str)
    if (Number.isNaN(d.getTime())) {
      setResult({ type: 'ts', value: 'Invalid date' })
      return
    }
    setResult({ type: 'ts', value: String(Math.floor(d.getTime() / 1000)) })
  }

  const clearAll = () => {
    setTimestamp('')
    setDateStr('')
    setResult(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={clearAll} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
          {t('common.clear')}
        </button>
        {result && <CopyButton text={result.value} />}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
          时间戳 → 日期
        </label>
        <input
          type="text"
          value={timestamp}
          onChange={(e) => setTimestamp(e.target.value)}
          placeholder={String(Math.floor(Date.now() / 1000))}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
        />
        <button
          type="button"
          onClick={tsToDate}
          className="mt-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          {t('common.convert')}
        </button>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
          日期 → 时间戳
        </label>
        <input
          type="text"
          value={dateStr}
          onChange={(e) => setDateStr(e.target.value)}
          placeholder={new Date().toISOString()}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
        />
        <button
          type="button"
          onClick={dateToTs}
          className="mt-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          {t('common.convert')}
        </button>
      </div>
      {result && (
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-900">
          <span className="font-mono text-sm dark:text-gray-200">{result.value}</span>
        </div>
      )}
    </div>
  )
}
