# 本插件的数据结构

这是可直接编辑的项目说明，与代码一起维护。字段类型、必填项和字段含义统一定义在
`contracts/plugin.json`；这里解释调用行为与边界，不复制另一套字段定义。

## 知识底座

5 份 Markdown 随包发布在 `knowledge/`，由 `lib/knowledge.mjs` 在 `apply` 期间一次性读入内存。
加载时只剥离开头的 YAML frontmatter（skill 包装元数据），正文原样保留。
检索与应用层都不改写、不摘要、不重述原文数值。

## RPC

- `list-docs`：输入 null，返回全部文档的 `{ id, title, summary, sectionCount, charCount }`。
  标题取自文档一级标题，summary 是随包登记的覆盖范围说明。
- `read-doc`：输入 `{ doc }`，doc 必须属于 `list-docs` 返回的 ID（契约里是 enum）。
  返回 `{ id, title, content }`，content 为 Markdown 原文。未知 ID 由契约校验直接拒绝。
- `search`：输入 `{ query, limit? }`，返回 `{ query, totalDocs, matches }`。
  `limit` 缺省 5，小于 1 或无命中的非有限数收敛为 1，上限 12。

## 工具

三个工具均为 `readOnly: true`，通过独立 MCP 服务器 `fau-manufacturing-advisor` 暴露；
它们复用与 RPC 相同的模型校验，失败时返回 `{ ok: false, content, error }`，绝不返回空结论。

- `advise`：输入 `{ question, context? }`。返回的 `guidance` 与 `dataScope` 是
  `advisor-overview` 中「工作流程／输出规范」与「注意事项」两节的**原文拼接**；
  `matches` 是 `search` 在同一问题上的命中结果（带 context 时以 `question + context` 作为检索词）。
- `search`：与 `search` RPC 同一实现，`content` 为便于阅读的引用块。
- `read`：与 `read-doc` 同一实现。

## 检索行为

- 分词：中文按 2-gram 滑窗，英文与数字按整词，标点与空白不作检索单元；常见虚词进入停用表。
- 分块：按一级到四级标题切块，块内保留标题行，因此片段自带上下文。
- 排序：命中词数、出现频次与标题命中加权后降序；同分按文档 ID、章节名稳定排序。
- 无命中时返回空数组，不用相似内容顶替。

## 存储与兼容

本插件不注册 storage、events、actions、commands、agents 或定时任务，因此没有持久化数据、
没有需要迁移的历史格式，也不持有任何用户或 Profile 分区数据。
知识库随插件版本发布：更新文档时直接替换 `knowledge/` 下的文件并提升 `version`。
