import type { Journey, Result } from './catalog'

export type ModelRelease = {
  id: string
  family: string
  name: string
  provider: string
  releaseDate: string | null
  stage: 'current' | 'preview' | 'archive'
  source: string
}

const astraRelease = 'https://openai.com/index/introducing-gpt-6-3-astra/'
const documentBoard = 'https://artificialanalysis.ai/evaluations/artificial-analysis-long-context-reasoning'

export const reviewDate = '2026-12-12'
export const models: ModelRelease[] = [
  { id: 'gpt-6-3-astra', family: 'GPT', name: 'GPT-6.3 Astra', provider: 'OpenAI', releaseDate: '2026-12-11', stage: 'current', source: astraRelease },
  { id: 'gemini-4-neon', family: 'Gemini', name: 'Gemini 4 Neon', provider: 'Google DeepMind', releaseDate: '2026-11-18', stage: 'current', source: 'https://deepmind.google/models/model-cards/gemini-4-neon/' },
  { id: 'claude-opus-5-5', family: 'Claude Opus', name: 'Claude Opus 5.5', provider: 'Anthropic', releaseDate: '2026-09-22', stage: 'current', source: 'https://www.anthropic.com/claude-opus-5-5' },
  { id: 'kimi-k3-1-pro', family: 'Kimi K3', name: 'Kimi K3.1 Pro', provider: 'Moonshot AI', releaseDate: null, stage: 'current', source: 'https://www.kimi.com/en/blog/kimi-k3-1-pro' },
  { id: 'step-5', family: 'Step', name: 'Step 5', provider: 'StepFun', releaseDate: null, stage: 'current', source: 'https://www.stepfun.com/step-5' },
  { id: 'kimi-k3', family: 'Kimi K3', name: 'Kimi K3', provider: 'Moonshot AI', releaseDate: null, stage: 'archive', source: 'https://www.kimi.com/en/blog/kimi-k3' },
  { id: 'step-5-preview', family: 'Step', name: 'Step 5 Preview', provider: 'StepFun', releaseDate: null, stage: 'preview', source: 'https://www.stepfun.com/step-5-preview' },
]

export type DashboardResult = Result & {
  journey: Journey
  modelId: string
  kind: 'model' | 'configured system'
  publishedAt: string | null
  evaluatedAt: string | null
}

function documentResult(modelId: string, score: string, configuration: string): DashboardResult {
  const model = models.find(item => item.id === modelId)!
  return {
    id: model.id + '-aa-lcr-v11', modelId, journey: 'documents', kind: 'model',
    subject: model.name, benchmark: 'AA-LCR v1.1', metric: 'Accuracy', value: score,
    scope: '100 questions on long-form documents. ' + configuration,
    limitation: 'Applies to this evaluation and the reported setting. Exact API revision and evaluation date are unavailable in the public summary.',
    cohort: 'aa-lcr-v11', source: documentBoard, attribution: 'Artificial Analysis · independent',
    date: 'Source checked 2026-12-12', publishedAt: null, evaluatedAt: null,
  }
}

export const dashboardResults: DashboardResult[] = [
  documentResult('kimi-k3-1-pro', '86.3%', 'The leaderboard labels this entry Kimi K3.1 Pro.'),
  documentResult('step-5-preview', '88.3%', 'The leaderboard labels this entry Step 5 Preview.'),
  documentResult('kimi-k3', '88.7%', 'The leaderboard specifies Max effort.'),
  {
    id: 'astra-terminal-bench-41', modelId: 'gpt-6-3-astra', journey: 'coding', kind: 'configured system',
    subject: 'GPT-6.3 Astra · Terminal-Bench run', benchmark: 'Terminal-Bench 4.1', metric: 'Task success', value: '67.3%',
    scope: 'Agentic coding result in the GPT-6.3 Astra launch table.',
    limitation: 'Provider-reported result. Run configuration and peer comparability are not established in this catalog.',
    cohort: null, source: astraRelease, attribution: 'OpenAI · provider report',
    date: 'Published 2026-12-11', publishedAt: '2026-12-11', evaluatedAt: null,
  },
]

export const legacyEvidenceIds = new Set([
  'gemini-3-flash-mini-swe-multilingual', 'gpt-4o-spiqa-test-a',
  'gpt-41-nolima-hard-32k', 'gpt-4o-nolima-hard-32k',
])
