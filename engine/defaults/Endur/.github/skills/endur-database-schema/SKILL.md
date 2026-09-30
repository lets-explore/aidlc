---
name: endur-database-schema
description: "Use this skill for ENDUR database schema analysis, Oracle table interpretation, SQL troubleshooting, and data-model questions. Use an external canonical schema only when supplied; otherwise ground claims in verified repository-local DDL, views, packages, and SQL artifacts."
---

# ENDUR Database Schema

This skill helps reason about the supplied ENDUR Oracle schema while avoiding assumptions that the target deployment is identical. It is intended for analysts, developers, and SQL reviewers who need to understand transaction tables, event tables, reference data, custom views, packages, procedures, and cross-object relationships.

Load [schema.md](./references/schema.md) for the navigable schema overview, query patterns, and the complete supplied DDL catalog embedded at the end of the same file. This is the authoritative source for exact definitions from the supplied catalog.

## Source of truth

Use the strongest available source in this order:
- A supplied or externally maintained canonical schema/DDL file, when explicitly available.
- Repository-local `CREATE TABLE`, `CREATE VIEW`, package specification/body, procedure, synonym, and migration SQL.
- Verified SQL usage in scripts, clearly labeled as usage evidence rather than complete schema proof.

Never assume the database owner is `ENDUR`. Preserve the owner used by the DDL or repository SQL; if no owner is shown, leave the object unqualified until the deployment configuration confirms it.

## Canonical table catalog

The complete supplied schema catalog is embedded in [schema.md](./references/schema.md). Treat its `CREATE TABLE` definitions, including the `ENDUR.*` owners, columns, types, defaults, nullability, constraints, and supporting DDL present in the source, as the authority. Every table defined in the catalog is in scope; do not claim that a table is unmapped merely because it is not repeated in this `SKILL.md`.

Use the catalog progressively:

1. Search `references/schema.md` for the exact `CREATE TABLE` definition in its complete DDL block before describing a table or column. Example in PowerShell: `Select-String -Path references/schema.md -Pattern 'CREATE TABLE ENDUR\.AB_TRAN' -Context 0,80`.
2. Preserve the owner shown by the DDL, including `ENDUR` where the catalog explicitly uses it.
3. Use the column definitions, defaults, and nullability from the catalog rather than inferred usage in JVS/AVS.
4. Use [schema.md](./references/schema.md) for exact DDL, navigation, common entity families, and conservative query patterns. Use repository SQL and scripts to add usage context, joins, and business meaning; label those as observed usage when they are not defined by the DDL.
5. Treat similarly named history, BCP, H, view, and user-extension tables as distinct objects and verify each independently.

Important catalog families include:

- Transaction and event history: `AB_TRAN`, `AB_TRAN_H`, `AB_TRAN_HISTORY`, `AB_TRAN_HISTORY_TRACE`, `AB_TRAN_INFO`, `AB_TRAN_INFO_HISTORY`, `AB_TRAN_EVENT`, `AB_TRAN_EVENT_INFO`, `AB_TRAN_EVENT_INFO_H`, `AB_TRAN_EVENT_SETTLE`, and `AB_TRAN_EVENT_SETTLE_HISTORY`.
- Repricing and agreement: `AB_REPRICE_DEAL`, `AB_REPRICE_DEAL_DETAIL`, `AB_REPRICE_DEAL_H`, and `AB_TRAN_AGREEMENT`.
- Settlement and workflow: `STL_*`, `STLDOC_*`, `TPM_*`, `TRADE_SNAPSHOT_*`, and `TRAN_PROCESSING` families.
- Transaction, schedule, and time series: `TRAN_*`, `TRANF_*`, `TRAN_SCHEDULE_*`, `TSERIES_*`, and `TSD_*` families.
- Product and physical-gas domains: `COMM_*`, `GAS_PHYS_*`, `PHYS_*`, `PROFILE*`, `INS_*`, `PARAMETER`, `IDX_*`, `DELIVERY_*`, and `TRIGGER_*` families.
- Custom/user extensions: all `USER_*`, `UDE_*`, and `UEXT_*` tables defined in the catalog, including credit, risk, accounting, document, interface, and reporting tables.
- Operational and diagnostic objects: `ABACUS_*`, `AA_PLAN_TABLE`, `TWB_*`, and catalog-defined administrative tables.

## Primary focus areas

