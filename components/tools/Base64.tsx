'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

const SAMPLE_PLAIN = 'Tooly 图利'
const SAMPLE_B64 = 'VG9vbHkg5Zu95Y+L'

export function Base64() {
  const { t } = useLocale()
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [error, setError] = useState('')

  const run = () => {
    setError('')
    try {
      if (mode === 'encode') {
        setOutput(btoa(unescape(encodeURIComponent(input))))
      } else {
        setOutput(decodeURIComponent(escape(atob(input))))
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed')
      setOutput('')
    }
  }

  const loadSample = () => {
    setInput(mode === 'encode' ? SAMPLE_PLAIN : SAMPLE_B64)
    setOutput('')
    setError('')
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input
            type="radio"
            name="b64mode"
            checked={mode === 'encode'}
            onChange={() => setMode('encode')}
          />
          {t('common.encode')}
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input
            type="radio"
            name="b64mode"
            checked={mode === 'decode'}
            onChange={() => setMode('decode')}
          />
          {t('common.decode')}
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={loadSample} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
          {t('common.sample')}
        </button>
        <button type="button" onClick={() => { setInput(''); setOutput(''); setError(''); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
          {t('common.clear')}
        </button>
        <button type="button" onClick={run} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          {mode === 'encode' ? t('common.encode') : t('common.decode')}
        </button>
        {output && <CopyButton text={output} />}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.input')}</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={4}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          placeholder={mode === 'encode' ? 'text' : 'Base64 string'}
        />
      </div>
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      {output && (
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.result')}</label>
          <textarea
            readOnly
            value={output}
            rows={4}
            className="w-full rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          />
        </div>
      )}
    </div>
  )
}
