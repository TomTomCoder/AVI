import { mdToPdf } from 'md-to-pdf'
import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const base = join(process.cwd(), 'docs')
const outputs = join(process.cwd(), 'docs', 'pdf')

async function ensurePdf(dir) {
  const fs = await import('node:fs/promises')
  try { await fs.mkdir(outputs, { recursive: true }) } catch {}
  const files = walk(dir).filter(f => f.endsWith('.md'))
  for (const file of files) {
    const out = join(outputs, file.replace(base + '/', '').replace(/\//g, '_').replace(/\.md$/, '.pdf'))
    await mdToPdf({ path: file }, { dest: out })
    console.log('Generated', out)
  }
}

function walk(dir) {
  const entries = readdirSync(dir)
  const results = []
  for (const e of entries) {
    const p = join(dir, e)
    const s = statSync(p)
    if (s.isDirectory()) results.push(...walk(p))
    else results.push(p)
  }
  return results
}

ensurePdf(base).catch(err => { console.error(err); process.exit(1) })