import { readFileSync } from 'node:fs'
import { assertContracts, registerRpc, validateModel } from './sdk/harness/contracts.mjs'
import { createKnowledge } from './lib/knowledge.mjs'

const contract = assertContracts(JSON.parse(readFileSync(new URL('./contracts/plugin.json', import.meta.url), 'utf8')))
const knowledge = createKnowledge()

/** 顾问骨架与口径纪律都直接取自文档原文，不由插件生成新表述。 */
const GUIDANCE = knowledge.extract('advisor-overview', ['工作流程', '输出规范'])
const DATA_SCOPE = knowledge.extract('advisor-overview', ['注意事项'])

const searchSchema = {
  type: 'object',
  description: '知识库检索参数。',
  properties: {
    query: { type: 'string', description: '检索词或工程问题原文，支持中英文术语混写。' },
    limit: { type: 'integer', description: '返回片段数量上限，默认 5，最大 12。' },
  },
  required: ['query'],
}

const readSchema = {
  type: 'object',
  description: '读取指定知识文档全文。',
  properties: {
    doc: { type: 'string', description: '文档 ID，取值来自 list-docs。', enum: knowledge.docs.map(doc => doc.id) },
  },
  required: ['doc'],
}

const adviseSchema = {
  type: 'object',
  description: '顾问请求：现场问题描述。',
  properties: {
    question: { type: 'string', description: '工程师的原始问题或现场现象描述。' },
    context: { type: 'string', description: '可选补充：批次、工序、已测读数等背景。' },
  },
  required: ['question'],
}

function formatMatches(result, heading = '命中的方法论文档判据') {
  const lines = [`${heading}（检索词：${result.query}）：`]
  if (!result.matches.length) {
    lines.push('（无命中片段：请改用文档中的术语，或用 read 读取全文核对。）')
    return lines.join('\n')
  }
  for (const match of result.matches) {
    lines.push(`\n【${match.docTitle}${match.section ? ` / ${match.section}` : ''}】相关度 ${match.score}\n${match.snippet}`)
  }
  lines.push(`\n【数据口径纪律】\n${DATA_SCOPE}`)
  return lines.join('\n')
}

/** @param {import('@ekko-studio/plugin-sdk').PluginContext} ctx */
export function apply(ctx) {
  registerRpc(ctx, contract, 'list-docs', async () => ({ docs: knowledge.listDocs() }))
  registerRpc(ctx, contract, 'read-doc', async input => knowledge.readDoc(input.doc))
  registerRpc(ctx, contract, 'search', async input => knowledge.search(input.query, input.limit))

  ctx.extensions.tools.register({
    name: 'advise',
    description: 'FAU 制造工艺顾问：输入现场问题或现象描述，返回顾问工作流、命中的方法论文档判据与数据口径提醒。回答 FA/FAU 工艺问题前应先调用本工具，再引用返回的原文与数值作答。',
    inputSchema: adviseSchema,
    readOnly: true,
    async execute(input) {
      try {
        const { question, context } = validateModel(contract, 'advise-input', input)
        const result = knowledge.search(context ? `${question} ${context}` : question, 6)
        const payload = { question, guidance: GUIDANCE, dataScope: DATA_SCOPE, matches: result.matches }
        const content = [`【顾问工作流与输出规范】\n${GUIDANCE}`, '', formatMatches(result)].join('\n')
        return { ok: true, content, data: payload }
      } catch (error) {
        return { ok: false, content: 'FAU 顾问调用失败，未返回任何结论。', error: error.message }
      }
    },
  })

  ctx.extensions.tools.register({
    name: 'search',
    description: '在 FA/FAU 制程知识库（V 槽基片工艺、组装三道工序、内部缺陷与分布式回损、功率偏低排查、产业格局）中检索片段，返回出处与原文，用于核实指标、判据与表格数值。',
    inputSchema: searchSchema,
    readOnly: true,
    async execute(input) {
      try {
        const { query, limit } = validateModel(contract, 'search-input', input)
        const result = knowledge.search(query, limit)
        return { ok: true, content: formatMatches(result), data: result }
      } catch (error) {
        return { ok: false, content: '知识库检索失败。', error: error.message }
      }
    },
  })

  ctx.extensions.tools.register({
    name: 'read',
    description: '读取指定知识文档全文。doc 取值：advisor-overview（顾问总纲）、fa-manufacturing-one-table（一张表总览）、fau-v-groove-substrate-process（V 槽基片工艺与内部缺陷）、fa-industry-chain-automation（产业链与自动化）、fau-power-low-troubleshooting（功率偏低排查表）。',
    inputSchema: readSchema,
    readOnly: true,
    async execute(input) {
      try {
        const { doc } = validateModel(contract, 'read-input', input)
        const content = knowledge.readDoc(doc)
        return { ok: true, content: `${content.title}\n\n${content.content}`, data: content }
      } catch (error) {
        return { ok: false, content: '知识文档读取失败。', error: error.message }
      }
    },
  })
}
