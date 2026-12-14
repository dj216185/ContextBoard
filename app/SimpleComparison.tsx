'use client'

import { useEffect, useState } from 'react'
import data from '../lib/data/arena.json'
import Guide from './Guide'
import './dashboard.css'
import './simple-comparison.css'

const topics = [
  { id: 'websites', label: 'Build a website', description: 'People compare generated websites side by side and vote for the one they prefer.', limitation: 'Useful for choosing a model for frontend prototypes. It does not measure production code quality.', method: 'https://arena.ai/leaderboard/webdev' },
  { id: 'coding', label: 'Work on code', description: 'Arena measures outcomes and feedback from real coding sessions in its agent environment.', limitation: 'Results depend on Arena’s tools and setup. Your coding agent may behave differently.', method: 'https://arena.ai/blog/introducing-the-agent-arena-index' },
  { id: 'documents', label: 'Read documents', description: 'People compare answers to questions about uploaded documents, with writing style accounted for in the ratings.', limitation: 'Useful for document questions. Compare supported file types and verify important details before choosing.', method: 'https://arena.ai/leaderboard/document' },
  { id: 'search', label: 'Research the web', description: 'People compare answers from search-enabled systems and vote for the one they prefer.', limitation: 'Preference does not establish that every claim or citation is correct.', method: 'https://arena.ai/leaderboard/search' },
  { id: 'conversations', label: 'Have a conversation', description: 'Arena measures how agents handled real conversational tasks, including feedback and corrections.', limitation: 'These sessions used Arena’s agent setup. App features and long-term memory need separate evidence.', method: 'https://arena.ai/blog/introducing-the-agent-arena-index' },
]

const providers: Record<string, string> = {
  openai: 'OpenAI', anthropic: 'Anthropic', google: 'Google', alibaba: 'Alibaba',
  minimax: 'MiniMax', meta: 'Meta', xai: 'xAI', amazon: 'Amazon', baidu: 'Baidu',
  moonshot: 'Moonshot AI', deepseek: 'DeepSeek', stepfun: 'StepFun',
}
const formatDate = (date: string) => new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
}).format(new Date(date))
const score = (value: number) => Math.round(value).toLocaleString('en-US')
const publishedFeed = 'https://raw.githubusercontent.com/dj216185/ContextBoard/main/lib/data/arena.json'

function validatedFeed(value: unknown): typeof data | null {
  if (!value || typeof value !== 'object' || !('boards' in value) || !Array.isArray(value.boards)) return null
  const boards = value.boards as typeof data.boards
  if (boards.length !== data.boards.length) return null
  for (const previous of data.boards) {
    const board = boards.find(item => item?.id === previous.id)
    if (!board || typeof board.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(board.date) ||
        board.date < previous.date || !board.date.startsWith('20') ||
        board.source !== previous.source || !Array.isArray(board.rows) ||
        board.rows.length < 2 || board.rows.length > 5) return null
    if (board.rows[0]?.rank !== 1 || board.rows.some(row =>
      !row || typeof row.model !== 'string' || !row.model.trim() || typeof row.provider !== 'string' ||
      row.date !== board.date || ![row.score, row.low, row.high].every(Number.isFinite) ||
      row.low > row.score || row.score > row.high
    )) return null
  }
  return { boards }
}

