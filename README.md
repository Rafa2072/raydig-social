# RAYDIG™ Social + Rafamático 🌍✨

**La nueva forma de hacer vida social.** Una sola plataforma con red social en vivo, videos, noticias, el tiempo, juegos y aprendizaje — en español, para todo el mundo.

> RAYDIG™ (Rafael + Dignora) · Rafamático · RAYDIG Social — **Todos los derechos reservados.**
> Propiedad de **Rafael Rodrigo Carrasco Castillo** y **Dignora Pérez**. Prohibido su uso, copia o reproducción sin autorización escrita.

## 🌐 En vivo
- **Red social:** https://rafamatico.pages.dev/red-social
- **Juego y curso:** https://rafamatico.pages.dev/Rafamatico.html
- **Perfil del fundador:** https://rafamatico.pages.dev/perfil-profesional.html
- Espejos: `rafamatico.surge.sh` · `rafamatico.netlify.app`

## ✨ Qué incluye
- 💬 **Sala única en vivo 24/7** + 31 comunidades (música, deportes, cocina, viajes, amor, gamers, animales y más)
- 👤 Perfil a elección: visita, registrado, público o privado · @tu-nombre.raydig.social
- 📸🎥 Subir **fotos y videos** (hasta 25 MB) + enlaces de YouTube/Vimeo → sección **🎬 RAYDIG Videos** con seguidores
- 🔴 **En directo** + 📺 TV en vivo (señales oficiales)
- 📰 Noticias de Chile, Venezuela y el mundo con redacción diaria automática + 🌦️ el tiempo en vivo por país
- 🔔 Notificaciones, 💬 comentarios, ❤️ reacciones, 👥 seguir amigos/amigos de amigos
- 🤖 **Agente IA RAYDIG**: ayuda a conversar, elegir sala y escribir saludos
- 🔞 Contenido para adultos (18+) bloqueado hasta confirmar edad; íntimo solo en privado entre adultos, bajo responsabilidad del autor
- 🛡️ Moderador 24/7 en pantalla **y en el servidor**, reportes 🚩, anti-spam, anti-suplantación de nombres oficiales
- 🎮 Juegos: damas internacionales 10×10 con motor FMJD + IA, Comepuntos, memoria, Simón, ahorcado, reflejos y trivia
- 🐍 Curso interactivo de Python (PE1) con laboratorios ejecutables y simulacro de certificación
- 🌦️ Fondo vivo mensual (12 temas) que también cambia con el clima de tu país; pantalla del mes con fecha y año

## 🏗️ Arquitectura
```
Frontend PWA (este repo) → Supabase (Postgres + Auth + Storage + Realtime)
  · RLS en todas las tablas · RPCs validadas (XP anti-trampa, recompensa diaria)
  · Triggers de moderación en servidor · Bucket social-media (25 MB)
Despliegue: Cloudflare Pages (principal) · Surge · Netlify (espejo)
```
Detalle completo: [`promocion/BACKEND_RAYDIG.md`](promocion/BACKEND_RAYDIG.md) · Diseño: [`promocion/DESIGN_RAYDIG.md`](promocion/DESIGN_RAYDIG.md)

## 🚀 Despliega tu copia
```powershell
cd sitio_para_publicar
npx surge . rafamatico.surge.sh                                   # Surge
npx wrangler pages deploy . --project-name rafamatico --branch main  # Cloudflare
```

## ⚖️ Aviso legal
RAYDIG no se hace responsable del contenido que las personas usuarias suban, opinen o distribuyan; cada quien publica bajo su exclusiva responsabilidad. Ver el aviso completo en la red social (sección ⚖️ Legal).

> *"Somos todos extraños hasta que nos conocemos"* 💬❤️ — **Un chat para todos y para toda la vida.**
