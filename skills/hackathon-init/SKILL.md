---
name: hackathon-init
description: Use when a Hackathon Copilot workflow starts and the workspace may need to create or validate the intelligence table and personal todo table before any intake happens.
---

# Hackathon Init

## 目标

在任何资料采集或主动发现前，先确保这套 Skill 有可用的数据落点。

## 负责内容

- 检查是否已有黑客松情报表
- 检查是否已有个人待办表
- 缺失时创建或准备创建
- 校验字段分组是否符合模板
- 把表 URL / appToken / tableId 回写配置

## 飞书 CLI 角色

在比赛版本里，这一层默认由飞书 CLI 承担：

- 建黑客松情报表
- 建个人待办表
- 读取并回写表 ID / URL / token

## 默认策略

- 如果配置为空，默认给当前用户创建自己的两张表
- 不能把别的用户默认写到你的私人表
- 你的 AI 黑客松表只作为模板参考，不作为别人默认目标表

## 产出

- 两张表是否已存在
- 是否刚创建
- 配置是否已补齐
- 是否可进入后续 intake
