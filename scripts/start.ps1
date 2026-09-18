$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$env:NODE_ENV = 'production'
Set-Location $root
& (Join-Path $root 'spadd-engine.exe')
