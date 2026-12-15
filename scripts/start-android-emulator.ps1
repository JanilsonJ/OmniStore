$ErrorActionPreference = 'Stop'

$emulatorExe = 'D:\Android\Sdk\emulator\emulator.exe'
$netsimExe = 'D:\Android\Sdk\emulator\netsimd.exe'

if (-not (Test-Path -LiteralPath $emulatorExe)) {
    throw "Android Emulator not found: $emulatorExe"
}

# The emulator process stays independent from the terminal running this script.
Start-Process -FilePath $emulatorExe -ArgumentList '@Pixel_6_API_35' -WindowStyle Hidden

# Wait for netsimd and hide its console window without stopping the process.
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class WindowTools {
    [DllImport("user32.dll")]
    public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
}
'@

$deadline = (Get-Date).AddSeconds(90)
do {
    $netsimProcesses = Get-Process -Name netsimd -ErrorAction SilentlyContinue |
        Where-Object { $_.Path -eq $netsimExe }

    if ($netsimProcesses) {
        foreach ($process in $netsimProcesses) {
            $process.Refresh()
            if ($process.MainWindowHandle -ne [IntPtr]::Zero) {
                [void][WindowTools]::ShowWindow($process.MainWindowHandle, 0)
            }
        }
        break
    }

    Start-Sleep -Milliseconds 500
} while ((Get-Date) -lt $deadline)
