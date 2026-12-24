param(
  [Parameter(Mandatory = $true)]
  [ValidateSet('demo', 'loja', 'fidelidade')]
  [string]$Remote
)

$ErrorActionPreference = 'Stop'
$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..')
$folder = @{ demo = 'remote'; loja = 'loja'; fidelidade = 'fidelidade' }[$Remote]
$port = @{ demo = 9001; loja = 9002; fidelidade = 9003 }[$Remote]

# So aceita conexoes da rede local quando um IP foi informado.
$bindHost = if ($env:OMNISTORE_REMOTE_HOST) { '0.0.0.0' } else { '127.0.0.1' }

Push-Location $repoRoot
try {
  npx react-native start --config "federation/$folder/rspack.config.mjs" --port $port --host $bindHost --platform android
} finally {
  Pop-Location
}
