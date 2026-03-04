'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

const LOWER = 'abcdefghijklmnopqrstuvwxyz'
const UPPER = LOWER.toUpperCase()
const DIGITS = '0123456789'
const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?'

export function RandomString() {
  const { t } = useLocale()
  const [len, setLen] = useState(16)
  const [useUpper, setUseUpper] = useState(true)
  const [useDigits, setUseDigits] = useState(true)
  const [useSymbols, setUseSymbols] = useState(false)
  const [result, setResult] = useState('')

  const generate = () => {
    let pool = LOWER
    if (useUpper) pool += UPPER
    if (useDigits) pool += DIGITS
    if (useSymbols) pool += SYMBOLS
    const arr = new Uint32Array(len)
    crypto.getRandomValues(arr)
    setResult(Array.from(arr, (i) => pool[i % pool.length]).join(''))
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2">
          <span className="text-sm text-gray-700 dark:text-gray-300">{t('tools.length')}</span>
          <input type="number" min={1} max={256} value={len} onChange={(e) => setLen(parseInt(e.target.value, 10) || 16)} className="w-20 rounded border border-gray-300 px-2 py-1 dark:border-gray-600 dark:bg-gray-800 dark:text-white" />
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input type="checkbox" checked={useUpper} onChange={(e) => setUseUpper(e.target.checked)} />
          {t('tools.uppercase')}
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input type="checkbox" checked={useDigits} onChange={(e) => setUseDigits(e.target.checked)} />
          {t('tools.digits')}
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input type="checkbox" checked={useSymbols} onChange={(e) => setUseSymbols(e.target.checked)} />
          {t('tools.symbols')}
        </label>
        <button type="button" onClick={generate} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          {t('common.generate')}
        </button>
        {result && <CopyButton text={result} />}
      </div>
      {result && (
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.result')}</label>
          <pre className="rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">{result}</pre>
        </div>
      )}
    </div>
  )
}
