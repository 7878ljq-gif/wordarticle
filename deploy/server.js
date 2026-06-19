const http = require('http');
const fs = require('fs');
const path = require('path');
const PORT = 3456;
const DEPLOY = 'C:\\Users\\LENOVO\\deploy';

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

http.createServer((req, res) => {
  let filePath = req.url === '/' ? '/index.html' : req.url.split('?')[0];
  const fullPath = path.join(DEPLOY, filePath);
  if (!fs.existsSync(fullPath)) { res.writeHead(404); return res.end('404'); }
  res.writeHead(200, { 'Content-Type': mime[path.extname(fullPath)] || 'text/plain' });
  fs.createReadStream(fullPath).pipe(res);
}).listen(PORT, () => console.log('SERVER_READY:' + PORT));
