'use client'

import { useEffect, useState } from 'react'
import { results, tasks, type Journey } from '../lib/catalog'
import { dashboardResults, legacyEvidenceIds, models, reviewDate } from '../lib/benchmark-dashboard'
import { slug } from './explore/route-ui'
import Guide from './Guide'
import './dashboard.css'

const categories: { id: Journey; label: string; benchmark: string; detail: string }[] = [
  { id: 'documents', label: 'Long documents', benchmark: 'AA-LCR v1.1', detail: 'Reasoning across documents containing 10,000 to 100,000 tokens.' },
  { id: 'coding', label: 'Coding', benchmark: 'Terminal-Bench 4.1', detail: 'Task success on agentic coding and terminal workflows.' },
  { id: 'thesis', label: 'Thesis & research', benchmark: 'Scientific reading and synthesis', detail: 'Paper comprehension, figures, and source-grounded synthesis.' },
]

const releases = models.filter(model => model.stage === 'current' && model.releaseDate)
  .sort((a, b) => (b.releaseDate ?? '').localeCompare(a.releaseDate ?? ''))
const publications = dashboardResults.filter(result => result.publishedAt)
  .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))

export default function Dashboard() {
  const [category, setCategory] = useState<Journey>('documents')
  const [archive, setArchive] = useState(false)
  const [previews, setPreviews] = useState(false)
  const [sort, setSort] = useState<'score' | 'name'>('score')
  const [legacy, setLegacy] = useState(false)
  const [reviewDue, setReviewDue] = useState(false)

  useEffect(() => {
    setReviewDue(Date.now() - Date.parse(reviewDate) >= 7 * 24 * 60 * 60 * 1000)
    function sync() {
      const params = new URLSearchParams(location.search)
      const tab = categories.find(item => item.id === params.get('category'))
      setCategory(tab?.id ?? 'documents')
      setArchive(params.get('view') === 'archive')
      setPreviews(params.get('previews') === '1')
      setLegacy(['journey', 'task', 'material'].some(key => params.has(key)))
    }
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  function update(next: Journey, historyView: boolean, includePreviews: boolean) {
    const url = new URL(location.href)
    url.searchParams.set('category', next)
    historyView ? url.searchParams.set('view', 'archive') : url.searchParams.delete('view')
    includePreviews ? url.searchParams.set('previews', '1') : url.searchParams.delete('previews')
    window.history.pushState(null, '', url)
    setCategory(next)
    setArchive(historyView)
    setPreviews(includePreviews)
  }

  if (legacy) return <Guide />

  const selected = categories.find(item => item.id === category)!
  const roster = models.filter(model => archive ? model.stage === 'archive' : model.stage === 'current' || (previews && model.stage === 'preview'))
  const cohortRows = dashboardResults.filter(result => result.journey === category && roster.some(model => model.id === result.modelId))
  const comparable = cohortRows.length > 1 && cohortRows.every(result => result.cohort && result.cohort === cohortRows[0].cohort)
  const measured = comparable && sort === 'score'
    ? [...cohortRows].sort((a, b) => parseFloat(b.value) - parseFloat(a.value))
    : [...cohortRows].sort((a, b) => a.subject.localeCompare(b.subject))
  const missing = roster.filter(model => !cohortRows.some(result => result.modelId === model.id))
    .sort((a, b) => a.name.localeCompare(b.name))
  const relatedIds = new Set(tasks.filter(task => task.journey === category).flatMap(task => task.results))
  const historical = results.filter(result => legacyEvidenceIds.has(result.id) && relatedIds.has(result.id))
  const supporting = results.filter(result => !legacyEvidenceIds.has(result.id) && relatedIds.has(result.id))

  return (
    <main className="benchmark-home">
      <header className="site-header shell">
        <a className="brand" href="/" aria-label="ContextBoard home">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
          <span>context<span className="brand-light">board</span></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="/explore/">Evidence library</a><a href="/methodology/">Methodology</a>
          <a className="nav-compare" href="/compare/">Compare</a>
        </nav>
      </header>

      <div className="shell benchmark-content">
        <div className="benchmark-intro">
          <div><h1>AI benchmark dashboard</h1><p>See how models and agents perform on specific tasks, with sources and test conditions.</p></div>
          <p className="snapshot-stamp"><span>{reviewDue ? 'Review due · Last reviewed' : 'Catalog reviewed'}</span><time dateTime={reviewDate}>December 12, 2026</time></p>
        </div>

        <div className="benchmark-layout">
          <section className="benchmark-board glass-surface" aria-labelledby="benchmark-title">
            <div className="benchmark-tabs" role="group" aria-label="Benchmark category">
              {categories.map(item => <button key={item.id} type="button" aria-pressed={category === item.id} onClick={() => update(item.id, archive, previews)}>{item.label}</button>)}
            </div>
            <div className="benchmark-heading">
              <div>
                <h2 id="benchmark-title">{archive ? selected.label + ' archive' : selected.benchmark}</h2>
                <p>{archive ? 'Historical results grouped by their original test setup.' : selected.detail}</p>
              </div>
              <div className="benchmark-controls">
                <label><input type="checkbox" checked={archive} onChange={event => update(category, event.target.checked, previews)} /> Archive</label>
                {!archive && <label><input type="checkbox" checked={previews} onChange={event => update(category, false, event.target.checked)} /> Include previews</label>}
              </div>
            </div>
            {!archive && <p className="coverage-status" role="status">{measured.length} of {roster.length} tracked releases have a published result here. {comparable ? 'Scores share a benchmark scenario.' : 'No ranked comparison for this view.'}</p>}
            {archive ? (
              <ul className="benchmark-list">
                {[...measured, ...historical].map(result => <li key={result.id}><div><a href={`/subjects/${slug(result.subject)}/`}>{result.subject}</a><small>{result.benchmark} · {result.metric} · {result.date}</small></div><strong>{result.value}</strong></li>)}
                {!measured.length && !historical.length && <li>No historical scores are cataloged for this category.</li>}
              </ul>
            ) : (
              <div className="benchmark-scroll" role="region" aria-label="Benchmark results" tabIndex={0}>
                <table className="benchmark-table">
                  <thead><tr><th scope="col" aria-sort={sort === 'name' && comparable ? 'ascending' : undefined}>{comparable ? <button onClick={() => setSort('name')}>Tested subject ↓</button> : 'Tested subject'}</th><th scope="col" aria-sort={sort === 'score' && comparable ? 'descending' : undefined}>{comparable ? <button onClick={() => setSort('score')}>Score ↓</button> : 'Result'}</th><th scope="col">Evidence</th></tr></thead>
                  <tbody>
                    {measured.map(result => (
                      <tr key={result.id}>
                        <th scope="row"><a href={`/subjects/${slug(result.subject)}/`}>{result.subject}</a><small>{result.kind} · {result.benchmark}</small></th>
                        <td><strong>{result.value}</strong><small>{result.metric}</small>{comparable && <span className="score-track" aria-hidden="true"><span style={{ width: result.value }} /></span>}</td>
                        <td><a href={result.source}>{result.attribution} ↗</a><small>{result.date} · Evaluation date unavailable</small></td>
                      </tr>
                    ))}
                    {missing.map(model => <tr key={model.id}><th scope="row"><a href={`/subjects/${model.id}/`}>{model.name}</a><small>{model.provider}{model.stage === 'preview' ? ' · Preview' : ''}</small></th><td colSpan={2} className="missing-score">No comparable result yet</td></tr>)}
                  </tbody>
                </table>
              </div>
            )}
            {!archive && supporting.length > 0 && <details className="benchmark-background"><summary>Related evidence and benchmark coverage</summary><ul>{supporting.map(result => <li key={result.id}><a href={`/benchmarks/${slug(result.benchmark)}/`}>{result.benchmark}</a><p>{result.scope}</p></li>)}</ul></details>}
          </section>

          <aside className="benchmark-sidebar" aria-label="Latest activity">
            <section className="glass-surface benchmark-feed">
              <h2>Recent model releases</h2>
              <ul>{releases.map(model => <li key={model.id}><div><a href={`/subjects/${model.id}/`}>{model.name}</a><small>{model.provider}</small></div><time dateTime={model.releaseDate!}>{model.releaseDate}</time></li>)}</ul>
              <small>Release dates verified from provider sources.</small>
            </section>
            <section className="glass-surface benchmark-feed">
              <h2>Recently published results</h2>
              <ul>{publications.map(result => <li key={result.id}><div><a href={`/benchmarks/${slug(result.benchmark)}/`}>{result.benchmark}</a><small>{result.subject} · {result.value}</small></div><time dateTime={result.publishedAt!}>{result.publishedAt}</time></li>)}</ul>
              <small>Publication dates reflect the original source.</small>
            </section>
            <a className="guide-link" href={`/guide/?journey=${category}#guide`}>Find evidence for your task <span aria-hidden="true">→</span></a>
          </aside>
        </div>
      </div>
    </main>
  )
}
