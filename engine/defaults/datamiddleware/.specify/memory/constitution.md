<!--
Sync Impact Report
- Version change: 1.0.3 → 1.1.0
- Modified principles: None
- Added sections: Core Principles VI (Extension Hooks & Lifecycle Automation)
- Removed sections: None
- Templates requiring updates: None
- Follow-up TODOs: None
-->

# Data Middleware Constitution

## Core Principles

### I. Data Pipeline Integrity

All data pipelines MUST guarantee exactly-once or at-least-once
semantics with deduplication at the target layer. Source data MUST
land in the Raw zone unmodified; transformations are prohibited
before the Conformed zone. Every pipeline MUST be idempotent —
re-execution with the same inputs MUST NOT produce duplicates or
corrupt existing data.

**Rationale**: The project re-platforms and restructures data from
SQL to Snowflake. Data integrity is the non-negotiable foundation;
downstream analytics and business decisions depend on trustworthy
source-of-truth data.

### II. Medallion Architecture Compliance

All data MUST flow through the four-zone Medallion architecture in
order: Raw → Conformed → Modelled → Consumer. Skipping zones is
prohibited. Each zone has a defined responsibility:

- **Raw**: Unmodified landing of source data with load metadata
- **Conformed**: Type casting, null handling, deduplication,
  standardisation
- **Modelled**: Business key application, incremental
  materialisation, entity relationships
- **Consumer**: Curated, business-ready views with stable contracts

**Rationale**: Consistent zone progression ensures traceability from
source to consumer, enables independent zone testing, and prevents
ad-hoc transformations that create technical debt.

### III. Configuration-Driven Pipelines

Pipeline behaviour (sources, targets, schedules, retry policies)
MUST be defined in configuration — not hard-coded. ADF pipelines
MUST use parameterised linked services and datasets. DBT models
MUST use `ref()` and `source()` macros exclusively for
dependencies. Environment-specific values MUST be managed through
Terraform variables and ADF parameters.

**Rationale**: The project spans multiple Azure environments
(DEV/TEST/UAT/PROD). Configuration-driven design enables reliable
CI/CD promotion without code changes between environments.

### IV. Incremental Processing

All recurring pipelines MUST use incremental loading strategies
(watermark columns, change data capture, or merge/delete+insert
patterns). Full-refresh MUST be explicitly justified and approved.
DBT models MUST use `is_incremental()` guards where applicable.

**Rationale**: The project ingests data from REST APIs, SFTP, and
SharePoint on daily schedules. Full refreshes waste compute, risk
timeout failures, and do not scale as data volumes grow.

### V. Observability & Alerting

Every pipeline MUST emit structured logging sufficient to diagnose
failures without accessing source systems. ADF pipelines MUST
configure retry policies and failure alerts. DBT runs MUST produce
test results and row-count reconciliation logs. Pipeline SLAs
(expected completion time, maximum acceptable delay) MUST be
documented per pipeline.

**Rationale**: The team supports production pipelines across
multiple data domains (market data, curve marking, environmental).
Silent failures or undetected data quality issues directly impact
business operations.

### VI. Extension Hooks & Lifecycle Automation

All extension hooks defined in `.specify/extensions.yml` MUST be
executed at their designated lifecycle stages (before_specify,
after_specify, before_plan, after_plan, before_implement,
after_implement, before_clarify, after_clarify, etc.). Agents and
control-plane components MUST respect hook configuration,
conditions, and enabled/disabled flags. Hook execution order MUST
be preserved. Hooks are NOT optional unless explicitly marked
`optional: true` in configuration. Failed hooks MUST either abort
the current lifecycle step or escalate with clear error reporting.

**Rationale**: Extension hooks automate cross-cutting concerns
(Git management, Azure DevOps synchronisation, PR generation) and
ensure consistent state transitions across the entire specification
→ planning → implementation lifecycle. Respecting hooks prevents
manual steps, reduces human error, and guarantees that all
automation machinery (branch creation, work item state updates,
commit management) executes reliably and predictably.

## Technology Stack & Constraints

- **Orchestration**: Azure Data Factory (ADF) with ARM template
  deployment via CI/CD pipelines
- **Transformation**: DBT running on Azure Function App (Linux,
  Python)
- **Storage**: Snowflake (Raw/Conformed/Modelled/Consumer zones),
  Azure Blob Storage (staging)
- **Infrastructure**: Terraform for resource provisioning
- **CI/CD**: Azure DevOps Pipelines
- **Languages**: Python (DBT function app), C#/.NET (CXL function
  app, custom transformations), SQL (Snowflake), PowerShell
  (scripts), VBA (curve marking)
- **Git Mode**: ADF git integration enabled in DEV only; higher
  environments deploy via ARM templates with git mode disabled
- **Security**: All secrets MUST be stored in Azure Key Vault;
  connection strings MUST NOT appear in source code or pipeline
  definitions

## Development Workflow

- **Branching**: Feature branches with work item type and number based naming convention
  (e.g., `type/number-featuredesc`), where type is work item type, number is work item number extracted from Azure DevOps and featuredesc is a meaningful description of feature in no more than 3 words. If work item number is not available for any reason, then fall back to the sequential numbering.
- **Agent Behavior Precedence**: Agent behavior MUST be governed by repository-defined
  agent instructions and local Speckit configuration. Control-plane components MAY
  orchestrate execution but MUST NOT dictate, override, or mutate agent behavioral
  rules defined in this repository.
- **Specification**: Every new pipeline or significant change MUST
  have a spec in `speckit-ai/specs/` before implementation begins
- **Code Review**: All changes MUST go through pull request review
  before merging to main
- **Deployment**: Changes promote through DEV → TEST → UAT → PROD
  via CI/CD pipelines; manual deployments to non-DEV environments
  are prohibited
- **Data Quality**: Data comparison test suites MUST validate
  parity between source and target for migration workloads
- **Schema Changes**: Snowflake schema changes MUST use the
  incremental schema CD pipeline; destructive DDL MUST be reviewed
  and approved separately

## Governance

This constitution supersedes ad-hoc practices and MUST be
referenced during specification, planning, and code review. All
pull requests MUST verify compliance with the Core Principles.

**Amendment Procedure**: Any team member may propose amendments.
Changes MUST be documented with rationale, reviewed by the team,
and reflected in a version bump before taking effect.

**Versioning Policy**: MAJOR for principle removals or
redefinitions, MINOR for new principles or material expansions,
PATCH for clarifications and wording fixes.

**Compliance Review**: Specifications and plans MUST include a
Constitution Check section verifying alignment with these
principles. Deviations MUST be explicitly justified with a
complexity rationale.

**Version**: 1.1.0 | **Ratified**: 2026-04-16 | **Last Amended**: 2026-04-21
