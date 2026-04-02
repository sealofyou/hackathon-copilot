---
name: hackathon-intel-write
description: Use when extracted competition facts need to become a canonical intelligence record in the hackathon intelligence table with dedupe and update rules.
---

# Hackathon Intel Write

## 目标

把前面各路来源收敛成一条标准的黑客松情报记录。

## 要负责的事

- 字段标准化
- 去重
- 更新还是插入
- 保留最小过程字段

## 最小过程字段

- OCR 是否触发
- 信息完整度
- 待人工复核
- 图片补充信息

## 输出

- `record_id`
- `dedupe_key`
- `inserted` 或 `updated`
- 仍缺失的关键字段
