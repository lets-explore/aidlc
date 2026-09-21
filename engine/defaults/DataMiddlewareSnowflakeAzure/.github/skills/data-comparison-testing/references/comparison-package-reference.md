# Comparison Package Reference

Comparison packages are test inputs, not deployment configuration. They describe how to read and compare one source dataset against one target dataset.

## Common package shape

```json
{
  "SourceTable": "[Database].[Schema].[SourceView]",
  "SourceType": "SQL",
  "TargetTable": "TARGET_DATABASE.TARGET_SCHEMA.TARGET_TABLE",
  "TargetType": "SNOWFLAKE",
  "SourceDateColumn": "SOURCE_DATE",
  "TargetDateColumn": "TARGET_DATE",
  "SourceMeasures": ["MEASURE_A", "MEASURE_B"],
  "TargetMeasures": ["TARGET_MEASURE_A", "TARGET_MEASURE_B"],
  "ComparisonColumns": ["KEY", "MEASURE_A"],
  "IgnoreColumns": ["LOAD_TIMESTAMP"],
  "Buffer": 0.0001
}
```

Use the fields supported by the package item type for the selected folder. Existing packages may use additional fields for joins, aliases, filters, or upload-specific source/target queries.

## Package categories

### General comparison packages

Use for a direct source-to-target comparison. Keep the source and target mappings explicit and make the date scope reproducible.

### Live comparison packages

Use for current or recently loaded data. These packages may be grouped by provider prefix and can have accepted differences recorded as SQL files in the live justification folder. A justification must explain the data condition and include a query that demonstrates why the difference is expected.

### Historical comparison packages

Use for historical migration validation. Expect larger date ranges, different date-column names, and source-specific SQL expressions. Validate the date boundary and duplicate behavior before comparing measures.

### Upload comparison packages

Use when the source is an API or file upload workflow rather than a simple source table. Validate the upload query, target query, and any request/response or transformation-specific fields before relying on row-level results.

## Validator semantics

### Count validation

The count validator compares the number of source and target rows. A count mismatch is a dataset-scope problem first; investigate filters, dates, duplicates, late-arriving data, and truncation before checking values.

### Data validation

The data validator compares rows in returned order. For each source cell it:

1. Skips configured columns.
2. Resolves the target column through the package mapping.
3. Reports a missing target column.
4. Treats compatible null and database-null values as equal.
5. Compares numeric values using the configured absolute buffer.
6. Compares nonnumeric values after trimming, without case sensitivity.

Because rows are compared by position, package queries must use compatible ordering or a stable key strategy. Do not dismiss a large mismatch as a precision issue until ordering and filters are verified.

## Review checklist

- Package filename identifies the dataset and load mode unambiguously.
- Source and target types match the package item implementation.
- Date columns refer to equivalent business dates, not ingestion timestamps by accident.
- Source and target measure arrays have compatible positions and meanings.
- Comparison and ignored columns are intentional and documented.
- Numeric buffers reflect source precision and business tolerance.
- Queries do not contain credentials or environment secrets.
- Expected live differences have narrow, reviewable justifications.
- The package passes a focused test before provider-wide or full-suite execution.