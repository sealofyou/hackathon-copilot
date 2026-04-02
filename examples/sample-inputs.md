# 样例输入

## 1. 链接型输入

```text
帮我看看这个比赛值不值得参加：https://example.com/hackathon
```

预期路径：

- intake
- web fetch
- intel write
- recommend

## 2. 图片型输入

```text
我发你一张比赛海报，先帮我提炼关键信息，再告诉我值不值得投入时间。
附件：E:\workspace\poster.png
```

预期路径：

- intake
- image read
- OCR fallback（仅在需要时）
- intel write
- recommend

## 3. 推荐加待办

```text
如果这个比赛适合我，就按我这周空闲时间顺手给我拆个待办草案。
```

预期路径：

- recommend
- todo plan
