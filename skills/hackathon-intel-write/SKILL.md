---
name: hackathon-intel-write
description: Use when extracted competition facts need to become a canonical intelligence record in the hackathon intelligence table with dedupe and update rules.
---

# Hackathon Intel Write

## 目标

把前面各路来源收敛成一条标准比赛情报记录，并真正写入飞书情报表。

## 负责内容

- 字段标准化
- 去重
- 更新还是插入
- 保留最小过程字段
- 回写推荐状态与风险摘要

## 默认 CLI

优先调用：

```bash
npm run cli -- feishu:intel-upsert <config-path> <payload-path>
```

payload 至少需要包含：

- `intelRecord`
- `recommendation`
- `sourceFlow`

## 最小过程字段

- `ocr_triggered`
- `completeness`
- `needs_human_review`
- `image_notes`

## 输出

- `created / updated / unchanged`
- `dedupe_key`
- 飞书写入字段摘要
