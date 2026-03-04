'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

function uuid(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

export function UuidGen() {
  const { t } = useLocale()
  const [count, setCount] = useState(1)
  const [list, setList] = useState<string[]>([])

  const generate = () => {
    const arr = Array.from({ length: Math.min(Math.max(1, count), 100) }, () => uuid())
    setList(arr)
  }

  const resultText = list.join('\n')

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2">
          <span className="text-sm text-gray-700 dark:text-gray-300">{t('tools.quantity')}</span>
          <input
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value, 10) || 1)}
            className="w-20 rounded border border-gray-300 px-2 py-1 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          />
        </label>
        <button type="button" onClick={generate} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          {t('common.generate')}
        </button>
        {list.length > 0 && (
          <>
            <CopyButton text={resultText} />
            <button type="button" onClick={() => setList([])} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
              {t('common.clear')}
            </button>
          </>
        )}
      </div>
      {list.length > 0 && (
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.result')}</label>
          <textarea
            readOnly
            value={resultText}
            rows={Math.min(list.length + 1, 12)}
            className="w-full rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          />
        </div>
      )}
    </div>
  )
}
