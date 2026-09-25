$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$env:NODE_ENV = 'production'
Set-Location $root

$gitToolPath = Join-Path $root 'tools\git\cmd'
$uvToolPath = Join-Path $root 'tools\uv'
$uvToolBinPath = Join-Path $root 'tools\uv\bin'
$nodeModulesPath = Join-Path $root 'node_modules'
$env:UV_TOOL_BIN_DIR = $uvToolBinPath
$env:PATH = @($gitToolPath, $uvToolPath, $uvToolBinPath, $env:PATH) -join [IO.Path]::PathSeparator
$env:NODE_PATH = @($nodeModulesPath, $env:NODE_PATH) -join [IO.Path]::PathSeparator

# Non-interactive profiles (e.g. this app's own logon-triggered Scheduled Task) can start
# before Windows registers per-user AppX packages, leaving winget's alias unresolvable even
# though App Installer is provisioned on the machine. Re-register it for this user, best-effort.
$winget = Get-Command winget.exe -ErrorAction SilentlyContinue
if (-not $winget) {
  try {
    Add-AppxPackage -RegisterByFamilyName -MainPackage 'Microsoft.DesktopAppInstaller_8wekyb3d8bbwe'
  } catch {
    Write-Warning "Could not register Microsoft.DesktopAppInstaller for this user profile: $($_.Exception.Message)"
  }
}

& (Join-Path $root 'spadd-engine.exe')
