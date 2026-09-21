---
name: endur-file-share-upload
description: "Export Snowflake table-function results into Endur Azure File Share CSV files with an Azure Function. Use for request validation, table-function execution, index grouping, date sorting, safe filenames, CSV serialization, folder creation, overwrite behavior, and upload result reporting."
argument-hint: "Describe the export date, Snowflake function, file-share destination, or CSV upload behavior"
---

# Endur File Share Upload

Use this skill for the Snowflake-to-Endur-file-share export workflow implemented in the Function App `Sync` folder.

## Workflow contract

1. Accept a function-authorized POST request and deserialize the export request.
2. Validate request date, database, table-function name, share name, and output folder.
3. Connect to the Azure File Share and verify that the share exists.
4. Create the requested output directory path if it does not exist.
5. Execute the configured Snowflake table function with the request date.
6. Return a successful zero-file result when no rows are returned.
7. Select the grouping column from `INDEX`, falling back to `VOL_NAME`.
8. Sort rows by `GPTDATE` or `RESETDATE` when a parseable date column is present.
9. Group rows by nonempty index value and create one CSV per group.
10. Lowercase headers, use invariant formatting, emit UTF-8 without BOM and CRLF line endings, escape CSV values, and overwrite the destination file intentionally.

## Configuration and security

- Read the file-share connection string from secure Function App configuration or a Key Vault reference.
- Treat database and function names as validated application inputs; do not concatenate untrusted identifiers without an approved allow-list or safe identifier policy.
- Do not log credentials, connection strings, or sensitive row contents.
- Keep request date and output paths explicit so generated files are traceable and replayable.

## Review checklist

- Invalid dates fail before connecting to external systems.
- Missing required fields produce clear validation errors.
- Missing or unreachable shares fail before Snowflake work.
- Empty Snowflake results return a structured zero-file response.
- Missing grouping columns produce a diagnostic listing returned columns.
- Non-date sort values do not cause silent data loss; sorting is skipped with a warning.
- Index values are sanitized before becoming filenames.
- Output directory creation is idempotent.
- Upload overwrite behavior is explicit and tested.
- Results include row count, file count, and created paths.

See [upload-workflow-reference.md](./references/upload-workflow-reference.md) for the request contract and CSV rules.