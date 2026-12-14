import { mkdir, rename, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const dataset = 'lmarena-ai/leaderboard-dataset'
const boards = [
  ['websites', 'webdev', 'overall'],
  ['documents', 'document_style_control', 'overall'],
  ['search', 'search', 'overall'],
  ['conversations', 'agent_capability', 'chat'],
  ['coding', 'agent_capability', 'code'],
]
const now = new Date().toISOString()

async function readBoard([id, config, category]) {
  const rows = []
  const index = config === 'agent_capability'
  for (let offset = 0; offset < 1200; offset += 100) {
    const url = new URL('https://datasets-server.huggingface.co/rows')
    url.search = new URLSearchParams({ dataset, config, split: 'latest', length: '100', offset: String(offset) }).toString()
    const response = await fetch(url, { signal: AbortSignal.timeout(20_000) })
    if (!response.ok) throw new Error(config + ' returned HTTP ' + response.status)
    const data = await response.json()
    if (!Array.isArray(data.rows) || !Number.isSafeInteger(data.num_rows_total)) throw new Error(config + ' response shape changed')
    for (const { row } of data.rows) {
      if (row.category !== category) continue
      const { model_name: model, organization: provider, rank, leaderboard_publish_date: date } = row
      const score = index ? row.index_score : row.rating
      const low = index ? row.index_score_ci_lower : row.rating_lower
      const high = index ? row.index_score_ci_upper : row.rating_upper
      if (model && provider && [score, low, high].every(Number.isFinite) && low <= score && score <= high && Number.isSafeInteger(rank) && /^\d{4}-\d{2}-\d{2}$/.test(date) && date <= now.slice(0, 10)) {
        rows.push({ model, provider, rank, date, score, low, high, observations: index ? row.session_count : row.vote_count })
      }
    }
    // These feeds are ordered by category and rank. Finish the page containing the leading cohort.
    if (rows.length >= 15 || offset + 100 >= data.num_rows_total || !data.rows.length) break
  }
  const date = rows.map(row => row.date).sort().at(-1)
  const seen = new Set()
  const leaders = rows.filter(row => row.date === date).sort((a, b) => a.rank - b.rank).filter(row => {
    if (seen.has(row.provider)) return false
    seen.add(row.provider)
    return true
  }).slice(0, 5)
  if (leaders.length < 2 || leaders[0].rank !== 1) throw new Error('Incomplete leading cohort for ' + id)
  return { id, date, source: `https://huggingface.co/datasets/${dataset}/viewer/${config}/latest`, rows: leaders }
}

const reports = await Promise.allSettled(boards.map(readBoard))
const errors = reports.filter(report => report.status === 'rejected')
if (errors.length) throw new AggregateError(errors.map(error => error.reason), 'Arena refresh failed. Previous snapshot retained.')
const output = process.argv[2] ?? 'lib/data/arena.json'
await mkdir(dirname(output), { recursive: true })
await writeFile(output + '.tmp', JSON.stringify({ boards: reports.map(report => report.value) }, null, 2) + '\n')
await rename(output + '.tmp', output)
console.log('Refreshed ' + reports.length + ' Arena task snapshots.')
