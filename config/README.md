# Config Notes

## Files

- `schema.json` defines the parseable JSON schema for project configuration.
- `user-config.example.json` is the user-facing config example inside the repo.
- `config/user-config.json` is the recommended local working file and should remain untracked.

## Expected Setup Flow

1. Copy `user-config.example.json` to `user-config.json`.
2. Run the main Skill.
3. Let `hackathon-init` create or validate the two tables.
4. Persist the returned `url`, `appToken`, and `tableId` values.

## Why There Are No Inline Comments

These files stay strictly parseable so they can be validated with standard JSON tooling. Explanations are documented in Markdown instead of inside the JSON payload.

