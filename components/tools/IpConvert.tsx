'use client'

import { useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { CopyButton } from '@/components/CopyButton'

function ipToNum(ip: string): number | null {
  const parts = ip.trim().split('.')
  if (parts.length !== 4) return null
  let n = 0
  for (const p of parts) {
    const x = parseInt(p, 10)
    if (Number.isNaN(x) || x < 0 || x > 255) return null
    n = (n << 8) + x
  }
  return n >>> 0
}

function numToIp(n: number): string {
  return [(n >>> 24) & 0xff, (n >>> 16) & 0xff, (n >>> 8) & 0xff, n & 0xff].join('.')
}

export function IpConvert() {
  const { t } = useLocale()
  const [ip, setIp] = useState('')
  const [num, setNum] = useState('')
  const [result, setResult] = useState<string | null>(null)
  const [error, setError] = useState('')

  const ip2num = () => {
    setError('')
    const n = ipToNum(ip)
    if (n === null) {
      setError('无效 IPv4 地址')
      setResult(null)
    } else {
      setResult(String(n))
    }
  }

  const num2ip = () => {
    setError('')
    const n = parseInt(num.trim(), 10)
    if (Number.isNaN(n) || n < 0 || n > 0xffff_ffff) {
      setError('无效数字（0–4294967295）')
      setResult(null)
    } else {
      setResult(numToIp(n))
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={ip2num} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          IP → 数字
        </button>
        <button type="button" onClick={num2ip} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
          数字 → IP
        </button>
        <button type="button" onClick={() => { setIp(''); setNum(''); setResult(null); setError(''); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200">
          {t('common.clear')}
        </button>
        {result && <CopyButton text={result} />}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">IPv4</label>
          <input value={ip} onChange={(e) => setIp(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white" placeholder="192.168.1.1" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">数字</label>
          <input value={num} onChange={(e) => setNum(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white" placeholder="3232235777" />
        </div>
      </div>
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      {result && (
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.result')}</label>
          <p className="rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">{result}</p>
        </div>
      )}
    </div>
  )
}
