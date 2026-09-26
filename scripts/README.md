# WOCE esgpro.ai Windows Installation

This guide installs the combined WOCE esgpro.ai UI and engine on Windows. The UI is bundled into the engine and served from the engine on port `3000`.

## Prerequisites


Verify Node.js and npm:

```powershell
node --version
npm --version
```

## Install From GitHub Actions

1. Open the repository on GitHub and select **Actions**.
2. Open the **Build Release Package** workflow.
3. Select a successful workflow run.
4. Download the Windows package artifact.
5. Extract the artifact to a temporary folder.
6. Open PowerShell in the extracted folder.
7. Run the installer:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\install.ps1
```

The application is installed at:

```text
C:\Users\<your-user>\.spadd
```

The installer also registers a scheduled task named `WOCE esgpro.ai` that starts the application when you sign in with limited user privileges.

## Install From A Local Checkout

From the repository root, build the combined package:

```powershell
.\scripts\build-installer.ps1
```

The script installs dependencies and builds both projects. The release engine is packaged as `spadd-engine.exe`; the TypeScript/JavaScript build output is not included in the release archive.


The generated archive is created at:

```text
release\WOCE-esgpro-ai-windows.zip
```

Each release package includes `sbom.cdx.json` and `sbom-report.md`, a human-readable CycloneDX report for the production engine dependencies.

The proprietary platform terms are included as `LICENSE` in the release archive and installed at `%USERPROFILE%\.spadd\LICENSE`. The customer-specific signed `license.json` is intentionally excluded from build artifacts and must be deployed separately beside `spadd-engine.exe` in `%USERPROFILE%\.spadd`.

For a local build using already-installed dependencies without running npm installs or generating an SBOM, use:

```powershell
.\scripts\build-installer.ps1 -SkipNpmInstallAndSbom $true
```

Extract the archive and run `install.ps1` from the extracted folder.

## Start Manually

After installation, run:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\start.ps1
```

Open the application at:

```text
http://localhost:3000
```

The engine health endpoint is:

```text
http://localhost:3000/api/ping
```

## Uninstall

From the installed `%USERPROFILE%\.spadd` directory, run:

```powershell
.\uninstall.ps1
```

This unregisters the scheduled task and removes application files while preserving user data. To remove the application and all `.spadd` data:

```powershell
.\uninstall.ps1 -RemoveUserData
```

## Stop Or Restart

To stop a manually started instance, press `Ctrl+C` in its PowerShell window.

To stop the scheduled task:

```powershell
Stop-ScheduledTask -TaskName 'WOCE esgpro.ai'
```

To start it again:

```powershell
Start-ScheduledTask -TaskName 'WOCE esgpro.ai'
```

To remove the scheduled task:

```powershell
Unregister-ScheduledTask -TaskName 'WOCE esgpro.ai' -Confirm:$false
```

Removing the scheduled task does not delete the installed files.

## Troubleshooting

### PowerShell blocks the script

Run the execution-policy override for the current PowerShell process:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
```

### Node.js is not found

Install Node.js, open a new PowerShell window, and verify:

```powershell
node --version
```

### Port 3000 is already in use

Find the process using the port:

```powershell
Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue
```

Stop the owning process or configure another port before starting the engine:

```powershell
$env:PORT = '3001'
.\start.ps1
```

Then open `http://localhost:3001`.

### The scheduled task does not start

Run the launcher manually to see the error:

```powershell
Set-Location "$env:USERPROFILE\WOCE esgpro.ai"
.\start.ps1
```

The task runs under the installing user and requires Node.js to be available to that user.
