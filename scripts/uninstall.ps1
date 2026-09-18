param(
  [switch]$RemoveUserData
)

$ErrorActionPreference = 'Stop'
$installPath = [IO.Path]::GetFullPath((Join-Path $env:USERPROFILE '.spadd'))
$taskName = 'WOCE esgpro.ai'

Stop-ScheduledTask -TaskName $taskName -ErrorAction SilentlyContinue
Unregister-ScheduledTask -TaskName $taskName -Confirm:$false -ErrorAction SilentlyContinue
Get-Process -Name 'spadd-engine' -ErrorAction SilentlyContinue | Stop-Process -Force

if (-not (Test-Path $installPath)) {
  Write-Host "WOCE esgpro.ai is not installed at $installPath"
  exit 0
}

if ($RemoveUserData) {
  Remove-Item $installPath -Recurse -Force
  Write-Host "WOCE esgpro.ai and all user data were removed from $installPath"
  exit 0
}

$appFiles = @(
  'spadd-engine.exe',
  'public',
  'keys',
  'overlays',
  'presets',
  'license.json',
  'sbom.cdx.json',
  'start.ps1',
  'install.ps1'
)

foreach ($file in $appFiles) {
  $path = Join-Path $installPath $file
  if (Test-Path $path) {
    Remove-Item $path -Recurse -Force
  }
}

Write-Host "WOCE esgpro.ai application files were removed from $installPath"
Write-Host 'User data under .configs, repos, .tokens, .traces, and specs was preserved.'
