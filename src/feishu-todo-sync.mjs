import fs from "node:fs";

import { ensureArray, pickFirstNonEmpty } from "./shared.mjs";
import { batchCreateBitableRecords, batchUpdateBitableRecords, isRecordUnchanged, listBitableRecords, normalizeComparable } from "./feishu-bitable.mjs";
import { getTenantAccessToken, resolveFeishuCredentials } from "./feishu-auth.mjs";

function joinLines(values) {
  return ensureArray(values).join("\n");
}

function extractTargetSubmissionDate(todo) {
  const explicitValue = pickFirstNonEmpty(todo.targetSubmissionDate);
  if (explicitValue) {
    return explicitValue;
  }

  const matched = String(todo.scheduleWindow ?? "").match(/(\d{4}-\d{2}-\d{2})$/u);
  return matched?.[1] ?? "";
}

export function buildTaskBundle({
  todo,
  tasks = [],
  sourceFlow = "A-path"
}) {
  return {
    sourceFlow,
    todo,
    tasks,
    taskCount: tasks.length,
    exportedAt: new Date().toISOString()
  };
}

export function buildTodoBitableFields({
  todo,
  tasks = [],
  sourceFlow = "A-path",
  now = new Date().toISOString()
}) {
  return {
    todo_id: todo.todoId,
    source_intel_id: todo.sourceIntelId,
    source_title_snapshot: todo.sourceTitle,
    owner_user: pickFirstNonEmpty(todo.ownerUser),
    related_task_ids: tasks.map((task) => task.taskId).join("\n"),
    participation_decision: pickFirstNonEmpty(todo.participationDecision, "maybe"),
    decision_rationale: pickFirstNonEmpty(todo.decisionRationale),
    preferred_track: pickFirstNonEmpty(todo.preferredTrack),
    decision_confidence: pickFirstNonEmpty(todo.decisionConfidence, "medium"),
    desired_outcome: todo.desiredOutcome,
    next_milestone: pickFirstNonEmpty(tasks[0]?.title, todo.milestones?.[0]),
    schedule_window: todo.scheduleWindow,
    available_time_blocks: joinLines(todo.availableTimeBlocks),
    target_submission_date: extractTargetSubmissionDate(todo),
    status: pickFirstNonEmpty(todo.status, "draft"),
    progress_percent: Number.isFinite(todo.progressPercent) ? todo.progressPercent : 0,
    current_blocker: pickFirstNonEmpty(todo.currentBlocker),
    latest_evidence: pickFirstNonEmpty(todo.latestEvidence),
    next_action: todo.nextAction,
    task_project: tasks.length > 0 ? "feishu_cli_bundle" : "",
    task_priority: pickFirstNonEmpty(tasks[0]?.priority),
    task_sequence: tasks.map((task) => `${task.sequence}. ${task.title}`).join("\n"),
    task_sync_state: tasks.length > 0 ? "bundle_ready" : "todo_only",
    updated_at: now,
    planner_version: "hackathon-copilot-cli-v1",
    source_flow: sourceFlow
  };
}

export async function upsertTodoRecordViaFeishu({
  tableRef,
  todo,
  tasks = [],
  sourceFlow = "A-path",
  now = new Date().toISOString(),
  env = process.env,
  fetchImpl = fetch
}) {
  const { appId, appSecret, baseUrl } = resolveFeishuCredentials(env);
  const accessToken = await getTenantAccessToken({
    appId,
    appSecret,
    baseUrl,
    fetchImpl
  });

  const fields = buildTodoBitableFields({
    todo,
    tasks,
    sourceFlow,
    now
  });

  const existingRecords = await listBitableRecords({
    baseUrl,
    accessToken,
    appToken: tableRef.appToken,
    tableId: tableRef.tableId,
    fetchImpl
  });

  const existing = existingRecords.find((record) => {
    const recordKey = normalizeComparable(record.fields.todo_id);
    return recordKey && recordKey === normalizeComparable(fields.todo_id);
  });

  if (!existing) {
    await batchCreateBitableRecords({
      baseUrl,
      accessToken,
      appToken: tableRef.appToken,
      tableId: tableRef.tableId,
      records: [{ fields }],
      fetchImpl
    });

    return {
      action: "created",
      todoId: fields.todo_id,
      fields
    };
  }

  if (isRecordUnchanged(fields, existing.fields)) {
    return {
      action: "unchanged",
      recordId: existing.recordId,
      todoId: fields.todo_id,
      fields
    };
  }

  await batchUpdateBitableRecords({
    baseUrl,
    accessToken,
    appToken: tableRef.appToken,
    tableId: tableRef.tableId,
    records: [
      {
        record_id: existing.recordId,
        fields
      }
    ],
    fetchImpl
  });

  return {
    action: "updated",
    recordId: existing.recordId,
    todoId: fields.todo_id,
    fields
  };
}

export function writeTaskBundle(bundle, outputPath) {
  const content = `${JSON.stringify(bundle, null, 2)}\n`;
  fs.writeFileSync(outputPath, content, "utf8");
  return outputPath;
}
