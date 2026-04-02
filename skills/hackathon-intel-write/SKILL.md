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

## 飞书 CLI 角色

在比赛版本里，这一层默认由飞书 CLI 写入黑客松情报表：

- 新建记录
- 更新已有记录
- 维护 `record_id` 和去重键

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
