$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$engine = Join-Path $root 'engine'
$ui = Join-Path $root 'ui'
$staging = Join-Path $root 'release\spadd-engine'
$archive = Join-Path $root 'release\spadd-engine-windows.zip'

if (Test-Path $staging) { Remove-Item $staging -Recurse -Force }
if (Test-Path (Split-Path $archive)) { New-Item (Split-Path $archive) -ItemType Directory -Force | Out-Null }
if (Test-Path $archive) { Remove-Item $archive -Force }
New-Item $staging -ItemType Directory -Force | Out-Null

Push-Location $ui
try {
  $uiTypeScript = Join-Path $ui 'node_modules\.bin\tsc.cmd'
  $uiVite = Join-Path $ui 'node_modules\.bin\vite.cmd'
  $uiIndex = Join-Path $ui 'dist\index.html'
  $hasUiToolchain = (Test-Path $uiTypeScript) -and (Test-Path $uiVite)
  if ($hasUiToolchain) {
    .\node_modules\.bin\tsc.cmd -b
    .\node_modules\.bin\vite.cmd build
  } elseif (Test-Path $uiIndex) {
    Write-Warning 'UI toolchain is unavailable; packaging the existing ui\dist build.'
  } else {
    throw 'UI toolchain is unavailable and ui\dist\index.html was not found. Run npm ci in ui first.'
  }
} finally { Pop-Location }

$public = Join-Path $engine 'public'
if (Test-Path $public) { Remove-Item $public -Recurse -Force }
Copy-Item (Join-Path $ui 'dist') $public -Recurse

Push-Location $engine
try {
  if (-not (Test-Path (Join-Path $engine 'node_modules\.bin\tsc.cmd'))) { npm ci }
  npm run build
  npm prune --omit=dev
} finally { Pop-Location }

Copy-Item (Join-Path $engine 'dist') (Join-Path $staging 'dist') -Recurse
Copy-Item (Join-Path $engine 'public') (Join-Path $staging 'public') -Recurse
Copy-Item (Join-Path $engine 'node_modules') (Join-Path $staging 'node_modules') -Recurse
Copy-Item (Join-Path $engine 'package.json') (Join-Path $staging 'package.json')
foreach ($directory in @('keys', 'overlays')) {
  $source = Join-Path $engine $directory
  if (Test-Path $source) { Copy-Item $source (Join-Path $staging $directory) -Recurse }
}
Copy-Item (Join-Path $PSScriptRoot 'install.ps1') (Join-Path $staging 'install.ps1')
Copy-Item (Join-Path $PSScriptRoot 'start.ps1') (Join-Path $staging 'start.ps1')
Compress-Archive -Path (Join-Path $staging '*') -DestinationPath $archive -CompressionLevel Optimal
Write-Host "Installer bundle created: $archive"
