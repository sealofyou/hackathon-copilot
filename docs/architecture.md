# 架构说明

## 总体结构

```mermaid
graph TD
    A[主 Skill: hackathon-copilot] --> B[hackathon-init]
    A --> C[hackathon-intake]
    A --> D[hackathon-discovery]

    C --> E[hackathon-web-fetch]
    C --> F[hackathon-image-read]
    F --> G[hackathon-ocr-fallback]

    E --> H[hackathon-intel-write]
    F --> H
    G --> H
    D --> H

    H --> I[hackathon-recommend]
    I --> J[hackathon-todo-plan]
    J --> K[hackathon-taskify]
```

## 代码层对应

- `src/intake.mjs`：输入分类
- `src/intel-record.mjs`：情报记录标准化
- `src/recommend.mjs`：推荐逻辑
- `src/todo-plan.mjs`：待办生成
- `src/taskify.mjs`：任务拆解
- `src/pipeline.mjs`：A 链路联调
- `src/cli.mjs`：本地命令入口

## 设计原则

- 主 Skill 负责编排，不吞掉所有细节
- 子 Skill 尽量边界清楚、可单独复用
- 所有路径先落情报层，再进入决策层和执行层
- OCR 是兜底能力，不是默认全量执行
