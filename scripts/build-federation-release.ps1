param(
  [ValidateSet('loja', 'fidelidade')]
  [string[]]$Remote = @('loja', 'fidelidade')
)

# Gera os remotes em modo de producao, em build/federation/<remote>/android.
# O remote de demonstracao fica de fora: a tela dele so existe em desenvolvimento.
$ErrorActionPreference = 'Stop'
$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..')

Push-Location $repoRoot
try {
  foreach ($name in $Remote) {
    # O Re.Pack 5.5.1 termina com codigo 0 mesmo quando a compilacao falha. O
    # relatorio do --json so e gravado quando ela da certo, entao ele e a prova.
    $report = Join-Path $repoRoot "build/federation/$name-stats.json"
    if (Test-Path $report) { Remove-Item $report }

    npx react-native bundle --platform android --dev false --config "federation/$name/rspack.config.mjs" --entry-file "src/modules/$name/index.tsx" --json $report
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path $report)) { throw "Build do remote $name falhou." }
  }
} finally {
  Pop-Location
}
