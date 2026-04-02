---
name: hackathon-copilot
description: Use when the user wants to intake hackathon materials, assess whether to participate, or turn a competition opportunity into todos and tasks inside an OpenClaw workflow.
---

# Hackathon Copilot

## 概览

这是整个项目的主 Skill，对外只暴露这一层入口。

它负责两件事：

1. 判断当前走 A 链路还是 B 链路
2. 调度各子 Skill，把结果统一收束到“情报 -> 待办 -> Task”

## 何时使用

- 用户发来比赛链接、海报、网页、截图、文档
- 用户问“这个比赛值不值得参加”
- 用户想把某个比赛继续推进成待办和任务
- 用户说“主动帮我找比赛并推进”

## 路由规则

### A 链路：资料驱动

当用户已经提供资料时：

1. 先走 `hackathon-init`
2. 再走 `hackathon-intake`
3. 根据结果进入 `hackathon-web-fetch` 或 `hackathon-image-read`
4. 读图不稳时调用 `hackathon-ocr-fallback`
5. 再走 `hackathon-intel-write`
6. 再走 `hackathon-recommend`
7. 用户确认要继续时，再走 `hackathon-todo-plan`
8. 用户确认进入执行时，再走 `hackathon-taskify`

### B 链路：主动发现

当用户明确要求主动找比赛时：

1. 先走 `hackathon-init`
2. 再走 `hackathon-discovery`
3. 候选结果统一交给 `hackathon-intel-write`
4. 再走 `hackathon-recommend`
5. 后续仍复用 `hackathon-todo-plan` 和 `hackathon-taskify`

## 硬规则

- 不允许绕过情报层直接生成待办
- 不允许在没有空闲时间信息时伪造细时间表
- OCR 是兜底，不是默认全量执行
- 其他用户不能默认直写到你个人现有的黑客松表

## 输出格式

每次输出至少要包含：

- 当前走的是 A 还是 B
- 情报是否已结构化
- 推荐结论
- 是否已进入待办层
- 是否已进入 Task 层
- 下一步缺什么