- Transaction header tables such as `AB_TRAN`, when verified in the active schema
- Event tables such as `AB_TRAN_EVENT` and related event detail tables, when verified
- Instrument and accounting-related identifiers such as INS_NUM, CURRENCY, TRAN_NUM, EVENT_NUM
- Reference and status fields such as TRAN_STATUS, EVENT_TYPE, REPRICE_STATUS, and LOCK_STATUS
- Oracle-specific data types and patterns used in the ENDUR database: NUMBER, VARCHAR2, DATE, FLOAT, CLOB, BLOB

## How to answer questions

1. Start from the exact local or externally supplied object definition, if available.
2. Prefer DDL and column names over assumptions from business terminology.
3. Preserve the actual owner from the source; do not invent or normalize it to `ENDUR`.
4. Identify keys and foreign-like relationships by column names, such as TRAN_NUM, EVENT_NUM, INS_NUM, CURRENCY, and PERSONNEL_ID.
5. If a relationship is not explicit in the schema, say so clearly instead of inventing one.

## Repository-local SQL workflow

When no canonical schema is available, inspect the repository before making schema claims:

1. Inventory SQL files by object type: tables, views, materialized views, packages, package bodies, procedures, functions, synonyms, grants, and migrations.
2. Read view definitions to identify referenced base objects, selected columns, aliases, joins, filters, and grants. A view proves its exposed projection and dependencies, not the complete base-table definition.
3. Read package specifications before bodies. Treat public procedures/functions as callable contracts, and inspect bodies for referenced tables, joins, commits, cursors, and side effects.
4. Search JVS/AVS/SQL callers for object names and column usage. Label these findings as observed usage unless a DDL definition confirms the column.
5. Distinguish product tables from repository-custom objects such as `USER_*`, `MDW_*`, reporting views, process-filter tables, and custom packages.
6. Report missing definitions explicitly. Do not infer primary keys, foreign keys, nullability, indexes, or complete column types from a query alone.

## Interpretation patterns

- AB_TRAN is the core transaction header record.
- AB_TRAN_EVENT captures event-level activity tied to a transaction.
- AB_TRAN_EVENT_INFO stores supplemental metadata for an event.
- REPRICE tables are used for transaction repricing workflows.
- Plan and execution metadata tables such as AA_PLAN_TABLE are diagnostic or optimizer-related and should not be confused with business tables.

## SQL guidance

When writing or reviewing SQL:
- Use exact object names and owners from the verified source available for the task.
- Prefer schema-qualified references only when the owner is confirmed by DDL, deployment configuration, or existing repository SQL.
- Keep date and numeric handling consistent with Oracle NUMBER and FLOAT definitions.
- When a query requires joins, join on the most explicit identifiers present in the verified definition, such as TRAN_NUM and EVENT_NUM.
- For repository-local views and packages, explain whether the SQL is querying a custom projection or invoking a procedure with side effects.

## Guardrails

- Do not infer undocumented columns, keys, owners, or relationships from API docs, query usage, or naming alone.
- Do not treat API_Documentation.html as schema training material.
- When the target deployment may differ from the supplied canonical schema, state that clearly and identify which artifact supports each claim.
- Treat the entity guide below as conditional reference knowledge, not proof that those objects exist in the active database.

## Conditional product-entity guide

The following names are common product-schema patterns, not repository-verified facts. Use them only after confirming the object definition or observed deployment usage. Replace any owner prefix with the owner actually verified for the target environment.

### AB_TRAN

This is the primary transaction header table. Treat it as the central fact table for deal-level attributes.

Key interpretation patterns:
- TRAN_NUM is the main transaction identifier.
- TRAN_GROUP and DEAL_TRACKING_NUM appear to connect related business records or workflows.
- TRAN_TYPE, TRAN_STATUS, ALT_TRAN_STATUS, and CURRENT_FLAG describe lifecycle state.
- ASSET_TYPE, INS_NUM, INS_TYPE, INS_CLASS, BASE_INS_TYPE, and TOOLSET capture the instrument and product context.
- INTERNAL_* and EXTERNAL_* portfolio, entity, and contact fields distinguish internal vs external counterpart details.
- Trade, input, settle, start, and maturity dates provide lifecycle timing.
- PRICE, RATE, POSITION, PROCEEDS, and MVALUE are core economic fields.
- BOOK, CURRENCY, and UNIT are important context columns for valuation and settlement logic.

