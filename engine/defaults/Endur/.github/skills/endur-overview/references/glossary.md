# Endur and Oil Trading Glossary

Concise, paraphrased definitions of various key terms used in ETRM. Use these as orientation, not as a substitute for customer configuration, vendor documentation, legal advice, or market conventions for a specific contract. Endur-specific labels and functionality can vary by release and deployment.

## A

- **Actualization** - Updating a physical trade from planned values to observed quantities or dates, potentially triggering downstream recalculation.
- **AFRA** - A tanker-rate assessment and vessel-size classification convention.
- **Aframax** - A medium-size crude tanker class, commonly used on regional routes.
- **Alkylation** - Refinery process that combines light hydrocarbons to make a high-octane blending component.
- **API gravity** - Petroleum density scale that increases as a liquid becomes lighter; use the applicable measurement standard for calculations.
- **Arbitrage** - Seeking profit from price differences between related markets after costs such as freight and timing are considered.
- **ASC 815** - US accounting standard covering derivatives and hedge accounting.
- **Asian option** - Option whose payoff depends on an average price over a period rather than only the expiry price.

## B

- **Back Office** - Operations function commonly handling confirmations, settlement, invoicing, payment reconciliation, and accounting handoff.
- **Backwardation** - Forward prices are generally lower for later delivery than for nearer delivery.
- **Barrel (bbl)** - Oil-volume unit equal to 42 US gallons, approximately 159 litres.
- **Baseload** - A relatively steady, contracted portion of demand or supply, contrasted with incremental spot activity.
- **Basis risk** - Risk that a hedge price and the exposure price move differently.
- **Basis swap** - Swap exchanging exposure to one price reference for another, such as two crude benchmarks.
- **Batching** - Sending different products through shared pipeline infrastructure in successive batches.
- **Benchmark crude** - Widely referenced crude grade used to price other grades; see **marker crude**.
- **Bill of Lading (B/L)** - Shipping document recording cargo and loading details, with legal and commercial significance.
- **Blending** - Combining streams or grades to achieve a target product or crude specification.
- **BMM (Bulk Movements Module)** - Legacy Endur bulk-commodity scheduling module; coexistence or replacement by other tools is deployment-specific.
- **Book** - Endur grouping for transactions, commonly used for ownership, P&L attribution, and risk aggregation.
- **Brent** - Major international crude benchmark associated with North Sea grades.
- **Bunker fuel** - Fuel consumed by ships; the term can also refer to marine fuel as a traded product.

## C

- **Call option** - Right, but not obligation, to buy an underlying at a specified strike under the contract terms.
- **Cargo** - A shipment of commodity, often associated with a vessel or other transport movement.
- **Cash flow hedge** - Hedge-accounting relationship intended to reduce variability in specified future cash flows.
- **CDU (Crude Distillation Unit)** - Refinery unit that separates crude into fractions by boiling range.
- **CFD (Contract for Differences)** - Contract settling the price difference between two references or legs.
- **CFR / CIF** - Incoterms where the seller arranges freight; CIF also includes insurance. Risk transfer depends on the applicable Incoterm version and contract.
- **CFTC** - US Commodity Futures Trading Commission, which oversees US derivatives markets.
- **Chartering** - Hiring a vessel or contracting for its transport capacity.
- **Charter Party** - Contract setting vessel hire and voyage terms, potentially including freight, laytime, and demurrage.
- **Claim** - Commercial claim for a quantity, quality, timing, or other contractual variance.
- **Clearing** - Process in which a clearing house manages obligations and counterparty exposure for eligible trades.
- **cMotion** - Endur-associated physical scheduling and operations product; exact scope and relation to BMM depend on the deployment.
- **Co-loading** - Allocating portions of one shipment to multiple buyers or interests.
- **Confirmation** - Document or record used by counterparties to confirm agreed trade terms.
- **Container** - In some Endur physical models, a location or asset that can hold commodity, such as a tank or pipeline segment; confirm local object semantics.
- **Contango** - Forward prices are generally higher for later delivery than for nearer delivery.
- **Cracking** - Refining process that breaks heavier hydrocarbons into lighter products.
- **Crack spread** - Price relationship between refined products and the crude feedstock used to produce them.
- **Credit risk** - Risk that a counterparty will not meet its obligations.
- **Crude oil** - Unrefined petroleum mixture used as refinery feedstock and traded in physical and financial markets.
- **Curve** - Dated market-price or model series used for valuation and risk; curve construction is configuration-sensitive.

