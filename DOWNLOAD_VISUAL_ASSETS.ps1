$ErrorActionPreference = 'Continue'
$ProgressPreference = 'SilentlyContinue'
try { [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 } catch {}
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Assets = Join-Path $Root 'assets'
$Targets = @(
  @{ Rel='symbols/slots_symbols_sheet.png'; Url='https://img.itch.zone/aW1nLzI1NDUwMDAyLnBuZw%3D%3D/original/CgpwoV.png'; Min=12000 },
  @{ Rel='portraits/karl_marx.jpg'; Url='https://upload.wikimedia.org/wikipedia/commons/f/fc/Karl_Marx_001_%28cropped%29.jpg'; Min=8000 },
  @{ Rel='portraits/christian_lindner.jpg'; Url='https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Christian_Lindner.jpg/960px-Christian_Lindner.jpg'; Min=8000 },
  @{ Rel='portraits/alice_weidel.jpg'; Url='https://upload.wikimedia.org/wikipedia/commons/5/58/Alice_Weidel_in_2025.jpg'; Min=8000 },
  @{ Rel='portraits/friedrich_merz.jpg'; Url='https://upload.wikimedia.org/wikipedia/commons/c/cc/Friedrich_Merz_in_2026.jpg'; Min=8000 },
  @{ Rel='jonas/yacht.jpg'; Url='https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Luxury_Yacht.jpg/1280px-Luxury_Yacht.jpg'; Min=8000 },
  @{ Rel='jonas/porsche_911.jpg'; Url='https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Porsche_911_992_1.jpg/1280px-Porsche_911_992_1.jpg'; Min=8000 },
  @{ Rel='jonas/villa.jpg'; Url='https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Villa_moderniste.jpg/1280px-Villa_moderniste.jpg'; Min=8000 },
  @{ Rel='jonas/coins.jpg'; Url='https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Stacks_of_Coins.jpg/1280px-Stacks_of_Coins.jpg'; Min=8000 }
)
Write-Host ''
Write-Host 'GambleSpaß: echte Bild- und Symbol-Assets werden eingerichtet.' -ForegroundColor Gold
foreach ($item in $Targets) {
  $dest = Join-Path $Assets $item.Rel
  $dir = Split-Path -Parent $dest
  New-Item -ItemType Directory -Force -Path $dir | Out-Null
  if ((Test-Path $dest) -and ((Get-Item $dest).Length -ge $item.Min)) {
    Write-Host ('  OK  ' + $item.Rel) -ForegroundColor DarkGray
    continue
  }
  try {
    Invoke-WebRequest -Uri $item.Url -OutFile $dest -UseBasicParsing -TimeoutSec 35 -Headers @{'User-Agent'='GambleSpass-Asset-Setup/1.0'}
    if ((Test-Path $dest) -and ((Get-Item $dest).Length -ge $item.Min)) {
      Write-Host ('  OK  ' + $item.Rel) -ForegroundColor Green
    } else {
      Remove-Item $dest -ErrorAction SilentlyContinue
      Write-Host ('  FEHLER  ' + $item.Rel + ' (Datei zu klein)') -ForegroundColor Yellow
    }
  } catch {
    Write-Host ('  FEHLER  ' + $item.Rel + ': ' + $_.Exception.Message) -ForegroundColor Yellow
  }
}
Write-Host ''
Write-Host 'Setup abgeschlossen. Bei fehlenden Dateien versucht das Spiel die Online-Quelle.' -ForegroundColor Cyan
