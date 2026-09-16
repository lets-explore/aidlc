param(
  [string]$InstallPath = (Join-Path $env:USERPROFILE 'WOCE esgpro.ai')
)

$ErrorActionPreference = 'Stop'

$source = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  throw 'Node.js is required to run the installed WOCE esgpro.ai application.'
}
New-Item $InstallPath -ItemType Directory -Force | Out-Null
Copy-Item (Join-Path $source '*') $InstallPath -Recurse -Force

$launcher = Join-Path $InstallPath 'start.ps1'
$workingDirectory = Split-Path -Parent $launcher
$action = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$launcher`"" -WorkingDirectory $workingDirectory
$trigger = New-ScheduledTaskTrigger -AtLogOn
$principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive -RunLevel Limited
Register-ScheduledTask -TaskName 'WOCE esgpro.ai' -Action $action -Trigger $trigger -Principal $principal -Force | Out-Null

Write-Host "WOCE esgpro.ai UI and Engine installed to $InstallPath"
Write-Host 'Run start.ps1 to launch the engine and bundled UI.'
