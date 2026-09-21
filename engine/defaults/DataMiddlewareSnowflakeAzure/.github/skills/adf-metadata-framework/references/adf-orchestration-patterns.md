# ADF Orchestration Patterns

These patterns describe how a metadata-driven ADF framework coordinates work without creating one orchestration graph per source.

## Numbered framework depth map

The numbered pipelines form a three-level orchestration framework. The prefix describes the stage, not the source system.

| Level | Inventory | Responsibility | Typical dependency |
| --- | --- | --- | --- |
| `00` | 5 pipelines | Entry points, bulk fan-out, single-source download/upload, and historical migration selection | Invokes `01` adapters or historical core pipelines |
| `01` | 11 pipelines | Source adapters and reusable source-level movement logic | Invoked by `00` pipelines or called directly for replay |
| `02` | 5 pipelines | Destination migration, transformation orchestration, and specialized file/API execution | Invoked by `01` pipelines or run as downstream processing |

### Level `00`: entry and business orchestration

These pipelines accept business-level parameters, select one or more sources, and coordinate the rest of the framework.

| Pipeline family or pipeline | Depth role |
| --- | --- |
| `00-bulk-market-data-download` | Batch entry point; splits a source list and invokes a single-source child |
| `00-marketdata-file-download` | Market-data download orchestration and missing-file/run tracking |
| `00-marketdata-sftp-file-upload` | Market-data upload orchestration through SFTP |
| `00-historical-data-migration_source_level` | Selects and coordinates historical migration for one source |
| `00-historical-data-migration_provider_level` | Selects and coordinates historical migration for a provider |

### Level `01`: source adapters and reusable movement

These pipelines isolate transport-specific behavior. Their inputs should be source name plus resolved metadata, rather than hard-coded source lists.

| Pipeline | Depth role |
| --- | --- |
| `01-api-file-download` | Synchronous API-to-file or staging adapter |
| `01-asyn-api-file-download` | Asynchronous API adapter with polling or delayed file availability |
| `01-ftp-file-download` | FTP file download adapter |
| `01-proxy-file-download` | Network proxy download adapter |
| `01-sftp-file-download` | SFTP download adapter |
| `01-sftp-ssh-file-download` | SFTP adapter using SSH-key authentication |
| `01-sftp-file-upload` | SFTP upload adapter |
| `01-sharepoint-download` | SharePoint download adapter |
| `01-ion-api-json-download` | JSON API download adapter |
| `01-ion-api-json-upload` | JSON API upload adapter |
| `01-historical_data-migration_core` | Shared historical migration execution core |

### Level `02`: downstream processing and specialized execution

These pipelines perform destination-specific movement or downstream transformation after source-level work has resolved its metadata.

| Pipeline | Depth role |
| --- | --- |
| `02-dbt-orchestrator` | Executes metadata-produced transformation commands and correlates the run |
| `02-sql-data-migration` | Performs SQL destination migration work |
| `02-snowflake-data-migration` | Performs Snowflake destination migration work |
| `02-sharepoint-file-download` | Performs specialized SharePoint file execution |
| `02-networkproxy-file-download` | Performs specialized network-proxy file execution |

## Complete pipeline samples

The exact numbered pipeline definitions are copied into [pipeline-samples](./pipeline-samples/). Use these samples when tracing activity dependencies, parameter mappings, metadata lookups, and cross-level execution.

### `00` samples

- [00-bulk-market-data-download.json](./pipeline-samples/00-bulk-market-data-download.json)
- [00-historical-data-migration_provider_level.json](./pipeline-samples/00-historical-data-migration_provider_level.json)
- [00-historical-data-migration_source_level.json](./pipeline-samples/00-historical-data-migration_source_level.json)
- [00-marketdata-file-download.json](./pipeline-samples/00-marketdata-file-download.json)
- [00-marketdata-sftp-file-upload.json](./pipeline-samples/00-marketdata-sftp-file-upload.json)

### `01` samples

- [01-api-file-download.json](./pipeline-samples/01-api-file-download.json)
- [01-asyn-api-file-download.json](./pipeline-samples/01-asyn-api-file-download.json)
- [01-ftp-file-download.json](./pipeline-samples/01-ftp-file-download.json)
- [01-historical_data-migration_core.json](./pipeline-samples/01-historical_data-migration_core.json)
- [01-ion-api-json-download.json](./pipeline-samples/01-ion-api-json-download.json)
- [01-ion-api-json-upload.json](./pipeline-samples/01-ion-api-json-upload.json)
- [01-proxy-file-download.json](./pipeline-samples/01-proxy-file-download.json)
- [01-sftp-file-download.json](./pipeline-samples/01-sftp-file-download.json)
- [01-sftp-file-upload.json](./pipeline-samples/01-sftp-file-upload.json)
- [01-sftp-ssh-file-download.json](./pipeline-samples/01-sftp-ssh-file-download.json)
- [01-sharepoint-download.json](./pipeline-samples/01-sharepoint-download.json)

