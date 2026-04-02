import crypto from "node:crypto";

export function slugify(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

export function shortHash(value) {
  return crypto.createHash("sha256").update(String(value ?? "")).digest("hex").slice(0, 12);
}

export function fullHash(value) {
  return crypto.createHash("sha256").update(String(value ?? "")).digest("hex");
}

export function ensureArray(value) {
  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  if (value === undefined || value === null || value === "") {
    return [];
  }

  return [value];
}

export function daysUntil(targetIso, nowIso = new Date().toISOString()) {
  if (!targetIso) {
    return Number.POSITIVE_INFINITY;
  }

  const target = new Date(targetIso);
  const now = new Date(nowIso);

  if (Number.isNaN(target.getTime()) || Number.isNaN(now.getTime())) {
    return Number.POSITIVE_INFINITY;
  }

  return Math.ceil((target.getTime() - now.getTime()) / (24 * 60 * 60 * 1000));
}

export function pickFirstNonEmpty(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== "") ?? "";
}