Typical usage:
- Start deal analysis here when the user asks for transaction details by trade or instrument.
- Join to other tables using TRAN_NUM when tracing events, repricing, or settlement processes.
- Do not assume TRAN_STATUS is the only lifecycle indicator; ALT_TRAN_STATUS and CURRENT_FLAG may also matter.

### AB_TRAN_EVENT

This is the main event ledger table and is usually the second table to inspect after AB_TRAN.

Key interpretation patterns:
- EVENT_NUM is the event identifier.
- TRAN_NUM links each event to a transaction.
- INS_NUM and DOCUMENT_NUM provide instrument and document references.
- EVENT_TYPE, EVENT_DATE, CURRENCY, DELIVERY_TYPE, PYMT_TYPE, and UNIT define event semantics.
- PARA_* columns identify counterpart or parameter details for event processing.
- EVENT_TRACKING_NUM and EVENT_XREF_NUM suggest workflow or linkage identifiers.
- INTERNAL_CONF_STATUS and EXTERNAL_CONF_STATUS reflect confirmation state.

Typical usage:
- Use this table to trace what happened to a deal over time.
- Join to AB_TRAN using TRAN_NUM and to AB_TRAN_EVENT_INFO using EVENT_NUM.
- Use event-type and date filters to isolate settlement, payment, or operational activity.

### AB_TRAN_EVENT_INFO and AB_TRAN_EVENT_INFO_H

These tables are the event metadata and history extension tables.

Key interpretation patterns:
- EVENT_NUM ties records to an event.
- TYPE_ID is the field or category identifier.
- VALUE stores the associated metadata value.
- PERSONNEL_ID and LAST_UPDATE show who created or changed the metadata and when.
- The _H variant strongly suggests historical tracking or audit retention.

Typical usage:
- Use for event attributes that do not fit into the fixed header table.
- Query by EVENT_NUM and TYPE_ID to retrieve specific supplemental metadata.
- Use the history table when investigating changes or reconstructing prior event state.

### AB_TRAN_EVENT_LOCK and AB_TRAN_EVENT_SETTLE

These tables capture control state and settlement state for events.

Key interpretation patterns:
- AB_TRAN_EVENT_LOCK includes LOCK_STATUS, LAST_UPDATE, and USER_ID.
- AB_TRAN_EVENT_SETTLE contains EVENT_LEVEL_SETTLE, INT_SETTLE_ID, EXT_SETTLE_ID, INT_ACCOUNT_ID, EXT_ACCOUNT_ID, ADJUSTMENT_TYPE, DELIVERY_TYPE, CURRENCY_ID, and SETTLE_AMOUNT.
- The naming strongly suggests operational controls around event processing and settlement accounting.

Typical usage:
- Use when diagnosing stuck or disputed events.
- Check settle IDs and account IDs when tracing settlement posting paths.
- Lock status can indicate whether an event is blocked, controlled, or unavailable for modification.

### AB_REPRICE_DEAL, AB_REPRICE_DEAL_DETAIL, and AB_REPRICE_DEAL_H

This cluster handles repricing logic and associated deal history.

Key interpretation patterns:
- REPRICE_DETAIL_ID is the primary detail identifier in the repricing tables.
- TRAN_NUM links repricing records back to the main transaction.
- REPRICE_REASON and REPRICE_STATUS capture cause and processing status.
- START_DATE and END_DATE define the active repricing window.
- USER_ID and LAST_UPDATE indicate the actor and modification time.

Typical usage:
- Use to trace price adjustments or revaluation activity for a transaction.
- Join AB_REPRICE_DEAL_DETAIL to AB_TRAN using TRAN_NUM when analyzing how repricing changed economics.
- Use the history table to understand sequence and timing of repricing changes.

### AB_TRAN_AGREEMENT

This table associates a transaction with agreement and provision metadata.

Key interpretation patterns:
- TRAN_NUM links transactions to agreements.
- PARTY_AGREEMENT_ID and AGREEMENT_PROVISION_ID show agreement-level linkage.

Typical usage:
- Use when tracing legal or contract conditions tied to a deal.
- Treat it as a bridge table between transaction and agreement metadata rather than a standalone business record.

### AA_PLAN_TABLE

This is not a core business table; it is optimizer/plan metadata.

Key interpretation patterns:
- It stores execution plan rows with PLAN_ID, STATEMENT_ID, OPERATION, OPTIONS, OBJECT_NAME, COST, CARDINALITY, BYTES, and OTHER_XML.
- It is diagnostic in nature and should not be confused with operational trade data.

