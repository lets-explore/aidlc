---
name: endur-test-case
description: 'Create, review, normalize, and maintain manual ENDUR test cases in any format, including documents, Markdown, test-management systems, and structured data. Use for Deal Entry, Trading Desktop, Back Office, Mid Office, Credit, Environmental Credit, APM, EOD, EOD Reports, Interface, Screen Testing, Smoke Testing, User Tables, and Adhoc Tasks.'
argument-hint: 'Describe the ENDUR domain, test case or test collection to create or review, output format, and target environment comparison.'
---

# ENDUR Test Cases

## Purpose

Produce executable, auditable manual regression cases for Openlink/ENDUR testing across releases. Preserve the existing structure and conventions of the target format when editing an existing artifact, and use the canonical field meanings below when creating or normalizing cases.

## Source References and Progressive Index

Use the files in `references/` as the source of truth for source case IDs, scenario names, steps, and domain-specific inputs. Before creating, revising, or selecting cases, follow this lookup order:

1. If the request names a case ID, workbook, worksheet, or artifact, inspect that exact source first.
2. For a named business domain, use the matching domain file in the index below. For subdomains, prefer the most specific file (for example, Accounting over the broad Back Office set, or a named EOD Reports output type over a general report set).
3. For a cross-domain request or when the exact source is unclear, search `All Test Cases Details - All Test Cases Details.csv`, then inspect the matching domain file for full case structure and steps.
4. For logical-day or end-to-end workflow scenarios, inspect the relevant worksheet in `Logical days E2E Scenarios_GLOBAL.xlsx`. Its CSV exports are convenient copies only; use the workbook when a worksheet is not represented by a CSV or when the two differ.
5. If the mapped source does not contain the requested case or sources conflict, report the gap and ask for clarification when it affects case content. Do not infer missing IDs, steps, values, or expected results from a filename or title alone.

| Request scope | Reference file(s) | Selection guidance |
| --- | --- | --- |
| Broad suite search, cross-domain IDs, or imported execution history | `references/All Test Cases Details - All Test Cases Details.csv` | Use as the broad index; confirm case steps and domain fields in the specialized source when available. |
| Deal Entry | `references/Deal Entry Test Cases.csv`; `references/Deal Entry Test Scenarios.csv` | Use the Test Cases file for steps and expected results. The one-column Test Scenarios file is an ID/name lookup only, not an executable case source. |
| APM | `references/APM Test Cases - APM.csv`; `references/APM Test Cases - APM_DT.csv` | Use APM for core APM cases; use APM_DT for APM Desktop drilldown/index cases. |
| Back Office | `references/Back Office Test Cases - Accounting.csv`; `references/Back Office Test Cases - Confirmation.csv`; `references/Back Office Test Cases - Invoicing.csv` | Select the matching accounting, confirmation, or invoicing file. |
| Credit and Environmental Credit | `references/Credit Test Cases.csv`; `references/Environmental Credit Test Cases.csv` | Use the corresponding domain file; include downstream table/report references only when the case calls for them. |
| EOD and Adhoc Tasks | `references/EOD Test Cases.csv`; `references/Adhoc Task Test Cases - ADHOC.csv` | Choose EOD workflow versus standalone/on-demand task scenarios. |
| EOD Reports | `references/EOD Reports Test Cases - Excel.csv`; `references/EOD Reports Test Cases - PDF.csv`; `references/EOD Reports Test Cases - DW.csv`; `references/EOD Reports Test Cases - RISKPAK.csv`; `references/EOD Reports Test Cases - Generated - Excel.csv`; `references/EOD Reports Test Cases - Generated - PDF.csv`; `references/EOD Reports Test Cases - Generated - DW.csv`; `references/EOD Reports Test Cases - Generated - RISKPAK.csv` | Match the requested output family. Prefer the `Generated` file only when the request targets that generated/normalized set; do not merge versions without checking IDs and content. |
| Interfaces | `references/Interface Test Cases - Ice interface.csv`; `references/Interface Test Cases - Egistrix interface.csv`; `references/Interface Test Cases - Accounting AR-AP-GL.csv` | Select ICE, Egistix reconciliation, or accounting interface coverage. |
| Mid Office | `references/Mid Office Test Cases - Schedulling.csv`; `references/Mid Office Test Cases - CD_RD.csv` | Use Scheduling for nominations/quantity management; use CD_RD for Commodity Delivery and Rate Definitions. Preserve the source filename spelling `Schedulling`. |
| Screen Testing | `references/Screen Testing Test Cases - Admin Manager.csv`; `references/Screen Testing Test Cases - Market Manager.csv`; `references/Screen Testing Test Cases - Operation Manager.csv`; `references/Screen Testing Test Cases - Reference Manager.csv`; `references/Screen Testing Test Cases - Service Manager.csv` | Choose the file for the named manager. |
| Smoke Testing | `references/Smoke Testing Test Cases.csv` | Use for core navigation and health checks. |
| Trading Desktop | `references/Trading Desktop Test Cases - Trading Desktop.csv`; `references/Trading Desktop Test Cases - General Desktop.csv` | Select Trading Desktop versus General Desktop scenarios. |
| User Tables | `references/User Table Test Cases.csv` | Use for table/view queries, exports, and persistence checks. |
| Logical-day / E2E workflows | `references/Logical days E2E Scenarios_GLOBAL.xlsx` | Inspect the relevant worksheet: `E2E GLOBAL`, `E2E`, `End of Logical day Process`, `Func. Area Req_Questions`, `Reference Data`, `Sheet1`, or `Sheet2`. CSV copies are present for `E2E GLOBAL`, `End of Logical day Process`, and `Sheet2`; use the XLSX for the other worksheets and as the canonical source. |

