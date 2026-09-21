---
name: adf-metadata-framework
description: "Design and extend Azure Data Factory metadata-driven ingestion pipelines in this repository. Use for metadata tables, dynamic source and destination configuration, generic ingestion, fan-out orchestration, Snowflake ETL metadata, and pipeline parameter contracts."
argument-hint: "Describe the source, destination, metadata fields, and run mode to add or change"
---

# ADF Metadata Framework

Use this skill when a change should be driven by configuration rather than a new source-specific ADF pipeline.

## Repository anchors

- ADF pipeline JSON lives in `pipeline/`.
- Reusable metadata-driven prototypes are in `prototypes/adf-metadata-pipeline/`.
- The portable metadata contract is defined in [rw-etl-schema.sql](./references/rw-etl-schema.sql).
- Example metadata lookups are in [rw-etl-queries.sql](./references/rw-etl-queries.sql).
- Parent/child orchestration patterns are in [adf-orchestration-patterns.md](./references/adf-orchestration-patterns.md).
- Pipeline parameters and invariants are in [adf-pipeline-contract.md](./references/adf-pipeline-contract.md).
- The production bulk pattern is a `ForEach` orchestration pipeline under `pipeline/`.
- Generated ARM output is kept in the repository's ARM-template output directory; do not hand-edit it as the source of truth.

## Design procedure

1. Identify whether the request is a new metadata capability, a new source configuration, or an orchestration change. Prefer metadata/configuration for the first two.
2. Reuse the existing contract: a source identifier or comma-separated source list, run-date/run-mode parameters, optional wildcard sink behavior, and the pipeline run ID for downstream orchestration.
3. Read source and destination metadata with `Lookup` activities. Use the join and active-row filters in [rw-etl-queries.sql](./references/rw-etl-queries.sql), with the table contract from [rw-etl-schema.sql](./references/rw-etl-schema.sql).
4. Use a child pipeline for one source and a parent pipeline for bulk execution. The parent should use `ForEach` over `@split(...)`, pass `@item()` to the child, and set `waitOnCompletion` deliberately.
5. Bound concurrency. The established bulk pattern uses `isSequential: false` and `batchCount: 50`; choose a lower value when the source system, warehouse, or API has a tighter limit.
6. Keep source, destination, and transformation details in metadata. Do not embed credentials, environment names, or source-specific file names in pipeline expressions.
7. Preserve observability parameters and outputs: run mode, business date, source name, skip flags, destination metadata, and the ADF `RunId` where downstream jobs need correlation.
8. Add or update the smallest number of JSON assets: pipeline, dataset or linked service only when its parameter contract requires it. Keep names and folders consistent with existing assets.
9. Use the parent/child patterns and contract in [adf-orchestration-patterns.md](./references/adf-orchestration-patterns.md) and [adf-pipeline-contract.md](./references/adf-pipeline-contract.md).

## Contract checks

- Every expression references a declared pipeline, dataset, or global parameter.
- `Lookup` activities use `firstRowOnly: false` when their output feeds a `ForEach` or command list.
- A `ForEach` items expression points to the intended lookup output or source list.
- Child pipeline parameter names and types match the parent mapping.
- Dynamic SQL is scoped by the requested source and does not accidentally select all metadata rows.
- Secrets and connection details resolve through Key Vault or parameterized linked services.
- Retry, timeout, secure input, and secure output policies are explicit for external I/O.

## Change checklist

1. Inspect a neighboring pipeline and its referenced datasets.
2. Implement the metadata query and parameter contract.
3. Validate JSON and ADF references with the repository build command.
4. Add a focused test or a representative metadata-query check when behavior changes.
5. Run the release validation skill before exporting or deploying ARM templates.