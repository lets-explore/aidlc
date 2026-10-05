param(
    [string]$RunId = ''
)

$ErrorActionPreference = 'Stop'

$repoRoot = [System.IO.Path]::GetFullPath((Get-Location).Path)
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
    throw "Task list not found at $tasksPath. Cannot review implementation blockers."
}

$tasksContent = Get-Content -LiteralPath $tasksPath -Raw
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
if ($normalizedRunId) {
    if ($normalizedRunId -notmatch '^[A-Za-z0-9_-]+$') {
        throw 'Workflow run ID contains invalid characters.'
    }

    $feedbackPath = Join-Path $repoRoot ".specify\workflows\runs\$normalizedRunId\plan-review-feedback.md"
    if (Test-Path -LiteralPath $feedbackPath -PathType Leaf) {
        $feedbackContent = Get-Content -LiteralPath $feedbackPath -Raw
        $feedbackBlocks = [regex]::Matches(
            $feedbackContent,
            '(?ms)^[ \t]*-\s*\[(?<taskId>T\d{3,})\][^\r\n]*\r?\n(?<body>.*?)(?=^[ \t]*-\s*\[T\d{3,}\]|\z)'
        )

        foreach ($feedbackBlock in $feedbackBlocks) {
            if ($feedbackBlock.Groups['taskId'].Value -ne 'T001') {
                continue
            }
            $responseMatch = [regex]::Match(
                $feedbackBlock.Groups['body'].Value,
                '(?im)^[ \t]*User Response[ \t]*-[ \t]*(?<response>[^\r\n]+)'
            )
            if (-not $responseMatch.Success) {
                continue
            }

            $response = $responseMatch.Groups['response'].Value
            $waivesLocalBuild = $response -match '(?i)\b(skip|waive|not required|not applicable|n/?a)\b' `
                -and $response -match '(?i)\b(build|compil)\w*\b' `
                -and $response -match '(?i)\b(remote|remotely|CI|pipeline)\b'
            if (-not $waivesLocalBuild) {
                continue
            }

            $taskLineMatch = [regex]::Match(
                $tasksContent,
                '(?m)^(?<prefix>[ \t]*-\s*)\[ \][ \t]*(?<taskId>T001\b)(?<rest>[^\r\n]*)(?<ending>\r?)$'
            )
            if ($taskLineMatch.Success) {
                $replacement = '{0}[x] {1}{2}{3}' -f $taskLineMatch.Groups['prefix'].Value, $taskLineMatch.Groups['taskId'].Value, $taskLineMatch.Groups['rest'].Value, $taskLineMatch.Groups['ending'].Value
                if ($replacement -notmatch '(?i)\bN/A\b') {
                    $replacement += ' (N/A: local build is managed remotely; waived per review feedback)'
                }
                $tasksContent = $tasksContent.Substring(0, $taskLineMatch.Index) + $replacement + $tasksContent.Substring($taskLineMatch.Index + $taskLineMatch.Length)
                [System.IO.File]::WriteAllText($tasksPath, $tasksContent, [System.Text.UTF8Encoding]::new($false))
                Write-Output '[OK] Marked T001 N/A because review feedback waives the local build in favor of remote builds.'
            }
            break
        }
    }
}

$implementationHeading = [regex]::Match($tasksContent, '(?im)^###\s+Implementation\s+for\s+User\s+Story\b')
if (-not $implementationHeading.Success) {
    throw 'Could not identify the implementation task boundary in tasks.md. Refusing to report an incomplete blocker list.'
}

$prerequisiteContent = $tasksContent.Substring(0, $implementationHeading.Index)
$taskPattern = '(?im)^\s*-\s*\[(?<state>[ xX])\]\s*(?<id>T\d{3,})\s+(?<description>.+?)\s*$'
$blockers = [System.Collections.Generic.List[string]]::new()
foreach ($match in [regex]::Matches($prerequisiteContent, $taskPattern)) {
    if ($match.Groups['state'].Value -match '^[xX]$') {
        continue
    }
    $blockers.Add("- [$($match.Groups['id'].Value)] $($match.Groups['description'].Value.Trim())")
}

if ($blockers.Count -eq 0) {
    Write-Output 'No incomplete prerequisite tasks were found before the implementation tasks.'
    exit 0
}

Write-Output "The following $($blockers.Count) incomplete prerequisite task(s) block implementation:"
Write-Output ($blockers -join [Environment]::NewLine)