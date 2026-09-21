---
name: endur-file-share-sync
description: "Sync Endur Azure File Share files into Azure Blob Storage with an Azure Function. Use for date-folder discovery, lookback windows, historical ranges, idempotent file ingestion, schema baselines, CSV normalization, filename validation, quarantine, concurrency, durable status polling, and alert summaries."
argument-hint: "Describe the file-share sync window, folder mapping, schema behavior, or ingestion failure"
---

# Endur File Share Sync

Use this skill for the file-share-to-blob synchronization workflow implemented in the Function App `Sync` folder.

## Workflow contract

1. Accept a function-authorized HTTP request and deserialize the sync request.
2. Run synchronously by default, or start a durable orchestration when `runAsync` is enabled.
3. Connect to the configured Azure File Share and source folder.
4. Discover date-named folders using the `yyMMMdd` convention.
5. Select either a nonnegative lookback window or an explicit historical date range, never both.
6. Process files inside eligible folders with bounded parallelism.
7. Normalize source encodings to clean UTF-8, validate filenames, repair CSV quotes, and compare headers to the per-prefix baseline.
8. Upload valid files to the normal blob folder and quarantine invalid or drifting files under the rejected folder.
9. Skip files already present at the normal destination to preserve idempotency.
10. Emit a result summary and alert email details for drift, invalid files, skipped folders, empty folders, and processing errors.

## Configuration and security

- Read storage connection strings from secure Function App configuration or Key Vault references.
- Keep share names, source folders, destination containers, normal/rejected/schema folders, alert recipients, lookback defaults, and concurrency configurable.
- Never log complete connection strings, credentials, or tokens. Log storage account/path identity only when safe.
- The Function App must have network access to the file-share private endpoint when the share is private.

## Input rules

- `shareName`, `sandboxFolder`, `normalFolder`, `rejectedFolder`, and `schemaFolder` are required.
- `lookbackDays` must be zero or greater.
- `explicitHistoricalDateRange` and `lookbackDays` are mutually exclusive.
- `maxConcurrency` must be greater than zero.
- Root-level files are unexpected and should be reported rather than silently moved.
- Non-date folders are warnings and are skipped.

## Review checklist

- Existing destination blobs are checked before downloading source files.
- Relative paths are preserved in the destination.
- Schema baselines are cached per prefix for one run and compared exactly.
- Missing and extra columns are quarantined, not silently accepted.
- Embedded filename dates match containing folder dates.
- Non-CSV, malformed, unreadable, and misplaced files have distinct diagnostics.
- Parallel counters and shared collections are thread-safe.
- Durable orchestration code remains deterministic and external I/O runs in the activity.

See [sync-workflow-reference.md](./references/sync-workflow-reference.md) for the detailed processing contract and anomaly matrix.