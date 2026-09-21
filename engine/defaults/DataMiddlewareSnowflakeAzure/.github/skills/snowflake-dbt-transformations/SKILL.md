---
name: snowflake-dbt-transformations
description: "Create, modify, test, and review Snowflake dbt transformations in this repository. Use for conformed, modelled, consumer, and metadata models, incremental delete-insert logic, refs and sources, governance metadata, schema YAML tests, singular data tests, and dbt dependency validation."
argument-hint: "Describe the dbt model, transformation layer, test, materialization, or dependency change needed"
---

# Snowflake dbt Transformations

Use this skill for the dbt model and test layer under `dbt/dbt_project/models` and `dbt/dbt_project/tests`.

## Model layers

- `MD_*`: metadata and initialization models.
- `CF_*`: conformed models that standardize raw inputs and establish reusable business keys.
- `MZ_*`: modelled or raw-zone presentation models, commonly deduplicated and incrementally maintained.
- `CZ_*`: consumer-zone models, views, reporting, finance, trade execution, and downstream business outputs.

Keep dependencies moving toward consumers: metadata/raw source to conformed, conformed to modelled, and modelled to consumer. Use `ref()` for dbt-managed models and `source()` for declared external sources.

## Authoring procedure

1. Identify the target layer, owning domain directory, and nearest sibling model.
2. Add a `config()` block before the query when the model needs non-default materialization, a unique key, tags, incremental strategy, or governance metadata.
3. Use `materialized='incremental'` only when the model has a reliable incremental predicate and replay behavior.
4. Define `unique_key` from stable business columns, not load timestamps alone unless the source contract guarantees uniqueness.
5. Use the repository’s `delete+insert` pattern when late-arriving corrections or replacement of a business-key slice is required.
6. Guard incremental filters with `is_incremental()` and use the appropriate cutoff variable for the domain.
7. Standardize casts, names, timestamps, null handling, and deduplication before exposing a model to downstream consumers.
8. Add model and column documentation in the nearest `schema.yml` or `models.yml` file.
9. Add `not_null`, `unique`, relationship, accepted-value, or custom tests for business invariants rather than testing every incidental column.
10. Add a singular SQL test under `tests/` when the invariant spans models or requires a custom query.

## Governance metadata

Preserve the established `meta` fields when adding or changing governed models, including data domain, asset, category, classification, availability, confidentiality, integrity, and sharing label. Values should describe the model’s actual data contract and should not be copied blindly from a sibling.

## Validation procedure

1. Run `dbt parse` or `dbt compile` for the changed selection.
2. Inspect compiled SQL for correct database/schema resolution, `ref()` dependencies, incremental predicates, and valid Snowflake syntax.
3. Run focused schema and singular tests for the changed model.
4. Run the model and its downstream selection when materialization or column shape changes.
5. Review the DAG for cycles, unintended full-refresh behavior, and missing source declarations.

From the repository root:

```powershell
dbt parse --project-dir dbt/dbt_project
dbt compile --project-dir dbt/dbt_project --select <model>
dbt test --project-dir dbt/dbt_project --select <model>
```

See [dbt-transformation-reference.md](./references/dbt-transformation-reference.md) for layer contracts, incremental patterns, and testing guidance.

For strategy selection, use [incremental-strategies.md](./references/incremental-strategies.md). For model placement and dependency ownership, use [transformation-layers.md](./references/transformation-layers.md).