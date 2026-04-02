# 数据流

## A 链路：资料驱动入口

1. `hackathon-copilot` 检查配置
2. `hackathon-init` 在必要时初始化两张表
3. `hackathon-intake` 分类输入
4. `hackathon-web-fetch` 处理链接类资料
5. `hackathon-image-read` 处理图片类资料
6. `hackathon-ocr-fallback` 在读图不稳时兜底
7. `hackathon-intel-write` 写入情报记录
8. `hackathon-recommend` 输出建议
9. `hackathon-todo-plan` 生成待办
10. `hackathon-taskify` 生成任务

## B 链路：主动发现入口

1. `hackathon-discovery` 找候选比赛
2. 候选结果统一落到情报层
3. 重用推荐、待办、Task 链路

## 本地第一版落地方式

当前仓库先用本地 fixture 跑通流程，确保接口边界稳定：

- `npm run demo:a-link`
- `npm run demo:a-image`
- `npm run demo:b-discovery`
