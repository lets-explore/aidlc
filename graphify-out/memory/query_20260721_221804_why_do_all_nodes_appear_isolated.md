---
type: "query"
date: "2026-07-21T22:18:04.985929+00:00"
question: "why do all nodes appear isolated"
contributor: "graphify"
outcome: "useful"
source_nodes: ["engine/package.json", "engine/server.ts", "ui/package.json"]
---

# Q: why do all nodes appear isolated

## Answer

Expanded from original query via vocab: [name, version, dependencies, package, node, config]. Three root causes: (1) JSON config leaf nodes - package.json and tsconfig files create one node per field (name, version, esModuleInterop etc), giving 79 nodes with degree=1 connected only to their parent container. (2) Code symbols missing call sites - 37 nodes have degree=0 because server.ts (the Express wiring layer) failed to extract due to Windows multiprocessing failures. Controllers, services and types are all isolated because their only caller was not extracted. (3) Thin semantic nodes - logo visual elements and doc concepts with no code references.

## Outcome

- Signal: useful

## Source Nodes

- engine/package.json
- engine/server.ts
- ui/package.json