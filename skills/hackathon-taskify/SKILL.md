---
name: hackathon-taskify
description: Use when a todo plan already exists and the workflow needs to break milestones into ordered executable tasks with traceability back to the source competition.
---

# Hackathon Taskify

## 目标

把待办草案继续拆成真正可执行的任务序列，并给后续 Task 层产出稳定 bundle。

## 规则

- 只能在待办层完成之后进入这一层
- 每个任务都要能追溯到待办和情报来源
- 任务要是动作，不要是抽象目标

## 默认 CLI

优先调用：

```bash
npm run cli -- feishu:task-bundle <config-path> <payload-path> [output-path]
```

## 当前落地边界

这版仓库先把 Task 层稳定导出成 bundle，供后续 Task CLI、飞书任务适配器、或人工执行层消费。

## 输出

- 任务标题
- 顺序
- 优先级
- 截止时间窗口
- bundle 导出位置
