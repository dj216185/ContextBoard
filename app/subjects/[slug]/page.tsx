import { notFound } from 'next/navigation'
import { models, reviewDate } from '../../../lib/benchmark-dashboard'
import { allResults, isArchived } from '../../../lib/evidence-index'
import { EvidenceShell, ResultCard, slug } from '../../explore/route-ui'

export function generateStaticParams() {
  const ids = new Set([...models.map(model => model.id), ...allResults.map(result => slug(result.subject))])
  return [...ids].map(id => ({ slug: id }))
}

export default async function SubjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: id } = await params
  const model = models.find(item => item.id === id)
  const entries = allResults.filter(result => slug(result.subject) === id)
  if (!model && !entries.length) notFound()
  const configuration = entries.find(result => 'modelId' in result)
  const base = configuration && 'modelId' in configuration
    ? models.find(item => item.id === configuration.modelId)
    : undefined
  const historical = model?.stage === 'archive' || (entries.length > 0 && entries.every(result => isArchived(result.id)))
  return (
    <EvidenceShell
      eyebrow={model ? 'Model release' : base ? 'Evaluated configuration' : 'Evidence subject'}
      title={model?.name ?? entries[0].subject}
      description={model ? model.provider + ' · ' + model.family + ' family' : 'Published evidence scoped to this subject and its tested setup.'}
    >
      <div className="evidence-content">
        {model && <div className="evidence-note">
          <p>{historical ? 'Historical release' : model.stage === 'preview' ? 'Preview release' : 'Current tracked release'} · {model.releaseDate ?? 'Exact release date unconfirmed'}</p>
          <p><a href={model.source}>Provider announcement ↗</a> · Reviewed {reviewDate}</p>
        </div>}
        {base && !model && <p className="evidence-note">Model used in this configuration: <a href={`/subjects/${base.id}/`}>{base.name}</a>.</p>}
        {model && allResults.some(result => 'modelId' in result && result.modelId === model.id && result.subject !== model.name) &&
          <p className="evidence-note">Evaluated configurations: {allResults.filter(result => 'modelId' in result && result.modelId === model.id && result.subject !== model.name).map(result => <a key={result.id} href={`/subjects/${slug(result.subject)}/`}>{result.subject} ↗</a>)}</p>}
        {historical && <p className="evidence-note">This profile is in the archive.</p>}
        {entries.length ? <div className="evidence-grid">{entries.map(result => <ResultCard key={result.id} result={result} />)}</div>
          : <p className="evidence-empty">No comparable model-level result yet.</p>}
        {!!entries.length && <p><a className="evidence-button" href={`/compare/?subjects=${id}`}>Compare this subject ↗</a></p>}
      </div>
    </EvidenceShell>
  )
}