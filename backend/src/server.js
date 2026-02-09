import http from 'node:http';

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const now = new Date().toISOString();
  const data = {
    '/health': { status: 'ok', service: 'rops-backend', time: now },
    '/version': { service: 'rops-backend', version: '0.1.0' },
    '/env': { nodeEnv: process.env.NODE_ENV || 'development', port }
  };

  const body = data[req.url];
  if (!body) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'not_found', path: req.url }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
});

server.listen(port, () => {
  console.log(`ROPS backend listening on :${port}`);
});
