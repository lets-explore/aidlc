param(
  [bool]$SkipNpmInstallAndSbom = $false
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$engine = Join-Path $root 'engine'
$ui = Join-Path $root 'ui'
$staging = Join-Path $root 'release\spadd-engine'
$archive = Join-Path $root 'release\WOCE-esgpro-ai-windows.zip'

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  throw 'Node.js is required to build the installer.'
}
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  throw 'npm is required to build the installer.'
}

if (Test-Path $staging) { Remove-Item $staging -Recurse -Force }
if (Test-Path (Split-Path $archive)) { New-Item (Split-Path $archive) -ItemType Directory -Force | Out-Null }
if (Test-Path $archive) { Remove-Item $archive -Force }
New-Item $staging -ItemType Directory -Force | Out-Null

Push-Location $ui
try {
  if (-not $SkipNpmInstallAndSbom) { npm ci }
  npm run build
} finally { Pop-Location }

$public = Join-Path $engine 'public'
if (Test-Path $public) { Remove-Item $public -Recurse -Force }
Copy-Item (Join-Path $ui 'dist') $public -Recurse

Push-Location $engine
try {
  if (-not $SkipNpmInstallAndSbom) { npm ci }
  npm run build:binary
  if (-not $SkipNpmInstallAndSbom) {
    npm run sbom
    npm run sbom:report
  }
  npm prune --omit=dev
} finally { Pop-Location }

Copy-Item (Join-Path $engine 'spadd-engine.exe') (Join-Path $staging 'spadd-engine.exe')
if (-not $SkipNpmInstallAndSbom) {
  Copy-Item (Join-Path $engine 'sbom.cdx.json') (Join-Path $staging 'sbom.cdx.json')
  Copy-Item (Join-Path $engine 'sbom-report.md') (Join-Path $staging 'sbom-report.md')
}
Copy-Item (Join-Path $engine 'public') (Join-Path $staging 'public') -Recurse
Copy-Item (Join-Path $engine 'license.json') (Join-Path $staging 'license.json')
foreach ($directory in @('keys', 'overlays', 'presets')) {
  $source = Join-Path $engine $directory
  if (Test-Path $source) { Copy-Item $source (Join-Path $staging $directory) -Recurse }
}
Copy-Item (Join-Path $PSScriptRoot 'install.ps1') (Join-Path $staging 'install.ps1')
Copy-Item (Join-Path $PSScriptRoot 'start.ps1') (Join-Path $staging 'start.ps1')
Copy-Item (Join-Path $PSScriptRoot 'uninstall.ps1') (Join-Path $staging 'uninstall.ps1')
Compress-Archive -Path (Join-Path $staging '*') -DestinationPath $archive -CompressionLevel Optimal
Write-Host "Installer bundle created: $archive"
