---
name: hackathon-intake
description: Use when the user provides raw competition materials and the workflow needs to classify them into links, images, text, or mixed sources before downstream processing.
---

# Hackathon Intake

## 目标

把用户给的原始资料先整理成统一输入包，避免后续 Skill 各自猜测输入类型。

## 你要识别的输入

- 链接
- 图片
- 海报
- 网页
- 文档
- 混合输入

## 输出要求

- `source_type`
- `links`
- `images`
- `recommended_next_skill`
- 模糊点说明

## 分流原则

- 纯链接优先走 `hackathon-web-fetch`
- 纯图片优先走 `hackathon-image-read`
- 混合输入保留两类来源，不要丢任何一边
