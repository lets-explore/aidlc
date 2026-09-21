---
name: adf-pipeline-authoring
description: "Create or modify Azure Data Factory pipeline, dataset, linked service, and trigger JSON in this repository. Use for ADF activity graphs, dynamic expressions, ExecutePipeline contracts, ForEach fan-out, Snowflake or file ingestion, and metadata-driven pipeline changes."
argument-hint: "Describe the ADF asset and the activity or parameter behavior to implement"
---

# ADF Pipeline Authoring

Author source JSON in the repository's ADF Git-mode layout. Treat exported ARM templates as generated artifacts.

## File placement

- Pipelines: `pipeline/<pipeline-name>.json`
- Datasets: `dataset/<dataset-name>.json`
- Linked services: `linkedService/<linked-service-name>.json`
- Triggers: `trigger/` when present in the workspace
- Prototype-only assets: `prototypes/adf-metadata-pipeline/`

## Authoring procedure

1. Find the nearest existing asset by source type, destination type, or orchestration role.
2. Preserve the ADF resource envelope: `name`, `properties`, and `type: Microsoft.DataFactory/factories/<resource>`.
3. Define pipeline parameters before using them. Use `string` for identifiers and dates unless the consumer genuinely requires `bool` or another ADF type.
4. Build dependencies explicitly. Every activity after a lookup, copy, or child pipeline must declare the dependency and condition it needs.
5. Use ADF expression objects with `value` and `type: Expression`; do not place expression strings in fields that expect literals.
6. For child execution, use `ExecutePipeline`, pass parameters explicitly, and set `waitOnCompletion` based on whether the parent depends on completion.
7. For dynamic datasets, declare dataset parameters and pass them from pipeline variables, parameters, global parameters, or `item()` values. Keep dataset connection and database selection parameterized.
8. For file ingestion, keep paths and names dynamic and preserve file-name lineage columns such as `$$FILENAME` when the destination contract needs it.
9. Avoid modifying generated ARM files unless the task explicitly targets generated output.

## Safe expression patterns

- Bulk source list: `@split(pipeline().parameters.DATA_SOURCE_NAMES, ',')`
- Current source in a `ForEach`: `@item()`
- Run correlation: `@pipeline().RunId`
- Global database selection: `@pipeline().globalParameters.DB_MASTER_DATA`
- Metadata command output: consume `@activity('<lookup>').output.value` and set `firstRowOnly: false`.

## Review before validation

- No undeclared parameter, variable, dataset, linked service, or pipeline reference.
- No accidental sequential fan-out where parallelism is intended, and no unbounded fan-out where a source limit exists.
- No shared mutable pipeline variable inside parallel `ForEach` unless the race is intentional and understood.
- No hard-coded secrets, account credentials, subscription IDs, or environment-specific URLs in source assets.
- Lookup cardinality matches the expression consuming its output.
- Activity names are unique within a pipeline and remain readable in monitoring.