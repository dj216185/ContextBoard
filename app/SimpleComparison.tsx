'use client'

import { useEffect, useState } from 'react'
import data from '../lib/data/arena.json'
import Guide from './Guide'
import DecisionTools from './DecisionTools'
import ScoreExplorer from './ScoreExplorer'
import './dashboard.css'
import './simple-comparison.css'

const topics = [
  { id: 'websites', label: 'Build a website', description: 'People compare generated websites side by side and vote for the one they prefer.', limitation: 'Useful for choosing a model for frontend prototypes. It does not measure production code quality.', method: 'https://arena.ai/leaderboard/code/webdev' },
  { id: 'coding', label: 'Work on code', description: 'Arena measures outcomes and feedback from real coding sessions in its agent environment.', limitation: 'Results depend on Arena’s tools and setup. Your coding agent may behave differently.', method: 'https://arena.ai/blog/introducing-the-agent-arena-index' },
  { id: 'documents', label: 'Read documents', description: 'People compare answers to questions about uploaded documents, with writing style accounted for in the ratings.', limitation: 'Useful for document questions. Compare supported file types and verify important details before choosing.', method: 'https://arena.ai/leaderboard/chat/document?scoring=style-control' },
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
const providerName = (id: string) => providers[id] ?? id
const publishedFeed = 'https://raw.githubusercontent.com/dj216185/ContextBoard/main/lib/data/arena.json'
const savedKey = 'contextboard.shortlist.v1'
type SavedModel = { model: string; provider: string; task: string }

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
  const [pair, setPair] = useState<[string, string]>(['openai', 'anthropic'])
  const [copied, setCopied] = useState(false)
  const [today, setToday] = useState('')
  const [saved, setSaved] = useState<SavedModel[]>([])

  useEffect(() => {
    const sync = () => {
      const params = new URLSearchParams(location.search)
      setLegacy(params.has('journey') || params.has('material') || params.has('task'))
      const topic = topics.find(item => item.id === params.get('use'))
      setTask(topic?.id ?? topics[0].id)
      const picks = params.get('pair')?.split(',')
      setPair(picks?.length === 2 && picks[0] !== picks[1] && picks.every(id => /^[a-z0-9_-]{1,40}$/.test(id))
        ? [picks[0], picks[1]] : ['openai', 'anthropic'])
    }
    sync()
    setToday(new Date().toISOString().slice(0, 10))
    try {
      const entries: unknown = JSON.parse(localStorage.getItem(savedKey) ?? '[]')
      if (Array.isArray(entries)) setSaved(entries.filter((entry): entry is SavedModel =>
        entry && typeof entry.model === 'string' && typeof entry.provider === 'string' &&
        topics.some(item => item.id === entry.task)).slice(0, 20))
    } catch { /* The shortlist still works for this session. */ }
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
  const daysOld = today ? Math.floor((Date.parse(today) - Date.parse(board.date)) / 86400000) : 0
  const options = [...new Set([...pair, ...snapshot.boards.flatMap(item => item.rows.map(row => row.provider))])]
    .sort((a, b) => providerName(a).localeCompare(providerName(b)))

  function selectProvider(position: 0 | 1, provider: string) {
    const next: [string, string] = [...pair]
    next[position] = provider
    const url = new URL(location.href)
    url.searchParams.set('pair', next.join(','))
    history.pushState(null, '', url)
    setPair(next)
    setCopied(false)
  }

  function selectTask(id: string) {
    const url = new URL(location.href)
    url.searchParams.set('use', id)
    history.pushState(null, '', url)
    setTask(id)
    setCopied(false)
  }

  function toggleSaved(entry: SavedModel) {
    const matches = (item: SavedModel) => item.model === entry.model && item.task === entry.task
    const next = saved.some(matches)
      ? saved.filter(item => !matches(item))
      : [entry, ...saved].slice(0, 20)
    setSaved(next)
    try { localStorage.setItem(savedKey, JSON.stringify(next)) }
    catch { /* Storage is optional. */ }
  }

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
        <div className="simple-jumps" aria-label="Comparison tools">
          <a href="#score-ranges">Score ranges</a>
          <a href="#compare-providers">Compare providers</a>
          <a href="#try-it">Try it yourself</a>
          {saved.length > 0 && <a href="#shortlist-title">Shortlist ({saved.length})</a>}
        </div>
      </div>

      <div className="simple-tabs" role="group" aria-label="What do you want to do?">
        {topics.map(item => <button key={item.id} type="button" aria-pressed={item.id === task} onClick={() => selectTask(item.id)}>{item.label}</button>)}
      </div>
      {daysOld > 30 && <p className="simple-date-warning" role="status">This leaderboard was published {published}. Newer models may be missing. <a href={board.source}>Check the original data</a>.</p>}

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
                <span><strong>{row.model}</strong><small>{providerName(row.provider)}</small></span>
                <span className="simple-result-actions">
                  <span className="simple-points"><strong>{score(row.score)}</strong><small>Arena points</small></span>
                  <button type="button" className="simple-save" aria-label={'Save ' + row.model}
                    aria-pressed={saved.some(item => item.model === row.model && item.task === task)}
                    onClick={() => toggleSaved({ model: row.model, provider: row.provider, task })}>
                    {saved.some(item => item.model === row.model && item.task === task) ? 'Saved' : 'Save'}
                  </button>
                </span>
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
          <p>These scores reflect the tested models and Arena’s setup. ChatGPT, Claude and other apps may use different models, tools and settings.</p>
          <p className="simple-date">Results published <time dateTime={board.date}>{published}</time>.</p>
          <div className="simple-links"><a href={topic.method}>Arena methodology ↗</a><a href={board.source}>Original data ↗</a></div>
        </aside>
      </div>
      <ScoreExplorer key={task} rows={board.rows} providerName={providerName} />
      {saved.length > 0 && <section className="glass-surface simple-panel simple-shortlist" aria-labelledby="shortlist-title">
        <h2 id="shortlist-title">Your shortlist</h2>
        <p>Saved in this browser. Open a task to revisit its evidence.</p>
        <ul>{saved.map(item => <li key={item.task + ':' + item.model}>
          <button type="button" onClick={() => selectTask(item.task)}>{item.model}<small>{topics.find(topic => topic.id === item.task)?.label}</small></button>
          <button type="button" aria-label={'Remove ' + item.model + ' from shortlist'} onClick={() => toggleSaved(item)}>Remove</button>
        </li>)}</ul>
      </section>}
      <section className="glass-surface simple-panel pair-panel" id="compare-providers" aria-labelledby="pair-title">
        <div className="pair-heading">
          <div><h2 id="pair-title">Compare two providers</h2><p>See the leading tested model from each provider on every task in this snapshot.</p></div>
          <div className="pair-controls">
            {([0, 1] as const).map(position => <label key={position}>
              <span>Provider {position + 1}</span>
              <select value={pair[position]} onChange={event => selectProvider(position, event.target.value)}>
                {options.map(id => <option key={id} value={id} disabled={id === pair[1 - position]}>{providerName(id)}</option>)}
              </select>
            </label>)}
          </div>
        </div>
        <div className="pair-grid">
          <div className="pair-columns" aria-hidden="true"><span>Task</span><span>{providerName(pair[0])}</span><span>{providerName(pair[1])}</span><span>Takeaway</span></div>
          {topics.map(item => {
            const test = snapshot.boards.find(candidate => candidate.id === item.id)!
            const [left, right] = pair.map(id => test.rows.find(row => row.provider === id))
            let takeaway = 'Coverage gap'
            if (left && right) {
              takeaway = left.low > right.high ? providerName(left.provider) + ' has a higher rating'
                : right.low > left.high ? providerName(right.provider) + ' has a higher rating' : 'Overlapping ranges'
            }
            return <article className="pair-row" aria-label={item.label} key={item.id}>
              <div><h3>{item.label}</h3><a href={test.source} className="pair-source">{formatDate(test.date)} ↗</a></div>
              {[left, right].map((row, index) => <div key={pair[index]}>
                <small className="pair-provider">{providerName(pair[index])}</small>
                {row ? <><strong>{score(row.score)} points</strong><small>{row.model}</small></> : <small>Outside this snapshot’s top providers</small>}
              </div>)}
              <p>{takeaway}</p>
            </article>
          })}
        </div>
        <details className="pair-help"><summary>How to read these comparisons</summary><p>The exact model and setting can change by task. A coverage gap means the leading rows collected for this view don’t include that provider. Compare points within each task. Ranges are individual model intervals, not a head-to-head significance test.</p></details>
        <button type="button" className="simple-share" onClick={async () => {
          try { await navigator.clipboard.writeText(location.href); setCopied(true) }
          catch { setCopied(false) }
        }}>{copied ? 'Link copied' : 'Copy comparison link'}</button>
      </section>
      <DecisionTools task={task} taskLabel={topic.label} pair={pair} boards={snapshot.boards} />
      <p className="simple-credit">Scores from the <a href="https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset">Arena Leaderboard Dataset</a>, licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. ContextBoard selects one row per provider and rounds the displayed values.</p>
    </div>
  </main>
}
