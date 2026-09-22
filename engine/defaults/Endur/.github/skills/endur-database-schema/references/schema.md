# ENDUR Schema Reference

This reference is extracted from the supplied canonical Oracle DDL catalog. The catalog is the authority for the complete object inventory and exact column definitions; this file provides a navigable summary of the most important entity families and the relationships used by repository SQL, AVS, and JVS code.

## Extraction contract

For any table or column not summarized here:

1. Search the supplied canonical DDL for `CREATE TABLE <owner>.<table>`.
2. Preserve the owner, column type, default, and nullability exactly as defined.
3. Treat `_H`, `_HISTORY`, `_BCP`, `_PURGED`, and similarly named tables as separate objects.
4. Use repository SQL for observed joins and business context, but do not infer keys or constraints from joins alone.
5. Distinguish persistent database tables from Endur memory tables such as `argt`, `query_result`, and application-created `Table` objects.

## Core transaction model

### `ENDUR.AB_TRAN`

Primary transaction header. Important columns include:

- Identity and grouping: `TRAN_NUM`, `TRAN_GROUP`, `DEAL_TRACKING_NUM`, `VERSION_NUMBER`
- Lifecycle: `TRAN_TYPE`, `TRAN_STATUS`, `ALT_TRAN_STATUS`, `CURRENT_FLAG`, `TRADE_FLAG`
- Product: `INS_NUM`, `INS_TYPE`, `INS_CLASS`, `BASE_INS_TYPE`, `ASSET_TYPE`, `TOOLSET`, `UNIT`
- Parties and books: `INTERNAL_BUNIT`, `INTERNAL_LENTITY`, `EXTERNAL_BUNIT`, `EXTERNAL_LENTITY`, `INTERNAL_PORTFOLIO`, `EXTERNAL_PORTFOLIO`, `INTERNAL_CONTACT`, `EXTERNAL_CONTACT`, `BOOK`
- Economics: `BUY_SELL`, `POSITION`, `PRICE`, `RATE`, `CURRENCY`, `CFLOW_TYPE`, `PROCEEDS`, `MVALUE`
- Dates: `TRADE_DATE`, `INPUT_DATE`, `SETTLE_DATE`, `START_DATE`, `MATURITY_DATE`, `TRADE_TIME`

Typical observed relationship: `AB_TRAN.TRAN_NUM` is used to connect transaction-dependent tables.

### Transaction history and extensions

The catalog includes separate tables for historical and supplemental transaction state:

- `AB_TRAN_H`: transaction snapshot/history with the core transaction columns.
- `AB_TRAN_HISTORY`: status/version audit with `TRAN_NUM`, `TRAN_STATUS`, `VERSION_NUMBER`, `PERSONNEL_ID`, `ROW_CREATION`, and `UPDATE_TYPE`.
- `AB_TRAN_HISTORY_TRACE`: trace BLOB data keyed by transaction/version.
- `AB_TRAN_INFO` and `AB_TRAN_INFO_HISTORY`: typed transaction metadata using `TRAN_NUM`, `TYPE_ID`, `VALUE`, `PERSONNEL_ID`, and `LAST_UPDATE`.
- `AB_TRAN_PARTY` and `AB_TRAN_PARTY_HISTORY`: transaction party roles, legal entities, business units, effective dates, and source sequencing.
- `AB_TRAN_PASS_THRU`: pass-through party/portfolio and linked transaction data.
- `AB_TRAN_PHYSCASH` and `AB_TRAN_PHYSCASH_H`: physical cash flow amount/date/type data and history.
- `AB_TRAN_PROVISIONAL`: provisional broker, reserve, allocation, currency, and matching data.
- `AB_TRAN_PURGED`: retained transaction data for purged records.

### `ENDUR.AB_TRAN_EVENT`

Event ledger keyed by `EVENT_NUM` and associated with `TRAN_NUM`. Important columns include `INS_NUM`, `DOCUMENT_NUM`, `EVENT_TYPE`, `EVENT_DATE`, `INS_PARA_SEQ_NUM`, `INS_SEQ_NUM`, internal/external contacts and confirmation statuses, `PYMT_TYPE`, `CURRENCY`, `DELIVERY_TYPE`, `EVENT_SOURCE`, `UNIT`, `EVENT_TRACKING_NUM`, `EVENT_XREF_NUM`, `PARCEL_ID`, and `DELIVERY_ID`.

Related objects:

- `AB_TRAN_EVENT_INFO` and `AB_TRAN_EVENT_INFO_H`: typed event metadata and history.
- `AB_TRAN_EVENT_LOCK`: event lock status, user, and update time.
- `AB_TRAN_EVENT_SETTLE`: settlement/accounting state, settle IDs, accounts, amounts, currencies, dates, party identifiers, and parcel ID.
- `AB_TRAN_EVENT_SETTLE_HISTORY`: historical settlement state.

