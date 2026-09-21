# Endur File Share Sync Reference

## Request shape

```json
{
  "shareName": "file-share",
  "sandboxFolder": "incoming",
  "normalFolder": "processed",
  "rejectedFolder": "rejected",
  "schemaFolder": "schema",
  "lookbackDays": 7,
  "explicitHistoricalDateRange": null,
  "maxConcurrency": 8,
  "runAsync": false,
  "environment": "test",
  "alertRecipients": "ops@example.invalid",
  "ccRecipients": "data@example.invalid"
}
```

Use either `lookbackDays` or an explicit range. A zero-day lookback means the current date folder; an explicit range is appropriate for controlled backfills.

## Processing path

```text
HTTP trigger
  -> deserialize and validate request
  -> synchronous activity or durable orchestration
  -> enumerate source folder
  -> select yyMMMdd folders
  -> bounded file processing
      -> destination existence check
      -> full download and encoding normalization
      -> filename/date validation
      -> CSV validation and quote repair
      -> baseline lookup and exact header comparison
      -> normal upload or rejected upload
  -> summary result and alert notification
```

## Schema baseline behavior

- Baselines are stored per file prefix as header artifacts in the schema folder.
- The first occurrence establishes a baseline from the newest matching file when available.
- Subsequent files must match exactly.
- Missing baseline columns and extra file columns are both schema drift.
- Delete the prefix baseline intentionally when a schema migration is approved.
- Cache baseline reads per prefix during a run to avoid repeated blob calls.

## Anomaly matrix

| Condition | Action | Report |
| --- | --- | --- |
| Destination already exists | Skip download and processing | Synced/idempotent skip |
| Root-level source file | Skip | Root-level skip |
| Non-date source folder | Skip | Non-date folder warning |
| Empty eligible date folder | Fail/report | Empty-folder alert |
| Invalid filename | Upload to rejected path | Invalid filename |
| Filename date differs from folder date | Upload to rejected path | Misplaced file |
| Non-CSV file | Upload to rejected path | Non-CSV rejection |
| Unreadable CSV header | Upload to rejected path | Header rejection |
| Missing or extra columns | Upload to rejected path | Schema drift |
| Valid exact-match CSV | Upload to normal path | Synced file |

## Concurrency and failure handling

- Use bounded parallelism, not an unbounded task fan-out.
- Use atomic counters and concurrent collections for per-run summaries.
- Allow one file error to be recorded without hiding unrelated file results.
- Treat configuration, share reachability, missing folders, and invalid window arguments as run-level failures.
- Send the summary even when anomalies are present; notification failure should not obscure the primary sync result.