---
type: "query"
date: "2026-07-21T22:26:22.096982+00:00"
question: "who all reference githubCopilotService"
contributor: "graphify"
outcome: "useful"
source_nodes: ["GithubCopilotService", "AgentHarnessWrapper", "IAgentHarnessService"]
---

# Q: who all reference githubCopilotService

## Answer

Expanded via vocab: github, copilot, service, wrapper, harness, agent. Graph shows GithubCopilotService (engine/sdkClients/githubCopilotService.ts) implements IAgentHarnessService. Direct source search reveals: (1) agentHarnessWrapper.ts imports and instantiates it via new GithubCopilotService() as the concrete implementation when copilot backend is selected. (2) sdkClients/index.ts re-exports it. (3) githubCopilotService.ts itself defines it. The server.ts wiring was not extracted due to Windows multiprocessing.

## Outcome

- Signal: useful

## Source Nodes

- GithubCopilotService
- AgentHarnessWrapper
- IAgentHarnessService