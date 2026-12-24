$ErrorActionPreference = 'Stop'
$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..')

$env:OMNISTORE_MODE = 'federated'
$bindHost = if ($env:OMNISTORE_REMOTE_HOST) { '0.0.0.0' } else { '127.0.0.1' }

# Faz o localhost do emulador/aparelho apontar para o computador.
foreach ($port in 8081, 9001, 9002, 9003) {
  adb reverse "tcp:$port" "tcp:$port"
  if ($LASTEXITCODE -ne 0) { throw "adb reverse falhou na porta $port. Confira 'adb devices'." }
}

Push-Location $repoRoot
try {
  npx react-native start --port 8081 --host $bindHost --platform android
} finally {
  Pop-Location
}
