# ADF Pipeline Contract

Use this contract when creating a metadata-driven parent or child pipeline. Names are examples and should be adapted without changing the behavioral contract.

## Parent parameters

| Parameter | Type | Required | Purpose |
| --- | --- | --- | --- |
| `SOURCE_NAMES` | `string` | Yes | Comma-separated source identifiers for batch execution |
| `RUN_DATE` | `string` | Yes | Business or extraction date |
| `RUN_MODE` | `string` | No | `incremental`, `historical`, or another documented mode |
| `DRY_RUN` | `bool` | No | Resolve and validate metadata without moving data |

## Child parameters

| Parameter | Type | Required | Purpose |
| --- | --- | --- | --- |
| `SOURCE_NAME` | `string` | Yes | One source identifier from the parent |
| `RUN_DATE` | `string` | Yes | Inherited business or extraction date |
| `RUN_MODE` | `string` | No | Inherited execution mode |
| `DRY_RUN` | `bool` | No | Inherited validation-only mode |

## Required invariants

- The parent passes every required child parameter explicitly.
- The child processes one source per run.
- Metadata queries filter inactive rows unless an administrative operation intentionally includes them.
- Source-to-destination relationships use the source metadata ID, not a display name.
- ADF expressions use `{ "value": "...", "type": "Expression" }` when a field is dynamic.
- Batch pipelines use a bounded `ForEach` concurrency setting.
- Run correlation uses the ADF run ID and source ID.

## Activity naming

Use stable, descriptive names because activity names appear in monitoring and diagnostic output:

```text
VALIDATE_PARAMETERS
GET_SOURCE_METADATA
GET_DESTINATION_METADATA
PROCESS_SOURCE
WRITE_RUN_RESULT
```

Names should be unique within a pipeline and should not encode a particular source system.

## Review matrix

| Concern | Check |
| --- | --- |
| Fan-out | Items expression resolves to an array and concurrency is bounded |
| Lookup cardinality | `firstRowOnly` matches the consuming expression |
| Parameter mapping | Parent and child names and types match |
| Dependencies | Each activity has explicit predecessor conditions |
| Idempotency | Replay behavior is defined for the selected run mode |
| Secrets | Credentials resolve through secure parameters or a secret store |
| Observability | Source ID, pipeline run ID, status, and safe details are recorded |