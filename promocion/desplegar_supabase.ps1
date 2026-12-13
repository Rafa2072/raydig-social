Write-Host '=== SUPABASE RAFAMATICO: login y creacion automatica ===' -ForegroundColor Cyan
$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User') + ';' + (Join-Path $env:APPDATA 'npm')
Write-Host '[1/2] Login en Supabase (se abre el navegador: pulsa Autorizar)...' -ForegroundColor Yellow
supabase.cmd login
Write-Host '[2/2] Creando proyecto, base de datos y claves...' -ForegroundColor Yellow
python (Join-Path $PSScriptRoot 'crear_supabase.py')
Write-Host 'Si arriba dice SUPABASE_LISTO, avisa a tu asistente: listo supabase' -ForegroundColor Green
Pause
