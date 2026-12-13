# RAYDIG — Arquitectura Backend

## Capas
1. **Frontend (PWA estatica):** Cloudflare Pages (principal) + Surge + Netlify (espejo). HTML/CSS/JS por archivo, Service Worker v45+ sin skipWaiting (actualizaciones nunca interrumpen partidas). CSP estricta por cabecera en /red-social.
2. **Backend (Supabase):** Postgres + Auth anonimo + Storage + Realtime. Un solo proyecto para Rafamático (sala/damas) y RAYDIG Social.
3. **Redaccion diaria:** automatizacion diaria 08:00 America/Santiago que busca noticias reales (web) y publica en social_news como Editor RAYDIG. El tiempo se actualiza en vivo desde Open-Meteo cada 30 min.

## Tablas (todas con Row Level Security)
| Tabla | Uso | Seguridad |
|---|---|---|
| profiles | Personas reales, pais, edad e intereses | Lectura publica de columnas visibles; escritura solo propia |
| profile_invites | Quien te invito (confidencial) | Solo el dueno la lee/escribe |
| sala_messages | Sala unica de chat + fotos/videos (media_url) | Insertar solo como uno mismo; trigger anti-insultos/telefonos |
| social_posts | Muro con fotos/videos | Igual: solo propias, moderacion en servidor |
| social_dms | Mensajes privados (telefonos solo aqui) | Solo emisor/destinatario leen |
| social_likes / social_follows / social_reactions | Interacciones | Solo propias |
| social_news | Noticias Chile/Venezuela/Mundo | Publicar solo Editor/Moderador/RAYDIG; lectura publica |
| user_xp | XP en servidor | Sin escritura directa: solo RPCs own-row |

## Funciones backend (RPC)
- `raydig_add_xp(p_points 0..100)` — suma XP del usuario; valida sesion y rango (anti-trampa).
- `raydig_daily_reward()` — +50 XP una vez al dia (hora Santiago), idempotente.
- `raydig_trending(horas)` — conteo de mensajes por sala en DB.
- `raydig_stats()` — contadores del sistema (solo authenticated).
- Triggers `raydig_mod_*` — bloquean insultos/lenguaje sexual/discriminatorio y telefonos en espacios publicos **en el servidor**, aunque llamen directo a la API.

## Almacenamiento
Bucket publico `social-media` (lectura publica, subida solo a tu carpeta `<tu-uid>/...`, tope 25 MB, fotos y videos).

## Claves
- La anon key es publica por diseno: la seguridad real son RLS + triggers + RPCs validadas. Nunca publicar la key service_role ni el token de administracion.

## Despliegue
`desplegar_todo.ps1` / comandos manuales: Surge + Cloudflare Pages (Netlify programado 12-ene-2027 por creditos). Subir version del Service Worker en cada cambio.
