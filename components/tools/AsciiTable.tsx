'use client'

export function AsciiTable() {
  const rows = []
  for (let i = 0; i <= 127; i++) {
    const char = i <= 31 || i === 127 ? '—' : String.fromCharCode(i)
    rows.push({ dec: i, hex: i.toString(16).toUpperCase().padStart(2, '0'), oct: i.toString(8).padStart(3, '0'), char })
  }

  return (
    <div className="overflow-auto rounded-lg border border-gray-200 dark:border-gray-700">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>
            <th className="px-2 py-2 text-left">Dec</th>
            <th className="px-2 py-2 text-left">Hex</th>
            <th className="px-2 py-2 text-left">Oct</th>
            <th className="px-2 py-2 text-left">Char</th>
          </tr>
        </thead>
        <tbody className="divide-y dark:divide-gray-700">
          {rows.map((r) => (
            <tr key={r.dec}>
              <td className="px-2 py-1 font-mono">{r.dec}</td>
              <td className="px-2 py-1 font-mono">{r.hex}</td>
              <td className="px-2 py-1 font-mono">{r.oct}</td>
              <td className="px-2 py-1 font-mono">{r.char}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
