# Graph Report - .  (2026-07-21)

## Corpus Check
- 70 files · ~88,981 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 210 nodes · 144 edges · 73 communities (16 shown, 57 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- TypeScript DOM Type Refs
- Engine Package Config
- Engine TypeScript Config
- Engine Build Scripts
- Engine Runtime Dependencies
- UI Dev Dependencies
- Specify Extension System
- UI React Dependencies
- UI Build Config
- UI Package Scripts
- Project Constitution
- AI Agent SDK Clients
- ADO Bash Automation
- Platform Entry Points
- Engine Controllers Configure Controller 
- Engine Controllers Init Controller Initc
- Engine Controllers Job Controller Jobcon
- Engine Controllers Monitor Controller Mo
- Engine Controllers Repo Controller Repoc
- Engine Controllers Security Controller S
- Engine Controllers Settings Controller S
- Engine Controllers Spadd Controller Spad
- Engine Middleware Security Auth Middlewa
- Engine Middleware Security Auth Middlewa
- Engine Sddclients Speckithelperservice E
- Engine Sddclients Speckithelperservice S
- Engine Sddclients Speckithelperservice S
- Engine Sddclients Speckithelperservice S
- Engine Sddclients Speckithelperservice S
- Engine Sddclients Speckithelperservice S
- Engine Sddclients Speckithelperservice S
- Engine Sddclients Speckithelperservice S
- Engine Sddclients Speckithelperservice S
- Engine Sdkclients Iagentharnessservice A
- Engine Services Command Runner Service C
- Engine Services Platform Store Service P
- Engine Services Repo Platform Service Re
- Engine Services Spadd Service Spaddservi
- Engine Services Workspace Service Worksp
- Engine Types Jobrecord
- Engine Types Jobstatus
- Engine Types Jobtype
- Engine Types Reporecord
- Engine Types Repostatus
- Engine Types Spaddstep
- Graphify Out Memory Query 20260721 22180
- Graphify Out Memory Query 20260721 22180
- Graphify Out Memory Query 20260721 22180
- Graphify Out Memory Query 20260721 22180
- Graphify Out Memory Query 20260721 22180
- Graphify Out Memory Query 20260721 22180
- Graphify Out Memory Query 20260721 22180
- Ui Spadd Logo Agentic Sdlc Suite
- Ui Spadd Logo Candlestick Chart Motif
- Ui Spadd Logo Circuit Trace Motif
- Ui Spadd Logo Ctrm Platform
- Ui Spadd Logo Lightning Bolt Motif
- Ui Spadd Logo Logo
- Ui Spadd Logo Mini Blue Green Gradient
- Ui Spadd Logo Mini Candlestick Chart
- Ui Spadd Logo Mini Circuit Traces
- Ui Spadd Logo Mini Lightning Bolt
- Ui Spadd Logo Mini Logo
- Ui Spadd Logo Mini S Hexagon
- Ui Spadd Logo Spadd Ai Brand
- Ui Src Services Toast Service Usetoastse
- Ui Src Views Configuremenuview Configure
- Ui Src Views Constitutionmenuview Consti
- Ui Src Views Menucontrolbar Homemenu
- Ui Src Views Settingsmenuview Settingsme
- Ui Src Views Usagemenuview Usagemenuview

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 15 edges
2. `scripts` - 12 edges
3. `compilerOptions` - 12 edges
4. `scripts` - 8 edges
5. `compilerOptions` - 6 edges
6. `lib` - 4 edges
7. `Azure DevOps Extension Installation & Hook Config` - 4 edges
8. `ADO Sync Command (speckit.adosync)` - 4 edges
9. `Project Constitution: Software Development` - 4 edges
10. `create-ado-workitems.sh script` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Spadd Docker Service (spadd-etrm)` --references--> `ETRM Project`  [INFERRED]
  docker-compose.yml → README.md
- `Spadd Development Engine UI (React SPA)` --references--> `ETRM Project`  [INFERRED]
  ui/index.html → README.md
- `Community Extension Catalog` --references--> `Azure DevOps Extension Installation & Hook Config`  [INFERRED]
  engine/.specify/extension-catalogs.yml → engine/.specify/extensions.yml
- `Agent Context Configuration` --conceptually_related_to--> `Azure DevOps Extension Installation & Hook Config`  [INFERRED]
  engine/.specify/extensions/agent-context/agent-context-config.yml → engine/.specify/extensions.yml
- `Azure DevOps Extension Definition YAML` --references--> `Azure DevOps Integration Extension`  [INFERRED]
  engine/.specify/extensions/azure-devops/extension.yml → engine/.specify/extensions/azure-devops/README.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **ETRM Platform Top-Level Components** — readme_etrm, docker_compose_spadd_service, ui_index_spadd_dev_engine_ui [INFERRED 0.85]
- **Azure DevOps Extension Package** — engine__specify_extensions_azure_devops_extension_definition, engine__specify_extensions_azure_devops_commands_adosync_command, engine__specify_extensions_azure_devops_readme_integration, engine__specify_extensions_azure_devops_changelog_v1_0_0 [EXTRACTED 1.00]
- **Project Constitution Architectural Principles** — engine_defaults_constitution_project_constitution, engine_defaults_constitution_separation_of_concerns, engine_defaults_constitution_cli_first_approach, engine_defaults_constitution_typescript_constraint, engine_defaults_constitution_azure_hosting_requirement [EXTRACTED 1.00]

## Communities (73 total, 57 thin omitted)

### Community 0 - "TypeScript DOM Type Refs"
Cohesion: 0.09
Nodes (21): DOM, DOM.Iterable, ES2020, src, compilerOptions, allowImportingTsExtensions, isolatedModules, jsx (+13 more)

### Community 1 - "Engine Package Config"
Cohesion: 0.11
Nodes (18): author, description, devDependencies, ts-node-dev, @types/express, @types/node, typescript, typescript (+10 more)

### Community 2 - "Engine TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, module, moduleResolution, outDir, resolveJsonModule, rootDir (+10 more)

### Community 3 - "Engine Build Scripts"
Cohesion: 0.17
Nodes (12): scripts, build, compose:down, compose:logs, compose:up, dev, docker:build, docker:build-dev (+4 more)

### Community 4 - "Engine Runtime Dependencies"
Cohesion: 0.18
Nodes (11): codex-sdk, dotenv, download-git-repo, dependencies, codex-sdk, dotenv, download-git-repo, express (+3 more)

### Community 5 - "UI Dev Dependencies"
Cohesion: 0.18
Nodes (11): @types/react, @types/react-dom, devDependencies, @types/react, @types/react-dom, typescript, vite, @vitejs/plugin-react (+3 more)

### Community 6 - "Specify Extension System"
Cohesion: 0.22
Nodes (10): Community Extension Catalog, Agent Context Configuration, Azure DevOps Extension Changelog v1.0.0, ADO Sync Command (speckit.adosync), Work Item Mapping (Duplicate Prevention), Azure DevOps Extension Definition YAML, Azure DevOps Extension Installation & Hook Config, Azure DevOps Integration Extension (+2 more)

### Community 7 - "UI React Dependencies"
Cohesion: 0.20
Nodes (9): react, react-dom, dependencies, react, react-dom, name, private, type (+1 more)

### Community 8 - "UI Build Config"
Cohesion: 0.22
Nodes (8): vite.config.ts, compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, skipLibCheck, include

### Community 9 - "UI Package Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, compose:down, compose:up, dev, docker:build, docker:run, preview

### Community 10 - "Project Constitution"
Cohesion: 0.40
Nodes (5): Azure Hosting Requirement, CLI-First Approach, Project Constitution: Software Development, Separation of Concerns Principle, TypeScript for All Backend and Frontend Services

### Community 11 - "AI Agent SDK Clients"
Cohesion: 0.50
Nodes (4): AgentHarnessWrapper, CodexService, GithubCopilotService, IAgentHarnessService

### Community 12 - "ADO Bash Automation"
Cohesion: 0.83
Nodes (3): parse_tasks(), parse_user_stories(), create-ado-workitems.sh script

### Community 14 - "Platform Entry Points"
Cohesion: 0.67
Nodes (3): Spadd Docker Service (spadd-etrm), ETRM Project, Spadd Development Engine UI (React SPA)

## Knowledge Gaps
- **152 isolated node(s):** `name`, `version`, `private`, `description`, `keywords` (+147 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **57 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `scripts` connect `Engine Build Scripts` to `Engine Package Config`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Why does `dependencies` connect `Engine Runtime Dependencies` to `Engine Package Config`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _152 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TypeScript DOM Type Refs` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Should `Engine Package Config` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `Engine TypeScript Config` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._