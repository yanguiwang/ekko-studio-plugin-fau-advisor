import { test } from 'node:test'
import assert from 'node:assert/strict'
import { tokenize, splitBlocks, stripFrontmatter, sectionText, createKnowledge, DOC_IDS } from '../lib/knowledge.mjs'

const knowledge = createKnowledge()

test('tokenize splits CJK into bigrams and keeps latin terms', () => {
  const tokens = tokenize('端面全过但 IL 压不下去')
  assert.ok(tokens.includes('端面'))
  assert.ok(tokens.includes('压不'))
  assert.ok(tokens.includes('il'))
  assert.ok(!tokens.includes('的'))
  assert.deepEqual(tokenize(''), [])
})

test('splitBlocks keeps heading text so a snippet carries its context', () => {
  const content = '# T\n\nintro\n\n## A\n\nbody\n\n## B\n\nmore\n'
  const blocks = splitBlocks(content)
  assert.deepEqual(blocks.map(block => block.heading), ['T', 'A', 'B'])
  assert.ok(blocks[1].text.startsWith('## A'))
})

test('stripFrontmatter removes only a leading YAML block', () => {
  assert.equal(stripFrontmatter('---\nname: x\n---\n# Title\n'), '# Title\n')
  assert.equal(stripFrontmatter('# Title\n\n---\n'), '# Title\n\n---\n')
})

test('sectionText returns the verbatim section body', () => {
  const text = sectionText('# T\n\n## A\n\nline1\nline2\n\n## B\n\nother\n', 'A')
  assert.ok(text.startsWith('## A'))
  assert.ok(text.includes('line2'))
  assert.ok(!text.includes('other'))
})

test('every bundled document loads, has a title and non-empty content', () => {
  const docs = knowledge.listDocs()
  assert.equal(docs.length, DOC_IDS.length)
  for (const doc of docs) {
    assert.ok(doc.title.length > 0, `${doc.id} needs a title`)
    assert.ok(doc.charCount > 200, `${doc.id} looks empty`)
    assert.ok(doc.sectionCount >= 1)
  }
})

test('readDoc returns the exact stored text and rejects unknown ids', () => {
  const doc = knowledge.readDoc('fau-power-low-troubleshooting')
  assert.ok(doc.content.includes('STEP 0 确认基线可比'))
  assert.throws(() => knowledge.readDoc('nope'), /未知知识文档/)
})

test('search ranks the documented section for known field questions', () => {
  const byEnd = knowledge.search('端面全过但插损压不下去', 3)
  assert.ok(byEnd.matches.some(match => match.section === '4.1 问题陈述'))
  const byPower = knowledge.search('新 FAU 对准功率比基线低 1 dB 怎么排查', 3)
  assert.equal(byPower.matches[0].docId, 'fau-power-low-troubleshooting')
  const byPitch = knowledge.search('16 通道节距累积怎么算', 3)
  assert.ok(byPitch.matches.some(match => match.section.includes('节距累积')))
})

test('search returns an empty set instead of guessing when nothing matches', () => {
  const result = knowledge.search('zzzz-不存在的术语-qqqq', 5)
  assert.deepEqual(result.matches, [])
  assert.equal(result.totalDocs, DOC_IDS.length)
})

test('search clamps the limit into the declared range', () => {
  assert.equal(knowledge.search('胶', 0).matches.length, 1)
  assert.ok(knowledge.search('胶', 999).matches.length <= 12)
})

test('extract joins only the requested headings', () => {
  const text = knowledge.extract('advisor-overview', ['输出规范'])
  assert.ok(text.startsWith('## 输出规范'))
  assert.ok(!text.includes('## 工作流程'))
})
