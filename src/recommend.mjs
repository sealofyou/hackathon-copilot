import { daysUntil, ensureArray } from "./shared.mjs";

function normalizeKeywords(values) {
  return ensureArray(values).map((value) => String(value).toLowerCase());
}

export function recommendHackathon(record, profile = {}) {
  const preferredTracks = normalizeKeywords(profile.preferredTracks);
  const tracks = normalizeKeywords(record.tracks);
  const now = profile.now;
  const daysLeft = daysUntil(record.submissionDeadline, now);
  const fit = preferredTracks.some((keyword) => tracks.some((track) => track.includes(keyword)));
  const risks = [];

  if (daysLeft <= 3) {
    risks.push("时间压力高，离提交截止很近");
  }

  if (record.completeness !== "high" || record.needsHumanReview) {
    risks.push("关键信息仍需人工复核");
  }

  let status = "review";
  if (fit && daysLeft > 3 && !record.needsHumanReview) {
    status = "pursue";
  } else if (!fit && daysLeft <= 2) {
    status = "skip";
  }

  const reason = fit
    ? `赛道与用户偏好接近，尤其适合 ${record.tracks?.[0] ?? "当前方向"}。`
    : "赛道与当前偏好没有明显对齐，需要先做价值判断。";

  return {
    status,
    reason,
    risks,
    nextStep: status === "pursue" ? "generate_todo_plan" : status === "review" ? "review_missing_info" : "skip_for_now"
  };
}
