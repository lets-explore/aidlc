---
name: endur-overview
description: 'Explain Openlink Endur (ENDUR) concepts, architecture, modules, deal lifecycle, OpenScript, integrations, operational considerations, and oil-trading terminology. Use for Endur onboarding, platform overviews, glossary definitions, trade-flow explanations, and ETRM discussions.'
argument-hint: 'Name the Endur topic, term, workflow, or audience; include deployment or customer context when available.'
---

# Openlink Endur Overview

Use this skill to give clear, deployment-aware explanations of Openlink Endur as an energy and commodities trading and risk management platform. Adapt depth and terminology to the user's question; do not turn a narrow question into a full product tour.

## Source and Confidence

Treat it as a high-level learning source, not vendor documentation or proof of a particular customer's configuration.

- Separate general Endur concepts from facts verified in the user's deployment, code, configuration, schema, and operating procedures.
- Endur implementations are highly configurable. Do not assume a module, screen, field, workflow, integration, service name, or lifecycle transition exists or behaves identically at every customer.
- Qualify version-sensitive or deployment-sensitive statements and ask for the Endur version or customer context when it changes the answer.
- Do not invent table names, API operations, security rights, calculations, batch schedules, or expected business outcomes. For implementation details, inspect local sources or use a specialized Endur skill if one is present.

## Platform Mental Model

Endur is an enterprise ETRM used to represent commodity trades and the operational, financial, and risk processes around them. Its value is especially apparent when a business must manage physical commodity activity alongside paper trades and aggregate positions and risk across products. A deployment may cover commodities such as crude and refined products, gas, LNG, power, coal, metals, or agriculture; the enabled products depend on the customer.

A useful conceptual architecture has three layers:

1. **Client surfaces:** Endur Desktop and, where deployed, web clients, mobile tools, Excel add-ins, and consuming applications.
2. **Application and service layer:** deal capture and validation, position and pricing services, risk and credit checks, physical operations, settlement, accounting, reports, scripts, and batch workflows.
3. **Shared persistence and integration:** a relational database is commonly used as the system of record, with external connections through approved APIs, messages, file exchanges, and reporting/data-warehouse feeds.

This is a teaching model, not a guaranteed topology. Confirm actual clients, services, database platform, interfaces, and ownership boundaries from the target environment. Avoid recommending direct writes to core Endur tables; use supported application logic and approved integration paths to preserve validation, auditability, and referential integrity.

## Core Data Concepts

- **Instrument:** defines the type of tradable product and its fields and behavior, such as a physical cargo, swap, future, or option.
- **Transaction:** a booked buy or sell instance, with attributes such as counterparty, quantity, price, dates, and book. One commercial deal may result in multiple transactions.
- **Deal:** a business-level trade grouping that can relate transactions, for example a physical trade and its hedge. Confirm how a specific deployment uses this term.
- **Portfolio or book:** a logical grouping used for ownership, attribution, and position or risk aggregation.
- **Movement:** a physical event associated with a trade, such as loading, discharge, pipeline nomination, or tank transfer.
- **Instrument event:** a scheduled cash flow or physical event that can drive downstream processes such as invoicing and settlement.
- **Curve:** a dated market-data series, such as a spot or forward price curve; pricing, mark-to-market, and risk calculations may depend on curves and their construction rules.

Use these concepts to explain relationships, not as substitutes for the customer's data dictionary. Endur schemas are extensive and vary across releases and customizations; verify exact tables and columns through approved schema references.

## Functional Areas

Describe only the modules relevant to the request. Common functional areas include:

- **Trade capture:** enter, validate, amend, and cancel configured instrument types.
- **Position management:** aggregate open positions by dimensions such as commodity, period, book, or region.
- **Physical operations and scheduling:** manage nominations, movements, inventories, actualization, laycans, and related logistics where configured.
- **Pricing and mark-to-market:** maintain or consume curves, value trades, and attribute P&L and sensitivities.
- **Risk:** analyze exposure, limits, sensitivities, value-at-risk, and stress scenarios, subject to the customer's configured methodology.
- **Credit:** check counterparty exposure and limits and manage related agreements or collateral.
- **Settlement and invoicing:** support confirmations, invoices, cash processes, and reconciliation.
- **Accounting:** produce accounting events or journals and feed downstream finance systems.
- **Reporting:** provide native reports and approved data access or feeds to analytics platforms.

