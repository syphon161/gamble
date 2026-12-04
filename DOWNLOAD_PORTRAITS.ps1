$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$target = Join-Path $root 'assets\portraits'
New-Item -ItemType Directory -Force -Path $target | Out-Null
$files = @(
  @{ Name='karl_marx.jpg'; Url='https://upload.wikimedia.org/wikipedia/commons/f/fc/Karl_Marx_001_%28cropped%29.jpg' },
  @{ Name='christian_lindner.jpg'; Url='https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Christian_Lindner.jpg/960px-Christian_Lindner.jpg' },
  @{ Name='alice_weidel.jpg'; Url='https://upload.wikimedia.org/wikipedia/commons/5/58/Alice_Weidel_in_2025.jpg' },
  @{ Name='friedrich_merz.jpg'; Url='https://upload.wikimedia.org/wikipedia/commons/c/cc/Friedrich_Merz_in_2026.jpg' }
)
foreach ($file in $files) {
  $path = Join-Path $target $file.Name
  Write-Host ("Lade {0} ..." -f $file.Name)
  Invoke-WebRequest -Uri $file.Url -OutFile $path -TimeoutSec 45 -Headers @{ 'User-Agent'='GambleSpass-WebEdition/9.0 (personal app)' }
  $size = (Get-Item $path).Length
  if ($size -lt 10000) { throw "Download zu klein/ungültig: $($file.Name) ($size Bytes)" }
  Write-Host ("OK: {0} ({1:N0} Bytes)" -f $file.Name, $size)
}
Write-Host 'Alle Porträts liegen jetzt lokal unter assets\portraits.'
