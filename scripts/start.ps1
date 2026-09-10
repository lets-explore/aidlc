$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$env:NODE_ENV = 'production'
Set-Location $root
& node (Join-Path $root 'dist\server.js')
