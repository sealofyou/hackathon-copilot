# Personal Todo Table Schema

## Purpose

Use this schema to create the table that stores user-specific plans derived from a single intelligence record.

## Field Groups

### Relation

- `todo_id` — unique record id for the personal planning layer
- `source_intel_id` — foreign key back to the intelligence table
- `source_title_snapshot` — copied title for quick scanning
- `owner_user` — Feishu user or local user identifier
- `related_task_ids` — downstream execution references

### Decision

- `participation_decision` — join, maybe, skip
- `decision_rationale` — concise reason for the decision
- `preferred_track` — track or category the user intends to pursue
- `decision_confidence` — high, medium, or low

### Plan

- `desired_outcome` — what success looks like for this opportunity
- `next_milestone` — next concrete milestone
- `schedule_window` — broad time range reserved for this effort
- `available_time_blocks` — user-provided free-time summary
- `target_submission_date` — chosen internal deadline

### Progress

- `status` — draft, active, blocked, done, dropped
- `progress_percent` — approximate completion percentage
- `current_blocker` — main blocker if one exists
- `latest_evidence` — latest concrete progress evidence
- `next_action` — next visible step

### Task Mapping

- `task_project` — target execution system or project name
- `task_priority` — priority assigned during task conversion
- `task_sequence` — ordered execution sequence
- `task_sync_state` — sync status with the task layer

### System

- `created_at` — record creation time
- `updated_at` — last planning update time
- `planner_version` — planner revision name or version
- `source_flow` — A-path or B-path

