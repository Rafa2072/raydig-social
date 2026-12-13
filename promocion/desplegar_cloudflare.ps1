Write-Host '=== RAFAMATICO: espejo Cloudflare Pages ===' -ForegroundColor Cyan
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User') + ';' + (Join-Path $env:APPDATA 'npm')
$site = Join-Path (Split-Path $PSScriptRoot -Parent) 'sitio_para_publicar'
Write-Host '[1/2] Iniciando sesion en Cloudflare (se abre el navegador: pulsa Autorizar)...' -ForegroundColor Yellow
wrangler.cmd login
Write-Host '[2/2] Desplegando a Cloudflare Pages (proyecto rafamatico)...' -ForegroundColor Yellow
wrangler.cmd pages deploy $site --project-name rafamatico --branch main --commit-dirty=true
Write-Host 'LISTO! Tu espejo quedo en https://rafamatico.pages.dev/' -ForegroundColor Green
Start-Process 'https://rafamatico.pages.dev/Rafamatico.html?jugar=damas'
Pause
