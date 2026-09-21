<!--
Sync Impact Report
- Version change: template -> 1.0.0
- Modified principles: none; replaced scaffold placeholders with project-specific principles
- Added sections: Additional Constraints, Development Workflow
- Removed sections: none
- Follow-up TODOs: confirm the original ratification date
-->

# Snowflake dbt Demo Constitution

## Core Principles

### I. Layered Transformation Architecture
Models MUST follow the repository's medallion architecture: bronze for source-aligned
ingestion, silver for cleaned and integrated data, and gold for consumer-facing business
outputs. Dependencies MUST flow toward consumers through explicit dbt references, and
models MUST remain in the layer that owns their transformation responsibility. This keeps
data contracts clear and prevents business logic from leaking into raw-alignment models.

### II. Declarative, Modular dbt Models
Transformations MUST be expressed as maintainable dbt models, macros, snapshots, seeds,
and tests rather than hidden procedural workflows. Models MUST use `ref()` and `source()`
for dependencies, keep SQL readable through purposeful CTEs, and avoid duplicating logic
that belongs in a shared macro. New abstractions MUST remove meaningful duplication or
encode a documented project convention.

### III. Data Quality Is a Build Requirement
Every new or materially changed model MUST have appropriate schema or singular tests for
its grain, required fields, accepted values, and important relationships. Primary-key,
unique-key, and foreign-key expectations MUST be represented with the repository's
supported testing conventions, including `dbt_constraints` where database enforcement is
required. Changes MUST be validated with `dbt build` for the affected selection whenever
credentials and a target environment are available.

### IV. Secure and Reproducible Operations
Credentials MUST NOT be hardcoded in SQL, Python, YAML, documentation, or deployment
scripts. Connections MUST use approved profiles, environment variables, or Snowflake
authentication configuration. Deployments MUST be repeatable from version-controlled
configuration, and database objects outside dbt MUST use the repository's schemachange
workflow or an explicitly documented alternative.

### V. Observable, Performance-Aware Simplicity
Models and deployments MUST provide enough metadata, logging, query tagging, or artifacts
to diagnose failures and assess outcomes. Incremental materializations, clustering, and
warehouse sizing MUST be used when data volume or query patterns justify them, with the
tradeoff documented. Implementations MUST prefer the simplest design that satisfies the
data contract, quality gates, and performance needs.

## Additional Constraints

The project targets dbt Fusion 2.0 or the repository-approved dbt version and Snowflake as
its execution platform. Python code MUST target the supported Python version and use
Snowpark where database-native Python execution is required. Streamlit in Snowflake is
the preferred interface for project-facing data applications. Documentation MUST explain
business logic, non-obvious assumptions, model grain, and operational prerequisites.

## Development Workflow

Specifications and acceptance criteria MUST precede substantial feature work. Reviews MUST
check layer placement, dependency correctness, security, documentation, and data-quality
coverage. A change is ready for deployment only after the narrowest useful validation has
passed, affected models compile, and any unavailable external validation is recorded.
Production validation MUST use `dbt build --target prod` or the repository-approved
equivalent. Breaking changes to published models MUST document affected consumers and a
migration or compatibility plan.

## Governance

This constitution is the governing standard for project implementation and supersedes
conflicting local practices. Amendments MUST update this file, include a Sync Impact
Report, explain the version bump, and preserve or document any required migration work.
Versioning follows semantic rules: MAJOR for incompatible governance changes, MINOR for
new or materially expanded principles, and PATCH for clarifications that do not change
obligations. Reviews MUST assess compliance with these principles, and deviations MUST be
explicitly justified in the relevant specification or change documentation.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): confirm original adoption date | **Last Amended**: 2026-09-20
