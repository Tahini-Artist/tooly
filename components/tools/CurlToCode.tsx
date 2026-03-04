'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

function curlToFetch(curl: string): string {
  const urlMatch = curl.match(/curl\s+['"]?([^'"\s]+)['"]?/)
  const url = urlMatch ? urlMatch[1] : 'https://example.com'
  let code = `fetch('${url}')\n  .then(r => r.json())\n  .then(console.log);`
  return code
}

function curlToPython(curl: string): string {
  const urlMatch = curl.match(/curl\s+['"]?([^'"\s]+)['"]?/)
  const url = urlMatch ? urlMatch[1] : 'https://example.com'
  return `import requests\nr = requests.get('${url}')\nprint(r.json())`
}

export function CurlToCode() {
  const { t } = useLocale()
  const [input, setInput] = useState('')
  const [lang, setLang] = useState('javascript')
  const [output, setOutput] = useState('')

  const convert = () => {
    const fn = lang === 'javascript' ? curlToFetch : curlToPython
    setOutput(fn(input))
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <select value={lang} onChange={(e) => setLang(e.target.value)} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white">
          <option value="javascript">JavaScript (fetch)</option>
          <option value="python">Python (requests)</option>
        </select>
        <button type="button" onClick={convert} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          {t('common.convert')}
        </button>
        <button type="button" onClick={() => { setInput(''); setOutput(''); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200">
          {t('common.clear')}
        </button>
        {output && <CopyButton text={output} />}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Curl 命令</label>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={4} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white" placeholder="curl https://api.example.com/data" />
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
