---
name: hackathon-init
description: Use when a Hackathon Copilot workflow starts and the workspace may need to create or validate the intelligence table and personal todo table before any intake happens.
---

# Hackathon Init

## 目标

在任何资料采集或主动发现之前，先确认这套 Skill 有可用的数据落点和飞书接入条件。

## 负责内容

- 检查是否已有黑客松情报表
- 检查是否已有个人待办表
- 检查配置是否合法
- 检查飞书环境变量是否已设置
- 在进入写表前给出命令规划

## 默认 CLI

优先调用：

```bash
npm run cli -- feishu:doctor <config-path>
```

## 输出

- 两张表是否已经配置
- 飞书环境变量是否齐
- 当前是否可以进入真实写表
- 推荐下一条 CLI 命令
