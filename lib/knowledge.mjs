import { readFileSync } from 'node:fs'

/**
 * 知识底座：与插件同包发布的 5 份脱敏方法论文档。
 * 内容原样保留，不做改写、摘要或数值重述——检索只做定位，不生成新知识。
 */
export const DOC_FILES = [
  { id: 'advisor-overview', file: 'advisor-overview.md', summary: '顾问总纲：核心能力、排查工作流、输出规范与数据口径纪律。' },
  { id: 'fa-manufacturing-one-table', file: 'fa-manufacturing-one-table.md', summary: '基片指标 ↔ 工序误差 ↔ 检测手段 ↔ 厂商卡位总览速查。' },
  { id: 'fau-v-groove-substrate-process', file: 'fau-v-groove-substrate-process.md', summary: 'V 槽玻璃基片四项必备指标、端面之外的内部缺陷、分布式回损检测（OFDR）与故障对照表。' },
  { id: 'fa-industry-chain-automation', file: 'fa-industry-chain-automation.md', summary: '穿纤／点胶／研磨三道工序各自锁定的误差、节距累积算例、跨基地复制与产业链分工。' },
  { id: 'fau-power-low-troubleshooting', file: 'fau-power-low-troubleshooting.md', summary: '新 FAU 对准功率比基线低 1 dB 以上的三步法排查与嫌疑对照表。' },
]

export const DOC_IDS = DOC_FILES.map(doc => doc.id)

const STOP_TOKENS = new Set(['的', '了', '是', '在', '和', '与', '及', '对', '为', '如何', '怎么', '什么', '哪些', '多少', '一下', '帮我', '我要', '请问', 'the', 'and', 'for', 'with', 'how', 'what'])

/** 中文按 2-gram 切分、英文与数字按整词切分；标点与空白不作为检索单元。 */
export function tokenize(query) {
  const text = String(query ?? '').toLowerCase()
  const tokens = new Set()
  for (const match of text.matchAll(/[a-z0-9][a-z0-9._@+-]*/g)) tokens.add(match[0])
  for (const segment of text.replace(/[^\u4e00-\u9fa5]+/g, ' ').trim().split(/\s+/)) {
    if (!segment) continue
    if (segment.length === 1) tokens.add(segment)
    else for (let i = 0; i + 1 < segment.length; i += 1) tokens.add(segment.slice(i, i + 2))
  }
  for (const stop of STOP_TOKENS) tokens.delete(stop)
  return [...tokens]
}

/** 按标题切块：块内保留标题行原文，便于回传时自带上文。 */
export function splitBlocks(content) {
  const blocks = []
  let current = { heading: '', text: [] }
  for (const line of content.split('\n')) {
    const heading = /^#{1,4}\s+(.*)$/.exec(line)
    if (heading) {
      if (current.text.join('\n').trim()) blocks.push(current)
      current = { heading: heading[1].trim(), text: [line] }
    } else current.text.push(line)
  }
  if (current.text.join('\n').trim()) blocks.push(current)
  return blocks.map(block => ({ heading: block.heading, text: block.text.join('\n').trim() }))
}

export function extractTitle(content, fallback) {
  const heading = /^#\s+(.*)$/m.exec(content)
  return heading ? heading[1].trim() : fallback
}

/** 剥离文件开头的 YAML frontmatter（skill 包装用元数据，不属于方法论正文）。 */
export function stripFrontmatter(content) {
  const match = /^---\r?\n[\s\S]*?\r?\n---\r?\n/.exec(content)
  return match ? content.slice(match[0].length) : content
}

/** 按标题名取章节原文（含标题行），找不到返回空字符串。 */
export function sectionText(content, headingName) {
  const blocks = splitBlocks(content)
  return blocks.filter(block => block.heading === headingName).map(block => block.text).join('\n\n')
}

function countOccurrences(haystack, needle) {
  let count = 0
  let cursor = 0
  for (;;) {
    const index = haystack.indexOf(needle, cursor)
    if (index === -1) return count
    count += 1
    cursor = index + needle.length
  }
}

function scoreBlock(block, tokens) {
  const heading = block.heading.toLowerCase()
  const haystack = `${heading}\n${block.text.toLowerCase()}`
  let score = 0
  let hit = 0
  for (const token of tokens) {
    const count = countOccurrences(haystack, token)
    if (!count) continue
    hit += 1
    score += 1 + Math.min(count - 1, 3) * 0.5
    if (heading.includes(token)) score += 2
  }
  if (!hit) return 0
  return score * (1 + hit / tokens.length)
}

function snippet(text, tokens, limit = 700) {
  const haystack = text.toLowerCase()
  let at = -1
  for (const token of tokens) {
    const index = haystack.indexOf(token)
    if (index !== -1 && (at === -1 || index < at)) at = index
  }
  if (at === -1 || text.length <= limit) return text.slice(0, limit)
  const start = Math.max(0, at - 160)
  const body = text.slice(start, start + limit)
  return `${start > 0 ? '…' : ''}${body}${start + limit < text.length ? '…' : ''}`
}

export function createKnowledge({ dir = null, files = DOC_FILES } = {}) {
  const dirUrl = dir ? new URL(dir, import.meta.url) : new URL('../knowledge/', import.meta.url)
  const docs = files.map(entry => {
    const content = stripFrontmatter(readFileSync(new URL(entry.file, dirUrl), 'utf8'))
    return {
      id: entry.id,
      summary: entry.summary,
      title: extractTitle(content, entry.id),
      content,
      blocks: splitBlocks(content),
    }
  })
  const byId = new Map(docs.map(doc => [doc.id, doc]))

  const listDocs = () => docs.map(doc => ({
    id: doc.id,
    title: doc.title,
    summary: doc.summary,
    sectionCount: doc.blocks.length,
    charCount: doc.content.length,
  }))

  const readDoc = id => {
    const doc = byId.get(id)
    if (!doc) throw new Error(`未知知识文档 ${id}；可用：${DOC_IDS.join(', ')}`)
    return { id: doc.id, title: doc.title, content: doc.content }
  }

  /** 缺省 5 条；小于 1 或非有限数收敛到 1；上限 12。 */
  const resolveLimit = limit => {
    if (limit === undefined || limit === null) return 5
    const value = Number(limit)
    if (!Number.isFinite(value) || value < 1) return 1
    return Math.min(Math.floor(value), 12)
  }

  const search = (query, limit = 5) => {
    const tokens = tokenize(query)
    const matches = []
    if (tokens.length) {
      for (const doc of docs) {
        for (const block of doc.blocks) {
          const score = scoreBlock(block, tokens)
          if (!score) continue
          matches.push({
            docId: doc.id,
            docTitle: doc.title,
            section: block.heading,
            snippet: snippet(block.text, tokens),
            score: Math.round(score * 100) / 100,
          })
        }
      }
    }
    matches.sort((a, b) => b.score - a.score || a.docId.localeCompare(b.docId) || a.section.localeCompare(b.section))
    return {
      query: String(query ?? ''),
      totalDocs: docs.length,
      matches: matches.slice(0, resolveLimit(limit)),
    }
  }

  /** 汇总固定章节的原文，供顾问类工具给出稳定的方法论骨架；不生成新表述。 */
  const extract = (docId, headings) => {
    const doc = byId.get(docId)
    if (!doc) throw new Error(`未知知识文档 ${docId}`)
    return headings.map(heading => sectionText(doc.content, heading)).filter(Boolean).join('\n\n')
  }

  return { listDocs, readDoc, search, extract, docs }
}
