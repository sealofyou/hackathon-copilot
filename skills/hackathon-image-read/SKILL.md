---
name: hackathon-image-read
description: Use when intake includes posters, screenshots, or image-heavy pages and the workflow should try direct image understanding before invoking OCR.
---

# Hackathon Image Read

## 目标

对图片先做直接理解，再判断是否需要 OCR 兜底。

## 先提哪些信息

- 比赛标题
- 主办方
- 时间节点
- 赛道
- 奖项
- 报名或提交入口

## 何时升级到 OCR

- 小字过密
- 表格复杂
- 时间或奖项不清楚
- 图片里有多个层级说明，直接读图不稳

## 输出

- 已识别事实
- 置信度判断
- 是否需要 `hackathon-ocr-fallback`
