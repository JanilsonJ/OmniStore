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
    npx react-native bundle --platform android --dev false --config "federation/$name/rspack.config.mjs" --entry-file "src/modules/$name/index.tsx"
    if ($LASTEXITCODE -ne 0) { throw "Build do remote $name falhou." }
  }
} finally {
  Pop-Location
}
