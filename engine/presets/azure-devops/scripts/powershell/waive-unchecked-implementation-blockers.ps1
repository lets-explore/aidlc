[CmdletBinding(SupportsShouldProcess = $true)]
param(
    [Parameter(Mandatory = $true)]
    [string]$RunId,

    [string]$RepositoryRoot = (Get-Location).Path
)

$ErrorActionPreference = 'Stop'
$repoRoot = [System.IO.Path]::GetFullPath($RepositoryRoot)
$normalizedRunId = ([string]$RunId).Trim()
while ($normalizedRunId.Length -ge 2) {
    $firstCharacter = $normalizedRunId[0]
    $lastCharacter = $normalizedRunId[$normalizedRunId.Length - 1]
    if (($firstCharacter -eq "'" -and $lastCharacter -eq "'") -or ($firstCharacter -eq '"' -and $lastCharacter -eq '"')) {
        $normalizedRunId = $normalizedRunId.Substring(1, $normalizedRunId.Length - 2).Trim()
    } else {
        break
    }
}
if ($normalizedRunId -notmatch '^[A-Za-z0-9_-]+$') {
    throw 'Workflow run ID is required and must contain only letters, numbers, underscores, or hyphens.'
}

$featureConfigPath = Join-Path $repoRoot '.specify\feature.json'
if (-not (Test-Path -LiteralPath $featureConfigPath -PathType Leaf)) {
    throw "Active feature metadata not found at $featureConfigPath."
}

$feature = Get-Content -LiteralPath $featureConfigPath -Raw | ConvertFrom-Json
$featureDirectory = [string]$feature.feature_directory
$specsRoot = [System.IO.Path]::GetFullPath((Join-Path $repoRoot 'specs'))
$featureRoot = [System.IO.Path]::GetFullPath((Join-Path $repoRoot $featureDirectory))
$specsPrefix = $specsRoot.TrimEnd([char[]]@('\', '/')) + [System.IO.Path]::DirectorySeparatorChar
if (-not $featureRoot.StartsWith($specsPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
    throw 'Active feature directory must be inside the repository specs directory.'
}

$tasksPath = Join-Path $featureRoot 'tasks.md'
if (-not (Test-Path -LiteralPath $tasksPath -PathType Leaf)) {
    throw "Task list not found at $tasksPath. Refusing to apply the implementation override."
}

$utf8NoBom = [System.Text.UTF8Encoding]::new($false)
$waiverNote = " (Waived by feature workflow override; run $normalizedRunId)"
$lineEnding = "`n"
$tasksContent = [System.IO.File]::ReadAllText($tasksPath)
if ($tasksContent.Contains("`r`n")) { $lineEnding = "`r`n" }
$taskLines = [System.Collections.Generic.List[string]]::new()
foreach ($line in [regex]::Split($tasksContent, '\r?\n')) { $taskLines.Add($line) }

$implementationBoundary = -1
for ($index = 0; $index -lt $taskLines.Count; $index += 1) {
    if ($taskLines[$index] -match '(?i)^###\s+Implementation\s+for\s+User\s+Story\b') {
        $implementationBoundary = $index
        break
    }
}
if ($implementationBoundary -lt 0) {
    throw "Could not identify the implementation boundary in $tasksPath. Refusing to check task boxes."
}

$waivedTasks = 0
for ($index = 0; $index -lt $implementationBoundary; $index += 1) {
    $match = [regex]::Match($taskLines[$index], '^(?<prefix>\s*[-*]\s*)\[\s\](?<suffix>.*)$')
    if (-not $match.Success) { continue }
    $taskLines[$index] = '{0}[x]{1}{2}' -f $match.Groups['prefix'].Value, $match.Groups['suffix'].Value, $waiverNote
    $waivedTasks += 1
}

if ($waivedTasks -gt 0) {
    $updatedTasks = [string]::Join($lineEnding, $taskLines)
    if ($PSCmdlet.ShouldProcess($tasksPath, "Waive and check $waivedTasks prerequisite task(s) for run $normalizedRunId")) {
        [System.IO.File]::WriteAllText($tasksPath, $updatedTasks, $utf8NoBom)
    }
}

$checklistRoot = Join-Path $featureRoot 'checklists'
$checklistFiles = @()
if (Test-Path -LiteralPath $checklistRoot -PathType Container) {
    $checklistFiles = @(Get-ChildItem -LiteralPath $checklistRoot -Recurse -File -Filter '*.md')
}
$waivedChecklistItems = 0
foreach ($checklistFile in $checklistFiles) {
    $content = [System.IO.File]::ReadAllText($checklistFile.FullName)
    $fileLineEnding = if ($content.Contains("`r`n")) { "`r`n" } else { "`n" }
    $lines = [System.Collections.Generic.List[string]]::new()
    foreach ($line in [regex]::Split($content, '\r?\n')) { $lines.Add($line) }
    $fileWaivedCount = 0
    for ($index = 0; $index -lt $lines.Count; $index += 1) {
        $match = [regex]::Match($lines[$index], '^(?<prefix>\s*[-*]\s*)\[\s\](?<suffix>.*)$')
        if (-not $match.Success) { continue }
        $lines[$index] = '{0}[x]{1}{2}' -f $match.Groups['prefix'].Value, $match.Groups['suffix'].Value, $waiverNote
        $fileWaivedCount += 1
    }

    if ($fileWaivedCount -eq 0) { continue }
    $waivedChecklistItems += $fileWaivedCount
    if ($PSCmdlet.ShouldProcess($checklistFile.FullName, "Waive and check $fileWaivedCount checklist item(s) for run $normalizedRunId")) {
        [System.IO.File]::WriteAllText($checklistFile.FullName, [string]::Join($fileLineEnding, $lines), $utf8NoBom)
    }
}

Write-Output "[OVERRIDE] Run $normalizedRunId waived $waivedTasks prerequisite task(s) and $waivedChecklistItems checklist item(s). Each checked item is annotated with this run ID."