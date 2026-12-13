# RAYDIG Backend — código visible, conexiones reales 🔌

Todo el backend de RAYDIG Social en este repositorio. Sin datos inventados:
si nadie está conectado, `/api/online` devuelve **0** — así de honesto.

## Piezas del backend (todo real, en producción)

1. **Este Worker (Cloudflare)** — `worker.js`: servidor de presencia en tiempo real.
   - `GET /api/health` → el servidor responde con su hora.
   - `GET /api/online` → **quién está conectado ahora**: nombre, país y hora de conexión.
   - `WS /ws?name=&country=` → conexión viva de cada visitante (la página se conecta sola).
2. **Supabase** (PostgreSQL + Auth anónima + Storage + Realtime) — perfiles, sala, muro,
   videos, mensajes privados, historias y XP. La configuración pública vive en
   `sitio_para_publicar/red-social.js`; la documentación de tablas está en
   `promocion/BACKEND_RAYDIG.md`. **Ningún secreto va en GitHub.**

## Ver quién está conectado AHORA (en vivo)

```bash
curl https://raydig-backend.<tu-subdominio>.workers.dev/api/online
```

## Probar una conexión real desde tu computador

```bash
cd backend && node cliente-prueba.mjs
```

Conecta un cliente falso solo para verificar, muestra la lista del servidor y se desconecta.

## Desplegar el Worker

```bash
cd backend && wrangler deploy
```

La web (`red-social.js`) se conecta sola por WebSocket al abrir la página y
muestra en la sala el contador **“🟢 Backend real: N conectados”** con datos de este servidor.
