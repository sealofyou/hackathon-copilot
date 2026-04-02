---
name: hackathon-copilot
description: Use when the user wants to intake hackathon materials, assess whether to participate, or turn a competition opportunity into todos and tasks inside an OpenClaw workflow.
---

# Hackathon Copilot

## 概览

这是整个项目的主 Skill，对外只暴露这一层入口。

它负责两件事：

1. 判断当前该走 A 链路还是 B 链路
2. 调度各子 Skill，把结果统一收束到“情报 -> 待办 -> Task”

## 何时使用

- 用户发来比赛链接、网页、海报、图片、截图、文档
- 用户问“这个比赛值不值得参加”
- 用户想把某个比赛继续推进成待办和任务
- 用户说“主动帮我找适合的比赛并推进”

## 路由规则

### A 链路：资料驱动

当用户已经提供资料时，按这个顺序走：

1. `hackathon-init`
2. `hackathon-intake`
3. `hackathon-web-fetch` 或 `hackathon-image-read`
4. 读图不稳时再走 `hackathon-ocr-fallback`
5. `hackathon-intel-write`
6. `hackathon-recommend`
7. 用户确认继续后走 `hackathon-todo-plan`
8. 进入执行时走 `hackathon-taskify`

### B 链路：主动发现

当用户明确要求主动找比赛时，按这个顺序走：

1. `hackathon-init`
2. `hackathon-discovery`
3. `hackathon-intel-write`
4. `hackathon-recommend`
5. 后续仍复用 `hackathon-todo-plan` 和 `hackathon-taskify`

## 飞书 CLI 落地规则

如果进入飞书落地层，优先使用这些命令：

- 初始化检查：`npm run cli -- feishu:doctor <config-path>`
- 情报写表：`npm run cli -- feishu:intel-upsert <config-path> <payload-path>`
- 待办写表：`npm run cli -- feishu:todo-upsert <config-path> <payload-path>`
- Task 导出：`npm run cli -- feishu:task-bundle <config-path> <payload-path> [output-path]`

## 硬规则

- 不允许绕过情报层直接生成待办
- 没有空闲时间信息时，不要伪造细时间表
- OCR 是兜底，不是默认全量执行
- 不能把别人的数据默认写进你的个人表

## 输出格式

每次输出至少包含：

- 当前走的是 A 还是 B
- 情报是否已经结构化
- 推荐结论
- 是否已经进入待办层
- 是否已经进入 Task 层
- 下一步缺什么
