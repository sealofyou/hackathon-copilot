import { pickFirstNonEmpty } from "./shared.mjs";
import { batchCreateBitableRecords, batchUpdateBitableRecords, isRecordUnchanged, listBitableRecords, normalizeComparable } from "./feishu-bitable.mjs";
import { getTenantAccessToken, resolveFeishuCredentials } from "./feishu-auth.mjs";

function joinLines(values) {
  if (!Array.isArray(values)) {
    return pickFirstNonEmpty(values);
  }

  return values.filter(Boolean).join("\n");
}

export function buildIntelBitableFields({
  intelRecord,
  recommendation = {},
  sourceFlow = "A-path",
  now = new Date().toISOString()
}) {
  return {
    intel_id: intelRecord.intelId,
    title: intelRecord.title,
    organizer: intelRecord.organizer,
    source_type: intelRecord.sourceType,
    source_url: intelRecord.sourceUrl,
    registration_deadline: intelRecord.registrationDeadline,
    submission_deadline: intelRecord.submissionDeadline,
    tracks: joinLines(intelRecord.tracks),
    prize_summary: intelRecord.prizeSummary,
    extraction_method: intelRecord.extractionMethod,
    confidence_level: intelRecord.confidenceLevel,
    source_hash: intelRecord.sourceHash,
    dedupe_key: intelRecord.dedupeKey,
    ocr_triggered: intelRecord.ocrTriggered,
    completeness: intelRecord.completeness,
    needs_human_review: intelRecord.needsHumanReview,
    image_notes: intelRecord.imageNotes,
    recommendation_status: pickFirstNonEmpty(recommendation.status, "review"),
    fit_summary: pickFirstNonEmpty(recommendation.reason),
    risk_summary: joinLines(recommendation.risks),
    reason_to_join: recommendation.status === "pursue" ? pickFirstNonEmpty(recommendation.reason) : "",
    reason_to_skip: recommendation.status === "skip" ? pickFirstNonEmpty(recommendation.reason) : "",
    created_by_flow: sourceFlow,
    updated_at: now,
    last_sync_state: "pending_cli_write"
  };
}

export async function upsertIntelRecordViaFeishu({
  tableRef,
  intelRecord,
  recommendation = {},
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

  const fields = buildIntelBitableFields({
    intelRecord,
    recommendation,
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
    const recordKey = normalizeComparable(record.fields.dedupe_key);
    return recordKey && recordKey === normalizeComparable(fields.dedupe_key);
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
      dedupeKey: fields.dedupe_key,
      fields
    };
  }

  if (isRecordUnchanged(fields, existing.fields)) {
    return {
      action: "unchanged",
      recordId: existing.recordId,
      dedupeKey: fields.dedupe_key,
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
    dedupeKey: fields.dedupe_key,
    fields
  };
}
