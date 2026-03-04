'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

export function RegexTest() {
  const { t } = useLocale()
  const [pattern, setPattern] = useState('')
  const [flags, setFlags] = useState('g')
  const [input, setInput] = useState('')
  const [replaceWith, setReplaceWith] = useState('')
  const [error, setError] = useState('')
  const [matches, setMatches] = useState<string[]>([])
  const [replaced, setReplaced] = useState('')

  const test = () => {
    setError('')
    setMatches([])
    setReplaced('')
    if (!pattern) return
    try {
      const re = new RegExp(pattern, flags)
      const m = input.match(re)
      setMatches(m ? [...m] : [])
      if (replaceWith !== undefined) setReplaced(input.replace(re, replaceWith))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid regex')
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={test} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          {t('tools.compare')}
        </button>
        <button type="button" onClick={() => { setPattern(''); setInput(''); setReplaceWith(''); setError(''); setMatches([]); setReplaced(''); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200">
          {t('common.clear')}
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">正则</label>
          <div className="flex gap-2">
            <input value={pattern} onChange={(e) => setPattern(e.target.value)} className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white" placeholder="\d+" />
            <input value={flags} onChange={(e) => setFlags(e.target.value)} className="w-16 rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white" placeholder="g" />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.input')}</label>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={4} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white" />
        </div>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">替换为</label>
        <input value={replaceWith} onChange={(e) => setReplaceWith(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white" placeholder="可选" />
      </div>
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      {(matches.length > 0 || replaced) && (
        <div className="space-y-2">
          {matches.length > 0 && (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">匹配</label>
              <pre className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">{JSON.stringify(matches, null, 2)}</pre>
            </div>
          )}
          {replaced && (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">替换结果</label>
              <div className="flex items-center gap-2">
                <pre className="flex-1 overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">{replaced}</pre>
                <CopyButton text={replaced} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
