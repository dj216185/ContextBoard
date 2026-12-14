'use client'

import { useState } from 'react'
import data from '../lib/data/arena.json'
import './decision-tools.css'

const exercises: Record<string, { prompt: string; checks: string[] }> = {
  websites: { prompt: 'Create a responsive landing page for a local community event. Include a clear headline, event details, an accessible registration button, and a mobile-friendly layout. Explain how to run it.', checks: ['Run the page and resize it for a phone.', 'Try the page with a keyboard and check the text is readable.', 'Check whether the result follows the brief and is easy to edit.'] },
  coding: { prompt: 'Help me implement a small feature in an existing project: add a search box that filters a list as the user types. Explain the changes, handle an empty result, and suggest how to test it.', checks: ['Run the code in a project with a representative list.', 'Try empty input, no matches, and mixed-case searches.', 'Check whether the explanation and changes are easy to maintain.'] },
  documents: { prompt: 'Read the document I provide. Summarize its main points, list any decisions and open questions, and cite the relevant section for each. Say when the document does not contain an answer.', checks: ['Use the same document with each model.', 'Check citations and details against the original.', 'Look for missing context and unsupported claims.'] },
  search: { prompt: 'Research a question I provide using recent, reliable sources. Summarize the answer, link to the sources for important claims, and identify any uncertainty or disagreement.', checks: ['Ask each model the same question with web search enabled.', 'Open the sources and verify key claims and dates.', 'Compare coverage, clarity, and acknowledged uncertainty.'] },
  conversations: { prompt: 'Help me plan a realistic week for a personal goal. Start by asking about my constraints, then suggest a manageable plan and adjust it when I give feedback.', checks: ['Give each model the same goal and constraints.', 'Offer the same correction or change of plans.', 'Compare how well each response remembers and uses your feedback.'] },
}
const labels: Record<string, string> = { websites: 'Build a website', coding: 'Work on code', documents: 'Read documents', search: 'Research the web', conversations: 'Have a conversation' }
const providers: Record<string, string> = { openai: 'OpenAI', anthropic: 'Anthropic', google: 'Google', alibaba: 'Alibaba', minimax: 'MiniMax', meta: 'Meta', xai: 'xAI', amazon: 'Amazon', baidu: 'Baidu', moonshot: 'Moonshot AI', deepseek: 'DeepSeek', stepfun: 'StepFun' }
const name = (id: string) => providers[id] ?? id

export interface DecisionToolsProps {
  task: string
  taskLabel: string
  pair: [string, string]
  boards: typeof data.boards
}

export default function DecisionTools({ task, taskLabel, pair, boards }: DecisionToolsProps) {
  const [copyStatus, setCopyStatus] = useState('')
  const exercise = exercises[task] ?? exercises.websites

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(exercise.prompt)
      setCopyStatus('Prompt copied.')
    } catch {
      setCopyStatus('Could not copy automatically. Select the prompt and copy it instead.')
    }
  }

  function downloadReport() {
    const lines = [
      '# ContextBoard comparison report', '',
      `Providers: ${name(pair[0])} and ${name(pair[1])}`, '',
      'One leading tested model per provider in each task. Scores are comparable within a task, not across tasks.',
      'Ranges are individual model intervals, not a head-to-head significance test. Missing providers are outside this snapshot’s collected rows.', '',
    ]
    for (const board of boards) {
      lines.push(`## ${labels[board.id] ?? board.id}`, '', `Published: ${board.date}`, `Source: ${board.source}`, '')
      for (const id of pair) {
        const row = board.rows.find(item => item.provider === id)
        lines.push(row
          ? `- ${name(id)}: ${row.model} — ${Math.round(row.score)} points (range ${Math.round(row.low)}–${Math.round(row.high)})`
          : `- ${name(id)}: Outside this snapshot’s top providers`)
      }
      lines.push('')
    }
    lines.push('Source: Arena Leaderboard Dataset (https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).', 'ContextBoard selects one row per provider and rounds displayed values.', '')
    const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'contextboard-comparison.md'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return <section className="glass-surface decision-tools" id="try-it" aria-labelledby="decision-tools-title">
    <div className="decision-tools-heading">
      <div><span className="decision-tools-eyebrow">Make it practical</span><h2 id="decision-tools-title">Try it for yourself</h2><p>Use the same task with each model, then compare the results against what matters to you.</p></div>
      <button type="button" className="decision-tools-button" onClick={downloadReport}>Download comparison report <span aria-hidden="true">↓</span></button>
    </div>
    <div className="decision-tools-grid">
      <div className="decision-prompt"><h3>Starter prompt · {taskLabel}</h3><p>{exercise.prompt}</p><button type="button" className="decision-tools-button" onClick={copyPrompt}>Copy prompt</button><span className="decision-copy-status" role="status">{copyStatus}</span></div>
      <div className="decision-checklist"><h3>What to look for</h3><p>Check each step as you compare.</p><ul key={task}>{exercise.checks.map(check => <li key={check}><label><input type="checkbox" /> <span>{check}</span></label></li>)}</ul></div>
    </div>
  </section>
}
