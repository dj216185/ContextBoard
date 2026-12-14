'use client'

import { useId, useState } from 'react'
import './score-explorer.css'

export type ScoreExplorerRow = {
  model: string
  provider: string
  score: number
  low: number
  high: number
  rank: number
}

type ScoreExplorerProps = {
  rows: ScoreExplorerRow[]
  providerName?: (provider: string) => string
}

const formatScore = (value: number) => Math.round(value).toLocaleString('en-US')

export default function ScoreExplorer({ rows, providerName = value => value }: ScoreExplorerProps) {
  const [query, setQuery] = useState('')
  const [provider, setProvider] = useState('all')
  const id = useId()
  const providers = [...new Set(rows.map(row => row.provider))].sort((a, b) => providerName(a).localeCompare(providerName(b)))
  const effectiveProvider = providers.includes(provider) ? provider : 'all'
  const filtered = rows.filter(row =>
    (effectiveProvider === 'all' || row.provider === effectiveProvider) &&
    `${row.model} ${providerName(row.provider)}`.toLowerCase().includes(query.trim().toLowerCase())
  )
  const values = rows.flatMap(row => [row.low, row.high]).filter(Number.isFinite)
  const min = values.length ? Math.floor(Math.min(...values) / 50) * 50 : 0
  const max = values.length ? Math.max(min + 50, Math.ceil(Math.max(...values) / 50) * 50) : 100
  const position = (value: number) => `${Math.max(0, Math.min(100, (value - min) / (max - min) * 100))}%`
  const ticks = Array.from({ length: 5 }, (_, index) => min + (max - min) * index / 4)

  return (
    <section id="score-ranges" className="score-explorer" aria-labelledby={`${id}-title`}>
      <div className="score-explorer-heading">
        <div>
          <p className="score-explorer-eyebrow">Compare the field</p>
          <h2 id={`${id}-title`}>Score ranges</h2>
          <p>See how the tested models compare on this task.</p>
        </div>
        <div className="score-explorer-controls">
          <label htmlFor={`${id}-search`}>Search models
            <input id={`${id}-search`} type="search" placeholder="Search by name" value={query} onChange={event => setQuery(event.target.value)} />
          </label>
          <label htmlFor={`${id}-provider`}>Provider
            <select id={`${id}-provider`} value={effectiveProvider} onChange={event => setProvider(event.target.value)}>
              <option value="all">All providers</option>
              {providers.map(item => <option key={item} value={item}>{providerName(item)}</option>)}
            </select>
          </label>
        </div>
      </div>
      <p className="score-explorer-method" id={`${id}-method`}>The dot is the model’s score; the line shows its reported score range. Overlapping ranges mean the ordering may be uncertain. Scores are relative to this task and should not be compared across tasks.</p>
      <p className="score-explorer-count" aria-live="polite">Showing {filtered.length} of {rows.length} tested models</p>
      {filtered.length > 0 ? (
        <div className="score-explorer-chart" aria-describedby={`${id}-method`}>
          <div className="score-explorer-axis" aria-hidden="true">
            <span className="score-explorer-axis-label">Score</span>
            <div className="score-explorer-ticks">{ticks.map((tick, index) => <span key={index} style={{ left: `${index * 25}%` }}>{formatScore(tick)}</span>)}</div>
            <span />
          </div>
          <ul className="score-explorer-list">
            {filtered.map(row => (
              <li key={`${row.provider}-${row.model}`} className="score-explorer-row">
                <div className="score-explorer-model"><strong>{row.model}</strong><span>{providerName(row.provider)} · rank {row.rank}</span></div>
                <div className="score-explorer-track" aria-hidden="true">
                  <div className="score-explorer-range" style={{ left: position(row.low), right: `${100 - parseFloat(position(row.high))}%` }} />
                  <div className="score-explorer-dot" style={{ left: position(row.score) }} />
                </div>
                <div className="score-explorer-value"><strong>{formatScore(row.score)}</strong><span>{formatScore(row.low)}–{formatScore(row.high)}</span></div>
                <span className="score-explorer-sr">Score {formatScore(row.score)}, reported range {formatScore(row.low)} to {formatScore(row.high)}.</span>
              </li>
            ))}
          </ul>
        </div>
      ) : <p className="score-explorer-empty">No models match these filters. Try another search or provider.</p>}
    </section>
  )
}
