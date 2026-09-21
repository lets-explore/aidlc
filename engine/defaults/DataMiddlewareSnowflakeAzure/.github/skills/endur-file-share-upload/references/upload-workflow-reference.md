# Endur File Share Upload Reference

## Request and result contracts

```json
{
  "requestDate": "2026-09-20",
  "database": "TARGET_DATABASE",
  "functionName": "SCHEMA.TABLE_FUNCTION",
  "shareName": "file-share",
  "outputFolder": "outgoing/reports",
  "fileNameSuffix": "optional-suffix"
}
```

```json
{
  "message": "Export complete.",
  "rowCount": 120,
  "fileCount": 3,
  "createdFiles": [
    "outgoing/reports/2026-09-20_INDEX_A.csv"
  ]
}
```

## Processing path

```text
HTTP POST
  -> deserialize and validate
  -> verify Azure File Share
  -> create output directory path
  -> execute Snowflake table function(date)
  -> choose INDEX or VOL_NAME grouping column
  -> optional GPTDATE or RESETDATE sorting
  -> group rows by sanitized index
  -> serialize one CSV per group
  -> overwrite files in the share
  -> return counts and paths
```

## CSV serialization rules

- Header names are lowercased.
- UTF-8 is emitted without a BOM.
- Rows use CRLF line endings.
- Null and database-null values become empty fields.
- Dates use `yyyy-MM-dd`; timestamps use `yyyy-MM-dd HH:mm:ss` in invariant culture.
- Values containing quotes, commas, or line breaks are quoted and embedded quotes are doubled.
- Index values and optional suffixes are sanitized for Windows/Azure File Share filename characters.

## Grouping and sorting rules

- Prefer the case-insensitive `INDEX` column.
- Fall back to `VOL_NAME` when `INDEX` is absent.
- Exclude null or whitespace-only group values.
- Sort by `GPTDATE`, then `RESETDATE`, when the selected column exists and values parse consistently.
- If parsing fails, preserve query order and log the reason rather than discarding rows.
- File names follow `<requestDate>_<safeIndex><safeSuffix>.csv`.

## Failure matrix

| Condition | Behavior |
| --- | --- |
| Missing request date | Validation failure |
| Invalid request date | Validation failure |
| Missing database/function/share/output folder | Validation failure |
| Missing share | Export failure |
| No Snowflake rows | HTTP success with zero files |
| No `INDEX` or `VOL_NAME` | Export failure with returned-column diagnostic |
| Non-date sort values | Warn and keep unsorted rows |
| File-share upload failure | HTTP 500 with logged exception |