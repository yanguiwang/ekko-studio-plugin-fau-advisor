# 插件开发指引

## 本项目要点

- 这是 **FAU 制造工艺顾问**：知识库 + 只读工具 + 工作台页面，权限仅 `ui` 与 `tools`。
- 知识正文存在 `knowledge/*.md`，检索与应用逻辑在 `lib/knowledge.mjs`。
  **不要改写、摘要或重述文档里的数值**；引用必须带数据口径。
- `server.mjs` 注册 3 个只读工具（advise / search / read）与 3 个 RPC（list-docs / read-doc / search）；
  新增入口必须先改 `contracts/plugin.json`，再改 `docs/CONTRACTS.md` 与测试。
- `client.mjs` **必须单文件自包含**：宿主以 Blob 模块加载入口，相对 import 无法解析。
- 界面外壳按 `ctx.locale` 走 12 语言；知识正文按中文原文显示，不翻译。
- 纯 ESM `.mjs`，无需构建；`plugin.json` 的 `server`/`client` 指向源文件。

## Studio 通用规则

先读 README.md、docs/ARCHITECTURE.md、docs/STUDIO_CTX.md、docs/STUDIO_RETURNS.md、
docs/FIELD_REFERENCE.md、docs/HOST_API.md、docs/DEVELOPMENT.md 和 docs/CONTRACTS.md。
精确宿主类型见 sdk/src/index.ts 及其导出的模块；可选 JSON 字段不用时省略，不传 undefined。

- 跨边界及持久化数据结构声明在 contracts/plugin.json，写清每个字段及操作的含义。
- 使用契约校验实际输入、输出和存储，不在 handler 中另定义未登记的公开结构。
- 数据结构变化时直接修改相关 Markdown 和字段说明，解释默认值及兼容/迁移行为，并补充测试。
- 文档可直接编辑，与代码一起提交；无需生成命令或修改哈希记录。
- 完成前运行 npm run harness:check 和 npm test；存在 build 时也运行它。
- 宿主指南由 Studio 维护；升级 SDK 时一起更新，不修改宿主类型来绕过契约。
- 使用真实 run.identity 分区数据；登记资源清理并响应 signal。
- UI、工具及 Agent 使用已声明的 Studio 通道；不依赖宿主源码、数据库或登录凭证。

- 新版插件必须在 manifest.i18n 中为 PLUGIN_LOCALES 列出的每种语言提供名称、描述、页面及显式导航标题；界面按 ctx.locale 国际化。保留 fallback 字符串及稳定 ID，升级 SDK 时补齐翻译。
