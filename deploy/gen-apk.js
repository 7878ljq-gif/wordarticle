const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PORT = 3456;
const DEPLOY = 'C:\\Users\\LENOVO\\deploy';

// HTTP Server
const mime = { '.html':'text/html; charset=utf-8', '.js':'application/javascript', '.css':'text/css', '.json':'application/json', '.svg':'image/svg+xml', '.webmanifest':'application/manifest+json' };

http.createServer((req, res) => {
  let fp = req.url === '/' ? '/index.html' : req.url.split('?')[0];
  const full = path.join(DEPLOY, fp);
  if (!fs.existsSync(full)) { res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}); return fs.createReadStream(path.join(DEPLOY,'index.html')).pipe(res); }
  res.writeHead(200, {'Content-Type': mime[path.extname(full)]||'text/plain', 'Access-Control-Allow-Origin':'*'});
  fs.createReadStream(full).pipe(res);
}).listen(PORT, () => console.log('SERVER_READY'));

// Localtunnel
console.log('TUNNEL_STARTING');
const lt = spawn('npx', ['localtunnel','--port',String(PORT)], {
  stdio: ['ignore','pipe','pipe'],
  shell: true,
  env: {...process.env, PATH:'C:\\Program Files\\nodejs;'+process.env.PATH},
});

lt.stdout.on('data', d => {
  const t = d.toString();
  const m = t.match(/https:\/\/[a-z0-9-]+\.loca\.lt/);
  if (m) {
    const url = m[0];
    console.log('PUBLIC_URL:' + url);
    console.log('');
    console.log('===========================================');
    console.log('  📱  生成 APK 只需一步：');
    console.log('');
    console.log('  在浏览器打开: https://www.pwabuilder.com');
    console.log('  输入以下网址:');
    console.log('  ' + url);
    console.log('  点 Start → 等分析 → 点 Android Package → 下载 APK');
    console.log('===========================================');
    console.log('');
    console.log('  ⚠️ 关掉此窗口后网址将失效，请在此之前完成下载');
    console.log('APK_READY_URL:' + url);
  }
});
lt.stderr.on('data', d => console.error('LT:', d.toString().trim()));

console.log('Waiting for tunnel (5-15 seconds)...');
setTimeout(() => process.exit(0), 300000); // 5 min timeout
