'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

const SAMPLE_JSON = '{"root":{"item":"value"}}'
const SAMPLE_XML = '<?xml version="1.0"?>\n<root><name>test</name></root>'

function jsonToXml(obj: unknown, tag = 'root'): string {
  if (obj === null || obj === undefined) return `<${tag}/>`
  if (typeof obj !== 'object') return `<${tag}>${String(obj)}</${tag}>`
  if (Array.isArray(obj)) {
    return obj.map((item, i) => jsonToXml(item, 'item')).join('')
  }
  return Object.entries(obj)
    .map(([k, v]) => jsonToXml(v, k.replace(/[^a-zA-Z0-9_-]/g, '_')))
    .join('')
}

function parseXmlToObj(str: string): Record<string, unknown> {
  const parser = new DOMParser()
  const doc = parser.parseFromString(`<root>${str}</root>`, 'text/xml')
  const root = doc.documentElement
  function walk(el: Element): unknown {
    if (el.childNodes.length === 1 && el.childNodes[0].nodeType === 3) {
      return (el.textContent || '').trim()
    }
    const obj: Record<string, unknown> = {}
    for (const child of Array.from(el.children)) {
      const key = child.tagName
      const val = walk(child)
      if (key in obj) {
        const existing = obj[key]
        obj[key] = Array.isArray(existing) ? [...existing, val] : [existing, val]
      } else {
        obj[key] = val
      }
    }
    return obj
  }
  return walk(root) as Record<string, unknown>
}

export function JsonXml() {
  const { t } = useLocale()
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState<'j2x' | 'x2j'>('j2x')
  const [error, setError] = useState('')

  const convert = () => {
    setError('')
    try {
      if (mode === 'j2x') {
        const parsed = JSON.parse(input)
        const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' + jsonToXml(parsed)
        setOutput(xml)
      } else {
        const obj = parseXmlToObj(input)
        setOutput(JSON.stringify(obj, null, 2))
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid input')
      setOutput('')
    }
  }

  const loadSample = () => {
    setInput(mode === 'j2x' ? SAMPLE_JSON : SAMPLE_XML)
    setOutput('')
    setError('')
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4">
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input
            type="radio"
            name="mode"
            checked={mode === 'j2x'}
            onChange={() => setMode('j2x')}
          />
          JSON → XML
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input
            type="radio"
            name="mode"
            checked={mode === 'x2j'}
            onChange={() => setMode('x2j')}
          />
          XML → JSON
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={loadSample} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
          {t('common.sample')}
        </button>
        <button type="button" onClick={() => { setInput(''); setOutput(''); setError(''); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
          {t('common.clear')}
        </button>
        <button type="button" onClick={convert} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          {t('common.convert')}
        </button>
        {output && <CopyButton text={output} />}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.input')}</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={8}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          placeholder={mode === 'j2x' ? '{"key": "value"}' : '<tag>content</tag>'}
          spellCheck={false}
        />
      </div>
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      {output && (
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.result')}</label>
          <pre className="max-h-96 overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
            {output}
          </pre>
        </div>
      )}
    </div>
  )
}
