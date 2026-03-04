'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

const CRON_PRESETS: { label: string; expr: string }[] = [
  { label: '每分钟', expr: '* * * * *' },
  { label: '每小时', expr: '0 * * * *' },
  { label: '每天 0 点', expr: '0 0 * * *' },
  { label: '每周一 0 点', expr: '0 0 * * 1' },
  { label: '每月 1 号 0 点', expr: '0 0 1 * *' },
]

function validateCron(s: string): string {
  const parts = s.trim().split(/\s+/)
  if (parts.length !== 5) return 'Cron 需 5 段：分 时 日 月 周'
  const [min, hour, day, month, week] = parts
  const num = (str: string, max: number) => str === '*' || (parseInt(str, 10) >= 0 && parseInt(str, 10) <= max)
  if (!num(min, 59) || !num(hour, 23) || !num(day, 31) || !num(month, 12) || !num(week, 6)) return '某段取值超出范围'
  return ''
}

export function CronGen() {
  const { t } = useLocale()
  const [input, setInput] = useState('')
  const [result, setResult] = useState<{ valid: boolean; message: string } | null>(null)

  const validate = () => {
    const msg = validateCron(input)
    setResult(msg ? { valid: false, message: msg } : { valid: true, message: '格式正确' })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={validate} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          校验
        </button>
        <button type="button" onClick={() => { setInput(''); setResult(null); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200">
          {t('common.clear')}
        </button>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Cron 表达式（5 段）</label>
        <input value={input} onChange={(e) => setInput(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono dark:border-gray-600 dark:bg-gray-800 dark:text-white" placeholder="0 0 * * *" />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">常用示例</label>
        <ul className="space-y-1 rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-900">
          {CRON_PRESETS.map((p) => (
            <li key={p.expr} className="flex items-center justify-between text-sm">
              <span className="text-gray-700 dark:text-gray-300">{p.label}</span>
              <span className="flex items-center gap-2 font-mono">
                {p.expr}
                <CopyButton text={p.expr} />
              </span>
            </li>
          ))}
        </ul>
      </div>
      {result && (
        <p className={result.valid ? 'text-sm text-green-600 dark:text-green-400' : 'text-sm text-red-600 dark:text-red-400'}>
          {result.message}
        </p>
      )}
    </div>
  )
}
