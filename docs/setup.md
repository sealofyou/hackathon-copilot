# 配置与启动

## 1. 安装依赖

要求：

- Node.js 22+
- npm 10+

安装：

```bash
npm install
```

## 2. 校验配置

先用仓库自带样例：

```bash
npm run validate:config
```

如果你要使用自己的配置，可以复制：

- `config/user-config.example.json`

然后填入自己的飞书表信息。

## 3. 跑基础检查

```bash
npm run check:scaffold
npm test
```

## 4. 准备飞书环境变量

PowerShell 示例：

```powershell
$env:FEISHU_APP_ID="<your_app_id>"
$env:FEISHU_APP_SECRET="<your_app_secret>"
```

可选：

```powershell
$env:FEISHU_BASE_URL="https://open.feishu.cn"
```

## 5. 填写两张表配置

配置文件里至少要补这两段：

- `tables.hackathonIntel.appToken`
- `tables.hackathonIntel.tableId`
- `tables.personalTodo.appToken`
- `tables.personalTodo.tableId`

如果还没有表，可以先按 `templates/` 里的字段说明手动创建。

## 6. 查看 CLI 命令规划

```bash
npm run cli -- feishu:command-plan .\\config\\user-config.example.json
```

## 7. 跑飞书接入自检

```bash
npm run cli -- feishu:doctor .\\config\\user-config.example.json
```

这个命令会告诉你：

- 配置是否合法
- 环境变量是否齐
- 两张表是否都已经填了 `appToken / tableId`
- 当前仓库建议使用哪些 `feishu:*` 命令

## 8. 执行真实写入

写入比赛情报：

```bash
npm run cli -- feishu:intel-upsert .\\config\\user-config.example.json .\\examples\\payloads\\intel-payload.example.json
```

写入待办计划：

```bash
npm run cli -- feishu:todo-upsert .\\config\\user-config.example.json .\\examples\\payloads\\todo-payload.example.json
```

导出 Task bundle：

```bash
npm run cli -- feishu:task-bundle .\\config\\user-config.example.json .\\examples\\payloads\\todo-payload.example.json .\\examples\\payloads\\task-bundle.example.json
```

## 9. 给另一个 OpenClaw 用时的建议

真正给 OpenClaw 装能力时，优先复制：

- `skills/`

辅助参考：

- `docs/`
- `templates/`
- `examples/payloads/`

`src/cli.mjs` 是这版仓库的真实 CLI bridge，不是主故事，但它已经可以承担飞书写表这一步。
