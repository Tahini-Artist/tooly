'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

function diff(a: string, b: string): { left: string; right: string } {
  const linesA = a.split('\n')
  const linesB = b.split('\n')
  const outA: string[] = []
  const outB: string[] = []
  let i = 0
  let j = 0
  while (i < linesA.length || j < linesB.length) {
    if (i < linesA.length && j < linesB.length && linesA[i] === linesB[j]) {
      outA.push(' ' + linesA[i])
      outB.push(' ' + linesB[j])
      i++
      j++
    } else if (j < linesB.length && (i >= linesA.length || !linesA.slice(i).includes(linesB[j]))) {
      outA.push('-')
      outB.push('+' + linesB[j])
      j++
    } else if (i < linesA.length) {
      outA.push('-' + linesA[i])
      outB.push('+')
      i++
    }
  }
  return { left: outA.join('\n'), right: outB.join('\n') }
}

export function TextDiff() {
  const { t } = useLocale()
  const [left, setLeft] = useState('')
  const [right, setRight] = useState('')
  const [result, setResult] = useState<{ left: string; right: string } | null>(null)

  const run = () => {
    setResult(diff(left, right))
  }

  const clearAll = () => {
    setLeft('')
    setRight('')
    setResult(null)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={clearAll} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
          {t('common.clear')}
        </button>
        <button type="button" onClick={run} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          {t('tools.compare')}
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
            {t('tools.textA')}
          </label>
          <textarea
            value={left}
            onChange={(e) => setLeft(e.target.value)}
            rows={10}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            spellCheck={false}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
            {t('tools.textB')}
          </label>
          <textarea
            value={right}
            onChange={(e) => setRight(e.target.value)}
            rows={10}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            spellCheck={false}
          />
        </div>
      </div>
      {result && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('tools.diffLeft')}</label>
            <div className="mb-1 flex items-center gap-2">
              <CopyButton text={result.left} />
            </div>
            <pre className="max-h-96 overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {result.left.split('\n').map((line, i) => (
                <span
                  key={i}
                  className={
                    line.startsWith('-') && line !== '-'
                      ? 'bg-red-100 dark:bg-red-900/30'
                      : ''
                  }
                >
                  {line}
                  {'\n'}
                </span>
              ))}
            </pre>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('tools.diffRight')}</label>
            <div className="mb-1 flex items-center gap-2">
              <CopyButton text={result.right} />
            </div>
            <pre className="max-h-96 overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {result.right.split('\n').map((line, i) => (
                <span
                  key={i}
                  className={
                    line.startsWith('+') && line !== '+'
                      ? 'bg-green-100 dark:bg-green-900/30'
                      : ''
                  }
                >
                  {line}
                  {'\n'}
                </span>
              ))}
            </pre>
          </div>
        </div>
      )}
    </div>
  )
}
