'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

export function TextToJson() {
  const { t } = useLocale()
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [trim, setTrim] = useState(true)
  const [filterEmpty, setFilterEmpty] = useState(true)

  const convert = () => {
    let lines = input.split(/\r?\n/)
    if (trim) lines = lines.map((s) => s.trim())
    if (filterEmpty) lines = lines.filter(Boolean)
    setOutput(JSON.stringify(lines, null, 2))
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input type="checkbox" checked={trim} onChange={(e) => setTrim(e.target.checked)} />
          去首尾空格
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input type="checkbox" checked={filterEmpty} onChange={(e) => setFilterEmpty(e.target.checked)} />
          过滤空行
        </label>
        <button type="button" onClick={convert} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          {t('common.convert')}
        </button>
        <button type="button" onClick={() => { setInput(''); setOutput(''); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200">
          {t('common.clear')}
        </button>
        {output && <CopyButton text={output} />}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.input')}</label>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={8} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white" placeholder="每行一项" />
      </div>
      {output && (
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.result')}</label>
          <pre className="max-h-96 overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">{output}</pre>
        </div>
      )}
    </div>
  )
}