Read only the relevant rows or worksheet sections. Preserve source IDs, duplicate IDs, numbering gaps, masking, and source wording where required. Treat file names and one-column helper indexes as navigation aids, not as evidence for case steps or expected results.

## Template-First Generation

- When the user specifies a template file or template format, inspect and use that exact template as the only output structure. Do not substitute another template, create a parallel format, or fall back to a generic table.
- For the ADO workbook template, use `templates/ado_test_case_template.xlsx` only when the user requests it or explicitly names it as the target. If another template is specified, use that one instead.
- Make a working copy of the selected template; never overwrite the template source. Preserve its sheets, columns, formulas, formatting, validations, and existing conventions, and populate only the intended case areas.
- If the specified template is missing, ambiguous, or cannot represent the requested content, stop and report the issue rather than silently substituting a different template.
- If no template is specified, preserve the format of the named existing artifact. For a new artifact with no format requirement, return Markdown using the Canonical Case Model below; do not select a template unless the user asks for one.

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

## Assertion-Level Quality Bar

Treat every case as a set of testable claims about system state, not as a list of actions with reassuring prose. For every selected scenario, include:

Use `{{PRE_UPGRADE_VERSION}}` and `{{POST_UPGRADE_VERSION}}` only when the requested test case covers an ENDUR migration or upgrade. For every other test type, omit these placeholders and do not describe environments as pre-upgrade or post-upgrade. Do not hardcode a specific ENDUR release into reusable migration/upgrade steps; preserve business dates, instrument identifiers, and other test inputs that are not release labels.

- **Precondition assertions:** identify the user/role, service state, fixture or source record, date, and permissions; state how readiness is confirmed.
- **Step assertions:** for each meaningful action, identify the object being checked, the observed property, the expected value or condition, and where the tester observes it (screen, query/table, status/history, log, or output file).
- **Final-state assertions:** state what must exist, change, remain unchanged, or be absent after the flow; include persistence and relevant downstream effects.
- **Migration/upgrade assertions (only when in scope):** name the exact pre-/post-upgrade fields, records, totals, statuses, or file contents to compare, the comparison method, and allowed differences. Do not use “results should match” without naming the result set and comparison rule. For other scenarios, do not introduce pre-/post-upgrade labels or comparisons; use the requested environment names if a cross-environment comparison is explicitly required.
- **Evidence:** specify the identifiers, screenshots, query results, status/history, log entry, or artifact path to retain so another tester can independently verify the result.

