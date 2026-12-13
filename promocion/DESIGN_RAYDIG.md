# RAYDIG Design System v47 — Identidad Aurora

## Principio
Nada de clones genéricos: identidad propia de ingeniería — noche profunda + aurora (violeta #7C3AED, magenta #EC4899, cian #06B6D4, oro #F5B301), cristal oscuro, ticker cinético y riel lateral profesional.

## Tokens (red-social.css :root)
--ink #070512 · --panel rgba(22,13,52,.78) · --line rgba(196,181,253,.22) · --txt #f5f0ff · --txt-2 #b9a8e8 · --violeta/--magenta/--cian/--oro · --aurora degradado firma.

## Componentes
Rail lateral (desktop) · Topbar cristal · Historias (anillo degradado pulsante) · Ticker · Sala única (burbuja propia degradada sin avatar, ajena cristal con avatar) · Muro (foto/video o degradado) · Actualidad (noticias + tiempo) · Laboratorio (Ruleta/Dado/Animal) · Espacio de juego (elección libre) · Conoce gente (vitrina + 🎲 descubrir) · Paneles IA/Privado.

## Movimiento
Respiración de anillos, flotación de iconos, barrido de brillo en tarjetas, degradado en movimiento en botones — todo suave y desactivado con prefers-reduced-motion.

## Arquitectura
HTML semántico por componentes · CSS por capas (base → Instagram → Aurora) · JS externo (CSP sin unsafe-inline en scripts) · Backend Supabase (RLS + RPCs) · SW v47+.
