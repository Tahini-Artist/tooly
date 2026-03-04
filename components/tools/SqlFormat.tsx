'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

function formatSql(sql: string): string {
  return sql
    .replace(/\s+/g, ' ')
    .replace(/\s*(SELECT|FROM|WHERE|AND|OR|ORDER BY|GROUP BY|LIMIT|OFFSET|INSERT INTO|VALUES|UPDATE|SET|DELETE FROM|JOIN|LEFT JOIN|RIGHT JOIN|INNER JOIN|ON)\s*/gi, '\n$1 ')
    .trim()
}

function minifySql(sql: string): string {
  return sql.replace(/\s+/g, ' ').replace(/\s*([(),;])\s*/g, '$1').trim()
}

export function SqlFormat() {
  const { t } = useLocale()
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setOutput(formatSql(input))}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          {t('common.format')}
        </button>
        <button
          type="button"
          onClick={() => setOutput(minifySql(input))}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200"
        >
          {t('common.minify')}
        </button>
        <button type="button" onClick={() => { setInput(''); setOutput(''); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200">
          {t('common.clear')}
        </button>
        {output && <CopyButton text={output} />}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">SQL</label>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={8} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white" placeholder="SELECT * FROM users WHERE id = 1" spellCheck={false} />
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
