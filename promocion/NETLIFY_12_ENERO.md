# Netlify — actualizar el mismo link el 12 de enero de 2027

- Link compartido (el de siempre): https://rafamatico.netlify.app/Rafamatico.html?jugar=damas
- Estado al 13-dic-2026: el link está VIVO (HTTP 200) con el juego completo, porque Netlify mantiene los sitios publicados con créditos operacionales.
- Bloqueo: plan Free = 300 créditos/mes. Consumo real del ciclo: 20 despliegues de producción × 15 créditos = 300. Sin créditos de producción no hay deploys nuevos hasta la renovación.
- Renovación: 12 de enero de 2027 (período siguiente según panel de billing).
- Acción automática programada (OpenCode): 12-ene-2027 12:00 America/Santiago — verificar créditos, hacer SOLO UN deploy de producción y verificar en vivo que la página contiene `.supabase.co` y `wss://*.supabase.co`.
- Manual si se necesita: desde `sitio_para_publicar`, `netlify.cmd link --name rafamatico` y `netlify.cmd deploy --dir . --prod` (con %APPDATA%\npm en el PATH), o `promocion\desplegar_todo.ps1`.
- Lección de costos: cada deploy de producción en Netlify = 15 créditos. Desplegar a Netlify solo en lotes; el desarrollo diario va a Cloudflare/Surge (sin este costo).
- Mientras tanto, la versión con chat real de Supabase está viva en:
  - https://rafamatico.pages.dev/Rafamatico.html?jugar=damas
  - https://rafamatico.surge.sh/Rafamatico.html?jugar=damas
