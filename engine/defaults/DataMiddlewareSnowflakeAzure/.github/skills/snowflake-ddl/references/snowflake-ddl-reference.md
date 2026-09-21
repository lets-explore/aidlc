# Snowflake DDL Reference

This reference describes the DDL composition and review model used by the dbt macro layer.

## Composition graph

```text
dbt run-operation or project hook
  -> create_tables
      -> table macros by data zone and domain
  -> create_sps
      -> stored procedure macros
  -> create_udfs
      -> UDF macros
  -> create_etl_configuration
      -> ETL metadata tables
      -> ETL helper procedures
      -> ETL configuration DML
      -> source-specific metadata loaders
```

The dispatchers are the deployment reachability boundary. A macro file that is not called by a dispatcher, model, hook, or explicit operation will not be emitted by the normal DDL flow.

## Table macro contract

Table macros should make these decisions explicit:

- database and schema resolution;
- object name and zone;
- column names and Snowflake types;
- nullability and defaults;
- primary or business keys where applicable;
- audit or load timestamps;
- whether reruns preserve existing data;
- downstream models, procedures, UDFs, and tests that depend on the object.

Use the repository’s zone vocabulary consistently. Raw ingestion objects, consumer/business objects, staging objects, reporting objects, and data-quality objects have different ownership and replacement expectations.

## ETL metadata contract

The ETL setup macro creates metadata structures for:

- source types;
- source definitions and provider/source identifiers;
- source JSON and field-mapping configuration;
- destination database, schema, table, command, active state, and build mode;
- run-book correlation and outcome details;
- historical migration configuration.

When extending this contract, preserve the source ID relationship and active-row behavior. Add a column only after checking every metadata loader, lookup procedure, ADF consumer, and migration script that reads the table.

## Stored procedure contract

Stored procedure macros should include:

- a stable fully qualified object name resolved from deployment configuration;
- explicit parameter names and Snowflake types;
- a clear return contract or result-set shape;
- safe handling of null/default arguments;
- transaction and error behavior appropriate to the operation;
- no embedded credentials or fixed target environment names.

File-name and metadata procedures commonly accept a source identifier, live-mode flag, circuit-breaker limit, filename template, and optional date range. Preserve that shared contract when adding a provider-specific procedure.

## UDF contract

UDF macros should be deterministic for the same inputs unless their purpose explicitly requires time or external state. Document date semantics, null behavior, precision, and expected return type. Reuse existing helper UDFs instead of duplicating date or financial calculations.

## Governance contract

Governance DDL creates and replaces tags in a controlled schema, including classification, data quality, retention, recovery, sharing, and domain metadata. Review allowed values carefully: changing them can invalidate existing tag assignments or downstream governance checks.

## Schema naming

The schema-name macro uses an explicit custom schema when provided and otherwise uses the dbt target schema. Any change to this fallback affects every model without a custom schema, so validate generated relations before merging.

## Review checklist

- Object is assigned to the correct macro family and dispatcher.
- Generated SQL has no unresolved template expressions.
- Database and schema are deployment-configurable.
- Rerun behavior is safe and documented.
- Dependencies are created before consumers.
- Procedure and UDF signatures match all callers.
- ETL metadata relationships and active flags are preserved.
- Governance tag names and allowed values are intentional.
- No secrets or target-specific credentials are committed.
- Narrow compile/build validation has passed.