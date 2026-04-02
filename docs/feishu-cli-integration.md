# 飞书 CLI 集成说明

## 为什么这次必须落到 CLI

这次比赛不是泛化“自动化工具”演示，而是要把作品明确讲成：

- 基于飞书相关 CLI / 开放接口能力
- 交付一个可复用的 Skill
- 代码公开到 GitHub

所以 `hackathon-copilot` 不能只停在“Skill 边界设计得很好”，还需要有一层真的可以执行的 CLI bridge。

## 这版仓库里已经落下来的 CLI 面

### 1. `feishu:doctor`

用途：

- 检查 `FEISHU_APP_ID / FEISHU_APP_SECRET`
- 检查两张表的 `appToken / tableId`
- 输出当前推荐的命令规划

示例：

```bash
npm run cli -- feishu:doctor .\\config\\user-config.example.json
```

### 2. `feishu:intel-upsert`

用途：

- 把结构化比赛情报写入黑客松情报表
- 按 `dedupe_key` 做 update-or-insert
- 回写推荐状态、风险摘要、最小过程字段

示例：

```bash
npm run cli -- feishu:intel-upsert .\\config\\user-config.example.json .\\examples\\payloads\\intel-payload.example.json
```

### 3. `feishu:todo-upsert`

用途：

- 把待办计划写入个人待办表
- 回写 `related_task_ids`
- 把任务摘要折叠回待办层，方便后续追踪

示例：

```bash
npm run cli -- feishu:todo-upsert .\\config\\user-config.example.json .\\examples\\payloads\\todo-payload.example.json
```

### 4. `feishu:task-bundle`

用途：

- 先把 Task 层导出成一个稳定 JSON bundle
- 供后续 Task CLI、飞书任务适配器、或人工执行层消费

示例：

```bash
npm run cli -- feishu:task-bundle .\\config\\user-config.example.json .\\examples\\payloads\\todo-payload.example.json .\\examples\\payloads\\task-bundle.example.json
```

## 与四个关键 Skill 的对应关系

### `hackathon-init`

默认对应：

- `feishu:doctor`

它负责把“能不能真正写飞书”这件事提前检查掉。

### `hackathon-intel-write`

默认对应：

- `feishu:intel-upsert`

这一步已经是实际写飞书多维表格，不再只是口头映射。

### `hackathon-todo-plan`

默认对应：

- `feishu:todo-upsert`

这一步会把待办计划和任务摘要写回个人待办表。

### `hackathon-taskify`

默认对应：

- `feishu:task-bundle`

当前仓库先把 Task 层稳定导出成 bundle，再给后续真正的 Task CLI 或执行系统消费。

## 这版的真实边界

已经做到的：

- 情报表真实写入
- 待办表真实写入
- Task bundle 真实导出
- 命令规划和环境自检真实可跑

还没有做死的：

- 自动创建多维表结构
- 直接对接某个固定的飞书 Task 产品 API

这样做的原因不是偷懒，而是保持这套 Skill Suite 的边界稳定：

- 先把最关键、最可验证的飞书写表链路跑通
- 再把 Task 层留给下一步适配

这比“表面上什么都支持，实际没有一个能跑”的状态更诚实，也更适合比赛演示和后续迭代。
