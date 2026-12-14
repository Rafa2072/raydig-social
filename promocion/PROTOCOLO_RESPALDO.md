# 🛟 Protocolo de respaldo y despliegue — RAYDIG

**Regla de oro: ningún cambio llega a la página sin respaldo previo ni verificación.**

## Antes de cada cambio
1. `git add -A && git commit -m "estado antes de: <cambio>" && git push` + etiqueta: `git tag backup-AAAA-MM-DD && git push origin backup-AAAA-MM-DD`
2. Respaldo local completo en `Desktop\RESPALDO_RAYDIG_<fecha>\` (sitio + backend + datos, **sin secretos**).

## Al implementar
3. `node --check` en todo JS/SW modificado — si falla, **no se despliega**.
4. Probar en el navegador (CDP): 0 errores, botones clave (Reels, Crear, chat, composer, historias) responden.

## Al desplegar
5. Subir versión del Service Worker (`rafamatico-vNNN`) — el código siempre va **red primero**.
6. Verificar en vivo con `curl` + prueba de navegador. Si algo falla: revertir a la etiqueta anterior.

## Respaldo de datos (semanal)
- Exportar tablas (`profiles`, `sala_messages`, `social_posts`, `stories`, `social_dms`, `social_follows`, `social_likes`, `social_comments`, `social_notifications`, `social_reports`, `social_news`, `user_xp`) a JSON en la carpeta local de respaldo.
- Los secretos (`supabase_token.txt`, `promocion/supabase_config.json`) **nunca** van a GitHub ni a la carpeta compartida; se guardan solo en este computador.

## Restaurar
- Código: `git checkout backup-AAAA-MM-DD` o abrir la carpeta `sitio-completo` del respaldo.
- Git completo offline: `git clone respaldo.bundle`.
- Datos: importar los JSON de respaldo en Supabase.

## 🎨 Diseño congelado (v141, 30b6acb)
El dueño aprobó este diseño tal cual (cielo aurora + tarjetas oscuras + dorado RAYDIG).
**No cambiar colores ni layout sin permiso explícito del dueño.** Restaurar siempre desde `backup-v141`.
