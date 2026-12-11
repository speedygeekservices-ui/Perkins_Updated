import http from 'node:http';
import app from '../dist/server/index.js';
const port = Number(process.env.PORT || 4173);
http.createServer(async (req,res) => { try { const response = await app.fetch(new Request(`http://localhost:${port}${req.url}`, { headers: { accept: req.headers.accept ?? 'text/html' } }), {}); res.writeHead(response.status,Object.fromEntries(response.headers)); res.end(Buffer.from(await response.arrayBuffer())); } catch {res.writeHead(500);res.end();} }).listen(port,'127.0.0.1');
