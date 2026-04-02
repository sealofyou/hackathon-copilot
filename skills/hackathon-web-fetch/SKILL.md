---
name: hackathon-web-fetch
description: Use when intake contains one or more link-based sources and the workflow needs article text, page facts, and image references for hackathon normalization.
---

# Hackathon Web Fetch

## 目标

从网页类资料里抽出后续结构化所需要的基础事实。

## 重点提取

- 标题
- 主办方
- 截止时间
- 赛道
- 奖项
- 提交方式
- 图片链接

## 处理原则

- 官方页优先于转载页
- 缺字段时要显式标注不确定
- 图片信息不要在这里直接吞掉，要交给图片链路
