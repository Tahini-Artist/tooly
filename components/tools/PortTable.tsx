'use client'

const PORTS = [
  [20, 'FTP Data'], [21, 'FTP'], [22, 'SSH'], [23, 'Telnet'], [25, 'SMTP'], [53, 'DNS'], [80, 'HTTP'], [110, 'POP3'],
  [143, 'IMAP'], [443, 'HTTPS'], [3306, 'MySQL'], [5432, 'PostgreSQL'], [6379, 'Redis'], [27017, 'MongoDB'],
]

export function PortTable() {
  return (
    <div className="overflow-auto rounded-lg border border-gray-200 dark:border-gray-700">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>
            <th className="px-4 py-2 text-left">端口</th>
            <th className="px-4 py-2 text-left">说明</th>
          </tr>
        </thead>
        <tbody className="divide-y dark:divide-gray-700">
          {PORTS.map(([port, desc]) => (
            <tr key={port}>
              <td className="px-4 py-2 font-mono">{port}</td>
              <td className="px-4 py-2">{desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
