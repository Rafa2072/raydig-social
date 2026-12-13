// RAYDIG Backend — Servidor de presencia en tiempo real (Cloudflare Worker + Durable Object)
// Codigo abierto de la casa: cualquiera puede leerlo en este repositorio.
// Sin datos inventados: /api/online solo lista conexiones WebSocket REALES y vivas.
export class PresenceRoom {
  constructor() {
    this.sockets = new Map(); // id -> {id, name, country, connectedAt, ws}
  }
  list() {
    return [...this.sockets.values()].map(({ ws, ...info }) => info);
  }
  broadcast(obj) {
    const txt = JSON.stringify(obj);
    for (const entry of this.sockets.values()) {
      try { entry.ws.send(txt); } catch (e) {}
    }
  }
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname.endsWith('/online')) {
      return Response.json(
        { ok: true, count: this.sockets.size, connections: this.list(), time: new Date().toISOString() },
        { headers: { 'Access-Control-Allow-Origin': '*' } }
      );
    }
    // Solo humanos en navegador: fuera bots, scripts y navegadores de prueba
    const ua = req.headers.get('User-Agent') || '';
    if (!ua || /bot|crawler|spider|curl|wget|python|node|headless|puppeteer|playwright|selenium/i.test(ua)) {
      return Response.json(
        { ok: false, error: 'Solo personas reales en su navegador: los bots no entran a RAYDIG 🤖🚫' },
        { status: 403, headers: { 'Access-Control-Allow-Origin': '*' } }
      );
    }
    // Nueva conexion WebSocket (una persona real abriendo la pagina)
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    server.accept();
    const info = {
      id: crypto.randomUUID(),
      name: (url.searchParams.get('name') || 'Invitado/a').slice(0, 40),
      country: (url.searchParams.get('country') || '').slice(0, 8).toUpperCase(),
      connectedAt: new Date().toISOString(),
    };
    this.sockets.set(info.id, { ...info, ws: server });
    server.send(JSON.stringify({ type: 'welcome', you: info, online: this.list() }));
    this.broadcast({ type: 'join', connection: info, online: this.list() });
    server.addEventListener('message', (e) => {
      try {
        const m = JSON.parse(e.data);
        if (m.type === 'ping') server.send(JSON.stringify({ type: 'pong', online: this.list() }));
      } catch (err) {}
    });
    const cleanup = () => {
      if (this.sockets.delete(info.id)) {
        this.broadcast({ type: 'leave', connection: info, online: this.list() });
      }
    };
    server.addEventListener('close', cleanup);
    server.addEventListener('error', cleanup);
    return new Response(null, { status: 101, webSocket: client });
  }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const cors = { 'Access-Control-Allow-Origin': '*' };
    if (url.pathname === '/api/health') {
      return Response.json({ ok: true, service: 'RAYDIG Backend', time: new Date().toISOString() }, { headers: cors });
    }
    if (url.pathname === '/api/online' || url.pathname === '/ws') {
      const id = env.PRESENCE.idFromName('sala-global');
      return env.PRESENCE.get(id).fetch(req);
    }
    return Response.json({
      ok: true,
      service: 'RAYDIG Backend (codigo en github.com/Rafa2072/raydig-social/backend)',
      endpoints: ['/api/health', '/api/online', '/ws?name=Tu%20Nombre&country=CL'],
    }, { headers: cors });
  },
};
