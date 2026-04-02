import path from "node:path";

export function buildFeishuCommandPlan({
  configPath = "config/user-config.example.json",
  examplesDir = "examples/payloads"
} = {}) {
  const intelPayload = path.join(examplesDir, "intel-payload.example.json");
  const todoPayload = path.join(examplesDir, "todo-payload.example.json");
  const taskBundle = path.join(examplesDir, "task-bundle.example.json");

  return {
    init: {
      command: `node ./src/cli.mjs feishu:doctor "${configPath}"`,
      purpose: "检查飞书环境变量、表配置、命令入口是否齐备"
    },
    intelWrite: {
      command: `node ./src/cli.mjs feishu:intel-upsert "${configPath}" "${intelPayload}"`,
      purpose: "把结构化比赛情报写入飞书多维表格"
    },
    todoPlan: {
      command: `node ./src/cli.mjs feishu:todo-upsert "${configPath}" "${todoPayload}"`,
      purpose: "把个人待办计划与任务摘要写回飞书待办表"
    },
    taskify: {
      command: `node ./src/cli.mjs feishu:task-bundle "${configPath}" "${todoPayload}" "${taskBundle}"`,
      purpose: "导出 Task bundle，供后续 Task CLI 或人工执行层消费",
      mode: "export_bundle"
    }
  };
}
