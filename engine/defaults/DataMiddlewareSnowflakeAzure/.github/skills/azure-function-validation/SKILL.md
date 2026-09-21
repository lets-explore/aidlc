---
name: azure-function-validation
description: "Build, test, and review the .NET Azure Function App in this repository. Use for Durable Function validation, NUnit and Moq tests, provider/helper boundaries, serialization checks, configuration safety, blob workflows, and regression testing."
argument-hint: "Specify the Function App behavior or test slice to validate"
---

# Azure Function Validation

Use this skill when changing or reviewing Azure Functions, Durable orchestrations, activities, providers, helpers, converters, or blob workflows.

## Project facts

- The Function App targets .NET 8 and Azure Functions v4.
- The app uses the in-process WebJobs programming model.
- The test projects use NUnit, NUnit3TestAdapter, and Moq.
- The solution contains the Function App and unit-test project under `function-apps/`.

## Validation procedure

1. Restore and build the Function App project.
2. Run the focused unit-test project for the changed component.
3. Run the full unit-test project before finalizing cross-cutting changes.
4. Review logs and configuration paths for secrets, replay duplication, and unsafe exception contents.
5. For Durable changes, verify starter validation, deterministic orchestration behavior, activity boundaries, bounded concurrency, timers, retry termination, and cleanup.
6. For provider or storage changes, test success, empty response, transient failure, permanent failure, and retry behavior.

## Commands

Run from the repository root:

```powershell
dotnet build function-apps/<function-app-project>/<function-app-project>.csproj --configuration Release
dotnet test function-apps/<unit-test-project>/<unit-test-project>.csproj --configuration Release
```

Use the actual project names from the solution when invoking these commands; do not infer deployment settings from local secrets.

## Test seams

- Mock provider interfaces and factories instead of making network calls.
- Keep blob helpers behind a boundary when testing upload/download behavior.
- Test DTO serialization and missing-field validation independently of orchestration execution.
- Test batching with zero, one, exactly one batch, and multiple batches.
- Test retry behavior with all-success, partial failure, eventual recovery, and exhausted attempts.
- Test replay-safe logging by exercising code paths guarded by the orchestration replay flag.
- Test deterministic instance ID construction for equivalent requests and distinct IDs for distinct requests.

## Failure triage

- Build failure: inspect target framework, Functions SDK compatibility, package restore, and generated bindings.
- Test failure in an activity: isolate provider/helper behavior before changing orchestration logic.
- Duplicate orchestration: inspect instance ID construction and starter retry semantics.
- Replay noise: guard orchestrator logs and move side effects into activities.
- Hanging workflow: inspect timers, `Task.WhenAll`, retry termination, and whether an activity is waiting on external I/O indefinitely.
- Missing output: inspect blob path construction, empty-result handling, and whether the orchestrator returns references rather than large payloads.