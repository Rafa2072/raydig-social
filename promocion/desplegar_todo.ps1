# Rafamatico - Despliegue total en los 3 espejos (Netlify + Surge + Cloudflare)
# Uso: doble clic o clic derecho > Ejecutar con PowerShell. No requiere claves nuevas (sesiones ya guardadas).
$ErrorActionPreference = 'Continue'
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User') + ';' + (Join-Path $env:APPDATA 'npm')
$site = Join-Path (Split-Path $PSScriptRoot -Parent) 'sitio_para_publicar'
Push-Location $site
Write-Host '[1/3] Netlify...' -ForegroundColor Cyan
netlify.cmd link --name rafamatico
netlify.cmd deploy --dir . --prod --message 'Rafamatico actualizacion completa'
if (Test-Path "$site\.netlify") { Remove-Item "$site\.netlify" -Recurse -Force }
Write-Host '[2/3] Surge...' -ForegroundColor Cyan
surge.cmd . rafamatico.surge.sh
Write-Host '[3/3] Cloudflare Pages...' -ForegroundColor Cyan
wrangler.cmd pages deploy . --project-name rafamatico --branch main --commit-dirty=true
Pop-Location
Write-Host 'LISTO! Tu app quedo viva en los 3 espejos:' -ForegroundColor Green
Write-Host '  https://rafamatico.netlify.app/Rafamatico.html?jugar=damas'
Write-Host '  https://rafamatico.pages.dev/Rafamatico.html?jugar=damas'
Write-Host '  https://rafamatico.surge.sh/Rafamatico.html?jugar=damas'
