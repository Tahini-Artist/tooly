'use client'

import { useState, useEffect } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import QRCode from 'qrcode'

export function Qrcode() {
  const { t } = useLocale()
  const [input, setInput] = useState('')
  const [dataUrl, setDataUrl] = useState('')

  useEffect(() => {
    if (!input.trim()) {
      setDataUrl('')
      return
    }
    QRCode.toDataURL(input, { width: 200, margin: 2 }).then(setDataUrl).catch(() => setDataUrl(''))
  }, [input])

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.input')}</label>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={3} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white" placeholder="输入文本或 URL" />
      </div>
      {dataUrl && (
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('common.result')}</label>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dataUrl} alt="QR Code" className="rounded-lg border border-gray-200 dark:border-gray-700" />
        </div>
      )}
    </div>
  )
}