Write each assertion in the form “observed object/property `operator` expected value/condition.” Prefer exact counts, identifiers, statuses, field values, date ranges, and reconciliation totals. For calculations, give the expected value source, units, precision, rounding rule, and tolerance. For lists/files, give the expected key fields, row/record count or content rule, and handling of ordering or generated timestamps. If source data does not define an expected value, name a controlled fixture or approved baseline; do not invent one. Mark the case blocked or needing business confirmation when no defensible oracle exists.

The following are not sufficient assertions by themselves: “works successfully,” “opens without errors,” “data is displayed,” “should match,” or “process completes.” Replace them with a visible system state and a verification method. A successful launch or task status is only an intermediate assertion when the scenario also changes data or produces downstream output.

### Domain Assertion Oracles

- **Deal Entry / Trading Desktop:** assert the query returns the intended template/source deal; a new deal starts with the expected cleared identifiers and pending state; processing creates exactly one intended record with a generated deal/transaction number; instrument, counterparty, book, dates, units, quantities, prices, and status equal the entered values. For amendment, assert the targeted fields change and the amendment is visible in history; for cancellation, assert the cancelled status and expected removal from active views/positions. Where valuation is in scope, assert the specified valuation output and inputs, not only that the deal saves.
- **APM:** assert required services are online/ready; expected pages are present; selected deal/period filters resolve to the intended records; drilldown rows and quantities reconcile to the source deal/position; exposure, MtM, change, and P&L values match the approved baseline within stated precision.
- **Back Office / confirmations / invoicing:** assert the accounting role and processing date/group are correct; the expected posting/document/invoice records are produced with the correct state and amounts; confirmation state transitions (such as `Generated` to `Send`) are recorded; output file exists at the approved location and contains the expected deal/document identifiers. Reconcile totals and counts to the selected source population.
- **EOD / EOD Reports / Adhoc Tasks:** assert each required workflow/task and subtask reaches its expected terminal status; processing date and input parameters are correct; each named report is generated, non-empty, and contains the expected date/rows/totals. Compare pre-/post-upgrade artifacts only for migration/upgrade scenarios; otherwise compare environments only when requested and identify them by name. For SQL/DW comparison, define join keys and discrepancy columns, then classify every difference as expected or a defect.
- **Credit / Environmental Credit:** assert the exact agreement/trade identifier, authorization/status, limits/collateral/fee values, and audit/history event. For dependent user-table or downstream behavior, query by the agreement/deal key and assert the expected rows/values are created, updated, or removed. Negative DOA/security cases must assert the operation is rejected and no unauthorized state change is persisted.
- **Mid Office / Commodity Delivery / rate definitions:** assert nomination or pipeline identifiers, contract/commodity/location, dates, pathing, requested and persisted quantities, units, rate/charge values, and status. Compare requested quantity to nominated/delivered quantity and verify the resulting schedule or downstream record. For create/modify/delete, re-query after save and assert exact persisted or absent state.
- **Interfaces:** assert server/node/engine/gateway readiness at each dependency, job/method completion, input and output filenames, record counts and key fields, and reconciliation totals. A zero exit/success status does not pass when the output is missing, empty, duplicated, or unreconciled.
- **Screen Testing / Smoke Testing:** assert the named desktop/tab/view is available to the target role and that its expected controls or representative data are present. For create/edit/delete checks, assert the changed row after save, re-query/reload, and assert the deleted row is absent after persistence. For load-only checks, capture the screen identity and a stable data/count marker; compare the same marker across environments.
- **User Tables:** assert the exact table/view name, query filters, key columns, expected row count or keyed values, and export contents where applicable. Verify state-changing table cases through a fresh query after the action; do not infer persistence from a displayed grid alone.

