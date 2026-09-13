# Spadd PR Generate

A [Spec Kit](https://github.com/github/spec-kit) extension that generates pull request descriptions from specification artifacts and can create the pull request in Azure DevOps.

## Metadata

- Version: `1.0.0`
- Author: GitHub Spec Kit Team
- License: MIT
- Repository: https://github.com/spadd-ai/
- Homepage: https://github.com/spadd-ai/

## Requirements

- Spec Kit `>=0.1.0`
- Azure CLI `>=2.0.0`
- The `speckit.tasks` command must be available.
- Azure DevOps CLI support and authentication are required for automatic pull request creation.

Install Azure CLI from <https://aka.ms/installazurecliwindows> when it is not available.

## Command

```text
/speckit.pr.generate
```

Alias:

```text
/speckit.prgen
```

The command accepts optional user input, such as a custom target branch or pull request title. It reads the current feature context from `.specify/feature.json`, then uses available `spec.md`, `plan.md`, `tasks.md`, and checklist artifacts to generate the pull request content.

## Pull Request Generation

The generated pull request includes:

- A concise title, defaulting to `feat(spec): <short feature title>`.
- A summary of the change.
- Artifact scope.
- Validation and checklist status when available.
- Work item traceability references when detected.
- Risks, assumptions, and follow-up notes.

The command resolves the Azure DevOps organization and project from `.specify/ado-config.json`, the repository from the Git origin, the source branch from the current Git branch, and the target branch from user input or the available `develop`/`main` branches.

When Azure DevOps or Git context is unavailable, it returns the generated title and description for manual use instead of failing hard.

## Azure DevOps Creation

When prerequisites are available, the extension attempts to create a pull request with Azure CLI:

```powershell
az repos pr create `
  --organization "https://dev.azure.com/<Organization>" `
  --project "<Project>" `
  --repository "<RepositoryName>" `
  --source-branch "<SourceBranch>" `
  --target-branch "<TargetBranch>" `
  --title "<GeneratedTitle>" `
  --description "<GeneratedMarkdown>"
```

The result reports the generated title, description, branches, pull request URL when created, and a status of `created` or `generated-only`.

## Hook

The extension registers an optional `after_tasks` hook:

- Command: `speckit.azure-devops.sync`
- Prompt: `Sync tasks to Azure DevOps?`
- Purpose: create Azure DevOps work items after task generation.

## Update Behavior

The manifest uses create mode and does not synchronize completion automatically:

```yaml
defaults:
  update_behavior:
    mode: create
    sync_completion: false
```
