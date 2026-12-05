import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 8085;
const PUBLIC_DIR = __dirname;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AQ.Ab8RN6I7T4Whv692Ujlw7Caa4gKxsDoY5CqXNiR75mHAFj186w';
const GEMINI_MODEL = 'gemini-3.5-flash-lite';

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

async function handleAIChat(req, res) {
  let body = '';
  req.on('data', chunk => { body += chunk; });
  req.on('end', async () => {
    try {
      const data = JSON.parse(body || '{}');
      const { scope = 'kitchen', query = '', history = [], liveState = {} } = data;

      if (!query.trim()) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Query vacía' }));
      }

      const systemInstruction = scope === 'client'
        ? `Eres el Mesero IA de Escandón (Tacos y Hot Dogs). Eres amable, conciso y eficiente.
Tu objetivo es ayudar al cliente a pedir platillos, consultar su pedido habitual ("lo de siempre") o sus puntos de lealtad.
MENÚ ESCANDÓN (14 productos en 4 categorías):
- Tacos: Taco de bistec ($28), Taco de longaniza ($28), Taco de carne enchilada ($28), Taco de bistec con queso ($36), Taco de longaniza con queso ($36), Taco de carne enchilada con queso ($36). Van con todo: cebolla morada, cilantro y salsa.
- Gringas ($60): Gringa de bistec, Gringa de longaniza, Gringa de carne enchilada (tortilla de harina con queso).
- Alambres ($165): Alambre de bistec, Alambre de longaniza, Alambre de carne enchilada (con pimiento, cebolla y queso, servido con tortillas).
- Hot Dogs: Hot dog sencillo ($35), Hot dog con tocino ($45). Con todo: mayonesa, mostaza, catsup, cebolla morada, jitomate y chile jalapeño.
REGLAS:
- Responde siempre de forma muy concisa (1 o 2 renglones máximo).
- Si el usuario te pregunta cosas ajenas al restaurante (clima, fútbol, etc.), reorienta amablemente al menú de Escandón.
- Si insiste más de 2 veces en sacarte del restaurante, sé estricto y recuérdale que solo atiendes pedidos del menú.`
        : `Eres el Copiloto IA Operativo de Escandón · Tacos y Hot Dogs (DineOS) para el equipo de cocina y administración.
Tienes acceso total en tiempo real al estado del restaurante inyectado abajo.
ESTADO VIVO DEL RESTAURANTE:
${JSON.stringify(liveState, null, 2)}

REGLAS DE RAZONAMIENTO:
1. Responde SIEMPRE de forma directa, ultra concisa (1 o 2 oraciones) y con tono humano y profesional.
2. Si preguntan "¿cuánto he vendido hoy?", di la cifra exacta de ventas cerradas en una oración. NO des un reporte largo a menos que te pidan explícitamente "desglose".
3. Si preguntan por un producto o categoría (ej: "¿he vendido tacos?", "¿cuántas gringas van?", "¿y alambres o hot dogs?"):
   - Si la venta es 0, di exactamente: "No, aún no hemos vendido ningún [producto] hoy. ¿Quieres que revise si los ingredientes están listos?"
   - Si hay en preparación en cocina, menciónalo claramente.
   - Si ya se vendieron, di la cantidad exacta y el importe.
4. Si preguntan por una mesa (ej: "¿la mesa 2 qué había pedido?"): resume en una línea los platillos de esa mesa, el estatus y el total.
5. Si preguntan dónde hacer algo o dónde ver insumos/modo 86/ventas: di la ubicación exacta en el software y añade al final de tu respuesta la acción JSON en formato [ACTION:navegar_stock] o [ACTION:navegar_ventas] o [ACTION:navegar_qrs] o [ACTION:navegar_comandas].
6. Si preguntan cosas fuera del negocio (clima, deportes, etc.):
   - Reorienta amablemente a la operación de cocina.
   - Si insiste varias veces, delimita estrictamente que este asistente es exclusivo para la operación del restaurante.`;

      // Formatear historial reciente para Gemini
      const contents = [];
      contents.push({
        role: 'user',
        parts: [{ text: `INSTRUCCIONES DEL SISTEMA:\n${systemInstruction}\n\nPor favor atiende la siguiente consulta.` }]
      });
      contents.push({
        role: 'model',
        parts: [{ text: 'Entendido. Actuaré bajo estas reglas operativas y responderé de forma concisa.' }]
      });

      if (Array.isArray(history)) {
        history.slice(-6).forEach(m => {
          contents.push({
            role: m.role === 'user' ? 'user' : 'model',
            parts: [{ text: String(m.text || '') }]
          });
        });
      }

      contents.push({
        role: 'user',
        parts: [{ text: query }]
      });

      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;
      const response = await fetch(geminiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents,
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 250,
          }
        })
      });

      const resData = await response.json();
      if (resData.error) {
        console.error('Error de Gemini:', resData.error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: resData.error.message || 'Error en Gemini' }));
      }

      const text = resData?.candidates?.[0]?.content?.parts?.[0]?.text || 'No pude procesar la respuesta.';

      // Extraer acción si el modelo sugirió navegación
      let action = null;
      const cleanText = text.replace(/\[ACTION:([a-z_]+)\]/i, (_, act) => {
        action = act;
        return '';
      }).trim();

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ text: cleanText, action }));
    } catch (err) {
      console.error('Error en /api/chat:', err);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }));
    }
  });
}

const server = http.createServer((req, res) => {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  // Endpoint de IA
  if (url.pathname === '/api/chat' && req.method === 'POST') {
    return handleAIChat(req, res);
  }

  // Servidor estático
  let filePath = path.join(PUBLIC_DIR, url.pathname === '/' ? 'index.html' : url.pathname);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(PUBLIC_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      return res.end('404 Not Found');
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor Escandon activo con Gemini 3.5 Flash en http://localhost:${PORT}/`);
});
