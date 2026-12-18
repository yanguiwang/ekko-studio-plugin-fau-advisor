# FAU 制造工艺顾问 · Ekko Studio 插件

面向 FA/FAU 光纤阵列制造工程师的工艺顾问插件。把 5 份**脱敏版**制程方法论文档封装成只读知识工具 + 一个工作台页面，
让 Agent 回答工艺问题时引用文档原文与判据，而不是凭记忆复述数字。

本插件**不含任何企业内部实测数据**，知识底座全部整理自公开技术文章与厂商专访口径。

## 能力

| 入口 | 类型 | 作用 |
|---|---|---|
| `advise` | Agent 工具（只读） | 输入现场问题，返回顾问工作流、命中的方法论文档判据与数据口径提醒 |
| `search` | Agent 工具（只读） | 跨文档检索片段，返回出处与原文，用于核实指标与表格数值 |
| `read` | Agent 工具（只读） | 读取指定知识文档全文 |
| `list-docs` / `read-doc` / `search` | RPC | 工作台前端读取目录、正文与检索结果 |
| 顾问工作台（`workbench` 页面） | UI | 知识库浏览、功率偏低排查向导、速查检索 |

## 知识底座

| 文档 ID | 内容 |
|---|---|
| `advisor-overview` | 顾问总纲：核心能力、排查工作流、输出规范与数据口径纪律 |
| `fa-manufacturing-one-table` | 基片指标 ↔ 工序误差 ↔ 检测手段 ↔ 厂商卡位总览速查 |
| `fau-v-groove-substrate-process` | V 槽玻璃基片四项必备指标、端面之外的内部缺陷、分布式回损检测（OFDR）、故障对照表 |
| `fa-industry-chain-automation` | 穿纤／点胶／研磨三道工序锁定的误差、节距累积算例、跨基地复制与产业链分工 |
| `fau-power-low-troubleshooting` | 对准功率比基线低 1 dB 以上的三步法排查与嫌疑对照表 |

文档正文原样保留，只剥离了 skill 包装用的 YAML frontmatter。**插件不改写、不摘要、不重述任何数值。**

数据口径纪律（引用时必须随附）：`IL ≤ 0.05 dB` 是工艺上限展示值（量产常见 0.3–0.5 dB 级）；
`16ch 节距累积 1.5 μm` 是设定算例非实测；`累计节距 <500 nm` 是特定厂商高精度版资料指标。

## 界面语言

界面外壳（标签、按钮、提示）按 Studio 当前语言显示，覆盖 `PLUGIN_LOCALES` 全部 12 种语言。
知识正文与判据是中文脱敏文档，按原文显示，不翻译——翻译会改变判据含义。

## 数据与权限

- 权限仅 `ui` 与 `tools`；不读取宿主数据库、不写用户数据、不注册存储或定时任务。
- 三个工具都声明 `readOnly: true`，不会修改任何状态。
- 通过独立 MCP 服务器 `fau-manufacturing-advisor` 暴露工具（`mcp` 字段）。

## 开发

```bash
npm run harness:check      # 清单、契约、SDK、文档完整性
npm test                   # node --test tests/*.test.mjs
```

本插件是纯 ESM `.mjs`，**无需构建**：`plugin.json` 的 `server`/`client` 直接指向源文件。
`client.mjs` 单文件自包含——宿主以 Blob 模块加载入口，相对 import 无法解析。

### 安装

本地目录（开发调试）：

```bash
hermes-web-ui plugins link .        # 或 plugins create <id>
# Studio → 插件中心 → 开发插件 → 开始调试
```

发布安装（需先推送到 GitHub，并锁定完整 commit）：

```
POST /api/studio/plugins/install
{ "source": "github:<owner>/<repo>#<40-char-commit>", "revision": <n>, "trusted": true }
```

## 许可

业务代码 MIT。随附 SDK 的代码、类型、harness、模板与宿主指南同样采用 MIT，见 [sdk/LICENSE](sdk/LICENSE) 与 [sdk/NOTICE](sdk/NOTICE)；
`docs/SDK-LICENSE`、`docs/SDK-NOTICE` 保留指南的许可文本与署名。SDK 的 MIT 许可不改变 Studio 核心的许可。
