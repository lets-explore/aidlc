---
name: dbt-setup-guide
description:
  Setting up dbt for Snowflake development, including local installation, dbt Projects on Snowflake,
  profiles.yml configuration, package management, and troubleshooting.
---

# dbt Setup Guide

## Purpose

Guide AI agents and developers through setting up dbt for Snowflake work in the most practical ways:
local dbt Fusion installation, native dbt Projects in Snowflake, and CI/CD-friendly deployment
patterns.

## When to Use This Skill

Activate this skill when users ask about:

- Installing dbt locally on macOS, Linux, or Windows
- Using dbt 2.0 (Fusion) with Snowflake
- Configuring `profiles.yml` and authentication
- Setting up dbt Projects on Snowflake
- Deploying a dbt project as a Snowflake DBT PROJECT object
- Installing packages with `dbt deps`
- Troubleshooting dbt connection or setup issues

---

## Recommended Approach: dbt Projects on Snowflake

Snowflake now supports native dbt project management directly in the platform. This is the preferred
option for many teams because it minimizes local setup and keeps execution close to the warehouse.

### Benefits

- No local dbt installation required for many teams
- Uses Snowsight workspaces and DBT PROJECT objects
- Native execution through Snowflake warehouses
- Built-in monitoring, logs, and artifact capture
- Git integration and versioned project workflows
- Scheduling and automation with Snowflake tasks

### Setup Flow

1. Enable personal databases if needed:

   ```sql
   ALTER ACCOUNT SET ENABLE_PERSONAL_DATABASE = TRUE;
   ```

2. Create an external access integration for `dbt deps` and package downloads:

   ```sql
   CREATE OR REPLACE NETWORK RULE dbt_network_rule
     MODE = EGRESS
     TYPE = HOST_PORT
     VALUE_LIST = (
       'hub.getdbt.com',
       'codeload.github.com'
     );

   CREATE OR REPLACE EXTERNAL ACCESS INTEGRATION dbt_ext_access
     ALLOWED_NETWORK_RULES = (dbt_network_rule)
     ENABLED = TRUE;
   ```

3. Create a Git API integration for repository access.

4. Create a workspace in Snowsight and connect it to your repo or create a new dbt project.

5. Provide a `profiles.yml` file for the project, usually with warehouse, database, schema, and role.

6. Deploy as a Snowflake DBT PROJECT object and run `build`, `run`, `test`, `compile`, or `seed`.

### Example `profiles.yml`

```yaml
my_dbt_project:
  target: dev
  outputs:
    dev:
      type: snowflake
      account: ""
      user: ""
      warehouse: MY_WAREHOUSE
      database: MY_DATABASE
      schema: MY_SCHEMA
      role: MY_ROLE
```

### Supported Commands

- `build`
- `compile`
- `run`
- `test`
- `seed`
- `snapshot`
- `deps` in workspace mode only

### Snowflake task automation

```sql
CREATE TASK my_dbt_daily_task
  WAREHOUSE = 'MY_WAREHOUSE'
  SCHEDULE = 'USING CRON 0 6 * * * UTC'
AS
  EXECUTE DBT PROJECT my_dbt_project_object COMMAND 'build';

ALTER TASK my_dbt_daily_task RESUME;
```

---

## Traditional Local dbt Setup

Use this path when your team prefers local development or needs a local dbt environment outside
Snowflake.

### Install dbt 2.0 (Fusion)

**macOS / Linux**:

```bash
curl -fsSL https://public.cdn.getdbt.com/fs/install/install.sh | sh -s -- --update
```

**Windows PowerShell**:

```powershell
irm https://public.cdn.getdbt.com/fs/install/install.ps1 | iex
```

Verify installation:

```bash
dbt --version
```

Expected result: a `dbt-fusion 2.0.x` version.

### Snowflake Authentication

Configure `~/.dbt/profiles.yml` with one of these approaches:

- PAT (Programmatic Access Token)
- SSO with `authenticator: externalbrowser`
- Key pair authentication
- OAuth

Then validate with:

```bash
dbt debug
```

---

## Package Management

Add a `packages.yml` and install dependencies:

```yaml
packages:
  - package: Snowflake-Labs/dbt_constraints
    version: [">=0.8.0", "<1.0.0"]
  - package: dbt-labs/dbt_utils
    version: [">=1.0.0", "<2.0.0"]
```

Then run:

```bash
dbt deps
```

---

## Common Troubleshooting

### dbt connection issues

- Check `~/.dbt/profiles.yml`
- Confirm environment variables like `DBT_ENV_SECRET_SNOWFLAKE_PAT`
- Validate network access to Snowflake
- Run `dbt debug`

### Package issues

```bash
rm -rf dbt_packages/
dbt deps --upgrade
```

### `dbt` not found after install

- Open a new terminal so PATH changes take effect
- Confirm the install location is on PATH
- Re-run `dbt --version`

### CLI / CI-CD issues

Make sure the project includes:

- `dbt_project.yml`
- `profiles.yml`
- matching profile name in `dbt_project.yml`
- no embedded passwords in project files

---

## Practical Workflow for AI Agents

1. Determine whether the user wants a local dbt install or Snowflake-native dbt projects.
2. If local, install the Fusion binary and validate `dbt --version`.
3. Create or confirm `~/.dbt/profiles.yml` for the target environment.
4. Run `dbt debug` to validate connectivity.
5. Install packages with `dbt deps`.
6. For deployed Snowflake projects, use `snow dbt deploy` and `snow dbt execute` as needed.
7. Prefer `dbt build` for end-to-end validation when testing models and data quality together.

---

## Official References

- [dbt Core installation](https://docs.getdbt.com/docs/core/installation-overview)
- [profiles.yml](https://docs.getdbt.com/docs/core/connect-data-platform/profiles.yml)
- [Snowflake dbt setup](https://docs.getdbt.com/docs/core/connect-data-platform/snowflake-setup)
- [dbt Projects on Snowflake](https://docs.snowflake.com/en/user-guide/data-engineering/dbt-projects-on-snowflake)
- [Snowflake CLI dbt docs](https://docs.snowflake.com/en/developer-guide/snowflake-cli/data-pipelines/dbt-projects)
