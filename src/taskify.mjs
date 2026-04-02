import { shortHash } from "./shared.mjs";

export function taskifyTodoPlan(todoPlan) {
  return (todoPlan.milestones ?? []).map((milestone, index) => ({
    taskId: `task_${shortHash(`${todoPlan.todoId}:${index + 1}:${milestone}`)}`,
    todoId: todoPlan.todoId,
    sourceIntelId: todoPlan.sourceIntelId,
    title: milestone,
    sequence: index + 1,
    priority: index === 0 ? "high" : index === 1 ? "medium" : "normal",
    scheduleWindow: todoPlan.scheduleWindow,
    status: "pending"
  }));
}
