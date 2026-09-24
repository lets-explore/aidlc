---
description: "Auto-generate a complete pull request description from spec artifacts (`spec.md`, `plan.md`, `tasks.md`) and create the PR in Azure DevOps."
---


## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Behavior

This command is typically invoked after a feature or bug workflow review gate. It:

1. Resolves the artifact directory from `.specify/feature.json`, or from the `slug=<value>` input and `.specify/bugs/<slug>/` for bug workflows
2. Reads feature artifacts (`spec.md`, `plan.md`, `tasks.md`, and optional checklists) or bug artifacts (`assessment.md`, `fix.md`, and `test.md`)
3. Builds a concise, reviewer-friendly PR title and description
4. Attempts to create a pull request in Azure DevOps using Azure CLI
5. Reports the created PR URL, or reports the exact creation failure after printing the generated PR text

## Prerequisites

- Verify Git repository context:
  - `git rev-parse --is-inside-work-tree`
- Verify Azure CLI is installed:
  - `az --version`
- Verify Azure DevOps extension is available:
  - `az extension show --name azure-devops`
- Verify Azure DevOps CLI access using the configured organization and project:
   - `az devops project show --organization "https://dev.azure.com/<Organization>" --project "<Project>"`

If Git, Azure CLI, or Azure DevOps access is missing, report the prerequisite failure clearly. Do not claim that a PR was created. Azure DevOps CLI access may come from `AZURE_DEVOPS_EXT_PAT`; an interactive `az login` is not required when that environment variable is configured.

## Resolve Context

1. If `.specify/feature.json` exists, read `feature_directory`. Otherwise, resolve `slug=<value>` from the input and use `.specify/bugs/<slug>/`. For a bug workflow, never require `.specify/feature.json`.
2. Read `.speckit/ado-config.json` (fall back to `.specify/ado-config.json`) for:
   - `Organization`
   - `Project`
3. Resolve repository name from `origin` remote URL (Azure DevOps `_git/<repo>` segment)
4. Resolve source branch:
   - `git branch --show-current`
5. Resolve target branch:
   - Use user input if provided
   - Else prefer `develop` when present
   - Else fallback to `main`

## Compose PR Title

For a feature, create a title preferring this format:

- `feat(spec): <short feature title>`

For a bug, create a title preferring this format:

- `fix(bug): <short bug title>`

If user input includes a custom title, use it.

## Compose PR Description

Generate markdown with these sections:

1. `## Summary`
   - 2-5 bullets describing what changed
2. `## Scope`
   - Artifacts included. For bugs, list `assessment.md`, `fix.md`, and `test.md`.
3. `## Validation`
   - Checklist completion status if available
4. `## Traceability`
   - Work item references (e.g., `#1211298`) when detected in artifacts/user input
5. `## Notes`
   - Risks, assumptions, or follow-up items

Keep the description concise and actionable for reviewers.

## Execution

Attempt PR creation using Azure CLI:

```powershell
az repos pr create \
  --organization "https://dev.azure.com/<Organization>" \
  --project "<Project>" \
  --repository "<RepositoryName>" \
  --source-branch "<SourceBranch>" \
  --target-branch "<TargetBranch>" \
  --title "<GeneratedTitle>" \
  --description "<GeneratedMarkdown>"
```

## Graceful Degradation

- If PR creation succeeds: return PR URL and ID
- If PR creation fails: return generated title/body and exact failure reason; do not report the PR as created
- If Git or Azure context is unavailable: return generated title/body only with warning

## Output

Return:

- `title`: Final PR title
- `description`: Final markdown description
- `sourceBranch`: Source branch used
- `targetBranch`: Target branch used
- `pullRequestUrl`: PR URL when created
- `status`: `created` or `generated-only`


## Context

$ARGUMENTS
