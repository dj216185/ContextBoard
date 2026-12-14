import { writeFile } from 'node:fs/promises'

const registry = 'https://openrouter.ai/api/v1/models'
const response = await fetch(registry, { signal: AbortSignal.timeout(25_000) })
if (!response.ok) throw new Error(`Registry returned HTTP ${response.status}`)

const payload = await response.json()
if (!Array.isArray(payload.data) || !payload.data.length) {
  throw new Error('Unexpected model registry response')
}

const candidates = payload.data
  .filter(model => typeof model.id === 'string' && typeof model.name === 'string' && Number.isSafeInteger(model.created) && model.created > 0 && model.created < 4_102_444_800)
  .sort((a, b) => b.created - a.created)
  .slice(0, 50)
  .map(model => ({
    id: model.id,
    name: model.name,
    registryCreatedAt: new Date(model.created * 1000).toISOString(),
  }))
if (!candidates.length) throw new Error('No valid model candidates')

const report = {
  source: registry,
  checkedAt: new Date().toISOString(),
  note: 'Review provider announcements before publishing release dates or lifecycle status.',
  candidates,
}
const output = process.argv[2] ?? 'model-candidates.json'
await writeFile(output, JSON.stringify(report, null, 2) + '\n')
console.log(`Wrote ${candidates.length} model candidates to ${output}.`)
