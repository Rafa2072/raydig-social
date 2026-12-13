# Rafamatico - Lanzamiento automatizado (tus cuentas, tus manos; el resto ya esta hecho)
$ErrorActionPreference = 'SilentlyContinue'
$promo = Split-Path -Parent $MyInvocation.MyCommand.Path
$site = Join-Path (Split-Path $promo -Parent) 'sitio_para_publicar'
Write-Host '=== RAFAMATICO: lanzamiento automatico ===' -ForegroundColor Cyan

Write-Host '[1/5] Copiando descripcion de itch.io al portapapeles...'
Set-Clipboard (Get-Content (Join-Path $promo 'itch_descripcion.txt') -Raw)

Write-Host '[2/5] Abriendo Google Search Console (envia el sitemap alli)...'
Start-Process 'https://search.google.com/search-console/sitemaps?resource_id=https://rafamatico.surge.sh/'

Write-Host '[3/5] Abriendo Bing Webmaster (envia el mismo sitemap)...'
Start-Process 'https://www.bing.com/webmasters/submiturl'

Write-Host '[4/5] Abriendo itch.io para crear tu proyecto (sube itch_upload.zip + itch_cover.png)...'
Start-Process 'https://itch.io/game/new'

Write-Host '[5/5] Desplegando a Surge...'
if (Get-Command surge -ErrorAction SilentlyContinue) {
  Push-Location $site
  surge . rafamatico.surge.sh
  Pop-Location
} else {
  Write-Host 'Surge no esta instalado. Una sola vez:  npm i -g surge  y luego:  surge login' -ForegroundColor Yellow
  Write-Host 'Despues vuelve a ejecutar este script y desplegara solo.' -ForegroundColor Yellow
}
Write-Host 'Listo. Pega la descripcion en itch.io y envia el sitemap en Search Console. ¡A ser famoso, campeon!' -ForegroundColor Green
Read-Host 'Enter para cerrar'