### Assertion Example

Weak: “Process the deal. Deal should be successful.”

Assertion-level: “After processing the selected `CASH` template, exactly one new deal is returned by the same query; its deal and transaction numbers are non-zero, status is `Validated`, and instrument type, counterparty, book, value date, currency, and amount equal the submitted inputs. Record both generated identifiers. For a migration/upgrade scenario, re-query in `{{PRE_UPGRADE_VERSION}}` and `{{POST_UPGRADE_VERSION}}` and compare those fields, excluding generated identifiers only when the approved comparison rule permits it. For other scenarios, verify the saved record in the requested environment without upgrade labels.”

## Procedure

1. Identify the target artifact or test-management location, format, domain, and requested operation. Use the Source References and Progressive Index to inspect the exact source case or closest applicable reference before editing; inspect nearby cases or the target schema so identifiers, metadata, formatting, and repeated-case conventions are known.
2. Define the business objective and test boundary. State the ENDUR desktop, tab, service, query, instrument, table, report, interface, or batch flow being verified.
3. Record prerequisites before actions. Include user role/security rights, required services or server nodes, reference data, deal numbers, dates, paths, and environment setup. Keep secrets and real credentials out of the case.
4. Write ordered, executable steps. Each step should contain one coherent action, identify the UI path or command, and include concrete values or placeholders such as `*****` where the source data is environment-specific.
5. Pair every meaningful action with an assertion-level expected result: object/property, expected value or condition, observation method, and evidence. Add a final-state assertion for persistence, downstream effects, or expected absence.
6. Add migration/upgrade comparison coverage only when the requested scenario is a migration or upgrade. Execute the same flow in `{{PRE_UPGRADE_VERSION}}` and `{{POST_UPGRADE_VERSION}}` and compare the relevant output, status, record, report, or file; state exactly what must match and identify permitted differences. For other scenarios, do not introduce upgrade terminology; compare separately named environments only when requested.
7. Apply the local representation convention and Template-First Generation rules. Keep case-level metadata distinct from step-level data, represent repeated metadata according to the target format, keep steps in numeric order, and retain the selected template's or existing artifact's style, schema, links, and formulas.
8. Review the case for execution readiness: a tester can identify the login role, starting state, inputs, action, assertion oracle, observation method, evidence to capture, final state, and cleanup or rollback without guessing.
9. Validate the change. Check for missing expected results, duplicate or skipped identifiers, broken references, inconsistent status/type values, accidental credentials, unclear placeholders, and structural or formatting changes outside the requested scope.

## Domain Guidance

- **Deal Entry / Trading Desktop:** include instrument or deal type, query filters, deal or transaction state, rights, save/process actions, and resulting deal or transaction numbers.
- **Back Office / EOD / EOD Reports:** include processing date, accounting or reporting view, batch/task state, generated reports, output paths, and report comparison criteria.
- **Credit / Environmental Credit:** include agreement or collateral type, authorization/status transitions, required rights, affected user tables, and downstream records.
- **Interfaces:** identify server nodes, schedulers, engines, methods, input/output files, run date, and exact reconciliation criteria.
- **Screen / Smoke Testing:** keep navigation checks short and explicit; verify that the target desktop, tab, view, or index opens. Compare results across environments only when requested; use pre-/post-upgrade terminology only for migration/upgrade scenarios.
- **User Tables / Adhoc Tasks:** identify the table or task, query/filter values, output or export action, and the evidence proving the result.

## Domain Reference Catalog

Use this catalog to select or assess coverage. The names are representative case references from the ENDUR regression collection; adapt identifiers and exact values to the target release, environment, and format.

