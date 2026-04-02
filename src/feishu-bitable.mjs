function splitIntoChunks(items, chunkSize) {
  if (items.length === 0) {
    return [];
  }

  const chunks = [];
  for (let index = 0; index < items.length; index += chunkSize) {
    chunks.push(items.slice(index, index + chunkSize));
  }
  return chunks;
}

export function normalizeComparable(value) {
  if (value === null || value === undefined) {
    return "";
  }

  if (typeof value === "string") {
    return value.trim();
  }

  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return value.map((item) => normalizeComparable(item)).join("|");
  }

  if (typeof value === "object") {
    const objectValue = value;
    if (typeof objectValue.text === "string") {
      return objectValue.text.trim();
    }
    if (typeof objectValue.name === "string") {
      return objectValue.name.trim();
    }
    if (typeof objectValue.value === "string" || typeof objectValue.value === "number" || typeof objectValue.value === "boolean") {
      return normalizeComparable(objectValue.value);
    }
    return JSON.stringify(objectValue);
  }

  return String(value);
}

export async function listBitableRecords({
  baseUrl,
  accessToken,
  appToken,
  tableId,
  fetchImpl = fetch
}) {
  const records = [];
  let pageToken = "";
  let hasMore = true;

  while (hasMore) {
    const query = new URLSearchParams({ page_size: "500" });
    if (pageToken) {
      query.set("page_token", pageToken);
    }

    const response = await fetchImpl(
      `${baseUrl}/open-apis/bitable/v1/apps/${appToken}/tables/${tableId}/records?${query.toString()}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      }
    );

    const payload = await response.json();
    if (!response.ok || payload.code !== 0) {
      throw new Error(
        `读取飞书多维表格记录失败: status=${response.status} code=${payload.code ?? "unknown"} msg=${payload.msg ?? ""}`.trim()
      );
    }

    for (const item of payload.data?.items ?? []) {
      records.push({
        recordId: item.record_id,
        fields: item.fields ?? {}
      });
    }

    hasMore = Boolean(payload.data?.has_more);
    pageToken = payload.data?.page_token ?? "";
  }

  return records;
}

export async function batchCreateBitableRecords({
  baseUrl,
  accessToken,
  appToken,
  tableId,
  records,
  fetchImpl = fetch
}) {
  for (const chunk of splitIntoChunks(records, 200)) {
    const response = await fetchImpl(
      `${baseUrl}/open-apis/bitable/v1/apps/${appToken}/tables/${tableId}/records/batch_create`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json; charset=utf-8"
        },
        body: JSON.stringify({ records: chunk })
      }
    );

    const payload = await response.json();
    if (!response.ok || payload.code !== 0) {
      throw new Error(
        `创建飞书多维表格记录失败: status=${response.status} code=${payload.code ?? "unknown"} msg=${payload.msg ?? ""}`.trim()
      );
    }
  }
}

export async function batchUpdateBitableRecords({
  baseUrl,
  accessToken,
  appToken,
  tableId,
  records,
  fetchImpl = fetch
}) {
  for (const chunk of splitIntoChunks(records, 200)) {
    const response = await fetchImpl(
      `${baseUrl}/open-apis/bitable/v1/apps/${appToken}/tables/${tableId}/records/batch_update`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json; charset=utf-8"
        },
        body: JSON.stringify({ records: chunk })
      }
    );

    const payload = await response.json();
    if (!response.ok || payload.code !== 0) {
      throw new Error(
        `更新飞书多维表格记录失败: status=${response.status} code=${payload.code ?? "unknown"} msg=${payload.msg ?? ""}`.trim()
      );
    }
  }
}

export function isRecordUnchanged(nextFields, existingFields) {
  return Object.entries(nextFields).every(([field, value]) => normalizeComparable(existingFields[field]) === normalizeComparable(value));
}
