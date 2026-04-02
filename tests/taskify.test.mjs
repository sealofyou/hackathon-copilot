import test from "node:test";
import assert from "node:assert/strict";

import { taskifyTodoPlan } from "../src/taskify.mjs";

test("taskifyTodoPlan expands milestones into ordered executable tasks", () => {
  const tasks = taskifyTodoPlan({
    todoId: "todo_001",
    sourceIntelId: "intel_001",
    milestones: [
      "确认比赛规则与提交物",
      "确定作品方向",
      "完成第一版演示链路"
    ],
    scheduleWindow: "2026-04-02 至 2026-04-28"
  });

  assert.equal(tasks.length, 3);
  assert.equal(tasks[0].sequence, 1);
  assert.equal(tasks[2].title, "完成第一版演示链路");
  assert.equal(tasks[1].sourceIntelId, "intel_001");
});
