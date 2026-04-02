import { daysUntil, shortHash } from "./shared.mjs";

function createMilestones(intelRecord, availability, now) {
  const daysLeft = daysUntil(intelRecord.submissionDeadline, now);
  const urgencyNote = daysLeft <= 7 ? "加速补齐提交材料" : "预留时间做作品打磨";

  return [
    "确认比赛规则与提交物",
    `确定作品方向与推荐赛道（${intelRecord.preferredTrack || "待确认"}）`,
    "完成第一版演示链路",
    urgencyNote
  ];
}

export function planTodo({ intelRecord, recommendation, availability, now = new Date().toISOString() }) {
  if (!availability?.weeklyHours && !(availability?.preferredBlocks?.length > 0)) {
    throw new Error("缺少空闲时间信息，暂不能生成详细待办时间表");
  }

  const milestones = createMilestones(intelRecord, availability, now);
  const endDate = intelRecord.submissionDeadline ? intelRecord.submissionDeadline.slice(0, 10) : "待确认";

  return {
    todoId: `todo_${shortHash(`${intelRecord.sourceIntelId ?? intelRecord.intelId}:${endDate}`)}`,
    sourceIntelId: intelRecord.sourceIntelId ?? intelRecord.intelId,
    sourceTitle: intelRecord.title,
    participationDecision: recommendation.status === "skip" ? "skip" : "join",
    desiredOutcome: "在截止前完成一个可提交、可演示的版本",
    scheduleWindow: `${now.slice(0, 10)} 至 ${endDate}`,
    availableTimeBlocks: availability.preferredBlocks ?? [],
    weeklyHours: availability.weeklyHours ?? 0,
    milestones,
    nextAction: "确认第一阶段要做的作品方向与提交物",
    status: "draft"
  };
}
