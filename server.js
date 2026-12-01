// altare-demo-bot: zero-dependency Node demo.
// Listens on the port Altare allocates (SERVER_PORT / PORT env), falls back to 26458.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = Number(process.env.SERVER_PORT || process.env.PORT || 26458);
const HOST = '0.0.0.0';
const startedAt = Date.now();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (url.pathname === '/health') {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      service: 'altare-demo-bot',
      uptime_seconds: Math.floor((Date.now() - startedAt) / 1000),
      time: new Date().toISOString(),
    }));
    return;
  }

  if (url.pathname === '/api/demo') {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({
      service: 'altare-demo-bot',
      hosted_on: 'Altare Always Free (Stockholm)',
      features: [
        'Telegram / Discord bot hosting',
        'Uptime monitoring + alerts',
        'Scheduled jobs and webhooks',
      ],
      note: 'Demo only — no real bot token is configured on this page.',
    }));
    return;
  }

  // Static files from ./public, default to index.html
  let filePath = path.join(__dirname, 'public', url.pathname === '/' ? 'index.html' : url.pathname);
  if (!filePath.startsWith(path.join(__dirname, 'public'))) {
    res.writeHead(403); res.end('Forbidden'); return;
  }
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'content-type': 'text/plain' });
      res.end('Not found');
      return;
    }
    res.writeHead(200, { 'content-type': MIME[path.extname(filePath)] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`altare-demo-bot listening on ${HOST}:${PORT}`);
});
