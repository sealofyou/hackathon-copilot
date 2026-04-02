---
name: hackathon-todo-plan
description: Use when the user has approved a competition opportunity and the workflow needs to turn it into a realistic personal todo plan based on available time.
---

# Hackathon Todo Plan

## 目标

把“值得参加”变成“接下来怎么做”。

## 前置条件

- 已有情报记录
- 已有推荐结论
- 已知道用户空闲时间或至少知道大致时间块

## 硬规则

没有空闲时间信息时，不要直接输出细时间表。

## 输出

- 待办标题
- 里程碑列表
- 建议时间窗口
- 下一步动作
- 是否可进入 Task 层

## 飞书 CLI 角色

在比赛版本里，这一层默认由飞书 CLI 把待办写回个人待办表，并维护和情报表之间的关联字段。
