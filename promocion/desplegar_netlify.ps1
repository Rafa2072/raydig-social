Write-Host '=== RAFAMATICO: despliegue automatico a Netlify ===' -ForegroundColor Cyan
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User') + ';' + (Join-Path $env:APPDATA 'npm')
$site = Join-Path (Split-Path $PSScriptRoot -Parent) 'sitio_para_publicar'
Write-Host '[1/3] Iniciando sesion en Netlify (se abre el navegador: pulsa Autorizar)...' -ForegroundColor Yellow
netlify.cmd login
Write-Host '[2/3] Vinculando tu sitio rafamatico...' -ForegroundColor Yellow
netlify.cmd link --name rafamatico
Write-Host '[3/3] Desplegando a produccion...' -ForegroundColor Yellow
netlify.cmd deploy --dir $site --prod --message 'Rafamatico actualizado completo damas juegos sesion viral'
Write-Host 'LISTO! Tu sitio quedo desplegado en https://rafamatico.netlify.app/' -ForegroundColor Green
Start-Process 'https://rafamatico.netlify.app/Rafamatico.html?jugar=damas'
Pause
