---
name: endur-upgrade-test-case
description: 'Create, review, normalize, and maintain manual ENDUR upgrade test cases in any format, including documents, Markdown, test-management systems, and structured data. Use for Deal Entry, Trading Desktop, Back Office, Mid Office, Credit, Environmental Credit, APM, EOD, EOD Reports, Interface, Screen Testing, Smoke Testing, User Tables, and Adhoc Tasks.'
argument-hint: 'Describe the ENDUR domain, test case or test collection to create or review, output format, and target environment comparison.'
---

# ENDUR Upgrade Test Cases

## Purpose

Produce executable, auditable manual regression cases for Openlink/ENDUR upgrade testing across releases. Preserve the existing structure and conventions of the target format when editing an existing artifact, and use the canonical field meanings below when creating or normalizing cases.

## Covered Domains

- APM and service validation
- Back Office, accounting, invoicing, confirmations, and EOD processing
- Mid Office, scheduling, and commodity delivery
- Credit and Environmental Credit
- Deal Entry and Trading Desktop
- Interfaces and reconciliation outputs
- Screen Testing and Smoke Testing
- User Tables and Adhoc Tasks

## Canonical Case Model

Treat each test case as a header plus one or more ordered test steps.

| Field | Meaning and rule |
| --- | --- |
| `Sl.No.` / `SI.No.` / `TC ID` / `ID` | Unique row or case identifier. Do not renumber existing identifiers unless explicitly requested. |
| `Name` / `Test Case Name` | Stable case key, usually domain-prefixed, such as `TC01_Deal_Entry_Cash`. |
| `Description` | Test scenario or test-step identifier, commonly prefixed `TS_`. Make it specific to the business flow. |
| `Status` | Use the target system's vocabulary, normally `New` or `Existing`. |
| `Type` | Manual unless the target format explicitly supports another execution type. |
| `Test Step #` / `Test Step No.` | Sequential within a case. Preserve intentional repeated numbers for prerequisite substeps only when the source convention uses them. |
| `Test Step Description` / `Description` | One observable action or prerequisite. Include navigation, selected values, permissions, and relevant identifiers. |
| `Test Step Expected Result` / `Expected Result` | Observable pass condition for that step, not a restatement of the action. |
| `Test Case Complexity` | Record once in the case metadata when supported: `Low`, `Medium`, or `High`. |

Formats may omit fields, use different names, represent steps as rows or nested objects, or add domain-specific metadata such as `Day`. Do not force every format into one schema. Map the canonical concepts to the available fields and preserve useful source metadata.

## Procedure

1. Identify the target artifact or test-management location, format, domain, and requested operation. Inspect nearby cases or the target schema before editing so identifiers, metadata, formatting, and repeated-case conventions are known.
2. Define the business objective and test boundary. State the ENDUR desktop, tab, service, query, instrument, table, report, interface, or batch flow being verified.
3. Record prerequisites before actions. Include user role/security rights, required services or server nodes, reference data, deal numbers, dates, paths, and environment setup. Keep secrets and real credentials out of the case.
4. Write ordered, executable steps. Each step should contain one coherent action, identify the UI path or command, and include concrete values or placeholders such as `*****` where the source data is environment-specific.
5. Pair every meaningful action with an observable expected result. Verify successful navigation, saved/generated identifiers, state transitions, populated query results, created records, report output, or matching reconciliation results.
6. Add upgrade comparison coverage when applicable. Execute the same flow in pre- and post-upgrade environments and compare the relevant output, status, record, report, or file. Say exactly what must match and identify permitted differences.
7. Apply the local representation convention. Keep case-level metadata distinct from step-level data, represent repeated metadata according to the target format, keep steps in numeric order, and retain the existing style, schema, links, and formulas where applicable.
8. Review the case for execution readiness: a tester can identify the login role, starting screen, inputs, action, expected result, evidence to capture, and cleanup or rollback without guessing.
9. Validate the change. Check for missing expected results, duplicate or skipped identifiers, broken references, inconsistent status/type values, accidental credentials, unclear placeholders, and structural or formatting changes outside the requested scope.

## Domain Guidance

- **Deal Entry / Trading Desktop:** include instrument or deal type, query filters, deal or transaction state, rights, save/process actions, and resulting deal or transaction numbers.
- **Back Office / EOD / EOD Reports:** include processing date, accounting or reporting view, batch/task state, generated reports, output paths, and report comparison criteria.
- **Credit / Environmental Credit:** include agreement or collateral type, authorization/status transitions, required rights, affected user tables, and downstream records.
- **Interfaces:** identify server nodes, schedulers, engines, methods, input/output files, run date, and exact reconciliation criteria.
- **Screen / Smoke Testing:** keep navigation checks short and explicit; verify that the target desktop, tab, view, or index opens and that pre/post results match.
- **User Tables / Adhoc Tasks:** identify the table or task, query/filter values, output or export action, and the evidence proving the result.