Typical usage:
- Use only for Oracle query-plan investigation.
- Do not treat it as a transaction, event, or reference table.

### ABACUS_* operational tables

These are auxiliary operational/administrative tables rather than the primary transaction model.

Examples:
- ABACUS_DATABASE_ADMIN: administrative procedure and description metadata.
- ABACUS_FILE_SYSTEM and ABACUS_FILE_SYSTEM_HISTORY: file content and version tracking.
- ABACUS_MESSAGE: status and message metadata for message-driven workflows.

Typical usage:
- Use when the question involves file management, admin procedures, or messaging workflows.
- Do not treat these as direct trading or settlement entity tables unless the question explicitly concerns those operational subsystems.

## Recommended join patterns

Use these as the default relationship assumptions when supported by the DDL:
- AB_TRAN -> AB_TRAN_EVENT on TRAN_NUM
- AB_TRAN_EVENT -> AB_TRAN_EVENT_INFO on EVENT_NUM
- AB_TRAN_EVENT -> AB_TRAN_EVENT_LOCK on EVENT_NUM
- AB_TRAN_EVENT -> AB_TRAN_EVENT_SETTLE on EVENT_NUM
- AB_TRAN -> AB_TRAN_AGREEMENT on TRAN_NUM
- AB_TRAN -> AB_REPRICE_DEAL_DETAIL on TRAN_NUM
- AB_TRAN -> AB_REPRICE_DEAL_H on TRAN_NUM or REPRICE_DETAIL_ID, depending on the exact question

These are the strongest schema-based patterns in the DDL, but if a field is absent or ambiguous, state that explicitly and avoid inventing a relationship.

## Example SQL patterns for common ENDUR queries

These examples are intentionally conservative and use common product object names. Use them only after verifying the object definitions and owner in the target environment; they are not a guarantee of undocumented business rules.

### 1) Retrieve a transaction header and its core fields

```sql
SELECT
    t.TRAN_NUM,
    t.TRAN_TYPE,
    t.TRAN_STATUS,
    t.ALT_TRAN_STATUS,
    t.INS_NUM,
    t.INS_TYPE,
    t.CURRENCY,
    t.BOOK,
    t.TRADE_DATE,
    t.SETTLE_DATE,
    t.POSITION,
    t.PRICE,
    t.RATE,
    t.PROCEEDS,
    t.MVALUE,
    t.LAST_UPDATE
FROM AB_TRAN t
WHERE t.TRAN_NUM = :p_transaction_num;
```

### 2) Show the event history for a transaction

```sql
SELECT
    e.EVENT_NUM,
    e.TRAN_NUM,
    e.EVENT_TYPE,
    e.EVENT_DATE,
    e.CURRENCY,
    e.DELIVERY_TYPE,
    e.PYMT_TYPE,
    e.UNIT,
    e.INTERNAL_CONF_STATUS,
    e.EXTERNAL_CONF_STATUS
FROM AB_TRAN_EVENT e
WHERE e.TRAN_NUM = :p_transaction_num
ORDER BY e.EVENT_DATE, e.EVENT_NUM;
```

### 3) Pull event metadata for a specific event

```sql
SELECT
    ei.EVENT_NUM,
    ei.TYPE_ID,
    ei.VALUE,
    ei.PERSONNEL_ID,
    ei.LAST_UPDATE
FROM AB_TRAN_EVENT_INFO ei
WHERE ei.EVENT_NUM = :p_event_num
ORDER BY ei.TYPE_ID;
```

### 4) Check whether an event is locked or settled

```sql
SELECT
    e.EVENT_NUM,
    e.TRAN_NUM,
    e.EVENT_TYPE,
    l.LOCK_STATUS,
    l.LAST_UPDATE AS LOCK_LAST_UPDATE,
    l.USER_ID AS LOCK_USER_ID,
    s.EVENT_LEVEL_SETTLE,
    s.INT_SETTLE_ID,
    s.EXT_SETTLE_ID,
    s.CURRENCY_ID,
    s.SETTLE_AMOUNT
FROM AB_TRAN_EVENT e
LEFT JOIN AB_TRAN_EVENT_LOCK l
    ON l.EVENT_NUM = e.EVENT_NUM
LEFT JOIN AB_TRAN_EVENT_SETTLE s
    ON s.EVENT_NUM = e.EVENT_NUM
WHERE e.EVENT_NUM = :p_event_num;
```

### 5) Look up repricing activity for a transaction

