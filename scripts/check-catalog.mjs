import assert from 'node:assert/strict'
import { tasks, results } from '../lib/catalog.ts'
import { dashboardResults, models, legacyEvidenceIds } from '../lib/benchmark-dashboard.ts'

const allResults = [...dashboardResults, ...results]
const ids = new Set(allResults.map(result => result.id))
const modelIds = new Set(models.map(model => model.id))
assert.equal(ids.size, allResults.length, 'Result IDs must be unique')
assert.equal(modelIds.size, models.length, 'Model IDs must be unique')
for (const id of legacyEvidenceIds) assert.ok(ids.has(id), 'Unknown archive result ' + id)
for (const result of dashboardResults) {
  assert.ok(modelIds.has(result.modelId), 'Unknown release for ' + result.id)
  if (result.cohort) assert.match(result.value, /^\d+(\.\d+)?%$/, result.id + ' needs a percentage score')
}
assert.equal(new Set(tasks.map(task => task.id)).size, tasks.length, 'Task IDs must be unique')
for (const result of allResults) {
  for (const key of ['id', 'subject', 'metric', 'value', 'scope', 'limitation', 'benchmark', 'attribution', 'date']) {
    assert.ok(result[key]?.trim(), result.id + ' missing ' + key)
  }
  assert.equal(new URL(result.source).protocol, 'https:', result.id + ' needs an HTTPS source')
}
for (const task of tasks) {
  assert.ok(task.summary && task.check, task.id + ' needs guidance')
  for (const id of task.results) assert.ok(ids.has(id), task.id + ' references missing result ' + id)
}
console.log('Validated ' + tasks.length + ' tasks, ' + models.length + ' release records and ' + allResults.length + ' evidence records.')
