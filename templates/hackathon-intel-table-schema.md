# Hackathon Intel Table Schema

## Purpose

Use this schema to create the table that stores structured hackathon intelligence before any recommendation or planning is made.

## Field Groups

### Identification

- `intel_id` — unique record id used by downstream systems
- `title` — canonical hackathon or competition title
- `organizer` — organizer or host name
- `source_type` — link, image, website, document, discovery
- `source_url` — primary source URL when available
- `official_url` — official landing page if distinct from the source URL
- `platform` — platform or ecosystem where the event appears
- `language` — primary language of the source material

### Time

- `published_at` — publication or announcement time
- `registration_deadline` — signup cutoff
- `submission_deadline` — submission cutoff
- `event_start_at` — event start time
- `event_end_at` — event end time
- `timezone` — timezone used by event timings

### Content

- `theme` — main event theme or problem space
- `tracks` — structured list of eligible tracks
- `eligibility` — participant eligibility summary
- `deliverables` — required submission items
- `prize_summary` — concise prize description
- `rules_summary` — concise event rules summary
- `team_constraints` — team size and team composition rules

### Process

- `extraction_method` — direct_read, ocr_fallback, web_fetch, manual_entry, discovery
- `confidence_level` — high, medium, or low
- `source_hash` — content hash used for dedupe checks
- `dedupe_key` — canonical key for update-or-insert logic
- `image_sources` — source image URLs or attachments
- `notes` — extraction notes that aid review without repeating the whole event page

### Judgement

- `recommendation_status` — pursue, review, skip
- `fit_summary` — why the event fits the user or not
- `risk_summary` — key risks or uncertainties
- `reason_to_join` — concise positive rationale
- `reason_to_skip` — concise negative rationale

### System

- `created_at` — record creation time
- `updated_at` — last normalized update time
- `created_by_flow` — A-path or B-path
- `last_sync_state` — write status to external storage

