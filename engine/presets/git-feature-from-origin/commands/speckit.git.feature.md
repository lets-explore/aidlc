---
description: "Create a feature branch from the latest fetched origin branch"
---

# Create Feature Branch from Origin

Create and switch to a feature branch based on the latest fetched remote base branch. Set `GIT_BASE_BRANCH` when the user explicitly names a base branch. Otherwise, prefer the branch currently advertised by `origin/HEAD`, use the cached `origin/HEAD` symbolic ref if the remote cannot advertise one, then fall back to the current branch's `origin` upstream. This command fetches only the selected branch from `origin` and does not pull into or switch the local base branch.

## User Input

```text
$ARGUMENTS
```

Consider the user input before proceeding. If `GIT_BRANCH_NAME` was explicitly supplied, preserve it as the exact branch name. If a base branch was explicitly supplied, set `GIT_BASE_BRANCH` to that branch. Otherwise, let the wrapper discover the repository's origin default branch.

## Branch Naming

Preserve the Git extension's existing configuration and naming behavior:

1. Read `.specify/extensions/git/git-config.yml` for `branch_numbering`, `branch_template`, and `branch_prefix`.
2. Read `.specify/init-options.json` for `feature_numbering`, then deprecated `branch_numbering` if needed.
3. Default to sequential numbering.
4. Generate a concise 2-4 word branch slug from the feature description. If the user input includes `Branch keyword: <keyword>`, start the short name with that exact keyword and preserve it in the generated branch name.
5. Do not pass a branch number manually; the installed Git extension script determines it.

## Execution

Run the origin wrapper once, using the repository's platform:

- **PowerShell**: `.specify/presets/git-feature-from-origin/scripts/powershell/create-new-feature-branch-from-origin.ps1 -Json -ShortName "<short-name>" "<feature description>"`
- **Bash**: `.specify/presets/git-feature-from-origin/scripts/bash/create-new-feature-branch-from-origin.sh --json --short-name "<short-name>" "<feature description>"`

For timestamp numbering, add `-Timestamp` in PowerShell or `--timestamp` in Bash. The wrapper resolves the base branch, fetches `origin/<base>`, asks the installed Git extension script for the branch name in dry-run mode, and creates the new branch directly from the fetched remote-tracking ref. If no origin default or current origin upstream can be determined, set `GIT_BASE_BRANCH` explicitly.

Always retain the JSON flag. The result contains `BRANCH_NAME` and `FEATURE_NUM`.

## Safety and Failure Behavior

- If `origin` or the selected remote branch is unavailable, stop without creating a branch.
- If Git is unavailable or the current directory is not a Git repository, report the error and do not create a branch.
- If the generated branch already exists or the worktree prevents switching, report the Git error; do not select another base or overwrite work.