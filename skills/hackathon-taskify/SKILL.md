---
name: hackathon-taskify
description: Use when a todo plan already exists and the workflow needs to break milestones into ordered executable tasks with traceability back to the source competition.
---

# Hackathon Taskify

## 目标

把待办草案继续拆成真正可执行的任务序列。

## 规则

- 只能在待办层完成之后进入这一层
- 每个任务都要能追溯到待办和情报来源
- 任务要是动作，不要是抽象目标

## 飞书 CLI 角色

在比赛版本里，这一层默认由飞书 CLI 创建或同步 Task：

- 创建任务
- 回写 Task ID
- 同步 Task 状态、截止时间、优先级

## 输出

- 任务标题
- 顺序
- 优先级
- 截止时间
- 同步状态