## D-E

- **Dated Brent** - Assessment used as a price reference for qualifying physical Brent cargoes; contract definitions determine applicability.
- **Deal** - Endur business-level trade grouping that may comprise related transactions; verify customer-specific usage.
- **Deal capture** - Recording an executed trade in the ETRM with the agreed commercial terms.
- **Deal Movement** - Endur-associated planned physical event linked to a deal; exact object behavior is release/configuration-dependent.
- **Deal ticket** - Trade record or capture document containing the deal's key commercial details.
- **Delta** - Approximate change in option value for a small change in the underlying price.
- **Delta hedging** - Adjusting positions in an underlying or related instrument to offset option delta exposure.
- **Demurrage** - Contractual charge that may accrue when a vessel exceeds allowed loading or discharge time.
- **Distillation** - Separating a mixture into fractions based on boiling characteristics.
- **Dollar-offset method** - Hedge-effectiveness comparison based on relative changes in hedged-item and hedge values.
- **Downstream** - Refining, distribution, and marketing parts of the hydrocarbon value chain.
- **DWT (Deadweight Tonnage)** - Vessel carrying-capacity measure including cargo and other carried weight.
- **Effectiveness testing** - Analysis used to assess whether a hedge relationship meets applicable accounting criteria.
- **EFP (Exchange for Physical)** - Exchange-reported transaction that exchanges a futures exposure for a related physical position.
- **EFS (Exchange for Swaps)** - Transaction structure used to exchange or relate swap and futures exposures.
- **Endur** - Openlink/ION ETRM platform used for commodity trading and related operations; capabilities depend on licensed modules and deployment.
- **ETRM** - Energy Trading and Risk Management system category covering trade capture, positions, valuation, risk, and related operations.
- **Event (Instrument Event)** - Scheduled cash flow or physical event attached to an instrument or transaction in some Endur models.
- **Expected Shortfall (ES)** - Average loss conditional on losses exceeding a specified VaR threshold, under a chosen model and horizon.

## F-G-H

- **Fair value hedge** - Hedge-accounting relationship focused on changes in the fair value of a recognized item or qualifying commitment.
- **FCC (Fluid Catalytic Cracker)** - Refinery unit that converts heavier feed into lighter products, including gasoline components.
- **Findur** - Related Openlink/ION product oriented toward financial markets; confirm product boundaries for the specific installation.
- **FOB (Free On Board)** - Incoterm allocating delivery and risk responsibilities around delivery aboard a vessel at the named port; contract/version details matter.
- **Formula pricing** - Pricing method based on a benchmark plus or minus a differential, often averaged over defined dates.
- **Forward contract** - Bilateral agreement to transact an asset at a future date under negotiated terms.
- **Forward curve** - Dated series of forward market prices or values.
- **Fractional distillation** - Separation of crude into fractions by boiling range in a column.
- **Front Office** - Trading function responsible for executing trades and managing commercial positions.
- **Futures contract** - Standardized, exchange-traded contract with clearing and margin processes.
- **Gamma** - Sensitivity of option delta to a change in the underlying price.
- **Gasoil** - Middle-distillate product and benchmark category used in some regional markets.
- **GL (General Ledger)** - Corporate accounting ledger; ETRM accounting outputs may feed it through an approved finance integration.
- **Greeks** - Option risk measures such as delta, gamma, vega, theta, and rho.
- **GRM (Gross Refining Margin)** - Refining revenue-versus-feedstock measure before some operating costs; precise formula varies.
- **Hedge** - Position or contract intended to reduce exposure to an identified risk.
- **Hedge accounting** - Accounting treatment that aligns recognized hedge effects with a qualifying hedged item under applicable standards.
- **Hydrocarbon** - Compound containing hydrogen and carbon; crude and refined products consist of hydrocarbon mixtures.
- **Hydrocracker** - Refinery unit that upgrades heavier fractions using hydrogen and catalyst.
- **Hydrotreating** - Refinery process that removes selected impurities from hydrocarbon streams.

## I-J-L

