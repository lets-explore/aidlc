# dbt Transformation Reference

This reference captures the model and test conventions used by the dbt project.

## Transformation flow

```text
declared source or metadata
  -> CF conformed model
  -> MZ modelled/deduplicated model
  -> CZ consumer/reporting model
  -> schema tests and singular data tests
```

Some domains use metadata initialization models or direct raw-to-consumer paths. Preserve the existing dependency shape unless the change intentionally introduces a new conformed boundary.

## Incremental model pattern

```sql
{{
    config(
        materialized='incremental',
        unique_key=['BUSINESS_DATE', 'BUSINESS_ID'],
        incremental_strategy='delete+insert',
        tags=['MODEL_TAG']
    )
}}

WITH standardized AS (
    SELECT
        BUSINESS_DATE,
        BUSINESS_ID,
        UPDATED_AT,
        VALUE
    FROM {{ ref('CF_SOURCE_MODEL') }}
    {% if is_incremental() %}
        WHERE UPDATED_AT > (
            SELECT COALESCE(MAX(UPDATED_AT), '{{ var("domain_cut_off") }}')
            FROM {{ this }}
        )
    {% endif %}
)
SELECT * FROM standardized
```

The cutoff must align with the source’s correction and late-arrival behavior. A timestamp predicate that excludes updates to an existing key can silently leave stale rows; use a wider replay window or a business-date predicate when required.

## Deduplication pattern

For feeds with repeated business keys:

1. Normalize names and types.
2. Define a deterministic business key, often with a hash or concatenated fields.
3. Rank rows by the source update timestamp and an explicit tie-breaker.
4. Keep the latest row per key.
5. Test the key for non-null and uniqueness in the resulting model.

Do not use `ROW_NUMBER()` without a stable ordering. A nondeterministic tie can create changing results between runs.

## Consumer model pattern

Consumer models commonly select from a modelled model and apply shared enrichment macros. Keep the consumer transformation thin when the logic belongs in a reusable conformed/modelled layer. Preserve downstream column names and types unless the change includes all affected consumers.

## YAML schema tests

Use YAML to document model and column contracts:

```yaml
version: 2
models:
  - name: CF_EXAMPLE
    description: Conformed example model.
    columns:
      - name: UNIQUE_KEY
        description: Stable business key.
        data_tests:
          - not_null
          - unique
```

Use relationship tests when a foreign-key-like relationship is part of the model contract. Use accepted values only for controlled enumerations that are expected to remain stable.

## Singular SQL tests

Singular tests should return failing rows, not a boolean. A useful test:

- selects the violating records;
- includes a clear `error_message` column;
- uses `ref()` for all dbt-managed relations;
- checks both the candidate model and the required metadata/reference model;
- avoids fake dependencies unless build ordering genuinely requires them.

Examples of suitable invariants include missing reference metadata, invalid date relationships, duplicate latest records, and mismatched aggregate totals.

## Configuration and schema resolution

Database configuration is assigned by domain in `dbt_project.yml`, while explicit model schemas override the default schema-name macro. Keep database names environment-configurable and avoid hard-coded deployment targets in models, tests, or documentation.

## Review checklist

- Model is in the correct domain and transformation layer.
- `ref()` and `source()` calls reflect the intended DAG.
- Incremental model has a stable key, correct cutoff, and replay strategy.
- Full refresh and incremental runs produce compatible columns and types.
- Deduplication ordering is deterministic.
- Model and column documentation is updated.
- Key constraints have schema tests.
- Cross-model invariants have singular tests.
- Compiled SQL is valid Snowflake SQL with no unresolved Jinja.
- No credentials, target-specific database names, or secrets are committed.