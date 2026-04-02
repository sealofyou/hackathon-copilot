# Skill Suite Overview

这是仓库的核心目录。

## 主 Skill

- `hackathon-copilot`

## 子 Skill

- `hackathon-init`
- `hackathon-intake`
- `hackathon-web-fetch`
- `hackathon-image-read`
- `hackathon-ocr-fallback`
- `hackathon-intel-write`
- `hackathon-recommend`
- `hackathon-todo-plan`
- `hackathon-taskify`
- `hackathon-discovery`

## 设计原则

- 一个主 Skill 负责总编排
- 多个中粒度子 Skill 负责能力块
- 所有链路先落情报层，再走推荐、待办、Task