### `02` samples

- [02-dbt-orchestrator.json](./pipeline-samples/02-dbt-orchestrator.json)
- [02-networkproxy-file-download.json](./pipeline-samples/02-networkproxy-file-download.json)
- [02-sharepoint-file-download.json](./pipeline-samples/02-sharepoint-file-download.json)
- [02-snowflake-data-migration.json](./pipeline-samples/02-snowflake-data-migration.json)
- [02-sql-data-migration.json](./pipeline-samples/02-sql-data-migration.json)

### Cross-level execution paths

Use these paths when tracing or designing a change:

```text
00 bulk entry
  -> ForEach source
  -> 00 single-source child
  -> 01 transport adapter
  -> metadata-selected copy or staging
  -> 02 destination or transformation pipeline
  -> run result and downstream status
```

```text
00 provider/source historical entry
  -> 01 historical migration core
  -> 02 SQL or Snowflake migration
  -> run result
```

Do not make a `01` adapter responsible for selecting a business source list, and do not put transport-specific credentials or file rules in a `00` orchestration pipeline. Keep source selection in metadata and transport behavior in the `01` layer.

## Parent pipeline: bounded fan-out

Use a parent pipeline to accept a source list, split it into items, and invoke one child pipeline per source.

```json
{
  "name": "PL_METADATA_BATCH",
  "properties": {
    "parameters": {
      "SOURCE_NAMES": { "type": "string" },
      "RUN_DATE": { "type": "string" },
      "RUN_MODE": { "type": "string", "defaultValue": "incremental" }
    },
    "activities": [
      {
        "name": "FOR_EACH_SOURCE",
        "type": "ForEach",
        "typeProperties": {
          "items": {
            "value": "@split(pipeline().parameters.SOURCE_NAMES, ',')",
            "type": "Expression"
          },
          "isSequential": false,
          "batchCount": 20,
          "activities": [
            {
              "name": "RUN_SOURCE_PIPELINE",
              "type": "ExecutePipeline",
              "typeProperties": {
                "pipeline": {
                  "referenceName": "PL_METADATA_SOURCE",
                  "type": "PipelineReference"
                },
                "waitOnCompletion": true,
                "parameters": {
                  "SOURCE_NAME": {
                    "value": "@trim(item())",
                    "type": "Expression"
                  },
                  "RUN_DATE": {
                    "value": "@pipeline().parameters.RUN_DATE",
                    "type": "Expression"
                  },
                  "RUN_MODE": {
                    "value": "@pipeline().parameters.RUN_MODE",
                    "type": "Expression"
                  }
                }
              }
            }
          ]
        }
      }
    ]
  }
}
```

Choose `batchCount` from source-system and warehouse limits. Do not assume that a larger value is faster; external throttling and shared variables can make parallel work less reliable.

## Child pipeline: metadata-driven source execution

The child pipeline should own one source run:

1. Validate `SOURCE_NAME`, run date, and run mode.
2. Look up the active source metadata.
3. Look up active destination metadata.
4. Resolve source-specific configuration and file/API work from metadata.
5. Execute copy, transformation, or stored procedure activities.
6. Record success or failure with the source ID and `pipeline().RunId`.

Keep the child pipeline independently runnable for replay and troubleshooting.

## Lookup-to-loop pattern

When a lookup returns multiple rows, set `firstRowOnly` to `false` and use:

```text
@activity('GET_ACTIVE_METADATA').output.value
```

When a lookup returns one configuration row, use `firstRowOnly: true` and read:

```text
@activity('GET_SOURCE_METADATA').output.firstRow
```

Never feed `firstRow` into a `ForEach`, and never assume `output.value` exists for a single-row lookup.

## Dependency rules

- Metadata lookups depend on parameter validation when validation is present.
- Destination resolution depends on successful source resolution.
- Data movement depends on successful metadata resolution.
- Run-book success depends on all required work succeeding.
- Cleanup or failure logging can use `Succeeded`, `Failed`, or `Completed` intentionally; document the choice.

## Failure and retry behavior

- Set explicit timeout and retry policies for network, API, file, and warehouse activities.
- Keep secure input and secure output enabled for activities carrying secrets or sensitive payloads.
- Record failure details without writing credentials or tokens into the run book.
- Decide whether a failed child blocks the parent. `waitOnCompletion: true` is required when the parent must reflect child completion.