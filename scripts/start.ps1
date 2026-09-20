$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$env:NODE_ENV = 'production'
Set-Location $root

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
