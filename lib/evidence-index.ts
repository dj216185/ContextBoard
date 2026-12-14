import { results } from './catalog'
import { dashboardResults, legacyEvidenceIds, models } from './benchmark-dashboard'

export const allResults = [...dashboardResults, ...results]

export function isArchived(id: string) {
  const run = dashboardResults.find(result => result.id === id)
  return legacyEvidenceIds.has(id) || Boolean(run && models.some(model => model.id === run.modelId && model.stage === 'archive'))
}