```sql
SELECT
    d.TRAN_NUM,
    d.REPRICE_DETAIL_ID,
    d.REPRICE_REASON,
    d.REPRICE_STATUS,
    d.START_DATE,
    d.END_DATE,
    d.USER_ID,
    d.LAST_UPDATE
FROM AB_REPRICE_DEAL_DETAIL d
WHERE d.TRAN_NUM = :p_transaction_num
ORDER BY d.START_DATE DESC, d.REPRICE_DETAIL_ID DESC;
```

### 6) Join transaction, event, and agreement data

```sql
SELECT
    t.TRAN_NUM,
    t.INS_NUM,
    t.TRAN_STATUS,
    e.EVENT_NUM,
    e.EVENT_TYPE,
    e.EVENT_DATE,
    a.PARTY_AGREEMENT_ID,
    a.AGREEMENT_PROVISION_ID
FROM AB_TRAN t
LEFT JOIN AB_TRAN_EVENT e
    ON e.TRAN_NUM = t.TRAN_NUM
LEFT JOIN AB_TRAN_AGREEMENT a
    ON a.TRAN_NUM = t.TRAN_NUM
WHERE t.TRAN_NUM = :p_transaction_num
ORDER BY e.EVENT_DATE, e.EVENT_NUM;
```

### 7) Identify active event patterns by type and date

```sql
SELECT
    e.EVENT_TYPE,
    COUNT(*) AS EVENT_COUNT,
    MIN(e.EVENT_DATE) AS FIRST_EVENT_DATE,
    MAX(e.EVENT_DATE) AS LAST_EVENT_DATE
FROM AB_TRAN_EVENT e
WHERE e.EVENT_DATE BETWEEN :p_start_date AND :p_end_date
GROUP BY e.EVENT_TYPE
ORDER BY EVENT_COUNT DESC, e.EVENT_TYPE;
```

## Compact table cheat sheet

Use this as a quick lookup when you need to decide which ENDUR table to start from.

- AB_TRAN
  - Purpose: primary transaction header record
  - Key fields: TRAN_NUM, TRAN_TYPE, TRAN_STATUS, INS_NUM, CURRENCY, BOOK, TRADE_DATE, SETTLE_DATE, PRICE, RATE, POSITION, MVALUE
  - Best for: deal-level master data and trade economics

- AB_TRAN_EVENT
  - Purpose: transaction event ledger
  - Key fields: EVENT_NUM, TRAN_NUM, EVENT_TYPE, EVENT_DATE, CURRENCY, DELIVERY_TYPE, PYMT_TYPE, INTERNAL_CONF_STATUS, EXTERNAL_CONF_STATUS
  - Best for: event history and lifecycle tracking

- AB_TRAN_EVENT_INFO / _H
  - Purpose: event metadata and history
  - Key fields: EVENT_NUM, TYPE_ID, VALUE, PERSONNEL_ID, LAST_UPDATE
  - Best for: event attribute details and audit reconstruction

- AB_TRAN_EVENT_LOCK
  - Purpose: event control state
  - Key fields: EVENT_NUM, LOCK_STATUS, USER_ID, LAST_UPDATE
  - Best for: identifying blocked or controlled events

- AB_TRAN_EVENT_SETTLE
  - Purpose: event settlement state
  - Key fields: EVENT_NUM, INT_SETTLE_ID, EXT_SETTLE_ID, INT_ACCOUNT_ID, EXT_ACCOUNT_ID, CURRENCY_ID, SETTLE_AMOUNT
  - Best for: settlement tracing and posting analysis

- AB_REPRICE_DEAL / _DETAIL / _H
  - Purpose: repricing records and historical adjustments
  - Key fields: TRAN_NUM, REPRICE_DETAIL_ID, REPRICE_REASON, REPRICE_STATUS, START_DATE, END_DATE, USER_ID
  - Best for: price adjustment investigation

- AB_TRAN_AGREEMENT
  - Purpose: transaction-to-agreement linkage
  - Key fields: TRAN_NUM, PARTY_AGREEMENT_ID, AGREEMENT_PROVISION_ID
  - Best for: agreement and provision association analysis

- AA_PLAN_TABLE
  - Purpose: Oracle execution plan metadata
  - Key fields: PLAN_ID, STATEMENT_ID, OPERATION, OBJECT_NAME, COST, CARDINALITY, BYTES
  - Best for: query tuning and plan diagnostics only

