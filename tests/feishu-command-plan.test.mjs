import test from "node:test";
import assert from "node:assert/strict";

import { buildFeishuCommandPlan } from "../src/feishu-command-plan.mjs";

test("buildFeishuCommandPlan exposes concrete CLI entrypoints for the core Feishu flows", () => {
  const plan = buildFeishuCommandPlan({
    configPath: "E:\\workspace\\github\\hackathon-copilot\\config\\user-config.example.json",
    examplesDir: "E:\\workspace\\github\\hackathon-copilot\\examples\\payloads"
  });

  assert.match(plan.init.command, /feishu:doctor/);
  assert.match(plan.intelWrite.command, /feishu:intel-upsert/);
  assert.match(plan.todoPlan.command, /feishu:todo-upsert/);
  assert.match(plan.taskify.command, /feishu:task-bundle/);
  assert.equal(plan.taskify.mode, "export_bundle");
});
