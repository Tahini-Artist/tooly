import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const CONTENT_TOOLS = path.join(ROOT, 'content', 'tools')
const OUT_FILE = path.join(ROOT, 'lib', 'tools-data.generated.json')

const VALID_CATEGORIES = ['developer', 'encode', 'data', 'network', 'reference', 'others']
const CATEGORY_ORDER = { developer: 1, encode: 2, data: 3, network: 4, reference: 5, others: 6 }

const isWatch = process.argv.includes('--watch')

function generate() {
  const files = fs.readdirSync(CONTENT_TOOLS).filter((f) => f.endsWith('.json'))
  const tools = []
  for (const file of files) {
    const raw = fs.readFileSync(path.join(CONTENT_TOOLS, file), 'utf-8')
    let data
    try {
      data = JSON.parse(raw)
    } catch (e) {
      console.error(`[tools] Invalid JSON: ${file}`, e.message)
      if (!isWatch) process.exit(1)
      continue
    }
    const { id, nameZh, nameEn, category, descriptionZh, descriptionEn } = data
    if (!id || !nameZh || !nameEn || !category || descriptionZh == null || descriptionEn == null) {
      console.error(`[tools] Missing fields in ${file}. Required: id, nameZh, nameEn, category, descriptionZh, descriptionEn`)
      if (!isWatch) process.exit(1)
      continue
    }
    if (!VALID_CATEGORIES.includes(category)) {
      console.error(`[tools] Invalid category "${category}" in ${file}. Must be one of: ${VALID_CATEGORIES.join(', ')}`)
      if (!isWatch) process.exit(1)
      continue
    }
    tools.push({ id, nameZh, nameEn, category, descriptionZh, descriptionEn })
  }
  tools.sort((a, b) => {
    const oa = CATEGORY_ORDER[a.category] ?? 99
    const ob = CATEGORY_ORDER[b.category] ?? 99
    if (oa !== ob) return oa - ob
    return a.id.localeCompare(b.id)
  })
  fs.writeFileSync(OUT_FILE, JSON.stringify(tools, null, 2) + '\n', 'utf-8')
  const label = isWatch ? '[tools]' : ''
  console.log(`${label} Generated ${tools.length} tools -> ${path.relative(ROOT, OUT_FILE)}`)
}

if (isWatch) {
  generate()
  let debounce
  fs.watch(CONTENT_TOOLS, (event, filename) => {
    if (!filename || !filename.endsWith('.json')) return
    clearTimeout(debounce)
    debounce = setTimeout(() => generate(), 100)
  })
  console.log('[tools] Watching content/tools/*.json — edit and save to regenerate.')
} else {
  generate()
}
