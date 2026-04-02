import test from "node:test";
import assert from "node:assert/strict";

import { planTodo } from "../src/todo-plan.mjs";

const intelRecord = {
  title: "Agent Builder Sprint",
  sourceIntelId: "intel_001",
  submissionDeadline: "2026-04-28T23:59:00+08:00",
  preferredTrack: "AI Agent"
};

test("planTodo rejects schedule generation when availability is missing", () => {
  assert.throws(
    () =>
      planTodo({
        intelRecord,
        recommendation: { status: "pursue" }
      }),
    /空闲时间/
  );
});

test("planTodo creates milestones from the selected opportunity and availability", () => {
  const plan = planTodo({
    intelRecord,
    recommendation: { status: "pursue", reason: "适合做 Agent 作品" },
    availability: {
      weeklyHours: 8,
      preferredBlocks: ["工作日晚上", "周末下午"]
    },
    now: "2026-04-02T09:00:00+08:00"
  });

  assert.equal(plan.sourceIntelId, "intel_001");
  assert.equal(plan.status, "draft");
  assert.equal(plan.milestones.length, 4);
  assert.match(plan.nextAction, /确认/);
});
