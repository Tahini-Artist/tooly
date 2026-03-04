'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

function toPascal(s: string): string {
  return s.replace(/(?:^|_)([a-z])/gi, (_, c) => c.toUpperCase()).replace(/[^a-zA-Z0-9]/g, '')
}

function jsonToEntity(obj: unknown, lang: string, rootName: string): string {
  if (obj === null || typeof obj !== 'object') return ''
  const keys = Object.keys(obj as Record<string, unknown>)
  if (keys.length === 0) return ''
  const lines: string[] = []
  const name = rootName || 'Root'
  if (lang === 'java') {
    lines.push(`public class ${name} {`)
    for (const k of keys) {
      const v = (obj as Record<string, unknown>)[k]
      const type = typeof v === 'number' ? (Number.isInteger(v) ? 'int' : 'double') : typeof v === 'boolean' ? 'boolean' : 'String'
      lines.push(`  private ${type} ${k};`)
    }
    lines.push('}')
  } else if (lang === 'csharp') {
    lines.push(`public class ${name}`)
    lines.push('{')
    for (const k of keys) {
      const v = (obj as Record<string, unknown>)[k]
      const type = typeof v === 'number' ? (Number.isInteger(v) ? 'int' : 'double') : typeof v === 'boolean' ? 'bool' : 'string'
      lines.push(`    public ${type} ${toPascal(k)} { get; set; }`)
    }
    lines.push('}')
  } else if (lang === 'typescript') {
    lines.push(`interface ${name} {`)
    for (const k of keys) {
      const v = (obj as Record<string, unknown>)[k]
      const t = typeof v === 'number' ? 'number' : typeof v === 'boolean' ? 'boolean' : 'string'
      lines.push(`  ${k}: ${t};`)
    }
    lines.push('}')
  } else if (lang === 'go') {
    lines.push(`type ${name} struct {`)
    for (const k of keys) {
      const v = (obj as Record<string, unknown>)[k]
      const goType = typeof v === 'number' ? (Number.isInteger(v) ? 'int' : 'float64') : typeof v === 'boolean' ? 'bool' : 'string'
      lines.push(`\t${toPascal(k)} ${goType} \`json:"${k}"\``)
    }
    lines.push('}')
  }
  return lines.join('\n')
}

const LANGS = [
  { id: 'java', name: 'Java' },
  { id: 'csharp', name: 'C#' },
  { id: 'typescript', name: 'TypeScript' },
  { id: 'go', name: 'Go' },
]

export function JsonEntity() {
  const { t } = useLocale()
  const [input, setInput] = useState('')
  const [lang, setLang] = useState('typescript')
  const [rootName, setRootName] = useState('Entity')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')

  const convert = () => {
    setError('')
    try {
      const obj = JSON.parse(input)
      setOutput(jsonToEntity(obj, lang, rootName))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid JSON')
      setOutput('')
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <select value={lang} onChange={(e) => setLang(e.target.value)} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white">
          {LANGS.map((l) => (
            <option key={l.id} value={l.id}>{l.name}</option>
          ))}
        </select>
        <input value={rootName} onChange={(e) => setRootName(e.target.value)} placeholder="类名" className="w-32 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white" />
        <button type="button" onClick={convert} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          {t('common.convert')}
        </button>
        <button type="button" onClick={() => { setInput(''); setOutput(''); setError(''); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200">
          {t('common.clear')}
        </button>
        {output && <CopyButton text={output} />}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">JSON</label>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={8} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white" placeholder='{"name": "x", "age": 1}' spellCheck={false} />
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
