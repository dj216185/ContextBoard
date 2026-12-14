'use client';

import { useEffect, useState } from 'react';
import { tasks } from '../lib/catalog';
import { allResults as results } from '../lib/evidence-index';

type Journey = 'documents' | 'coding' | 'thesis';
const journeys: { id: Journey; name: string; description: string; icon: string }[] = [
  { id: 'documents', name: 'Long documents', description: 'Reports, contracts, and complex files', icon: '\u25a4' },
  { id: 'coding', name: 'Coding', description: 'Codebases, changes, and debugging', icon: '\u2318' },
  { id: 'thesis', name: 'Research & thesis', description: 'Papers, synthesis, and writing', icon: '\u2733' },
];
const materials = ['unknown', 'text', 'tables', 'figures', 'scans', 'mixed'] as const;
type Material = (typeof materials)[number];

export default function Guide() {
  const [journey, setJourney] = useState<Journey>('documents');
  const [selected, setSelected] = useState('');
  const [material, setMaterial] = useState<Material>('unknown');
  const [invalid, setInvalid] = useState(false);
  useEffect(() => {
    const read = () => {
      const params = new URLSearchParams(window.location.search);
      const requested = params.get('journey');
      const requestedTask = params.get('task');
      const requestedMaterial = params.get('material');
      const validJourney = !requested || journeys.some((item) => item.id === requested);
      const next = validJourney && requested ? requested as Journey : 'documents';
      const available = tasks.filter((item) => item.journey === next);
      const task = available.find((item) => item.id === requestedTask) || available[0];
      const validMaterial = !requestedMaterial || (materials as readonly string[]).includes(requestedMaterial);
      setInvalid(!validJourney || Boolean(requestedTask && !available.some((item) => item.id === requestedTask)) || !validMaterial || Boolean(requestedMaterial && next !== 'documents'));
      setJourney(next);
      setSelected(task?.id || '');
      setMaterial(validMaterial && next === 'documents' && requestedMaterial ? requestedMaterial as Material : 'unknown');
    };
    read();
    window.addEventListener('popstate', read);
    return () => window.removeEventListener('popstate', read);
  }, []);
  const update = (nextJourney: Journey, taskId?: string, nextMaterial: Material = 'unknown') => {
    const task = tasks.find((item) => item.journey === nextJourney && item.id === taskId) || tasks.find((item) => item.journey === nextJourney);
    setJourney(nextJourney);
    setSelected(task?.id || '');
    setMaterial(nextMaterial);
    setInvalid(false);
    const params = new URLSearchParams();
    params.set('journey', nextJourney);
    if (task) params.set('task', task.id);
    if (nextJourney === 'documents' && nextMaterial !== 'unknown') params.set('material', nextMaterial);
    window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}#guide`);
  };
  const available = tasks.filter((item) => item.journey === journey);
  const active = available.find((item) => item.id === selected) || available[0];
  const evidence = active ? active.results.map((id) => results.find((item) => item.id === id)).filter((item): item is (typeof results)[number] => Boolean(item)) : [];
  const visualMaterial = journey === 'documents' && ['scans', 'tables', 'figures', 'mixed'].includes(material);

  return <main>
    <header className="site-header shell">
      <a className="brand" href="/" aria-label="ContextBoard home"><span className="brand-mark"><i /><i /><i /><i /></span><span>context<span className="brand-light">board</span><small>AI, IN CONTEXT</small></span></a>
      <nav aria-label="Main navigation"><a href="/explore/">Explore evidence</a><a href="/methodology/">Our approach</a><a className="nav-compare" href="/compare/">Compare models <span aria-hidden="true">{'\u2197'}</span></a></nav>
    </header>
    <section className="hero shell">
      <div className="hero-copy"><div className="eyebrow"><span className="spark">{'\u2733'}</span> A GUIDE TO AI EVIDENCE</div><h1>Find the right AI<br /><em>for the work at hand.</em></h1><p>Start with what you are trying to do. Explore published evidence, understand its limits, and decide what to test for yourself.</p><a className="primary-button" href="#guide">Find your starting point <span aria-hidden="true">{'\u2198'}</span></a><div className="hero-note"><span>{'\u2726'}</span> No account or file upload needed.</div></div>
      <div className="hero-art" aria-hidden="true"><div className="orb orb-one" /><div className="orb orb-two" /><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="art-card card-back"><span>EXAMPLE TASK</span><div className="art-line long" /><div className="art-line" /><div className="art-line short" /></div><div className="art-card card-front"><div className="card-top"><span>{'\u2733'}</span><span>EXAMPLE QUESTION</span><span>{'\u2197'}</span></div><div className="card-heading">Find a fact<br /><em>in a report.</em></div><div className="card-bottom"><span className="mini-dots">{'\u25cf \u25cf \u25cf'}</span><span>RETRIEVAL EVIDENCE<br />AND ITS LIMITS</span></div></div><span className="art-star star-one">{'\u2733'}</span><span className="art-star star-two">{'\u2727'}</span></div>
    </section>
    <section className="guide-section" id="guide"><div className="shell"><div className="section-heading"><div><div className="eyebrow"><span className="spark">{'\u2733'}</span> THE TASK-FIRST GUIDE</div><h2>What are you working on<span>?</span></h2><p>Choose a workflow, then a task to see relevant evidence and a practical check.</p></div></div>
      {invalid && <div className="recovery" role="alert">This link contains a selection we could not find. We have shown a starting point instead. <button onClick={() => update('documents')}>Reset the guide</button></div>}
      <div className="journey-grid" role="group" aria-label="Choose a workflow">{journeys.map((item) => <button key={item.id} className={`journey-card ${journey === item.id ? 'active' : ''}`} onClick={() => update(item.id)} aria-pressed={journey === item.id}><span className="journey-top"><span className="journey-icon">{item.icon}</span><span className="journey-number" aria-hidden="true">{'\u2197'}</span></span><strong>{item.name}</strong><span className="journey-description">{item.description}</span><span className="selected-line">{journey === item.id ? 'SELECTED' : 'EXPLORE WORKFLOW'} <span aria-hidden="true">{'\u2192'}</span></span></button>)}</div>
      <div className="workspace"><div className="workspace-intro"><div className="eyebrow"><span className="spark">{'\u2733'}</span> CHOOSE A TASK</div><h3>What do you need<br /><em>help with?</em></h3><p>Different tasks call for different evidence. Choose the closest match.</p>{journey === 'documents' && <div className="material-control"><label htmlFor="material">What is in your documents? <span>Optional</span></label><p>Visual material may need evidence beyond text retrieval.</p><select id="material" value={material} onChange={(event) => update(journey, active?.id, event.target.value as Material)}>{materials.map((item) => <option value={item} key={item}>{item === 'unknown' ? 'Not sure / any' : item[0].toUpperCase() + item.slice(1)}</option>)}</select></div>}</div><div className="task-list" role="group" aria-label="Choose a task">{available.map((task, index) => <button key={task.id} className={`task-option ${active?.id === task.id ? 'active' : ''}`} onClick={() => update(journey, task.id, material)} aria-pressed={active?.id === task.id}><span className="task-index">{String(index + 1).padStart(2, '0')}</span><span><strong>{task.label}</strong><small>{task.summary}</small></span><span className="task-arrow" aria-hidden="true">{'\u2197'}</span></button>)}</div></div>
      {active && <section className="evidence" aria-live="polite"><div className="evidence-heading"><div><div className="eyebrow"><span className="spark">{'\u2733'}</span> YOUR STARTING POINT</div><h3>What the <em>evidence says.</em></h3><p>Available evidence for <strong>{active.label.toLowerCase()}</strong>.</p></div></div>{visualMaterial && <div className="material-warning"><strong>Evidence gap for {material}:</strong> Text-based results do not establish how well a tool reads visual material{material === 'scans' ? ' or performs OCR on scanned pages' : ''}. Test representative pages and check the original source.</div>}<div className="evidence-grid"><div className="evidence-main"><div className="panel-label"><span>THE EVIDENCE</span><span>{'\u2197'}</span></div>{evidence.length ? evidence.map((item) => <article className="result" key={item.id}><div className="result-meta">{item.benchmark} {'\u00b7'} {item.date}</div><h4>{item.subject}</h4><p className="result-value">{item.value} <span>{item.metric}</span></p><p>{item.scope}</p><p className="limitation"><strong>Keep in mind</strong> {item.limitation}</p><a href={item.source} target="_blank" rel="noreferrer">Read the source {'\u2197'}</a><small>Evaluated by {item.attribution}{item.cohort ? ` \u00b7 ${item.cohort}` : ''}</small></article>) : <div className="empty"><h4>More evidence is needed.</h4><p>We do not have enough directly relevant evidence in this collection to recommend a specific option for this task yet.</p></div>}</div><aside className="check-panel"><div className="panel-label"><span>BEFORE YOU DECIDE</span><span>{'\u2733'}</span></div><h4>Try it on your work.</h4><p>{active.check}</p><div className="check-divider" /><p className="check-small">Benchmarks are useful signals, not guarantees. Try a representative example from your own workflow before committing.</p><a href="/methodology/">How we read evidence <span>{'\u2197'}</span></a></aside></div><div className="evidence-footer"><span>Continue exploring</span><a href="/explore/">Explore all evidence {'\u2192'}</a><a href="/compare/">Compare models {'\u2192'}</a></div></section>}
    </div></section>
    <footer className="shell footer"><a className="footer-brand" href="/">{'\u2733'} &nbsp;contextboard</a><span>AI EVIDENCE FOR YOUR WORK</span><div><a href="/explore/">Evidence</a><a href="/methodology/">Methodology</a><a href="/compare/">Compare</a></div></footer>
  </main>;
}
