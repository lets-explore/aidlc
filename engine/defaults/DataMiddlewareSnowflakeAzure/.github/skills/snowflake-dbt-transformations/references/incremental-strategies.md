# Incremental Strategy Reference

Choose an incremental strategy from the source change pattern, correction behavior, key quality, and Snowflake workload. The incremental predicate and materialization strategy must be designed together.

## Strategy comparison

| Strategy | Best fit | Required contract | Main risk |
| --- | --- | --- | --- |
| `append` | Immutable event or file-arrival data | A predicate that returns only never-seen rows | Duplicate rows when a source replays or corrects data |
| `merge` | Upserts keyed by a stable business key | Reliable `unique_key` and deterministic source rows | Duplicate source keys or non-idempotent updates |
| `delete+insert` | Corrected slices and late-arriving records | Stable key plus a source predicate covering affected rows | Wider delete scope can be expensive or temporarily incomplete |
| `microbatch` | Large time-series data with bounded event windows | Supported adapter/version, event-time column, batch configuration | Missed or duplicated windows when boundaries and lookback are wrong |
| adapter-specific partition replacement | Partitioned workloads where full partitions can be rebuilt | Adapter support and an explicit partition boundary | Unsupported behavior or accidental partition loss |
| full refresh | Baselines, structural changes, or recovery | Enough warehouse capacity and a verified rebuild window | Long runtime and replacement of the current relation |

`merge`, `delete+insert`, and `microbatch` support depends on the installed dbt adapter and version. Confirm support with the project’s pinned packages before using a strategy not already established by neighboring models.

## Append

Use append only when an arriving row is immutable or duplicate detection is handled downstream.

```sql
{{ config(materialized='incremental', incremental_strategy='append') }}

SELECT *
FROM {{ ref('CF_SOURCE_MODEL') }}
{% if is_incremental() %}
WHERE INGESTED_AT > (SELECT COALESCE(MAX(INGESTED_AT), '{{ var("domain_cut_off") }}') FROM {{ this }})
{% endif %}
```

Test for duplicate business keys if duplicates are not valid.

## Merge

Use merge when each source batch contains the latest row for each key. Deduplicate the source relation before the merge so one target row cannot match multiple source rows.

```sql
{{
    config(
        materialized='incremental',
        unique_key=['BUSINESS_DATE', 'BUSINESS_ID'],
        incremental_strategy='merge'
    )
}}
```

Check that updates to an existing key are included by the incremental predicate and that deletes, if supported by the source contract, are represented explicitly.

## Delete and insert

Use the repository’s established `delete+insert` approach when a key can be corrected or when an entire business-date slice should be replaced. The source query must return every row for the affected keys or slice, not only the changed row.

```sql
{{
    config(
        materialized='incremental',
        unique_key='BUSINESS_KEY',
        incremental_strategy='delete+insert'
    )
}}
```

Use a lookback window when upstream updates can arrive after the first load. Confirm that the delete scope and insert scope are identical.

## Microbatch and time-window strategies

Use time windows when a table is too large for one incremental statement. Define:

- event-time column and timezone;
- inclusive/exclusive boundary rules;
- batch size and concurrency;
- lookback or replay window;
- late-arrival policy;
- behavior for empty windows and failed windows.

Never rely on wall-clock time inside model SQL. Use the source event time and a persisted watermark or explicit run window.

## Predicate and replay rules

1. Define whether the cutoff is ingestion time, source update time, event time, or business date.
2. Use `is_incremental()` so the first build remains complete.
3. Use `COALESCE` with a documented baseline variable for an empty target.
4. Include a lookback when source corrections can arrive late.
5. Ensure full refresh and incremental runs produce the same columns and types.
6. Test a rerun of the same window for idempotency.
7. Test an update to an existing key and a late-arriving row.

## Strategy selection checklist

- Is the source immutable, append-only, upserted, or correction-prone?
- Is the business key stable and unique in the incoming batch?
- Can the affected slice be bounded by date or partition?
- What happens when a run fails after deletion but before insertion?
- What is the acceptable replay window?
- Does the installed adapter support the selected strategy?
- Do count, uniqueness, freshness, and custom business tests cover the strategy’s failure modes?