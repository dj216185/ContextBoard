import Link from 'next/link';
import './routes.css';

export const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function EvidenceShell({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: React.ReactNode }) {
  return <main className="evidence-shell"><nav className="evidence-nav" aria-label="Evidence navigation"><Link className="evidence-brand" href="/">◈ ContextBoard</Link><div><Link href="/explore/">Explore evidence</Link><Link href="/compare/">Compare</Link><Link href="/methodology/">Our approach</Link></div></nav><header className="evidence-heading"><span className="evidence-eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></header>{children}<footer className="evidence-footer"><Link href="/">← Back to your task</Link><span>Evidence, with context. Always.</span></footer></main>;
}

export function ResultCard({ result }: { result: { id: string; subject: string; metric: string; value: string; scope: string; limitation: string; source: string; benchmark: string; attribution: string; date: string; cohort: string | null } }) {
  return <article className="evidence-card" id={result.id}><div className="evidence-card-top"><span className="evidence-tag">{result.attribution}</span><span>{result.date}</span></div><h3><Link href={`/subjects/${slug(result.subject)}/`}>{result.subject}</Link></h3><div className="evidence-score">{result.value}<span>{result.metric}</span></div><p>{result.scope}</p><div className="evidence-caution"><strong>Keep in mind</strong><p>{result.limitation}</p></div><div className="evidence-card-links"><Link href={`/benchmarks/${slug(result.benchmark)}/`}>{result.benchmark} ↗</Link><a href={result.source} target="_blank" rel="noreferrer">Read source ↗</a></div></article>;
}
