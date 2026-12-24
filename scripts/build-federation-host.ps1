$ErrorActionPreference = 'Stop'
$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..')
$outputDirectory = Join-Path $repoRoot 'build/federation-bundle/host/android'

$env:OMNISTORE_MODE = 'federated'
New-Item -ItemType Directory -Path $outputDirectory -Force | Out-Null
Push-Location $repoRoot
try {
  npx react-native bundle --platform android --dev --entry-file index.js --bundle-output (Join-Path $outputDirectory 'host.jsbundle')
  if ($LASTEXITCODE -ne 0) { throw 'Build do host falhou.' }
} finally {
  Pop-Location
}
