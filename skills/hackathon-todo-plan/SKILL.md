---
name: hackathon-todo-plan
description: Use when the user has approved a competition opportunity and the workflow needs to turn it into a realistic personal todo plan based on available time.
---

# Hackathon Todo Plan

## 目标

把“值得参加”变成“接下来怎么做”，并把待办计划真实写回飞书待办表。

## 前置条件

- 已有情报记录
- 已有推荐结论
- 已知道用户空闲时间，或至少知道大致时间块

## 硬规则

没有空闲时间信息时，不要直接输出细时间表。

## 默认 CLI

优先调用：

```bash
npm run cli -- feishu:todo-upsert <config-path> <payload-path>
```

payload 至少需要包含：

- `todo`
- 可选 `tasks`
- `sourceFlow`

## 输出

- 待办标题
- 里程碑列表
- 建议时间窗口
- 下一步动作
- 飞书待办表写入结果