export default function SimpleComparison() {
  const [task, setTask] = useState(topics[0].id)
  const [legacy, setLegacy] = useState(false)
  const [snapshot, setSnapshot] = useState(data)

  useEffect(() => {
    const sync = () => {
      const params = new URLSearchParams(location.search)
      setLegacy(params.has('journey') || params.has('material') || params.has('task'))
      const topic = topics.find(item => item.id === params.get('use'))
      setTask(topic?.id ?? topics[0].id)
    }
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  useEffect(() => {
    if (legacy) return
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 5000)
    fetch(publishedFeed, { signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(value => {
        const next = validatedFeed(value)
        if (next) setSnapshot(next)
      })
      .catch(() => { /* The bundled snapshot remains available offline. */ })
      .finally(() => window.clearTimeout(timeout))
    return () => {
      controller.abort()
      window.clearTimeout(timeout)
    }
  }, [legacy])

  if (legacy) return <Guide />

  const topic = topics.find(item => item.id === task)!
  const board = snapshot.boards.find(item => item.id === task)!
  const [leader] = board.rows
  const close = board.rows.slice(1).filter(row => row.high >= leader.low)
  const overlaps = close.length > 0
  const published = formatDate(board.date)

  return <main className="benchmark-home simple-compare">
    <header className="site-header shell">
      <a className="brand" href="/" aria-label="ContextBoard home">
        <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
        <span>context<span className="brand-light">board</span></span>
      </a>
      <nav aria-label="Main navigation">
        <a href="/guide/">Task guide</a>
        <a className="nav-compare" href="/dashboard/">Full benchmarks <span aria-hidden="true">↗</span></a>
      </nav>
    </header>

    <div className="shell simple-content">
      <div className="simple-intro">
        <h1>Which AI should I try?</h1>
        <p>Pick a task to see which models performed best in a public comparison.</p>
      </div>

      <div className="simple-tabs" role="group" aria-label="What do you want to do?">
        {topics.map(item => <button key={item.id} type="button" aria-pressed={item.id === task} onClick={() => {
          const url = new URL(location.href)
          url.searchParams.set('use', item.id)
          history.pushState(null, '', url)
          setTask(item.id)
        }}>{item.label}</button>)}
      </div>

      <div className="simple-grid">
        <section className="glass-surface simple-panel" aria-labelledby="simple-result">
          <div className="simple-summary" role="status">
            <span className="simple-verdict">{overlaps ? 'Close results' : 'Highest rated in this test'}</span>
            <h2 id="simple-result">{overlaps ? 'Several models are worth trying' : leader.model}</h2>
            <p>{overlaps
              ? leader.model + ' has the highest score. Its published range overlaps with ' + close.map(row => row.model).join(', ') + '.'
              : leader.model + ' leads the providers shown on this Arena test.'}</p>
          </div>
          <ol className="simple-results" aria-label="Leading models by provider">
            {board.rows.map(row => (
              <li key={row.model}>
                <span><strong>{row.model}</strong><small>{providers[row.provider] ?? row.provider}</small></span>
                <span className="simple-points"><strong>{score(row.score)}</strong><small>Arena points</small></span>
              </li>
            ))}
          </ol>
          <p className="simple-footnote">One tested model per provider, selected by its rank in this task. Points compare models within this test.</p>
        </section>

        <aside className="glass-surface simple-panel simple-method">
          <h2>What this test measures</h2>
          <p>{topic.description}</p>
          <p>{topic.limitation}</p>
          <p>Model names include the setting tested by Arena. Check which version and mode you have in your app.</p>
          <p className="simple-date">Results published <time dateTime={board.date}>{published}</time>.</p>
          <details>
            <summary>Score ranges and sample sizes</summary>
            <ul>{board.rows.map(row => <li key={row.model}><strong>{row.model}</strong><br />{score(row.low)}–{score(row.high)} points{row.observations ? ' · ' + score(row.observations) + (task === 'coding' || task === 'conversations' ? ' sessions' : ' votes') : ''}</li>)}</ul>
            <p>Overlapping ranges are a reason for caution. This view does not calculate a head-to-head confidence interval.</p>
          </details>
          <div className="simple-links"><a href={topic.method}>Arena methodology ↗</a><a href={board.source}>Original data ↗</a></div>
        </aside>
      </div>
      <p className="simple-credit">Scores from the <a href="https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset">Arena Leaderboard Dataset</a>, licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. ContextBoard selects one row per provider and rounds the displayed values.</p>
    </div>
  </main>
}