- **APM and service validation:** cover APM prerequisites, login and role access, Service Manager availability, APM export/mark-to-market services, server or scheduler status, and successful completion of the APM process.
- **Back Office and accounting:** cover accounting desktop access, AR/AP/GL processing, process-group execution, account-processing dates, G/L postings, settlement or accounting status, and generated accounting evidence.
- **Confirmations and invoicing:** cover Document Center launch, confirmation views such as `DOC_Confirms_Fin_eConfirms`, invoice views, grouping criteria, document processing status transitions, and output/report generation.
- **EOD and EOD Reports:** cover EOD prerequisites, system or processing date, batch/task execution, report creation, report paths, and report naming. Compare summary, detail, exception, and reconciliation outputs across pre-/post-upgrade environments only for migration/upgrade scenarios.
- **Adhoc Tasks:** cover task creation or selection, input-request values, task submission, cancellation or restart behavior, completion status, error handling, and evidence of the resulting task output.
- **Mid Office and scheduling:** cover scheduling access, nomination rights, purchase/sale contract prerequisites, quantity management, bookout or modification flows, scheduling status, and downstream nomination results.
- **Commodity Delivery:** cover Commodity Delivery screen access, pipeline creation, required commodity/business/legal-unit values, save and generated identifiers, pipeline modification, and validation of persisted values.
- **Credit:** cover Credit Center and Reference Manager access, collateral or CSA agreement query, authorization/status transitions such as termination, collateral calculations, credit limits, and related user-table or downstream-record effects.
- **Environmental Credit:** cover REC or environmental-credit physical trade entry, template lookup, deal creation, deal number and status, validation, amendment, cancellation, and resulting environmental-credit records.
- **Deal Entry:** cover representative instrument families including cash, treasury, commodity exchange, physical, storage, swap, power generation, power fee, NGL, emissions or environmental credit, loan, FX, and interest-rate products. For each selected family test new entry, validation, amendment, cancellation, and valuation or settlement where applicable.
- **Trading Desktop:** cover Trading Manager, regional or commodity trader desktops, Power Trader, environmental-credit and RECS desktops, query manager, deal population, task execution, and role-specific access rights.
- **Interfaces:** cover ICE gateway configuration, Service Manager nodes, Grid Scheduler, Connex or XML engines, interface method configuration, input/output processing, Egistix or reconciliation reports, file access, and comparison of interface results.
- **Screen Testing:** cover load and navigation checks for Admin Manager, Market Manager, Operation Manager, Service Manager, Reference Manager, General Desktop, and relevant tabs, views, and create/edit/delete actions. Add cross-environment comparison when requested, and use pre-/post-upgrade terminology only for migration/upgrade scenarios.
- **Smoke Testing:** cover core navigation and health checks for Market Explorer, Reference Explorer, Invoicing/Document Center, report export or Report Builder, latest EOD date, deal counts, system date, and operation services.
- **User Tables:** cover representative tables such as client dashboard, users-to-groups history, ICE deals, credit views, power payment calendar, collateral audit, GL accounts, document output logs, deal extracts, EOD freeze, credit limits, and audit-object tracking. Verify query results, row counts or values, and permitted export evidence.

## Embedded Scenario Catalog

This embedded catalog is a navigation aid and secondary fallback, not a replacement for the source files in `references/`. Before creating or revising a catalog case, inspect the mapped CSV or XLSX and use it as authoritative for exact IDs, steps, fields, and expected results. The embedded entries are condensed and may not reflect later source changes. Preserve source IDs, masking, duplicate identifiers, and numbering gaps; blank titles mean the source case had no separate title. The Deal Entry one-column helper index is only an ID/name lookup; use `Deal Entry Test Cases.csv` for executable steps.

Every catalog entry is covered by the embedded step recipes and suite crosswalk below. Instantiate the mapped recipe with that entry's instrument, report, agreement, table, screen, task, and data values. The recipes give ordered actions and expected results; add source-specific fields as explicit steps. Do not leave a catalog entry title-only.

