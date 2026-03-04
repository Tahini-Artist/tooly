'use client'

import { useState } from 'react'

const STATUS = [
  [200, 'OK'], [201, 'Created'], [204, 'No Content'], [301, 'Moved Permanently'], [302, 'Found'], [304, 'Not Modified'],
  [400, 'Bad Request'], [401, 'Unauthorized'], [403, 'Forbidden'], [404, 'Not Found'], [405, 'Method Not Allowed'], [500, 'Internal Server Error'], [502, 'Bad Gateway'], [503, 'Service Unavailable'],
]
const METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']
const CONTENT_TYPES = ['application/json', 'application/xml', 'text/html', 'text/plain', 'multipart/form-data', 'application/x-www-form-urlencoded']

export function HttpReference() {
  const [tab, setTab] = useState<'status' | 'methods' | 'content-type'>('status')

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {(['status', 'methods', 'content-type'] as const).map((t) => (
          <button key={t} type="button" onClick={() => setTab(t)} className={`rounded-lg px-4 py-2 text-sm ${tab === t ? 'bg-blue-600 text-white' : 'border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200'}`}>
            {t === 'status' ? '状态码' : t === 'methods' ? '请求方法' : 'Content-Type'}
          </button>
        ))}
      </div>
      {tab === 'status' && (
        <div className="overflow-auto rounded-lg border border-gray-200 dark:border-gray-700">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-4 py-2 text-left">状态码</th>
                <th className="px-4 py-2 text-left">说明</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-gray-700">
              {STATUS.map(([code, desc]) => (
                <tr key={code}>
                  <td className="px-4 py-2 font-mono">{code}</td>
                  <td className="px-4 py-2">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {tab === 'methods' && (
        <ul className="space-y-1 rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-900">
          {METHODS.map((m) => (
            <li key={m} className="font-mono text-sm">{m}</li>
          ))}
        </ul>
      )}
      {tab === 'content-type' && (
        <ul className="space-y-1 rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-900">
          {CONTENT_TYPES.map((c) => (
            <li key={c} className="font-mono text-sm">{c}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