- **ICE** - Intercontinental Exchange, which operates energy and other derivatives markets.
- **IFRS 9** - International accounting standard that includes financial-instrument and hedge-accounting requirements.
- **Implied volatility** - Volatility input implied by an option's market price under a selected pricing model.
- **Incoterms** - Standard trade terms allocating specified delivery responsibilities, costs, and risks.
- **Independent E&P** - Oil and gas exploration-and-production company not integrated across the full value chain.
- **Initial margin** - Collateral required to support a cleared position under clearing rules.
- **Inspection** - Independent assessment of cargo quantity or quality, often documented in certificates.
- **Instrument** - Endur trade type with its own capture fields and processing behavior; actual types and validations are configured.
- **In-tank inventory** - Quantity recorded as held in a storage tank, updated according to the physical accounting model.
- **Integrated oil company (IOC)** - Company operating across multiple segments such as production, transport, refining, and sales.
- **In-the-money (ITM)** - Option condition where immediate exercise would have positive intrinsic value, subject to contract terms.
- **IPV (Independent Price Verification)** - Control comparing valuation inputs with independent market evidence.
- **Journal (JT)** - Endur-related accounting entry or journal object; exact posting lifecycle depends on configuration.
- **Laycan** - Contractual window for a vessel to present for loading; terms govern consequences if missed.
- **Laytime** - Contractually allowed time for loading or discharge before potential demurrage.
- **Letter of Credit (LC)** - Bank undertaking to pay when specified documentary conditions are met.
- **Long / Short** - Long generally benefits from a price rise; short generally benefits from a price fall, subject to position definition.

## M-N-O

- **Margin call** - Request for additional collateral when account equity or collateral falls below a required level.
- **Marker crude** - Transparent, actively referenced crude used to price other grades, such as Brent, WTI, or Dubai.
- **Mass balance** - Reconciliation that compares measured inputs, outputs, and inventory changes, allowing only defined tolerances.
- **Mark-to-Market (MTM)** - Valuing open positions using current market inputs under a selected valuation methodology.
- **Middle Office** - Risk and control function commonly responsible for valuation oversight, limits, exposure, and related reporting.
- **MOPS** - Mean of Platts Singapore, a regional price assessment used in some Asian product contracts.
- **Movement** - Physical transfer or event associated with commodity between locations or containers; Endur object details vary.
- **Naphtha** - Light refinery fraction used as petrochemical feedstock or in gasoline blending.
- **National Oil Company (NOC)** - State-owned oil and gas company.
- **Netback** - Value at a destination or source after applying defined product-value and transport or processing costs.
- **Netting** - Contractual offset of eligible obligations to calculate a net amount or exposure.
- **Nomination** - Formal notice proposing a quantity and timing for delivery, transport, loading, or discharge.
- **NOR (Notice of Readiness)** - Vessel notice that it is ready to load or discharge, with contractual effects defined by the charter.
- **Novation** - Substitution of a party to an existing contract, subject to agreement and legal process.
- **NYMEX** - New York Mercantile Exchange, part of CME Group.
- **OCI (Other Comprehensive Income)** - Financial-statement category that may hold certain hedge-accounting effects before later reclassification.
- **Openlink** - Original vendor name associated with Endur and Findur, now within ION Group.
- **OpenScript / OpenJVS** - Endur-associated Java extension framework names used across versions; check the target release and local API reference.
- **OpenAPI** - Endur-associated API product/surface described by the source glossary; verify availability, supported operations, and version locally.
- **Operator** - Role coordinating day-to-day physical schedule events and exceptions.
- **OPEC / OPEC+** - Producer organizations and related cooperation group influencing oil supply policy.
- **OTC (Over the Counter)** - Bilateral or privately negotiated market rather than a centrally listed exchange market.
- **Out-of-the-money (OTM)** - Option condition where immediate exercise has no positive intrinsic value, subject to contract terms.

## P-R

