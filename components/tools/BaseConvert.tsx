'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

const BASES = [2, 8, 10, 16] as const

function convert(value: string, from: number, to: number): string {
  const n = parseInt(value.trim(), from)
  if (Number.isNaN(n)) return ''
  if (to === 10) return String(n)
  return n.toString(to).toUpperCase()
}

export function BaseConvert() {
  const { t } = useLocale()
  const [input, setInput] = useState('')
  const [fromBase, setFromBase] = useState(10)
  const [results, setResults] = useState<Record<number, string>>({})

  const run = () => {
    const out: Record<number, string> = {}
    for (const to of BASES) {
      if (to !== fromBase) out[to] = convert(input, fromBase, to)
    }
    setResults(out)
  }

  const resultText = Object.entries(results)
    .map(([b, v]) => `${b} 进制: ${v}`)
    .join('\n')

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-gray-700 dark:text-gray-300">从</span>
        <select value={fromBase} onChange={(e) => setFromBase(Number(e.target.value))} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white">
          {BASES.map((b) => (
            <option key={b} value={b}>{b} 进制</option>
          ))}
        </select>
        <button type="button" onClick={run} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          {t('common.convert')}
        </button>
        <button type="button" onClick={() => { setInput(''); setResults({}); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200">
          {t('common.clear')}
        </button>
        {resultText && <CopyButton text={resultText} />}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.input')}</label>
        <input value={input} onChange={(e) => setInput(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono dark:border-gray-600 dark:bg-gray-800 dark:text-white" placeholder={fromBase === 10 ? '12345' : fromBase === 16 ? 'FF' : '0'} />
      </div>
      {Object.keys(results).length > 0 && (
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.result')}</label>
          <ul className="space-y-1 rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-900">
            {BASES.filter((b) => b !== fromBase).map((b) => (
              <li key={b} className="flex justify-between font-mono text-sm">
                <span>{b} 进制</span>
                <span>{results[b]}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
