# 配置与启动

## 1. 安装依赖

当前第一版不依赖额外第三方包，直接使用 Node 内置能力即可。

要求：

- Node.js 22+
- npm 10+

## 2. 校验配置

使用仓库自带样例：

```bash
npm run validate:config
```

如果你要自定义配置，可以把 `config/user-config.example.json` 复制成本地工作文件，再改为自己的表信息。

## 3. 结构检查

```bash
npm run check:scaffold
```

这个命令会检查关键目录和文件是否存在。

## 4. 本地演示

```bash
npm run demo:a-link
npm run demo:a-image
npm run demo:b-discovery
```

## 5. 真实接入边界

当前版本还没有直接写死真实飞书/OCR/Task API。第一版先保证：

- 输入与结构稳定
- 数据模型稳定
- Skill 边界稳定
- 后续外部接入不需要重写主链路

## 5.1 飞书 CLI 的定位

这套仓库在比赛语境里的默认接入层，是飞书 CLI。

优先接入点：

- `hackathon-init`：通过飞书 CLI 创建两张多维表
- `hackathon-intel-write`：通过飞书 CLI 写比赛情报
- `hackathon-todo-plan`：通过飞书 CLI 写个人待办
- `hackathon-taskify`：通过飞书 CLI 创建或同步 Task

所以这不是“可选支持飞书”，而是：

飞书 CLI 是这套比赛作品的默认落地接口。

## 6. 给另一个 OpenClaw 试用

如果是给另一台 OpenClaw 直接下载试用，优先复制 `skills/` 目录，而不是把 `src/` 当主程序去跑。

建议流程：

1. 下载整个仓库
2. 先把 `skills/` 下的 11 个 Skill 放进目标技能目录
3. 再根据需要参考 `templates/` 和 `config/`
4. 只有在想做本地结构验证时，才运行 `npm test` 或 demo 命令
