---
name: dbt-best-practices
description:
  dbt modeling and project best practices for medallion architectures, testing, documentation,
  performance tuning, and production-grade analytics engineering workflows.
---

# dbt Best Practices

## Purpose

Transform AI agents into strong analytics engineering practitioners by providing a clear framework for
productive dbt project design, modeling standards, testing, and operational reliability.

## When to Use This Skill

Activate this skill when users ask about:

- Organizing a dbt project by layer
- Designing staging, intermediate, and mart models
- Applying naming conventions and materialization choices
- Writing tests and enforcing data quality
- Documenting models and columns
- Optimizing query performance for Snowflake
- Establishing dbt workflow practices for real teams

---

## Project Structure and Layer Responsibilities

### Recommended structure

```text
models/
  bronze/
  silver/
  gold/
  other/
```

### Layer responsibilities

#### Bronze / staging

- One-to-one with source tables
- Light cleaning and standardization only
- Renaming, casting, trimming, standardizing formats
- No business logic and no cross-source joins

#### Silver / intermediate

- Reusable logic and business transformations
- Joins, aggregations, enrichment, and derived logic
- No direct source references; use staging models and other intermediate models

#### Gold / marts

- Business-ready tables for downstream consumption
- Dimensional models, fact models, and final reporting objects
- Query-optimized, tested, and documented

---

## Naming Conventions

### Model naming

- Staging: `stg_...`
- Intermediate: `int_...`
- Dimensions: `dim_...`
- Facts: `fct_...`
- Utility models: descriptive names without forced prefixes

### Column naming

- Use consistent, descriptive names such as `customer_id`, `order_total_amount_usd`, `is_first_order`
- Avoid vague names like `custID`, `dt`, `amt`
- Use `entity_id` for primary keys and `referenced_entity_id` for foreign keys
- Prefer `is_` / `has_` for booleans
- Use `{event}_date` or `{event}_at` for date/timestamp fields

---

## Materialization Strategy

### Good defaults

| Layer | Typical materialization | Use case |
| --- | --- | --- |
| Staging | `ephemeral` or `view` | Light standardization |
| Intermediate | `ephemeral` or `table` | Reusable logic and transformations |
| Marts | `table` or `incremental` | Production-ready analytics tables |

### Example

```sql
{{ config(
    materialized='incremental',
    unique_key='order_line_id',
    on_schema_change='fail'
) }}
```

Use incremental logic for large datasets and append-heavy pipelines, but only when the logic is well
controlled and reliable.

---

## Modeling Patterns

### Use CTEs for readability

```sql
with customers as (
    select * from {{ ref('stg_customers') }}
),

orders as (
    select * from {{ ref('stg_orders') }}
),

customer_metrics as (
    select
        customer_id,
        count(*) as order_count,
        sum(order_total) as lifetime_value
    from orders
    group by customer_id
),

final as (
    select
        customers.customer_id,
        customers.customer_name,
        coalesce(customer_metrics.order_count, 0) as lifetime_orders,
        coalesce(customer_metrics.lifetime_value, 0) as lifetime_value
    from customers
    left join customer_metrics
        on customers.customer_id = customer_metrics.customer_id
)

select * from final
```

### Key principles

- Prefer `ref()` for model dependencies
- Use `source()` only for raw source access
- Keep staging models thin and standardized
- Create reusable intermediate layers instead of repeating logic
- Avoid direct joins to raw source tables in downstream models

---

## Testing Strategy

### Recommended hierarchy

1. Primary keys
2. Foreign keys
3. Unique keys
4. Business rule checks
5. Data quality and completeness checks

### Example constraints and tests

```yaml
models:
  - name: dim_customers
    columns:
      - name: customer_id
        tests:
          - dbt_constraints.primary_key
      - name: customer_email
        tests:
          - dbt_constraints.unique_key
      - name: created_at
        tests:
          - not_null
```

A strong dbt project typically uses:

- `dbt_constraints` for database-level enforcement
- generic tests for nulls, uniqueness, accepted values, and relationships
- custom singular tests when business rules are more specific

---

## Documentation Standards

Every model should be documented with purpose, grain, refresh cadence, and key columns.

```yaml
models:
  - name: dim_customers
    description: |
      Customer dimension table containing all unique customers.

      Grain: One row per customer
      Refresh: Daily at 6 AM UTC
    columns:
      - name: customer_id
        description: "Unique identifier for each customer"
      - name: customer_tier
        description: "Customer tier based on lifetime value"
```

This is not optional; it directly improves maintainability, data catalog quality, and downstream trust.

---

## Snowflake and Performance Optimization

### Query optimization

- Use efficient joins and avoid unnecessary cross joins
- Prefer materialization choices that match dataset scale and freshness requirements
- Use clustering keys on frequently filtered or joined columns when needed
- Keep fact models and incremental patterns optimized for large-volume data

### Example

```sql
{{ config(
    materialized='table',
    cluster_by=['order_date', 'customer_id']
) }}
```

### Warehouse management

```sql
{{ config(
    snowflake_warehouse='TRANSFORM_WH'
) }}
```

---

## Data Quality and Governance

### Data contracts

```yaml
models:
  - name: fct_orders
    config:
      contract:
        enforced: true
    columns:
      - name: order_id
        data_type: varchar
        constraints:
          - type: not_null
          - type: primary_key
```

### Freshness checks

```yaml
sources:
  - name: ecommerce
    freshness:
      warn_after: { count: 12, period: hour }
      error_after: { count: 24, period: hour }
```

Good governance means both data integrity and operational visibility.

---

## Workflow Guidance

### Default team workflow

1. Create a feature branch for each change
2. Run focused dbt builds and tests
3. Validate model and data quality impacts
4. Review documentation and model structure
5. Merge through pull request and CI/CD

### Typical commands

```bash
dbt deps
dbt seed
dbt run --select +my_model
dbt test --select my_model
dbt build
```

---

## Advanced Patterns

### SCD Type 2

Use when tracking historical attribute changes over time with a valid-from / valid-to model.

### Dynamic SQL generation

Use carefully when logic depends on values discovered at runtime. Keep it explicit and readable,
because dynamic SQL increases complexity and maintenance cost.

---

## Troubleshooting and Monitoring

Use `dbt compile` and `dbt run --debug` to debug errors. For production monitoring, capture run
history, test failures, and operational signatures with dbt artifacts and log review.

```bash
dbt compile --select my_model
dbt run --select my_model --debug
dbt test --store-failures
```

This helps teams identify data quality regressions before they reach business users.

---

## Core Principles to Maintain

- Keep raw-to-curated transformation layers explicit
- Prefer simple, readable, repeatable SQL
- Validate quality with tests and constraints
- Document business logic and model intent
- Optimize for maintainability before cleverness
- Treat dbt as a production analytics platform, not just ad hoc SQL

---

## Official References

- [dbt Developer Hub](https://docs.getdbt.com/)
- [dbt Best Practices](https://docs.getdbt.com/guides/best-practices)
- [dbt Style Guide](https://github.com/dbt-labs/corp/blob/main/dbt_style_guide.md)
- [Snowflake dbt docs](https://docs.snowflake.com/en/user-guide/data-engineering/dbt-projects-on-snowflake)