- ABACUS_* tables
  - Purpose: operational administrative data
  - Key fields: vary by table, but often admin type, owner, status, and version metadata
  - Best for: file, message, and admin workflow support

## Decision tree for common ENDUR questions

Use this quick path when deciding which table to inspect first.

- Question: "What happened to this trade?"
  - Start with: AB_TRAN
  - Then inspect: AB_TRAN_EVENT
  - Why: AB_TRAN provides the trade header; AB_TRAN_EVENT shows the event history tied to that transaction.

- Question: "Why is this event blocked?"
  - Start with: AB_TRAN_EVENT
  - Then inspect: AB_TRAN_EVENT_LOCK, AB_TRAN_EVENT_SETTLE
  - Why: the event record carries the event context, while the lock and settle tables capture blocking state and settlement processing information.

- Question: "What repricing changed this deal?"
  - Start with: AB_REPRICE_DEAL_DETAIL
  - Then inspect: AB_TRAN
  - Why: the detail table records repricing actions tied to a transaction, and AB_TRAN provides the current economic context of the deal.

- Question: "Which agreement is attached to this transaction?"
  - Start with: AB_TRAN_AGREEMENT
  - Then inspect: AB_TRAN
  - Why: the agreement table links the transaction to agreement metadata; AB_TRAN confirms the transaction context.

- Question: "What are the details of this event beyond the main event header?"
  - Start with: AB_TRAN_EVENT_INFO
  - Then inspect: AB_TRAN_EVENT
  - Why: event-level supplemental data sits in the info table, while the event table remains the primary event entity.

- Question: "What is the lifecycle/state of this transaction?"
  - Start with: AB_TRAN
  - Then inspect: AB_TRAN_EVENT, AB_REPRICE_DEAL_DETAIL
  - Why: the transaction header shows status and economic fields; related tables show lifecycle progression and adjustment history.

- Question: "Is this a database/table issue rather than a business issue?"
  - Start with: AA_PLAN_TABLE
  - Why: this table is execution-plan metadata, not the primary trading model; use it only for Oracle optimizer or SQL diagnosis.

## Quick start workflow for investigating a trade

When the user asks about a specific trade or transaction, use this recommended investigation sequence.

1. Start with AB_TRAN
   - Confirm the transaction header details: TRAN_NUM, TRAN_TYPE, TRAN_STATUS, INS_NUM, CURRENCY, BOOK, trade dates, and economic values.
   - This gives the current deal-level context before drilling into supporting tables.

2. Inspect AB_TRAN_EVENT
   - Pull all events for the same TRAN_NUM.
   - Review EVENT_TYPE, EVENT_DATE, status fields, and related event details to understand what happened over time.

3. Check AB_TRAN_EVENT_LOCK and AB_TRAN_EVENT_SETTLE
   - If the event appears blocked, controlled, or unresolved, inspect lock state and settlement state.
   - Look at LOCK_STATUS, SETTLE_AMOUNT, INT_SETTLE_ID, EXT_SETTLE_ID, and account fields.

4. Review AB_REPRICE_DEAL_DETAIL and related repricing history
   - If economics or pricing appear to have changed, inspect REPRICE_REASON, REPRICE_STATUS, START_DATE, END_DATE, and LAST_UPDATE.
   - This identifies whether the deal was repriced and how the economic profile changed.

5. Confirm agreement linkage in AB_TRAN_AGREEMENT
   - If the question involves contract terms, agreements, or provision metadata, inspect the agreement linkage table and related identifiers.

6. Only then drill into supporting metadata or auxiliary tables
  - Use AB_TRAN_EVENT_INFO for supplemental event attributes.
  - Use AA_PLAN_TABLE only for Oracle plan or SQL-performance diagnostics, not business investigation.

This progression reflects the most likely schema-based narrative for a transaction: header first, events second, processing state third, repricing fourth, agreement linkage last.

## Example responses

If asked: "What is the transaction table?"
Answer: "A common product transaction header is AB_TRAN, but confirm the object and owner in the supplied schema or target repository before treating it as authoritative."

If asked: "How is event data modeled?"
Answer: "A common product event model uses AB_TRAN_EVENT linked by EVENT_NUM and TRAN_NUM, with supporting metadata, settlement, and lock objects; verify those objects in the target schema first."

If asked: "Can the API docs define the schema?"
Answer: "API documentation does not establish database schema. Use a supplied canonical schema when available; otherwise use verified local DDL and SQL object definitions, and identify uncertainty explicitly."
