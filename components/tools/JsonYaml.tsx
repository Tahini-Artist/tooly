'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'
import * as YAML from 'yaml'

export function JsonYaml() {
  const { t } = useLocale()
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState<'j2y' | 'y2j'>('j2y')
  const [error, setError] = useState('')

  const convert = () => {
    setError('')
    try {
      if (mode === 'j2y') {
        const obj = JSON.parse(input)
        setOutput(YAML.stringify(obj))
      } else {
        const obj = YAML.parse(input)
        setOutput(JSON.stringify(obj, null, 2))
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid input')
      setOutput('')
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input type="radio" name="jymode" checked={mode === 'j2y'} onChange={() => setMode('j2y')} />
          JSON → YAML
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input type="radio" name="jymode" checked={mode === 'y2j'} onChange={() => setMode('y2j')} />
          YAML → JSON
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={convert} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          {t('common.convert')}
        </button>
        <button type="button" onClick={() => { setInput(''); setOutput(''); setError(''); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200">
          {t('common.clear')}
        </button>
        {output && <CopyButton text={output} />}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.input')}</label>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={8} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white" placeholder={mode === 'j2y' ? '{"key": "value"}' : 'key: value'} spellCheck={false} />
      </div>
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      {output && (
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.result')}</label>
          <pre className="max-h-96 overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">{output}</pre>
        </div>
      )}
    </div>
  )
}
