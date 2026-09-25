param(
  [string]$InstallPath = (Join-Path $env:USERPROFILE '.spadd')
)

$ErrorActionPreference = 'Stop'

$source = Split-Path -Parent $MyInvocation.MyCommand.Path
$allowedInstallPath = [IO.Path]::GetFullPath((Join-Path $env:USERPROFILE '.spadd'))
$requestedInstallPath = [IO.Path]::GetFullPath($InstallPath)
if (-not [string]::Equals($requestedInstallPath, $allowedInstallPath, [StringComparison]::OrdinalIgnoreCase)) {
  throw "InstallPath must be '$allowedInstallPath'."
}
New-Item $allowedInstallPath -ItemType Directory -Force | Out-Null
Copy-Item (Join-Path $source '*') $allowedInstallPath -Recurse -Force

$launcher = Join-Path $allowedInstallPath 'start.ps1'
$workingDirectory = Split-Path -Parent $launcher
$startupDirectory = Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs\Startup'
$startupShortcut = Join-Path $startupDirectory 'WOCE esgpro.ai.lnk'
New-Item $startupDirectory -ItemType Directory -Force | Out-Null

$shell = New-Object -ComObject WScript.Shell
$shortcut = $shell.CreateShortcut($startupShortcut)
$shortcut.TargetPath = 'powershell.exe'
$shortcut.Arguments = "-NoProfile -ExecutionPolicy Bypass -File `"$launcher`""
$shortcut.WorkingDirectory = $workingDirectory
$shortcut.WindowStyle = 7
$shortcut.Save()

Write-Host "WOCE esgpro.ai UI and Engine installed to $allowedInstallPath"
Write-Host "Per-user startup shortcut created at $startupShortcut"
Write-Host 'Run start.ps1 to launch the engine and bundled UI manually.'
