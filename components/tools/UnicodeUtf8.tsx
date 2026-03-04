'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

function strToUtf8Hex(s: string): string {
  return Array.from(new TextEncoder().encode(s))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join(' ')
}

function utf8HexToStr(hex: string): string {
  const bytes = hex.trim().split(/\s+/).map((h) => parseInt(h, 16))
  return new TextDecoder().decode(new Uint8Array(bytes))
}

function strToUnicodeEscaped(s: string): string {
  return Array.from(s)
    .map((c) => {
      const code = c.codePointAt(0)!
      return code > 0xffff ? `\\u{${code.toString(16)}}` : '\\u' + code.toString(16).padStart(4, '0')
    })
    .join('')
}

function unicodeEscapedToStr(s: string): string {
  return s.replace(/\\u\{([0-9a-fA-F]+)\}|\\u([0-9a-fA-F]{4})/g, (_, hex1, hex2) =>
    String.fromCodePoint(parseInt(hex1 || hex2, 16))
  )
}

export function UnicodeUtf8() {
  const { t } = useLocale()
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState<'toHex' | 'fromHex' | 'toUnicode' | 'fromUnicode'>('toHex')
  const [error, setError] = useState('')

  const run = () => {
    setError('')
    try {
      if (mode === 'toHex') setOutput(strToUtf8Hex(input))
      else if (mode === 'fromHex') setOutput(utf8HexToStr(input))
      else if (mode === 'toUnicode') setOutput(strToUnicodeEscaped(input))
      else setOutput(unicodeEscapedToStr(input))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed')
      setOutput('')
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input type="radio" name="umode" checked={mode === 'toHex'} onChange={() => setMode('toHex')} />
          文本 → UTF-8 十六进制
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input type="radio" name="umode" checked={mode === 'fromHex'} onChange={() => setMode('fromHex')} />
          UTF-8 十六进制 → 文本
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input type="radio" name="umode" checked={mode === 'toUnicode'} onChange={() => setMode('toUnicode')} />
          文本 → Unicode 转义
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input type="radio" name="umode" checked={mode === 'fromUnicode'} onChange={() => setMode('fromUnicode')} />
          Unicode 转义 → 文本
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={run} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          {t('common.convert')}
        </button>
        <button type="button" onClick={() => { setInput(''); setOutput(''); setError(''); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200">
          {t('common.clear')}
        </button>
        {output && <CopyButton text={output} />}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.input')}</label>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={4} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white" />
      </div>
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      {output && (
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.result')}</label>
          <pre className="max-h-48 overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">{output}</pre>
        </div>
      )}
    </div>
  )
}
