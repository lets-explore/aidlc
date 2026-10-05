---
description: "Synchronize Azure DevOps work items non-interactively using repository configuration"
---

# Non-Interactive Azure DevOps Sync

This command runs from automated workflows. Never ask the user questions, wait for chat input, or start an interactive login.

## Configuration and prerequisites

1. Resolve the cloned repository root with `git rev-parse --show-toplevel`.
2. Read only `<repository-root>/.speckit/ado-config.json`. Do not fall back to `%USERPROFILE%`, `$HOME`, environment variables, or another repository.
3. Require non-empty `Organization` and `Project` properties. Require `AreaPath` when creating user stories or tasks. If the file or a required property is missing, fail immediately with the exact path/property needed; do not prompt or create a replacement file.
4. Normalize `Organization`: preserve a full URL; otherwise use `https://dev.azure.com/<Organization>`.
5. Require a non-empty `AZURE_DEVOPS_EXT_PAT` environment variable. SPADD injects this value from `repositoryPat` in its onboarding configuration. Never print, log, or place the PAT in command arguments. Do not run `az account show` or `az login`: an Azure subscription login is not required for Azure DevOps PAT authentication.
6. Verify `az` is installed and the Azure DevOps CLI extension is available. If the extension is missing, it may be installed with `az extension add --name azure-devops --only-show-errors`.
7. If an Azure DevOps command reports an authentication or authorization error, stop and report that the configured PAT is invalid, expired, or lacks the required permissions. Do not prompt for interactive login.

## Select the operation

Use `$ARGUMENTS` to select the operation. These workflow inputs are authoritative; do not ask for confirmation or selection.

### Update the existing work item state

If the input requests moving a work item to In Progress or Committed:

1. Parse the value after `Work item:` up to the next `|`. If it is absent or `not provided`, report a successful skip without calling Azure DevOps.
2. Require a numeric work item ID. If it is not numeric, fail with a clear error.
3. Retrieve the work item using `az boards work-item show --id <id> --org <organization-url> --output json`. Verify its `System.TeamProject` matches the configured project; if not, fail without updating. If its state is already active or committed, report a successful no-op.
4. Use `Committed` for a Scrum `Product Backlog Item`; otherwise use `Active`, Azure Boards' standard in-progress state. Update with `az boards work-item update --id <id> --state <target> --org <organization-url>`.
5. On any CLI failure, return the command error and a non-zero result. Do not retry by prompting.

### Create user stories or tasks

If the input requests creating Azure DevOps tasks, select task mode. Otherwise, for an explicit user-story sync, select user-story mode.

1. Read `.specify/feature.json` and resolve its `feature_directory`. Require the resolved directory to be inside `<repository-root>/specs`.
2. Use `tasks.md` for task mode and `spec.md` for user-story mode. Fail immediately if the required file is missing.
3. Run the existing extension script with the repo-local configuration values passed explicitly. Select `all` items without prompting:
   - PowerShell: `.specify/extensions/azure-devops/scripts/powershell/create-ado-workitems.ps1 -SpecFile <file> -Organization <organization> -Project <project> -AreaPath <area-path> -Stories all -FromTasks` (include `-FromTasks` only in task mode).
   - Bash: `.specify/extensions/azure-devops/scripts/bash/create-ado-workitems.sh --spec-file <file> --organization <organization> --project <project> --area-path <area-path> --stories all --from-tasks` (include `--from-tasks` only in task mode).
4. Pass arguments as separate quoted arguments; do not concatenate config values into executable shell source. Return the script's actual result and fail on a non-zero exit code.

## Output

Report the work item ID, operation, resulting state or number of created items, and any Azure DevOps error. Do not report success unless the Azure DevOps command or script completed successfully.