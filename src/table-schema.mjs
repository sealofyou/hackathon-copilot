export const hackathonIntelFields = {
  identification: [
    "intel_id",
    "title",
    "organizer",
    "source_type",
    "source_url",
    "official_url",
    "platform",
    "language"
  ],
  time: [
    "published_at",
    "registration_deadline",
    "submission_deadline",
    "event_start_at",
    "event_end_at",
    "timezone"
  ],
  content: [
    "theme",
    "tracks",
    "eligibility",
    "deliverables",
    "prize_summary",
    "rules_summary",
    "team_constraints"
  ],
  process: [
    "extraction_method",
    "confidence_level",
    "source_hash",
    "dedupe_key",
    "ocr_triggered",
    "completeness",
    "needs_human_review",
    "image_notes"
  ],
  judgement: [
    "recommendation_status",
    "fit_summary",
    "risk_summary",
    "reason_to_join",
    "reason_to_skip"
  ],
  system: ["created_at", "updated_at", "created_by_flow", "last_sync_state"]
};

export const personalTodoFields = {
  relation: ["todo_id", "source_intel_id", "source_title_snapshot", "owner_user", "related_task_ids"],
  decision: ["participation_decision", "decision_rationale", "preferred_track", "decision_confidence"],
  plan: ["desired_outcome", "next_milestone", "schedule_window", "available_time_blocks", "target_submission_date"],
  progress: ["status", "progress_percent", "current_blocker", "latest_evidence", "next_action"],
  taskMapping: ["task_project", "task_priority", "task_sequence", "task_sync_state"],
  system: ["created_at", "updated_at", "planner_version", "source_flow"]
};
