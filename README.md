# Hackathon Copilot

Hackathon Copilot 的主交付物是一套面向 OpenClaw 的 Skill Suite，不是一套独立业务程序。
这套 Skill Suite 的比赛落地方向，是基于飞书 CLI 来完成：

- 黑客松情报表创建与写入
- 个人待办表创建与更新
- Task 生成与同步
- 后续可扩展的飞书文档、消息、评论等动作

这套 Skill Suite 围绕三层链路组织：

1. 情报层：把比赛链接、网页、图片、海报、文档转成结构化情报
2. 待办层：结合用户意向与空闲时间，生成个人待办和时间表
3. Task 层：把待办继续拆成可执行任务

## 仓库重点

- `skills/`
  - 主 Skill + 10 个子 Skill
  - 这是仓库最核心的交付
- `docs/`
  - 解释 Skill 结构、数据流、初始化策略、表模型、飞书 CLI 集成方式
- `templates/`
  - 黑客松情报表与个人待办表模板
- `config/`
  - 配置样例与校验 schema

## 辅助材料

仓库里保留了 `src/`、`tests/`、`scripts/` 这类辅助目录，但它们只是为了：

- 本地验证 Skill 设计是否自洽
- 快速演示 A 链路输出形状
- 给后续外部接入留一个最小参考

它们不是这次项目的主交付物，也不应该盖过 Skill 本体。

## 当前目标

这版仓库要服务的是 OpenClaw 场景下的 Skill 复用：

- 用户给资料时，按 A 链路推进
- 用户要求主动找比赛时，按 B 链路推进
- 最终统一落到“情报 -> 待办 -> Task”的主链路

同时在比赛语境里，这条主链路默认由飞书 CLI 来承担外部系统接入：

- `hackathon-init` 对接飞书 CLI 建表
- `hackathon-intel-write` 对接飞书 CLI 写入情报表
- `hackathon-todo-plan` 对接飞书 CLI 写入待办表
- `hackathon-taskify` 对接飞书 CLI 创建或同步 Task

## 你应该先看哪里

1. `skills/hackathon-copilot/SKILL.md`
2. `docs/architecture.md`
3. `docs/data-flow.md`
4. `docs/feishu-cli-integration.md`
5. `templates/hackathon-intel-table-schema.md`
6. `templates/personal-todo-table-schema.md`

## 安装到 OpenClaw

如果你想让另一个 OpenClaw 直接试这套 Skill，最少需要复制这些内容：

1. 把 `skills/` 目录下的 11 个 Skill 文件夹复制到目标 OpenClaw 的技能目录
2. 保留每个 Skill 里的 `SKILL.md`
3. 保留已经生成好的 `agents/openai.yaml`
4. 如果只想先试主入口，至少要一并复制 `hackathon-copilot` 和它依赖的 10 个子 Skill

建议目标目录结构保持为：

```text
<openclaw-skills-root>/
  hackathon-copilot/
  hackathon-init/
  hackathon-intake/
  hackathon-web-fetch/
  hackathon-image-read/
  hackathon-ocr-fallback/
  hackathon-intel-write/
  hackathon-recommend/
  hackathon-todo-plan/
  hackathon-taskify/
  hackathon-discovery/
```

## 当前试用方式

如果暂时还不接真实飞书、OCR、Task 系统，可以先用仓库里的辅助验证材料确认这套 Skill 的输出形状：

```bash
npm test
npm run check:scaffold
npm run demo:a-link
npm run demo:b-discovery
```
