param(
  [bool]$SkipNpmInstallAndSbom = $false
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$engine = Join-Path $root 'engine'
$ui = Join-Path $root 'ui'
$staging = Join-Path $root 'release\spadd-engine'
$archive = Join-Path $root 'release\WOCE-esgpro-ai-windows.zip'
$tools = Join-Path $root 'release\tools'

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
if (Test-Path $tools) { Remove-Item $tools -Recurse -Force }
New-Item $tools -ItemType Directory -Force | Out-Null

function Download-LatestToolArchive {
  param(
    [string]$Repository,
    [string]$AssetPattern,
    [string]$Destination
  )

  $release = Invoke-RestMethod -Uri "https://api.github.com/repos/$Repository/releases/latest" -Headers @{ 'User-Agent' = 'spadd-installer' }
  $asset = $release.assets | Where-Object { $_.name -match $AssetPattern } | Select-Object -First 1
  if (-not $asset) { throw "Could not locate $AssetPattern in $Repository latest release." }
  $archivePath = Join-Path $env:TEMP $asset.name
  Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $archivePath -UseBasicParsing
  New-Item $Destination -ItemType Directory -Force | Out-Null
  Expand-Archive -Path $archivePath -DestinationPath $Destination -Force
  Remove-Item $archivePath -Force
}

# Bundle portable, per-user tools. No MSI or machine-wide installation is used
# on the deployment machine.
Download-LatestToolArchive 'git-for-windows/git' 'MinGit-.*-64-bit\.zip$' (Join-Path $tools 'git')
Download-LatestToolArchive 'astral-sh/uv' 'uv-x86_64-pc-windows-msvc\.zip$' (Join-Path $tools 'uv')

Push-Location $ui
try {
  if (-not $SkipNpmInstallAndSbom) { npm ci }
  npm run build:engine
} finally { Pop-Location }

$public = Join-Path $engine 'public'
if (Test-Path $public) { Remove-Item $public -Recurse -Force }
Copy-Item (Join-Path $ui 'dist') $public -Recurse

Push-Location $engine
try {
  if (-not $SkipNpmInstallAndSbom) { npm ci }
  foreach ($directory in @('defaults', 'extensions', 'overlays', 'presets')) {
    if (-not (Test-Path (Join-Path $engine $directory))) {
      throw "Required executable asset directory is missing: engine\$directory"
    }
  }
  npm run build:binary
  if (-not $SkipNpmInstallAndSbom) {
    npm run sbom
    npm run sbom:report
  }
  npm prune --omit=dev
} finally { Pop-Location }

$sdkPlatformPackage = Join-Path $engine 'node_modules\@github\copilot-sdk-win32-x64'
if (-not (Test-Path (Join-Path $sdkPlatformPackage 'package.json'))) {
  throw "GitHub Copilot SDK Windows runtime package is missing: $sdkPlatformPackage"
}
$stagedSdkPackageParent = Join-Path $staging 'node_modules\@github'
New-Item $stagedSdkPackageParent -ItemType Directory -Force | Out-Null
Copy-Item $sdkPlatformPackage $stagedSdkPackageParent -Recurse -Force

Copy-Item (Join-Path $engine 'spadd-engine.exe') (Join-Path $staging 'spadd-engine.exe')
Copy-Item (Join-Path $engine 'package.json') (Join-Path $staging 'package.json')
Copy-Item (Join-Path $root 'LICENSE') (Join-Path $staging 'LICENSE')
if (-not $SkipNpmInstallAndSbom) {
  Copy-Item (Join-Path $engine 'sbom.cdx.json') (Join-Path $staging 'sbom.cdx.json')
  Copy-Item (Join-Path $engine 'sbom-report.md') (Join-Path $staging 'sbom-report.md')
}
Copy-Item (Join-Path $engine 'public') (Join-Path $staging 'public') -Recurse
Copy-Item $tools (Join-Path $staging 'tools') -Recurse
Copy-Item (Join-Path $engine 'keys') (Join-Path $staging 'keys') -Recurse
Copy-Item (Join-Path $engine 'extensions') (Join-Path $staging 'extensions') -Recurse
Copy-Item (Join-Path $engine 'overlays') (Join-Path $staging 'overlays') -Recurse
Copy-Item (Join-Path $engine 'presets') (Join-Path $staging 'presets') -Recurse
Copy-Item (Join-Path $PSScriptRoot 'install.ps1') (Join-Path $staging 'install.ps1')
Copy-Item (Join-Path $PSScriptRoot 'start.ps1') (Join-Path $staging 'start.ps1')
Copy-Item (Join-Path $PSScriptRoot 'uninstall.ps1') (Join-Path $staging 'uninstall.ps1')
Compress-Archive -Path (Join-Path $staging '*') -DestinationPath $archive -CompressionLevel Optimal
Write-Host "Installer bundle created: $archive"
