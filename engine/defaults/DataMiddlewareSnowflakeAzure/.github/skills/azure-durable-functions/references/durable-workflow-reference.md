# Durable Workflow Reference

This reference captures the starter, orchestrator, activity, batching, retry, and output patterns used by the repository's Durable Function implementation.

## Workflow shape

```text
HTTP request
  -> validate and deserialize DTO
  -> choose deterministic instance ID
  -> start orchestration
  -> return check-status response

Orchestrator
  -> read DTO
  -> activity: authenticate or acquire resource
  -> activity: resolve metadata or work items
  -> bounded fan-out of processing activities
  -> durable timer between batches
  -> retry failed work with bounded attempts
  -> activity/helper: persist files or results
  -> activity: release resource
  -> return compact result map
```

## Starter contract

The starter should:

- Accept only the HTTP methods required by the endpoint.
- Check for a request body before deserialization.
- Reject null or incomplete DTOs before scheduling work.
- Derive or accept a correlation ID and use it consistently in logs and orchestration state.
- Return the framework check-status response after `StartNewAsync` succeeds.

## Orchestrator contract

The orchestrator should:

- Read input through `GetInput<T>()`.
- Use `CurrentUtcDateTime` for workflow time and `IsReplaying` for log guards.
- Call activities through `CallActivityAsync<T>()`.
- Keep batches bounded by a request or configuration value.
- Use `Task.WhenAll` only for activities that are safe to run concurrently.
- Aggregate success and failure without losing the original activity result.
- Use durable timers for retry or rate-limit delays.

## Activity contract

Each activity should:

- Read a serializable DTO from `GetInput<T>()`.
- Own external I/O and provider selection.
- Return a small typed result such as success, error, output reference, and request identity.
- Avoid leaking credentials in exceptions and logs.
- Be independently testable with provider/helper boundaries.

## Batching model

For work items `W` and batch size `B`, process ranges:

```text
for start = 0; start < |W|; start += B:
    batch = W[start : start + B]
    await Task.WhenAll(batch activities)
    await durable timer when pacing is required
```

Validate that `B` is positive and cap it if the external service imposes a maximum. Do not use an unbounded `Task.WhenAll` for externally throttled work.

## Retry model

Track retry attempts separately from the original batch. A retry loop must have:

- a finite maximum attempt count;
- a durable timer delay;
- a clear distinction between successful and failed results;
- final failure behavior when the limit is reached;
- replay-safe logging.

Use activity-level retry policies only when the operation is idempotent. Otherwise, retry the smallest safe unit and preserve request identifiers.

## Output and cleanup

Persist large response bodies or files outside orchestration history. Return references, file names, counts, status, and safe diagnostic details. Release sessions and other external resources in cleanup logic that runs after failures as well as success.