## Domain Reference Catalog

Use this catalog to select or assess coverage. The names are representative case references from the ENDUR regression collection; adapt identifiers and exact values to the target release, environment, and format.

- **APM and service validation:** cover APM prerequisites, login and role access, Service Manager availability, APM export/mark-to-market services, server or scheduler status, and successful completion of the APM process.
- **Back Office and accounting:** cover accounting desktop access, AR/AP/GL processing, process-group execution, account-processing dates, G/L postings, settlement or accounting status, and generated accounting evidence.
- **Confirmations and invoicing:** cover Document Center launch, confirmation views such as `DOC_Confirms_Fin_eConfirms`, invoice views, grouping criteria, document processing status transitions, and output/report generation.
- **EOD and EOD Reports:** cover EOD prerequisites, system or processing date, batch/task execution, report creation, report paths, report naming, and pre/post comparison of summary, detail, exception, and reconciliation outputs.
- **Adhoc Tasks:** cover task creation or selection, input-request values, task submission, cancellation or restart behavior, completion status, error handling, and evidence of the resulting task output.
- **Mid Office and scheduling:** cover scheduling access, nomination rights, purchase/sale contract prerequisites, quantity management, bookout or modification flows, scheduling status, and downstream nomination results.
- **Commodity Delivery:** cover Commodity Delivery screen access, pipeline creation, required commodity/business/legal-unit values, save and generated identifiers, pipeline modification, and validation of persisted values.
- **Credit:** cover Credit Center and Reference Manager access, collateral or CSA agreement query, authorization/status transitions such as termination, collateral calculations, credit limits, and related user-table or downstream-record effects.
- **Environmental Credit:** cover REC or environmental-credit physical trade entry, template lookup, deal creation, deal number and status, validation, amendment, cancellation, and resulting environmental-credit records.
- **Deal Entry:** cover representative instrument families including cash, treasury, commodity exchange, physical, storage, swap, power generation, power fee, NGL, emissions or environmental credit, loan, FX, and interest-rate products. For each selected family test new entry, validation, amendment, cancellation, and valuation or settlement where applicable.
- **Trading Desktop:** cover Trading Manager, regional or commodity trader desktops, Power Trader, environmental-credit and RECS desktops, query manager, deal population, task execution, and role-specific access rights.
- **Interfaces:** cover ICE gateway configuration, Service Manager nodes, Grid Scheduler, Connex or XML engines, interface method configuration, input/output processing, Egistix or reconciliation reports, file access, and comparison of interface results.
- **Screen Testing:** cover load and navigation checks for Admin Manager, Market Manager, Operation Manager, Service Manager, Reference Manager, General Desktop, and relevant tabs, views, create/edit/delete actions, and pre/post result comparison.
- **Smoke Testing:** cover core navigation and health checks for Market Explorer, Reference Explorer, Invoicing/Document Center, report export or Report Builder, latest EOD date, deal counts, system date, and operation services.
- **User Tables:** cover representative tables such as client dashboard, users-to-groups history, ICE deals, credit views, power payment calendar, collateral audit, GL accounts, document output logs, deal extracts, EOD freeze, credit limits, and audit-object tracking. Verify query results, row counts or values, and permitted export evidence.

### Minimum Selection Rule

For each release or upgrade scope, select at least one case for every applicable domain and one case from every material behavior family: access/load, create or process, modify, cancel or delete, status transition, report or file output, and pre/post comparison. Expand selection for high-risk instruments, interfaces, batch processes, security changes, or user-table dependencies.

## Review Checklist

- The case has a unique, stable identifier and a meaningful `TS_` description.
- Prerequisites and security rights appear before dependent actions.
- Every action has an observable expected result.
- Inputs are concrete or clearly marked as environment-specific placeholders.
- Pre/post comparison is included where the regression suite expects it.
- Repeated case metadata, step numbering, and complexity placement match the target format.
- No credentials, sensitive connection details, or unexplained personal data are included.
- The case can be executed manually and produces evidence suitable for upgrade sign-off.

## Output Format

When asked to create or revise cases, return:

1. The target artifact or test-management location and case identifiers affected.
2. The test cases or artifact edits, preserving the target format and local fields.
3. Assumptions and environment-specific placeholders.
4. Validation findings and any remaining gaps.