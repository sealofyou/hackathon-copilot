---
name: hackathon-discovery
description: Use when the user asks the system to proactively find relevant hackathons before recommendation, planning, and task generation.
---

# Hackathon Discovery

## 目标

处理 B 路径，也就是“不是用户给你资料，而是你主动帮他找比赛”。

## 规则

- 找到候选比赛后，必须先落情报层
- 不能跳过 `hackathon-intel-write`
- 后半段统一复用 recommend / todo / taskify

## 输出

- 候选比赛列表
- 每条比赛的来源
- 值得推进的优先项
- 下一步是否进入待办层