- **Panamax** - Vessel-size class historically associated with dimensions suited to the original Panama Canal locks.
- **Parcel** - Defined shipment quantity or allocation used in physical scheduling; a parcel can relate to one or multiple trades.
- **Party** - Endur reference-data concept for a legal entity or other organization involved in a trade; exact party types vary.
- **Persona** - User role or user archetype with associated responsibilities and workflows.
- **Platts** - S&P Global price-assessment brand; contract wording determines the exact assessment used.
- **Portfolio** - Endur grouping that may aggregate books for reporting or risk rollups; confirm local hierarchy.
- **Position** - Net exposure remaining after aggregating relevant trades by selected dimensions and dates.
- **Pre-deal analytics** - Analysis of potential position, valuation, risk, credit, or control impacts before trade execution.
- **Premium** - Upfront option price paid by the buyer to the seller.
- **PRA (Price Reporting Agency)** - Organization publishing market price assessments used in physical and derivative contracts.
- **Priced / unpriced position** - Portion of formula-priced exposure whose relevant price observations are fixed versus still pending.
- **Product Controller** - Middle-office role analyzing and explaining P&L and valuation changes.
- **Put option** - Right, but not obligation, to sell an underlying at a specified strike under the contract terms.
- **Refining margin** - Difference between defined product values and crude/feed costs; scope and formula vary.
- **Regression testing (hedge effectiveness)** - Statistical comparison of changes in hedge and hedged-item values.
- **Reserves** - Estimates of recoverable hydrocarbon quantities; classification definitions depend on the reporting framework.
- **REMIT** - EU framework for integrity and transparency in wholesale energy markets.
- **RiskWatch** - Endur-associated risk analytics branding; verify installed modules and capabilities by version.
- **Rolling** - Replacing an expiring futures exposure with a later-dated contract to maintain market exposure.

## S-T-U-V-W

- **Scheduler** - Role translating physical trades into movements, nominations, and operational plans.
- **SIRE** - OCIMF tanker-inspection programme used in vessel vetting by many industry participants.
- **SLR (Standing Hedge Relationship)** - Endur-associated persistent relationship between physical exposure and hedge positions; verify its configured use.
- **SOF (Statement of Facts)** - Port-call event timeline used to support laytime and demurrage calculations.
- **Sour crude** - Crude with relatively higher sulphur content under a stated threshold or convention.
- **Spot market** - Market for near-term purchase or delivery rather than a longer-term supply arrangement.
- **Stem** - Allocated portion of a shared cargo or shipment.
- **Strategy** - Endur-associated trade attribute or grouping used for analysis; exact behavior is customer-specific.
- **Strike price** - Contract price at which an option may be exercised.
- **Suezmax** - Tanker-size category associated with Suez Canal transit constraints; actual limits depend on vessel and route.
- **Sulphur (sweet / sour)** - Crude-quality characteristic; thresholds and commercial specifications are contract-dependent.
- **Swap** - Contract exchanging fixed and floating cash flows or one floating price reference for another.
- **Term contract** - Longer-duration supply or offtake agreement, often priced by formula.
- **Theta** - Approximate sensitivity of option value to time passing, under a selected pricing model.
- **Ticket** - Record of a physical event or measured delivery, such as a load, discharge, or meter reading.
- **Time Charter Equivalent (TCE)** - Voyage-economics measure expressing vessel earnings on a comparable daily basis after specified costs.
- **Trader** - Front-office role executing trades and managing commercial positions.
- **TRAN** - Endur-associated name for a core transaction table in some schemas; validate table names and access through the local schema skill.
- **Transmix** - Mixed product at the boundary between sequential pipeline batches, typically separated for handling or reprocessing.
- **ULCC** - Ultra-large crude-carrier vessel class.
- **Upstream** - Exploration and production segments of the oil and gas value chain.
- **User Table (UST)** - Endur customization mechanism for customer-defined data; inspect local schema and application logic before relying on a specific table.
- **Value-at-Risk (VaR)** - Model-based loss threshold for a defined portfolio, horizon, and confidence level; it does not describe losses beyond that threshold.
- **Variation margin** - Collateral or cash exchanged to reflect mark-to-market changes on cleared positions.
- **Vega** - Approximate option-value sensitivity to a change in implied volatility.
- **Vetting** - Review of a vessel's suitability against terminal, charter, or counterparty requirements.
- **Vessel / voyage** - Vessel is the ship; voyage is a particular journey with route, cargo, and port events.
- **VGO (Vacuum Gasoil)** - Heavy refinery stream produced by vacuum distillation and used as further-processing feedstock.
- **VLCC** - Very large crude-carrier vessel class.
- **Worldscale** - Freight-rate reference system used for tanker route quotations.
- **WTI (West Texas Intermediate)** - Major US crude benchmark associated with delivery at Cushing, Oklahoma.

## Source

- [Glossary - Oil Trading & Risk Management](https://goyalvinod.github.io/oil-trading-training/glossary.html)