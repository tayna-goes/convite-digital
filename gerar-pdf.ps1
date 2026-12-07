
$root = $PSScriptRoot
$out  = Join-Path $root "convite-previa.pdf"
$tmp  = Join-Path $root "_pdf.html"
$prof = Join-Path $env:TEMP "convite-pdf-perfil"

$html = [IO.File]::ReadAllText((Join-Path $root "index.html")) -replace ' loading="lazy"', ''
[IO.File]::WriteAllText($tmp, $html, (New-Object System.Text.UTF8Encoding $false))

$browser = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
             "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
             "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
$src = "file:///" + $tmp.Replace([char]92, [char]47)
$a = @("--headless=new", "--disable-gpu", "--no-first-run", "--user-data-dir=`"$prof`"", "--no-pdf-header-footer",
       "--virtual-time-budget=15000", "--print-to-pdf=`"$out`"", "`"$src`"")
Start-Process -FilePath $browser -ArgumentList $a -Wait -WindowStyle Hidden
Remove-Item $tmp
Write-Host "PDF gerado: $out"
