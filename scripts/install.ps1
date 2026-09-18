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
$action = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$launcher`"" -WorkingDirectory $workingDirectory
$trigger = New-ScheduledTaskTrigger -AtLogOn
$principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive -RunLevel Limited
Register-ScheduledTask -TaskName 'WOCE esgpro.ai' -Action $action -Trigger $trigger -Principal $principal -Force | Out-Null

Write-Host "WOCE esgpro.ai UI and Engine installed to $allowedInstallPath"
Write-Host 'Run start.ps1 to launch the engine and bundled UI.'
