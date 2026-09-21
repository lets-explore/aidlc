# Repository Copilot Instructions

## Working style

- Read the nearest owning implementation, neighboring test, or deployment file before editing.
- Prefer the smallest change that preserves existing public contracts and local conventions.
- Use repository skills for specialized work; load the matching `SKILL.md` and its referenced materials before implementation.
- Do not hand-edit generated ARM output when the source ADF assets or deployment scripts are the owning surface.
- Do not commit secrets, credentials, private keys, connection strings, tokens, or complete storage connection strings.
- Keep environment, database, factory, subscription, and endpoint values parameterized through configuration or deployment inputs.
- Preserve unrelated user changes and avoid broad reformatting.
- After the first substantive edit, run the narrowest executable validation available before widening the change.

## Skill routing

Use these project skills as the primary workflow guidance:

| Work area | Skill |
| --- | --- |
| Metadata-driven ADF design, metadata tables, source/destination contracts, parent/child orchestration | [adf-metadata-framework](./skills/adf-metadata-framework/SKILL.md) |
| ADF pipeline, dataset, linked service, trigger, activity, and expression JSON | [adf-pipeline-authoring](./skills/adf-pipeline-authoring/SKILL.md) |
| ADF validation, ARM export, parameter injection, trigger handling, and promotion | [adf-release-validation](./skills/adf-release-validation/SKILL.md) |
| Durable HTTP starters, orchestrators, activities, fan-out, timers, retries, replay safety | [azure-durable-functions](./skills/azure-durable-functions/SKILL.md) |
| Azure Function build, NUnit/Moq validation, provider seams, storage behavior, and regressions | [azure-function-validation](./skills/azure-function-validation/SKILL.md) |
| SQL/Snowflake comparison packages, live/history validation, buffers, mappings, and justifications | [data-comparison-testing](./skills/data-comparison-testing/SKILL.md) |
| File-share to blob synchronization, schema baselines, quarantine, date windows, and idempotency | [endur-file-share-sync](./skills/endur-file-share-sync/SKILL.md) |
| Snowflake table-function export to file share, grouping, sorting, CSV serialization, and overwrite | [endur-file-share-upload](./skills/endur-file-share-upload/SKILL.md) |
| dbt model layers, incremental transformations, refs/sources, governance metadata, and dbt tests | [snowflake-dbt-transformations](./skills/snowflake-dbt-transformations/SKILL.md) |
| Snowflake table, procedure, UDF, ETL metadata, governance, and dispatcher DDL | [snowflake-ddl](./skills/snowflake-ddl/SKILL.md) |

When a change spans areas, use all relevant skills in dependency order. Typical examples:

- ADF metadata ingestion: `adf-metadata-framework` -> `adf-pipeline-authoring` -> `adf-release-validation`.
- Snowflake-backed ingestion: `snowflake-ddl` -> `snowflake-dbt-transformations` -> `adf-metadata-framework`.
- Durable file processing: `azure-durable-functions` -> the relevant Endur sync/upload skill -> `azure-function-validation`.
- Data migration verification: `snowflake-dbt-transformations` or `snowflake-ddl` -> `data-comparison-testing`.

## Cross-cutting conventions

### ADF

- Keep source, destination, and transformation behavior metadata-driven where the framework supports it.
- Declare every parameter, variable, dataset, linked service, and pipeline reference before use.
- Use explicit activity dependencies and match lookup cardinality to its consumer.
- Bound `ForEach` concurrency and make child pipeline parameter mappings explicit.
- Keep source JSON authoritative; validate before export and deploy incrementally unless replacement is intentional.

### Azure Functions

- Keep external I/O in activities, helpers, or provider abstractions rather than Durable orchestrators.
- Keep orchestrators deterministic and replay-safe; guard logs with the replay flag.
- Validate HTTP DTOs before external calls and return structured, serializable results.
- Bound concurrency, terminate retries, preserve correlation IDs, and make cleanup run after failure as well as success.
- Test success, empty results, malformed input, transient failure, permanent failure, and idempotent replay.

### Snowflake and dbt

- Keep database and schema selection environment-configurable.
- Use `ref()` for dbt-managed relations and `source()` for declared external relations.
- Choose incremental strategy from source mutability, stable keys, correction behavior, and replay requirements.
- Document model grain, business keys, date semantics, and late-arrival behavior.
- Add schema tests for key invariants and singular SQL tests for cross-model business rules.
- Make DDL rerunnable, preserve dispatcher reachability, and review destructive or replacement operations explicitly.

### Data quality

- Validate row counts before row values.
- Confirm source/target mappings, date windows, ordering, ignored columns, and numeric tolerances before diagnosing mismatches.
- Keep accepted-difference justifications narrow, query-backed, and reviewable.
- Report actionable identifiers, columns, source values, target values, and safe diagnostics.

## Validation expectations

- ADF JSON changes: validate with the repository ADF build command and check referenced assets.
- .NET Function changes: run a focused build/test, then the relevant full test project for cross-cutting changes.
- dbt model changes: run `dbt parse`, focused `dbt compile`, and focused `dbt test`.
- Snowflake DDL changes: compile/render generated SQL and inspect object order, signatures, schema resolution, and downstream references.
- Comparison changes: run the focused package/provider test before the full suite.
- File-share changes: test validation, missing resources, empty data, overwrite/idempotency, malformed files, and quarantine paths.

Do not claim validation passed unless the command actually completed successfully; report unavailable credentials, connectivity, or environment prerequisites explicitly.