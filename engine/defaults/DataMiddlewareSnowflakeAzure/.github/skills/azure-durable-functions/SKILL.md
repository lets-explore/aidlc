---
name: azure-durable-functions
description: "Design, implement, and review .NET Azure Durable Functions in this repository. Use for HTTP starters, orchestration triggers, activity functions, fan-out/fan-in, durable timers, replay-safe logging, retries, deterministic instance IDs, provider abstractions, and blob-backed results."
argument-hint: "Describe the Durable Function workflow, trigger, activities, batching, or retry behavior to add or change"
---

# Azure Durable Functions

Use this skill for the repository's .NET 8 Azure Functions v4 in-process Durable Task patterns.

## Local framework contract

- Use the WebJobs Durable Task model: `IDurableOrchestrationClient`, `IDurableOrchestrationContext`, and `IDurableActivityContext`.
- Keep HTTP starters, orchestrators, and activities in clearly separated methods with stable `FunctionName` values.
- Pass serializable request DTOs between the starter, orchestrator, and activities. Do not pass service clients, loggers, streams, or other runtime objects through orchestration state.
- Keep external I/O in activities or provider classes. The orchestrator should coordinate durable work rather than call HTTP, storage, database, or file APIs directly.

## Implementation procedure

1. Define a request DTO with the input needed for one orchestration instance, including a bounded batch size and a correlation/request ID when applicable.
2. Validate the HTTP request before starting work. Reject missing content, malformed JSON, and required identifiers with a clear client error.
3. Choose a deterministic instance ID when requests are retryable or idempotent. Use the platform-generated ID only when duplicate submissions are acceptable.
4. Start the orchestration and return the Durable Functions check-status response.
5. In the orchestrator, read input once, avoid nondeterministic APIs, and guard informational logs with `if (!context.IsReplaying)`.
6. Call authentication, metadata, transport, transformation, and persistence activities explicitly. Use provider interfaces or factories for external implementations.
7. Fan out work in bounded batches with `Task.WhenAll`. Use `CreateTimer` between batches when an external service requires pacing.
8. Capture successful and failed activity results separately. Retry failed work with a durable timer and a finite retry count; preserve the original request payload for replay.
9. Write output files or responses through an activity/helper and return only compact, serializable result metadata from the orchestrator.
10. Always perform logout, lease release, or other cleanup in a `finally` path when a session or external resource was acquired.

## Determinism rules

- Do not call `DateTime.Now`, `DateTime.UtcNow`, `Guid.NewGuid()`, random generators, environment-dependent I/O, or network clients from an orchestrator. Use `context.CurrentUtcDateTime`, `context.NewGuid()`, or activities.
- Do not mutate shared external state from the orchestrator.
- Do not log on every replay. Guard logs and avoid logging credentials, tokens, request bodies, or sensitive URLs.
- Keep orchestration state small. Store large payloads in durable storage and pass a reference.

## Review checklist

- Starter validates all required input and returns a status URL.
- Instance ID behavior is documented and duplicate requests are safe.
- Every external operation runs in an activity.
- Fan-out concurrency and pacing are bounded by configuration.
- Activity failures are represented in a typed result or exception and are retried intentionally.
- Retry timers use orchestration time and cannot create an infinite loop.
- The orchestrator is replay-safe and deterministic.
- Secrets come from secure configuration or a secret provider.
- Cleanup runs after both success and failure.
- Returned results are serializable and contain correlation information.

See [durable-workflow-reference.md](./references/durable-workflow-reference.md) for the reusable lifecycle and review model.