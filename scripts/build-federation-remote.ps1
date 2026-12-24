param(
  [Parameter(Mandatory = $true)]
  [ValidateSet('demo', 'loja', 'fidelidade')]
  [string]$Remote
)

$ErrorActionPreference = 'Stop'
$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..')
$folder = @{ demo = 'remote'; loja = 'loja'; fidelidade = 'fidelidade' }[$Remote]
$entry = @{
  demo       = 'federation/remote/src/RemoteDemo.tsx'
  loja       = 'src/modules/loja/index.tsx'
  fidelidade = 'src/modules/fidelidade/index.tsx'
}[$Remote]
$outputDirectory = Join-Path $repoRoot "build/federation-bundle/$Remote/android"

New-Item -ItemType Directory -Path $outputDirectory -Force | Out-Null
Push-Location $repoRoot
try {
  npx react-native bundle --platform android --dev --config "federation/$folder/rspack.config.mjs" --entry-file $entry --bundle-output (Join-Path $outputDirectory 'remote.jsbundle')
  if ($LASTEXITCODE -ne 0) { throw "Build do remote $Remote falhou." }
} finally {
  Pop-Location
}