Do not imply that every module is licensed, enabled, or used in every installation. Product names and service boundaries can also differ by version and customer configuration.

## Trade Lifecycle

Use this as a high-level map; a specific trade may skip, combine, or reorder steps, and customer workflows may add approvals or custom processing:

1. Capture a deal using a configured instrument or template.
2. Validate and save it, applying business rules and relevant credit checks.
3. Generate or approve confirmations and other required documents.
4. Update positions and refresh valuation as applicable.
5. Recalculate risk measures and evaluate limits.
6. For physical trades, create and manage schedules or movements.
7. Record actual quantities and dates when operational events occur.
8. Fix or calculate pricing using configured market data and curve rules.
9. Generate invoices and route them through the required workflow.
10. Track payments and reconcile cash activity.
11. Create accounting outputs and transmit them to downstream finance systems.
12. Close or archive the trade according to the deployment's controls.

When explaining a lifecycle, name the relevant state changes, records, outputs, and responsible roles only when the source material supports them. Audit history is important: identify what should be auditable, but verify the actual fields and retention behavior locally.

## Customization and Integration

OpenScript, historically also called OpenJVS in some contexts, is described by the source chapter as Endur's Java-based extension framework. Customer code may implement validations, calculations, workflow behavior, reports, batch jobs, or integrations at supported extension points. Confirm the framework and APIs supported by the target release before giving coding instructions.

Common integration patterns include APIs (such as REST or SOAP where available), messaging, scheduled file exchanges, Excel tooling, and approved database reads for analytics. Prefer supported interfaces and read-only reporting access. Do not suggest bypassing Endur business logic by directly changing core records.

Custom code and configuration are part of the effective product. During upgrades, inventory and regression-test customer extensions, workflow changes, instrument definitions, interfaces, and reports; do not assume behavior from an uncustomized installation. For OpenJVS/OpenScript API questions, use the local [Endur OpenJVS API skill](../endur-openjvs-api/SKILL.md) when present. For exact database objects, use the local [Endur database schema skill](../endur-database-schema/SKILL.md) when present.

## Operational Considerations

- **Reference and test data:** realistic counterparties, books, instruments, curves, locations, vessels, and other domain data can be prerequisites for meaningful testing. Identify required fixtures and their owners.
- **Batch windows:** end-of-day valuation, risk, settlement, and reporting may have hard completion windows. Treat added processing time as an operational risk and compare against the agreed service window rather than assuming a universal schedule.
- **Market data and valuation:** price sources, calendars, holidays, interpolation, adjustments, and rounding can affect results. Define the baseline and comparison tolerance before asserting that valuations should match.
- **Regulatory and audit needs:** missing data or incomplete history can affect downstream reporting and controls. Identify the applicable obligation and approved evidence; do not infer legal requirements from this overview alone.
- **Scale and availability:** production deployments may have multiple environments, application services, integrations, and large databases. Confirm the actual topology, concurrency, recovery, and support model rather than using illustrative industry figures as deployment facts.

## Response Workflow

1. Identify what the user needs: a beginner overview, a glossary definition, an architecture explanation, a module or data-concept description, a trade-flow walkthrough, or implementation-specific guidance.
2. State the general Endur model briefly, then focus on the requested area and explain how it connects to adjacent trade, operations, risk, settlement, or accounting flows.
3. Separate source-backed general concepts from deployment-specific facts. Inspect available local documentation, configuration, code, or specialized skills before asserting implementation details.
4. Call out assumptions, version dependencies, customer-specific customizations, and any information needed to make the explanation precise.
5. Prefer a compact flow, table, or example when it clarifies relationships. Do not reproduce the source chapter verbatim or present its training examples as customer facts.

## Glossary Support

For term definitions, consult the [Endur and oil-trading glossary](./references/glossary.md). Explain a term in the context of the user's question and connect it to the relevant trade, position, physical operation, risk, or accounting flow. Treat market, accounting, regulatory, and shipping definitions as concise orientation; verify consequential or jurisdiction-specific details with an authoritative source. Endur labels and behavior can vary by release and customer configuration.
