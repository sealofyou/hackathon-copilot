---
name: hackathon-ocr-fallback
description: Use when direct image reading is not reliable enough for small text, dense schedules, or detailed prize and deadline information in competition materials.
---

# Hackathon OCR Fallback

## 目标

在读图不稳时，用 OCR 补齐关键文字信息。

## 只在这些情况触发

- 小字密集
- 时间表复杂
- 奖项和截止时间不清楚
- 直接读图对关键字段没有把握

## 输出要求

- OCR 文本
- 从 OCR 恢复出的事实
- 仍然不确定的点

## 注意

OCR 结果不是最终情报，要回流到情报结构化链路里统一收敛。
