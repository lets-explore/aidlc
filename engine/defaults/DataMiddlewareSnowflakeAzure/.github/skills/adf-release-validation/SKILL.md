---
name: adf-release-validation
description: "Validate, export, parameterize, and deploy Azure Data Factory assets from this repository. Use for npm ADF build validation, ARM template generation, custom parameter injection, Azure DevOps release changes, trigger handling, and environment promotion."
argument-hint: "Specify the target environment and whether to validate, export, or deploy"
---

# ADF Release Validation

Use this skill for the repository's Azure DevOps and ARM-template release path. Keep source validation separate from environment deployment.

## Established release flow

1. Install Node.js 18.x and run `npm install` from the repository root.
2. Validate ADF source with `npm run build validate . <factory-resource-id>`.
3. Export ARM templates with `npm run build export . <factory-resource-id> ArmTemplate`.
4. Inject parameters with `cicd/add-adf-parameters.ps1` when exported output lacks required environment values or resource references.
5. Publish the generated ARM-template output directory as a pipeline artifact.
6. In the deployment stage, stop triggers before ARM deployment, deploy with `AzureResourceManagerTemplateDeployment@3` in `Incremental` mode, and only start triggers after a successful deployment when the release explicitly enables that step.

The implementation of this flow is `cicd/azure-deploy-adf.yml`.

## Parameterization rules

- Keep secrets and environment-specific values out of source JSON.
- Extend both the ARM template parameter definitions and the ARM parameter values when adding a custom parameter.
- Match the generated resource path exactly when replacing linked-service values.
- Use Key Vault URLs, function-app URLs, Snowflake settings, and integration runtime resource IDs as deployment parameters.
- Review `cicd/add-adf-parameters.ps1` for the existing parameter injection conventions before adding another replacement.
- Never commit a real password, private key, token, or connection string into an ARM parameter file.

## Validation checklist

- `npm run build validate` succeeds against the intended factory resource ID.
- Exported JSON parses and contains the expected pipeline, dataset, linked service, integration runtime, and trigger resources.
- All custom parameters exist in both ARM files and have the correct type/value shape.
- Parameter overrides reference the target factory, resource group, subscription, Key Vault, function apps, Snowflake role/database, and integration runtime for the selected environment.
- Trigger stop/start behavior is deliberate and documented in the release stage.
- Deployment mode is appropriate: `Incremental` for this repository unless replacement behavior is explicitly required.
- Pipeline artifacts contain generated templates and the parameterization script needed by deployment.

## Failure triage

- Validation failure: inspect the changed source asset and its references first; do not patch generated ARM output.
- Missing ARM parameter: update the parameter injection script and rerun export/injection.
- Deployment conflict: confirm trigger state and inspect the pre-deployment conflicting-resource cleanup before changing deployment mode.
- Runtime metadata failure: verify the Snowflake lookup query, dataset database parameter, lookup cardinality, and child pipeline parameter mapping.