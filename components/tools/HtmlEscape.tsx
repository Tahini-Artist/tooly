'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

const ESCAPE: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ESCAPE[c] ?? c)
}

function unescapeHtml(s: string): string {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
}

const SAMPLE_ESCAPE = '<div>hello "world"</div>'
const SAMPLE_UNESCAPE = '&lt;div&gt;hello &quot;world&quot;&lt;/div&gt;'

export function HtmlEscape() {
  const { t } = useLocale()
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState<'escape' | 'unescape'>('escape')

  const run = () => {
    setOutput(mode === 'escape' ? escapeHtml(input) : unescapeHtml(input))
  }

  const loadSample = () => {
    setInput(mode === 'escape' ? SAMPLE_ESCAPE : SAMPLE_UNESCAPE)
    setOutput('')
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input
            type="radio"
            name="htmlmode"
            checked={mode === 'escape'}
            onChange={() => setMode('escape')}
          />
          {t('common.escape')}
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input
            type="radio"
            name="htmlmode"
            checked={mode === 'unescape'}
            onChange={() => setMode('unescape')}
          />
          {t('common.unescape')}
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={loadSample} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
          {t('common.sample')}
        </button>
        <button type="button" onClick={() => { setInput(''); setOutput(''); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
          {t('common.clear')}
        </button>
        <button type="button" onClick={run} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          {mode === 'escape' ? t('common.escape') : t('common.unescape')}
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
          placeholder={mode === 'escape' ? '<div>text</div>' : '&lt;div&gt;'}
        />
      </div>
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
