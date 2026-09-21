---
name: data-comparison-testing
description: "Create, run, and troubleshoot SQL-to-Snowflake data comparison tests in this repository. Use for comparison packages, live and historical validations, upload comparisons, source and target mappings, row-count checks, numeric buffers, ignored columns, justified differences, and NUnit test selection."
argument-hint: "Describe the comparison package, source and target datasets, or validation failure to investigate"
---

# Data Comparison Testing

Use this skill for the repository's NUnit-based SQL, Snowflake, and upload data comparison suite.

## Package locations

- `function-apps/DataComparisonTestSuite/DataComparisonPackages/` contains general comparison packages.
- `function-apps/DataComparisonTestSuite/LiveComparisonPackages/` contains live-load packages.
- `function-apps/DataComparisonTestSuite/HistoryComparisonPackages/` contains historical-load packages.
- `function-apps/DataComparisonTestSuite/LiveJustifications/` contains SQL justifications for accepted live differences.
- The test project is under `function-apps/DataComparisonTestSuite/`.

## Create or update a package

1. Choose the package folder based on the workflow: general, live, historical, or upload.
2. Define the source table/query and source type (`SQL` or `SNOWFLAKE`) expected by the package loader.
3. Define the target table and target source type.
4. Map source and target date columns when the datasets are date-scoped.
5. Map source measures to target measures in matching order.
6. Add comparison columns only when they are part of the intended validation contract.
7. Use explicit column aliases, ignored columns, row identifiers, and numeric buffers for known schema or precision differences.
8. Keep test package names stable; the NUnit tests discover packages from filenames and provider prefixes.
9. Never place credentials or live secrets in JSON, SQL fixtures, or justifications.

## Validation behavior

- `CountValidator` requires SQL and Snowflake result sets to have equal row counts.
- `DataValidator` compares rows and mapped columns, skips configured columns, handles null and database-null values, and compares numeric values within the configured buffer.
- String comparisons are trimmed and case-insensitive.
- Failure reports identify the package, row identifier or row index, mismatched column, and source/target values.
- Date columns and measure mappings must be correct before interpreting row-level mismatches.

## Test selection

Use focused NUnit tests before the full suite:

- Run one package through the package test case source.
- Run a provider or package prefix through the live test case.
- Run all live packages only when credentials, connectivity, and the intended comparison window are available.
- General investigation tests may be intentionally ignored for CI; do not remove that distinction without a deliberate pipeline change.

From the repository root:

```powershell
dotnet test function-apps/DataComparisonTestSuite/DataComparisonTestSuite.csproj --configuration Release
```

## Failure triage

1. Confirm the package was discovered and loaded from the expected folder.
2. Check source and target table names, source types, date columns, and date window.
3. Check row counts before inspecting individual values.
4. Check measure mappings, case/whitespace normalization, ignored columns, and numeric buffer.
5. Inspect generated validation output for the first mismatching row and column.
6. For live-only differences, add a narrowly scoped SQL justification only when the difference is understood and reproducible.
7. Re-run the focused package, then the relevant provider group, then the full suite.

See [comparison-package-reference.md](./references/comparison-package-reference.md) for package fields, validator rules, and review examples.