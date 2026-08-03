---
name: "speckit-pr-generate"
description: "Auto-generate a complete pull request description from spec artifacts (`spec.md`, `plan.md`, `tasks.md`) and create the PR in Azure DevOps."
compatibility: "Requires spec-kit project structure with .specify/ directory"
metadata:
  author: "spadd"
  source: "templates/commands/analyze.md"
---


## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Behavior

This command is typically invoked as an `after_specify` hook. It:

1. Resolves the current feature directory from `.specify/feature.json`
2. Reads available artifacts in that directory (`spec.md`, `plan.md`, `tasks.md`, and optional checklist files)
3. Builds a concise, reviewer-friendly PR title and description
4. Attempts to create a pull request in Azure DevOps using Azure CLI
5. Falls back to printing the generated PR title/body if PR creation is not possible

## Prerequisites

- Verify Git repository context:
  - `git rev-parse --is-inside-work-tree`
- Verify Azure CLI is installed:
  - `az --version`
- Verify Azure DevOps extension is available:
  - `az extension show --name azure-devops`
- Verify CLI authentication:
  - `az account show`

If any prerequisite is missing, do not fail hard. Generate and return PR text for manual use.

## Resolve Context

1. Read `.specify/feature.json` and get `feature_directory`
2. Read `.specify/ado-config.json` for:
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

Create title from feature context, preferring this format:

- `feat(spec): <short feature title>`

If user input includes a custom title, use it.

## Compose PR Description

Generate markdown with these sections:

1. `## Summary`
   - 2-5 bullets describing what changed
2. `## Scope`
   - Artifacts included (`spec.md`, `plan.md`, `tasks.md`, checklists)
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
- If PR creation fails: return generated title/body and exact failure reason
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
