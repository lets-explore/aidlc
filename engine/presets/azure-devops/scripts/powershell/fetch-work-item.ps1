param(
    [string]$WorkItemNumber = 'not provided'
)

$ErrorActionPreference = 'Stop'

$WorkItemNumber = ([string]$WorkItemNumber).Trim()
while ($WorkItemNumber.Length -ge 2) {
    $firstCharacter = $WorkItemNumber[0]
    $lastCharacter = $WorkItemNumber[$WorkItemNumber.Length - 1]
    if (($firstCharacter -eq "'" -and $lastCharacter -eq "'") -or ($firstCharacter -eq '"' -and $lastCharacter -eq '"')) {
        $WorkItemNumber = $WorkItemNumber.Substring(1, $WorkItemNumber.Length - 2).Trim()
    } else {
        break
    }
}

if ([string]::IsNullOrWhiteSpace($WorkItemNumber) -or $WorkItemNumber -eq 'not provided') {
    Write-Output '[SKIP] No Azure DevOps work item was supplied.'
    exit 0
}

if ($WorkItemNumber -notmatch '^\d+$') {
    throw "Azure DevOps work item number must be numeric: $WorkItemNumber"
}

$configPath = Join-Path (Get-Location) '.speckit\ado-config.json'
if (-not (Test-Path -LiteralPath $configPath -PathType Leaf)) {
    throw "Azure DevOps configuration not found at $configPath. Add Organization and Project before starting this workflow."
}

$config = Get-Content -LiteralPath $configPath -Raw | ConvertFrom-Json
$organization = [string]$config.Organization
$project = [string]$config.Project
if ([string]::IsNullOrWhiteSpace($organization) -or [string]::IsNullOrWhiteSpace($project)) {
    throw "Azure DevOps configuration at $configPath must include Organization and Project."
}

if (-not (Get-Command az -ErrorAction SilentlyContinue)) {
    throw 'Azure CLI was not found. Install Azure CLI and retry.'
}

$patToken = [string]$env:AZURE_DEVOPS_EXT_PAT
if ([string]::IsNullOrWhiteSpace($patToken)) {
    $spaddConfigPath = Join-Path $HOME '.spadd\.configs\onboarding-config.json'
    if (Test-Path -LiteralPath $spaddConfigPath -PathType Leaf) {
        try {
            $spaddConfig = Get-Content -LiteralPath $spaddConfigPath -Raw | ConvertFrom-Json
            $patToken = [string]$spaddConfig.repositoryPat
            if ([string]::IsNullOrWhiteSpace($patToken)) {
                $patToken = [string]$spaddConfig.agenticFrameworkPat
            }
        } catch {
            throw "Unable to read the Azure DevOps PAT from SPADD configuration at $spaddConfigPath."
        }
    }
}
if ([string]::IsNullOrWhiteSpace($patToken)) {
    throw 'Azure DevOps PAT is not configured. Save repositoryPat in SPADD onboarding config and retry.'
}
$env:AZURE_DEVOPS_EXT_PAT = $patToken

$extensions = & az extension list --output json --only-show-errors 2>&1
if ($LASTEXITCODE -ne 0) {
    throw "Unable to inspect Azure CLI extensions: $($extensions -join [Environment]::NewLine)"
}
if (-not (($extensions -join [Environment]::NewLine | ConvertFrom-Json) | Where-Object { $_.name -eq 'azure-devops' })) {
    & az extension add --name azure-devops --only-show-errors
    if ($LASTEXITCODE -ne 0) {
        throw 'Unable to install the Azure DevOps Azure CLI extension.'
    }
}

$organizationUrl = if ($organization -match '^https?://') {
    $organization.TrimEnd('/')
} else {
    "https://dev.azure.com/$organization"
}

$workItemOutput = & az boards work-item show `
    --id $WorkItemNumber `
    --org $organizationUrl `
    --output json `
    --only-show-errors 2>&1
$workItemExitCode = $LASTEXITCODE
if ($workItemExitCode -ne 0) {
    throw "Unable to fetch Azure DevOps work item ${WorkItemNumber}: $($workItemOutput -join [Environment]::NewLine)"
}

$workItem = ($workItemOutput -join [Environment]::NewLine) | ConvertFrom-Json
if ([string]$workItem.id -ne $WorkItemNumber -or [string]::IsNullOrWhiteSpace([string]$workItem.fields.'System.Title')) {
    throw "Azure DevOps returned incomplete details for work item $WorkItemNumber."
}

$contextDirectory = Join-Path (Get-Location) '.specify\workflows\work-item-context'
New-Item -ItemType Directory -Path $contextDirectory -Force | Out-Null
$contextPath = Join-Path $contextDirectory "$WorkItemNumber.json"
$utf8WithoutBom = [System.Text.UTF8Encoding]::new($false)
[System.IO.File]::WriteAllText($contextPath, ($workItem | ConvertTo-Json -Depth 100), $utf8WithoutBom)
Write-Output "[OK] Fetched Azure DevOps work item $WorkItemNumber ($($workItem.fields.'System.Title')) to $contextPath"