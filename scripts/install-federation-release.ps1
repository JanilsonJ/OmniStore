# Instala o host em release no modo federado. Os remotes vem do computador.
$ErrorActionPreference = 'Stop'
$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..')

foreach ($port in 9002, 9003) {
  adb reverse "tcp:$port" "tcp:$port"
  if ($LASTEXITCODE -ne 0) { throw "adb reverse falhou na porta $port. Confira 'adb devices'." }
}

$env:OMNISTORE_MODE = 'federated'
Push-Location (Join-Path $repoRoot 'android')
try {
  # --rerun: o Gradle nao sabe que OMNISTORE_MODE muda o bundle e, sem isso,
  # reaproveita o do build anterior.
  .\gradlew.bat :app:createBundleReleaseJsAndAssets --rerun :app:installRelease
  if ($LASTEXITCODE -ne 0) { throw 'Instalacao do host falhou.' }
} finally {
  Pop-Location
}
