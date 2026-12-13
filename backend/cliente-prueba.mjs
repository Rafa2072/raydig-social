// Cliente de prueba (debe ser BLOQUEADO por ser bot): se conecta al backend RAYDIG como una persona real,
// verifica que el servidor la registra y muestra la lista en vivo. Uso: node cliente-prueba.mjs
const HOST = process.argv[2] || 'raydig-backend.raydig.workers.dev';
const base = 'https://' + HOST;

const antes = await (await fetch(base + '/api/online')).json();
console.log('Conectados ANTES:', antes.count, JSON.stringify(antes.connections));

const ws = new WebSocket('wss://' + HOST + '/ws?name=Socio%20Prueba&country=CL');
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
ws.onmessage = (ev) => console.log('SERVIDOR DICE:', ev.data.slice(0, 220));

await new Promise((r) => setTimeout(r, 1200));
const durante = await (await fetch(base + '/api/online')).json();
console.log('Conectados DURANTE:', durante.count, JSON.stringify(durante.connections));

ws.close();
await new Promise((r) => setTimeout(r, 1200));
const despues = await (await fetch(base + '/api/online')).json();
console.log('Conectados DESPUES:', despues.count, JSON.stringify(despues.connections));
