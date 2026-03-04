'use client'

import { JsonFormat } from '@/components/tools/JsonFormat'
import { JsonXml } from '@/components/tools/JsonXml'
import { Timestamp } from '@/components/tools/Timestamp'
import { JwtDecode } from '@/components/tools/JwtDecode'
import { UrlEncode } from '@/components/tools/UrlEncode'
import { Base64 } from '@/components/tools/Base64'
import { HtmlEscape } from '@/components/tools/HtmlEscape'
import { UuidGen } from '@/components/tools/UuidGen'
import { PasswordGen } from '@/components/tools/PasswordGen'
import { TextDiff } from '@/components/tools/TextDiff'
import { SqlFormat } from '@/components/tools/SqlFormat'
import { RegexTest } from '@/components/tools/RegexTest'
import { CronGen } from '@/components/tools/CronGen'
import { JsonYaml } from '@/components/tools/JsonYaml'
import { JsonEntity } from '@/components/tools/JsonEntity'
import { Hash } from '@/components/tools/Hash'
import { UnicodeUtf8 } from '@/components/tools/UnicodeUtf8'
import { StringEscape } from '@/components/tools/StringEscape'
import { RandomString } from '@/components/tools/RandomString'
import { CsvTsv } from '@/components/tools/CsvTsv'
import { TextToJson } from '@/components/tools/TextToJson'
import { MyIp } from '@/components/tools/MyIp'
import { IpConvert } from '@/components/tools/IpConvert'
import { HttpReference } from '@/components/tools/HttpReference'
import { CurlToCode } from '@/components/tools/CurlToCode'
import { AsciiTable } from '@/components/tools/AsciiTable'
import { PortTable } from '@/components/tools/PortTable'
import { Qrcode } from '@/components/tools/Qrcode'
import { BaseConvert } from '@/components/tools/BaseConvert'

const TOOL_MAP: Record<string, React.ComponentType<object>> = {
  'json-format': JsonFormat,
  'json-xml': JsonXml,
  timestamp: Timestamp,
  'jwt-decode': JwtDecode,
  'url-encode': UrlEncode,
  base64: Base64,
  'html-escape': HtmlEscape,
  uuid: UuidGen,
  'password-gen': PasswordGen,
  'text-diff': TextDiff,
  'sql-format': SqlFormat,
  'regex-test': RegexTest,
  'cron-gen': CronGen,
  'json-yaml': JsonYaml,
  'json-entity': JsonEntity,
  hash: Hash,
  'unicode-utf8': UnicodeUtf8,
  'string-escape': StringEscape,
  'random-string': RandomString,
  'csv-tsv': CsvTsv,
  'text-to-json': TextToJson,
  'my-ip': MyIp,
  'ip-convert': IpConvert,
  'http-reference': HttpReference,
  'curl-to-code': CurlToCode,
  'ascii-table': AsciiTable,
  'port-table': PortTable,
  qrcode: Qrcode,
  'base-convert': BaseConvert,
}

export function ToolRunner({ toolId }: { toolId: string }) {
  const Component = TOOL_MAP[toolId]
  if (!Component) return <p className="text-gray-500">Tool not found.</p>
  return <Component />
}
