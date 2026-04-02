# Hackathon Copilot V1 实施计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**目标：** 把现有文档骨架补成一版明天即可开始测试的可运行项目。

**架构：** 先用 Node 内置测试和本地 CLI 跑通 A 链路最小闭环，再把文档、示例、Skill 文件全部指向真实脚本和真实输出。

**技术栈：** Node.js、`node:test`、Markdown、JSON Schema、OpenClaw Skill 目录结构。

---

## 任务 1：补可执行工程层

- 新增 `package.json`
- 新增 `src/`
- 新增 `tests/`
- 先写失败测试，再补最小实现

## 任务 2：补 CLI 与脚本入口

- `validate-config`
- `scaffold-check`
- `sample-pipeline`
- 三个脚本目录下的示例入口

## 任务 3：补 README / docs / examples

- 把骨架文档改成可直接上手的中文说明
- 修复样例中的乱码与占位内容

## 任务 4：补 Skill 可操作性

- 每个 Skill 都说明输入、输出、边界、命令和下一跳

## 任务 5：验收

- `npm test`
- `npm run validate:config`
- `npm run check:scaffold`
- 样例链路运行
