import test from "node:test";
import assert from "node:assert/strict";

import { buildIntelBitableFields } from "../src/feishu-intel-sync.mjs";
import { buildTaskBundle, buildTodoBitableFields } from "../src/feishu-todo-sync.mjs";

test("buildIntelBitableFields maps normalized intel into Feishu table fields", () => {
  const fields = buildIntelBitableFields({
    intelRecord: {
      intelId: "intel_001",
      title: "飞书 CLI 创作者大赛",
      organizer: "飞书",
      sourceType: "text_link",
      sourceUrl: "https://example.com/hackathon",
      tracks: ["GitHub 开发赛道", "社媒创作赛道"],
      registrationDeadline: "2026-04-20T23:59:00+08:00",
      submissionDeadline: "2026-04-28T23:59:00+08:00",
      prizeSummary: "Mac mini",
      extractionMethod: "web_fetch",
      confidenceLevel: "medium",
      sourceHash: "hash_001",
      dedupeKey: "feishu-cli-creator",
      ocrTriggered: false,
      completeness: "high",
      needsHumanReview: false,
      imageNotes: "奖项来自正文和配图"
    },
    recommendation: {
      status: "pursue",
      reason: "适合做飞书相关 Skill",
      risks: ["时间窗口有限"]
    },
    sourceFlow: "A-path",
    now: "2026-04-02T09:00:00+08:00"
  });

  assert.equal(fields.intel_id, "intel_001");
  assert.equal(fields.title, "飞书 CLI 创作者大赛");
  assert.equal(fields.recommendation_status, "pursue");
  assert.match(fields.reason_to_join, /飞书相关 Skill/);
  assert.match(fields.risk_summary, /时间窗口有限/);
  assert.equal(fields.last_sync_state, "pending_cli_write");
});

test("buildTodoBitableFields folds todo and task summaries into Feishu todo fields", () => {
  const taskBundle = buildTaskBundle({
    todo: {
      todoId: "todo_001",
      sourceIntelId: "intel_001",
      sourceTitle: "飞书 CLI 创作者大赛",
      participationDecision: "join",
      desiredOutcome: "完成一个可提交版本",
      scheduleWindow: "2026-04-02 至 2026-04-28",
      availableTimeBlocks: ["工作日晚间", "周末下午"],
      weeklyHours: 8,
      milestones: ["确认方向", "完成演示", "提交作品"],
      nextAction: "先确认作品方向",
      status: "draft"
    },
    tasks: [
      {
        taskId: "task_001",
        title: "确认方向",
        sequence: 1,
        priority: "high",
        status: "pending"
      },
      {
        taskId: "task_002",
        title: "完成演示",
        sequence: 2,
        priority: "medium",
        status: "pending"
      }
    ],
    sourceFlow: "A-path"
  });

  const fields = buildTodoBitableFields({
    todo: taskBundle.todo,
    tasks: taskBundle.tasks,
    sourceFlow: taskBundle.sourceFlow,
    now: "2026-04-02T09:00:00+08:00"
  });

  assert.equal(fields.todo_id, "todo_001");
  assert.equal(fields.source_intel_id, "intel_001");
  assert.equal(fields.task_sync_state, "bundle_ready");
  assert.match(fields.related_task_ids, /task_001/);
  assert.match(fields.next_action, /确认作品方向/);
});
