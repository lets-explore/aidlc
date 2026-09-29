$ErrorActionPreference = "Stop"
$PSNativeCommandUseErrorActionPreference = $false

function Write-Info {
  param([string]$Message)
  Write-Host "[specify-install] $Message"
}

try {
  $engineRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
  $repoRoot = Resolve-Path (Join-Path $PSScriptRoot "../..")
  $projectRoot = $null
  foreach ($candidate in @($engineRoot, $repoRoot)) {
    if (Test-Path (Join-Path $candidate ".specify")) {
      $projectRoot = $candidate
      break
    }
  }
  if (-not $projectRoot) {
    $projectRoot = $engineRoot
  }

  $extensionName = if ($env:SPECIFY_AZDO_EXTENSION) { $env:SPECIFY_AZDO_EXTENSION } else { "azure-devops" }
  $forceExtensionInstall = $true
  if ($env:SPECIFY_FORCE_EXTENSION_INSTALL) {
    $forceExtensionInstall = @("1", "true", "yes", "on") -contains $env:SPECIFY_FORCE_EXTENSION_INSTALL.ToLowerInvariant()
  }

  $uvCmd = Get-Command uv -ErrorAction SilentlyContinue
  if (-not $uvCmd) {
    Write-Info "uv is not installed. Skipping specify-cli installation."
    exit 0
  }

  Write-Info "Installing/upgrading specify-cli to pinned release via uv tool install --upgrade..."
  uv tool install --upgrade specify-cli --from "git+https://github.com/github/spec-kit.git@v1.0.12"
  if ($LASTEXITCODE -ne 0) {
    Write-Info "uv command failed with exit code $LASTEXITCODE. Skipping failure by design."
    exit 0
  }

  Write-Info "specify-cli installation/upgrade complete."

  $specifyCmd = Get-Command specify -ErrorAction SilentlyContinue
  if (-not $specifyCmd) {
    Write-Info "specify command is not available in PATH after install. Skipping extension installation."
    exit 0
  }

  Push-Location $projectRoot
  try {
    $specifyProjectPath = Join-Path $projectRoot ".specify"
    if (-not (Test-Path $specifyProjectPath)) {
      Write-Info "No .specify directory found. Initializing project with Copilot integration..."
      & specify init --here --integration copilot --script ps --no-git --force
      if ($LASTEXITCODE -ne 0) {
        Write-Info "Project initialization failed with exit code $LASTEXITCODE. Skipping extension installation."
        exit 0
      }

      if (-not (Test-Path $specifyProjectPath)) {
        Write-Info "Project initialization completed but .specify is still missing. Skipping extension installation."
        exit 0
      }
    }

    if ($forceExtensionInstall) {
      Write-Info "Force reinstall enabled. Removing extension '$extensionName' before install..."
      & specify extension remove $extensionName --force
      if ($LASTEXITCODE -ne 0) {
        Write-Info "Extension remove command failed with exit code $LASTEXITCODE. Continuing with install attempt."
      }
    }

    Write-Info "Installing extension '$extensionName'..."
    & specify extension add $extensionName
    if ($LASTEXITCODE -ne 0) {
      Write-Info "Extension install command failed with exit code $LASTEXITCODE. Skipping failure by design."
      exit 0
    }

    Write-Info "Extension '$extensionName' installation complete."
  } finally {
    Pop-Location
  }

  exit 0
} catch {
  Write-Info "Non-fatal installer error: $($_.Exception.Message)"
  exit 0
}
