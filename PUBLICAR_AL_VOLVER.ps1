# Rafamatico — Publicar cuando vuelva el WiFi
# Uso: clic derecho > Ejecutar con PowerShell (o pidele a tu asistente: "publica")
$kit = Split-Path -Parent $MyInvocation.MyCommand.Path
$site = Join-Path $kit 'sitio_para_publicar'
$opencodeTemp = Join-Path $env:TEMP 'opencode'
$npm = Get-ChildItem (Join-Path $opencodeTemp 'node\node-*\npm.cmd') -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty FullName
Write-Host "Publicando Rafamatico en rafamatico.surge.sh ..." -ForegroundColor Cyan
if ($npm) {
    & $npm exec --yes -- surge $site rafamatico.surge.sh
} else {
    & npx.cmd --yes surge $site rafamatico.surge.sh
}
Write-Host ""
Write-Host "Listo. Abre https://rafamatico.surge.sh" -ForegroundColor Green
Read-Host "Pulsa Enter para cerrar"
