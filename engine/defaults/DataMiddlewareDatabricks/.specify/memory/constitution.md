# Project Constitution

## Core Principles

### I. Testable Pipeline Logic
Business logic MUST be implemented as small, deterministic, composable functions wherever practical. Pure Python and PySpark transformations MUST be testable independently of Databricks runtime state. New or changed behavior MUST include focused tests, with parametrization preferred for pure functions.

### II. Explicit Data Contracts
DataFrame transformations MUST use explicit schema contracts through `select` and aliases. Column references SHOULD use string names unless disambiguation requires expressions. Placeholder values MUST use typed nulls such as `F.lit(None)`, never empty strings or sentinel values. Joins MUST declare `how=` explicitly, and window operations MUST declare an explicit frame.

### III. Native Spark and Lakeflow APIs
Implementations MUST prefer native PySpark and Lakeflow Declarative Pipelines APIs over UDFs or custom runtime machinery. Pipelines MUST preserve the Bronze, Silver, and Gold responsibilities documented by the project. Changes to Databricks-specific behavior MUST be checked against current official Databricks documentation when the repository does not provide a definitive precedent.

### IV. Quality Gates Are Required
Before a pull request is opened, all of the following MUST pass with zero errors:

- `pre-commit run --all-files`
- `pytest tests/ -m "not spark" -v`
- `pytest tests/ -m spark -v`

Python code MUST conform to the configured Ruff, Black, mypy, Bandit, pydocstyle, and interrogate checks. Changes MUST not weaken existing quality thresholds without an explicit constitution amendment.

### V. Focused, Documented Change
Changes MUST address the root cause with the smallest reasonable scope and MUST preserve existing public APIs unless the change requires otherwise. Public behavior, deployment configuration, and developer workflows MUST be documented when changed. Unrelated refactoring and metadata churn SHOULD be avoided.

## Engineering Standards

- Production functions SHOULD remain under 70 lines and source files under 250 lines unless a justified exception is documented.
- Spark chains SHOULD be grouped by operation and kept to five statements or fewer.
- Tests MUST clearly identify whether they require a live SparkSession through the repository's `spark` marker.
- Databricks-injected globals in notebooks MUST remain compatible with local static analysis configuration.
- Security-sensitive behavior MUST use the project's configured scanners and MUST not bypass TLS, authentication, or validation checks for convenience.

## Governance

This constitution is the authoritative project-level standard for design, implementation, testing, and review. The repository instructions and tool configuration provide implementation detail; when they conflict, the more restrictive requirement applies unless this constitution is amended.

Any amendment MUST:

1. State the motivation and affected principle.
2. Update this document and any conflicting repository guidance in the same change.
3. Increment the semantic version: patch for wording, minor for a new compatible rule, major for a changed or removed obligation.
4. Record the amendment date and rationale in the version history.
5. Identify any follow-up work needed to bring existing code into compliance.

Pull requests MUST describe how the change satisfies relevant principles and MUST report the required quality-gate results. Exceptions require explicit reviewer approval and a documented rationale in the pull request.

**Version**: 1.0.0  
**Ratified**: 2026-09-20  
**Last Amended**: 2026-09-20

## Version History

- 1.0.0 (2026-09-20): Initial constitution for the Lakeflow Declarative Pipelines demo.
