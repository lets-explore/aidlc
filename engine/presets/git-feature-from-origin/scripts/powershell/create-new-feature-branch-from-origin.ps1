#!/usr/bin/env pwsh
[CmdletBinding()]
param(
    [switch]$Json,
    [switch]$Timestamp,
    [string]$ShortName,
    [long]$Number = 0,
    [string]$BaseBranch = '',
    [Parameter(Position = 0, ValueFromRemainingArguments = $true)]
    [string[]]$FeatureDescription
)
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false

if (-not $BaseBranch -and $env:GIT_BASE_BRANCH) {
    $BaseBranch = $env:GIT_BASE_BRANCH.Trim()
}

$repoRoot = (& git rev-parse --show-toplevel 2>$null | Out-String).Trim()
if ($LASTEXITCODE -ne 0 -or -not $repoRoot) {
    throw 'Current directory is not a Git repository.'
}
Set-Location $repoRoot

if (-not $BaseBranch) {
    $remoteHead = & git ls-remote --symref origin HEAD 2>$null
    if ($LASTEXITCODE -eq 0) {
        foreach ($line in $remoteHead) {
            if ($line -match '^ref:\s+refs/heads/(.+)\s+HEAD$') {
                $BaseBranch = $Matches[1]
                break
            }
        }
    }
}
if (-not $BaseBranch) {
    $originHead = (& git symbolic-ref --quiet --short refs/remotes/origin/HEAD 2>$null | Out-String).Trim()
    if ($LASTEXITCODE -eq 0 -and $originHead -match '^origin/(.+)$') {
        $BaseBranch = $Matches[1]
    }
}
if (-not $BaseBranch) {
    $upstream = (& git rev-parse --abbrev-ref --symbolic-full-name '@{upstream}' 2>$null | Out-String).Trim()
    if ($LASTEXITCODE -eq 0 -and $upstream -match '^origin/(.+)$') {
        $BaseBranch = $Matches[1]
    }
}
if (-not $BaseBranch) {
    throw 'Could not determine the origin base branch. Set GIT_BASE_BRANCH explicitly.'
}
if ([string]::IsNullOrWhiteSpace($BaseBranch) -or $BaseBranch.StartsWith('-')) {
    throw 'Base branch must be a non-empty Git branch name.'
}

& git check-ref-format --branch $BaseBranch *> $null
if ($LASTEXITCODE -ne 0) {
    throw "Invalid base branch name: $BaseBranch"
}

$baseRef = "refs/remotes/origin/$BaseBranch"
$refspec = "+refs/heads/${BaseBranch}:${baseRef}"
& git fetch --prune origin $refspec
if ($LASTEXITCODE -ne 0) {
    throw "Failed to fetch origin/$BaseBranch; no branch was created."
}
& git show-ref --verify --quiet $baseRef
if ($LASTEXITCODE -ne 0) {
    throw "Fetched remote branch origin/$BaseBranch was not found; no branch was created."
}

$generator = Join-Path $repoRoot '.specify/extensions/git/scripts/powershell/create-new-feature-branch.ps1'
if (-not (Test-Path -LiteralPath $generator -PathType Leaf)) {
    throw "Git extension branch generator was not found: $generator"
}

$generatorArgs = @{
    Json = $true
    DryRun = $true
}
if ($ShortName) { $generatorArgs.ShortName = $ShortName }
if ($PSBoundParameters.ContainsKey('Number')) { $generatorArgs.Number = $Number }
if ($Timestamp) { $generatorArgs.Timestamp = $true }
if ($FeatureDescription) { $generatorArgs.FeatureDescription = $FeatureDescription }

$generatorOutput = & $generator @generatorArgs
if ($LASTEXITCODE -ne 0) {
    throw 'Git extension failed to generate a feature branch name.'
}
try {
    $branchInfo = ConvertFrom-Json -InputObject ($generatorOutput -join "`n")
    if ($branchInfo -is [array]) { $branchInfo = $branchInfo[0] }
} catch {
    throw "Git extension returned invalid JSON while generating the feature branch name: $($_.Exception.Message)"
}

$branchName = [string]$branchInfo.BRANCH_NAME
$featureNumber = [string]$branchInfo.FEATURE_NUM
if (-not $branchName) {
    throw 'Git extension returned an empty branch name; no branch was created.'
}

$checkoutOutput = & git checkout -b $branchName $baseRef 2>&1 | Out-String
if ($LASTEXITCODE -ne 0) {
    throw "Failed to create '$branchName' from origin/$BaseBranch. $($checkoutOutput.Trim())"
}

$result = [ordered]@{
    BRANCH_NAME = $branchName
    FEATURE_NUM = $featureNumber
}
if ($Json) {
    $result | ConvertTo-Json -Compress
} else {
    Write-Output "BRANCH_NAME: $branchName"
    Write-Output "FEATURE_NUM: $featureNumber"
}