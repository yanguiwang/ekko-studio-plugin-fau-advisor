import { test } from 'node:test'
import assert from 'node:assert/strict'
import { apply } from '../server.mjs'
import { DOC_IDS } from '../lib/knowledge.mjs'

/** Minimal host double: records registrations, exposes the same call shapes the host uses. */
function setup() {
  const rpc = new Map()
  const tools = new Map()
  apply({
    extensions: {
      rpc: { register: (name, fn) => { rpc.set(name, fn); return () => rpc.delete(name) } },
      tools: { register: tool => { tools.set(tool.name, tool); return () => tools.delete(tool.name) } },
    },
  })
  return {
    callRpc: (name, input) => rpc.get(name)(input, { identity: { userId: '1', profile: 'default' } }),
    callTool: (name, input) => tools.get(name).execute(input, { identity: { userId: '1', profile: 'default' } }),
    rpc,
    tools,
  }
}

test('registers the declared rpc endpoints and tools', () => {
  const { rpc, tools } = setup()
  assert.deepEqual([...rpc.keys()].sort(), ['list-docs', 'read-doc', 'search'])
  assert.deepEqual([...tools.keys()].sort(), ['advise', 'read', 'search'])
  for (const tool of tools.values()) assert.equal(tool.readOnly, true)
})

test('list-docs and read-doc serve the workbench', async () => {
  const { callRpc } = setup()
  const listing = await callRpc('list-docs', null)
  assert.deepEqual(listing.docs.map(doc => doc.id), DOC_IDS)
  const doc = await callRpc('read-doc', { doc: 'fa-manufacturing-one-table' })
  assert.ok(doc.content.includes('三条最该记住的'))
  await assert.rejects(callRpc('read-doc', { doc: 'unknown-doc' }), /not in enum/)
  await assert.rejects(callRpc('read-doc', {}), /missing doc/)
  await assert.rejects(callRpc('list-docs', { extra: 1 }), /expected null/)
})

test('search rpc validates input and returns ranked matches', async () => {
  const { callRpc } = setup()
  const result = await callRpc('search', { query: 'V 槽基片必须盯死的指标', limit: 3 })
  assert.ok(result.matches.length > 0 && result.matches.length <= 3)
  assert.ok(result.matches.every(match => typeof match.snippet === 'string' && match.snippet.length > 0))
  await assert.rejects(callRpc('search', { query: '' }), /invalid length/)
  await assert.rejects(callRpc('search', { query: 'x', limit: 99 }), /outside range/)
  await assert.rejects(callRpc('search', { query: 'x', nope: true }), /unknown property/)
})

test('advise returns guidance, scope discipline and cited passages', async () => {
  const { callTool } = setup()
  const result = await callTool('advise', { question: '新一批 FAU 上机后对准功率比基线低了 1 dB，端面检测全过，帮我按排查表走一遍' })
  assert.equal(result.ok, true)
  assert.ok(result.content.includes('顾问工作流与输出规范'))
  assert.ok(result.content.includes('数据口径纪律'))
  assert.ok(result.data.matches.length > 0)
  assert.ok(result.data.matches[0].docId === 'fau-power-low-troubleshooting' || result.data.guidance.includes('工作流程'))
  assert.ok(result.data.dataScope.includes('口径'))
})

test('advise accepts optional context and still validates the question', async () => {
  const { callTool } = setup()
  const withContext = await callTool('advise', { question: 'IL 压不下去', context: '端面干净，红光笔无异常' })
  assert.equal(withContext.ok, true)
  const tooShort = await callTool('advise', { question: 'x' })
  assert.equal(tooShort.ok, false)
  assert.match(tooShort.error, /invalid length/)
  const wrongType = await callTool('advise', { question: 42 })
  assert.equal(wrongType.ok, false)
})

test('tools fail loudly instead of inventing an answer', async () => {
  const { callTool } = setup()
  const unknownDoc = await callTool('read', { doc: 'no-such-doc' })
  assert.equal(unknownDoc.ok, false)
  assert.match(unknownDoc.error, /not in enum/)
  assert.equal(unknownDoc.data, undefined)
  const noMatch = await callTool('search', { query: 'zzzz-不存在-qqqq' })
  assert.equal(noMatch.ok, true)
  assert.deepEqual(noMatch.data.matches, [])
})

test('read tool returns the full document text', async () => {
  const { callTool } = setup()
  const result = await callTool('read', { doc: 'fau-v-groove-substrate-process' })
  assert.equal(result.ok, true)
  assert.ok(result.content.includes('4.4 故障对照表'))
  assert.equal(result.data.id, 'fau-v-groove-substrate-process')
})
