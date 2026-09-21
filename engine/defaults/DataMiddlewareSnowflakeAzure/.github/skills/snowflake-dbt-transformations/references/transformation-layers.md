# Transformation Layer Reference

Use the layer that owns the responsibility. A model should not combine ingestion cleanup, business rules, reporting presentation, and quality exceptions without a clear reason.

## Layer map

| Layer | Naming pattern | Responsibility | Output contract |
| --- | --- | --- | --- |
| Source | `source()` declarations | External relation boundary and freshness metadata | Stable source name and documented columns |
| Metadata | `MD_*` | Calendar, configuration, reference, and initialization data | Reusable lookup and control contract |
| Conformed | `CF_*` | Standardize types, names, keys, timestamps, and source-specific quirks | Consistent domain-level schema |
| Modelled | `MZ_*` | Deduplicate, enrich, aggregate, and apply domain transformation | Reusable analytical relation with tested keys |
| Consumer | `CZ_*` | Business-facing outputs, domain views, reporting, finance, and operational products | Consumer-compatible names and semantics |
| Presentation | `CZ_VW_*` or reporting-specific models | Thin views, joins, labels, and presentation filters | Stable query/report interface |
| Quality | schema tests and singular SQL tests | Assert model and cross-model invariants | Failing rows with actionable diagnostics |

## Source boundary

Declare external relations with `source()` rather than hard-coding database-qualified names in model SQL. Keep source freshness, naming, and source-level tests close to the source declaration when the project has them.

## Metadata layer

Metadata models provide reusable reference and control data. Keep them small, deterministic, and independently testable. Downstream models should join to metadata through stable keys and should define behavior for missing metadata rather than silently dropping rows.

## Conformed layer

Use conformed models to:

- cast source types into Snowflake types;
- standardize naming and timestamp semantics;
- normalize nulls and source-specific sentinel values;
- create deterministic business keys;
- preserve source lineage needed for troubleshooting;
- isolate provider-specific parsing from downstream business rules.

Do not aggregate away columns that downstream models need for deduplication or auditability.

## Modelled layer

Use modelled models for reusable domain logic:

- latest-record selection;
- joins across conformed relations;
- business calculations;
- daily/monthly aggregations;
- derived classifications and measures;
- correction and late-arrival handling.

Modelled models should have explicit grain documentation. A model that changes grain must define its grouping keys and tests.

## Consumer layer

Consumer models expose business-ready relations. Keep them compatible with their consumers and avoid leaking raw source quirks. Shared calculations belong upstream when multiple consumer models need the same rule. Consumer-specific labels or filters may remain at this layer.

## Presentation layer

Presentation views should be thin and stable. Avoid hiding expensive, nondeterministic, or business-critical transformations in a view that has no independent tests or documentation.

## Quality layer

Every layer should test the invariant it owns:

- source: availability and freshness;
- metadata: key coverage and valid classifications;
- conformed: type, key, and normalization rules;
- modelled: grain, uniqueness, and aggregation rules;
- consumer: required relationships and business outputs;
- presentation: report-specific filters and joins.

## Layer movement checklist

Move logic down toward conformed/modelled layers when it is shared. Move logic up toward consumer/presentation layers when it is consumer-specific. Before moving a model:

1. Preserve its public columns or provide a migration path.
2. Update all `ref()` dependents.
3. Move or recreate schema tests and singular tests.
4. Compare full-refresh and incremental results.
5. Check database/schema configuration and ownership metadata.