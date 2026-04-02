# Scripts

当前脚本目录不是占位空壳，已经有三条可运行入口：

- `bootstrap-tables/bootstrap-tables.mjs`
  - 输出两张表的字段分组
- `import-samples/run-sample-pipeline.mjs`
  - 跑一条本地 A 链路样例
- `export-template/export-template.mjs`
  - 导出公开模板字段

运行示例：

```bash
node ./scripts/bootstrap-tables/bootstrap-tables.mjs
node ./scripts/import-samples/run-sample-pipeline.mjs
node ./scripts/export-template/export-template.mjs
```