### Repricing and agreements

- `AB_REPRICE_DEAL`: transaction-level repricing date range and audit fields.
- `AB_REPRICE_DEAL_DETAIL`: repricing detail ID, transaction, reason, status, date range, user, and update timestamp.
- `AB_REPRICE_DEAL_H`: repricing history.
- `AB_TRAN_AGREEMENT`: transaction bridge to `PARTY_AGREEMENT_ID` and `AGREEMENT_PROVISION_ID`.

Use `TRAN_NUM` for transaction-to-repricing/agreement investigation only when the DDL and target query support that relationship.

## Operational and diagnostic objects

### `ENDUR.AA_PLAN_TABLE`

Oracle execution-plan metadata. It contains statement/plan identifiers, operation and object information, cost/cardinality/bytes estimates, predicates, projection, timing, and `OTHER_XML`. Use it for SQL-plan diagnostics, not transaction analysis.

### `ENDUR.ABACUS_*`

Administrative and operational objects include:

- `ABACUS_DATABASE_ADMIN`: administrative procedure and description metadata.
- `ABACUS_FILE_SYSTEM`: file name, size, owner, update, type, BLOB contents, version, and AFS ID.
- `ABACUS_FILE_SYSTEM_HISTORY`: historical file records.
- `ABACUS_MESSAGE`: message ID/name, reply requirement, status, and send/reply timestamps.

## Domain families

The canonical catalog also contains broad table families that must be resolved from exact DDL before use:

- Transaction and processing: `TRAN_*`, `TRANF_*`, `TRAN_PROCESSING`, `TRAN_INFO_*`, `TRAN_SCHEDULE_*`.
- Instruments and pricing: `INS_*`, `PARAMETER`, `IDX_*`, `PROFILE*`, `TRIGGER_*`, `UNIT_*`, `CURVE_*`, `RATE_*`.
- Physical commodities and scheduling: `GAS_PHYS_*`, `PHYS_*`, `COMM_*`, `DELIVERY_*`, `NOM_*`, `SCHEDULE_*`, `TSD_*`.
- Settlement and workflow: `STL_*`, `STLDOC_*`, `TPM_*`, `TRADE_SNAPSHOT_*`, `WORKFLOW_*`.
- Market/time series: `TSERIES_*`, `VOL_*`, `MDW_*`, `PRICE_*`, `MDD_*`.
- Parties/reference data: `PARTY_*`, `PERSONNEL_*`, `PORTFOLIO_*`, `LEGAL_ENTITY_*`, `BUSINESS_UNIT_*`, `LOCATION_*`.
- User extensions: `USER_*`, `UDE_*`, and `UEXT_*`, including accounting, credit, risk, document, interface, reporting, and workflow objects.

Family names are navigation aids, not wildcard SQL guarantees. Verify the exact table definition and owner.

## Canonical SQL investigation patterns

### Transaction to event

```sql
SELECT t.TRAN_NUM,
       t.TRAN_STATUS,
       e.EVENT_NUM,
       e.EVENT_TYPE,
       e.EVENT_DATE
FROM ENDUR.AB_TRAN t
JOIN ENDUR.AB_TRAN_EVENT e
  ON e.TRAN_NUM = t.TRAN_NUM
WHERE t.TRAN_NUM = :p_tran_num
ORDER BY e.EVENT_DATE, e.EVENT_NUM;
```

### Event settlement state

```sql
SELECT e.EVENT_NUM,
       l.LOCK_STATUS,
       s.INT_SETTLE_ID,
       s.EXT_SETTLE_ID,
       s.SETTLE_AMOUNT,
       s.ACCOUNTING_DATE
FROM ENDUR.AB_TRAN_EVENT e
LEFT JOIN ENDUR.AB_TRAN_EVENT_LOCK l
  ON l.EVENT_NUM = e.EVENT_NUM
LEFT JOIN ENDUR.AB_TRAN_EVENT_SETTLE s
  ON s.EVENT_NUM = e.EVENT_NUM
WHERE e.EVENT_NUM = :p_event_num;
```

### Transaction history

```sql
SELECT h.TRAN_NUM,
       h.TRAN_STATUS,
       h.VERSION_NUMBER,
       h.PERSONNEL_ID,
       h.ROW_CREATION,
       h.UPDATE_TYPE
FROM ENDUR.AB_TRAN_HISTORY h
WHERE h.TRAN_NUM = :p_tran_num
ORDER BY h.VERSION_NUMBER, h.ROW_CREATION;
```

These are schema-grounded starting patterns. Confirm deployment owner, available synonyms, and local access privileges before execution.
