# Repository Constitution

## Core Principles

### I. Metadata-Driven Integration
ADF pipelines and ingestion workflows MUST prefer metadata, parameterization, and reusable parent/child orchestration over source-specific duplication. Source, destination, transformation, run mode, date scope, and command behavior MUST be represented through explicit contracts.

### II. Secure and Environment-Neutral Configuration
Secrets, credentials, private keys, connection strings, subscription identifiers, database targets, and environment-specific endpoints MUST come from secure configuration, Key Vault references, deployment parameters, or environment variables. They MUST NOT be hard-coded in source code, SQL, JSON assets, tests, or documentation.

### III. Deterministic and Idempotent Processing
Durable orchestrators MUST be deterministic and replay-safe. External I/O MUST run in activities or provider boundaries. File, database, and pipeline operations MUST define retry, duplicate, overwrite, replay, and cleanup behavior explicitly. Re-running an operation MUST NOT silently corrupt or duplicate data.

### IV. Layered Data Design
Snowflake/dbt transformations MUST preserve clear ownership across source, metadata, conformed, modelled, consumer, presentation, and quality layers. Shared normalization and business logic belongs in reusable upstream models; consumer-specific presentation belongs downstream. Model grain, keys, date semantics, and incremental behavior MUST be documented.

### V. Data Quality as a Contract
Every data movement or transformation change MUST define relevant quality checks. Tests SHOULD cover row counts, key uniqueness, nullability, relationships, accepted values, freshness, schema drift, mappings, numeric tolerance, and cross-model business invariants as applicable. Failures MUST produce actionable package, row, column, source, target, or path diagnostics.

### VI. Generated Artifacts and Ownership Boundaries
Source assets are authoritative over generated ARM templates, build outputs, and deployment artifacts. Generated files MUST NOT be hand-edited unless the task explicitly targets generated output. Changes MUST be made at the nearest owning abstraction and propagated through the project’s established build or export process.

### VII. Validation Before Promotion
Every substantive change MUST receive the narrowest executable validation available before broader validation or promotion. ADF changes require source validation and reference checks; .NET changes require build and focused tests; dbt changes require parse/compile and focused tests; Snowflake DDL requires rendered SQL and dependency review; comparison changes require focused package/provider tests.

### VIII. Observable Operations
Pipelines, functions, and data jobs MUST preserve correlation identifiers, run IDs, safe status summaries, counts, output references, and failure details sufficient for diagnosis. Logs and notifications MUST avoid secrets and sensitive payloads. Parallel work MUST use bounded concurrency and thread-safe aggregation.

## Engineering Constraints

- Preserve existing public names, parameter contracts, schemas, and downstream compatibility unless a migration is part of the change.
- Use repository skills and their references for specialized ADF, Azure Function, Endur file-share, data comparison, Snowflake DDL, and dbt work.
- Prefer ASCII in new text files unless the existing file clearly uses another character set.
- Keep edits focused; do not revert unrelated user changes or perform broad formatting.
- Document operational prerequisites, migration steps, rollback considerations, and unavailable environment dependencies when relevant.

## Governance

A change is constitutionally compliant when its implementation follows the applicable principles above, its owning skill guidance, and its focused validation results. Exceptions MUST be explicit in the change description and explain the affected principle, reason, scope, and mitigation.

## Versioning

**Version**: 1.0.0  
**Ratified**: 2026-09-20  
**Last Amended**: 2026-09-20
