/**
 * Server Lokal Ringan untuk Aplikasi Agenda & Presensi Guru
 * SMK Negeri 2 Wonogiri
 * Menggunakan Node.js bawaan tanpa dependensi pihak ketiga.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { exec } = require('child_process');

const PORT = process.env.PORT || 3000;
const ROOT_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  let reqPath = decodeURI(req.url.split('?')[0]);
  if (reqPath === '/' || reqPath === '') {
    reqPath = '/index.html';
  }

  const filePath = path.join(ROOT_DIR, reqPath);

  // Mencegah directory traversal
  if (!filePath.startsWith(ROOT_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache'
    });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  const url = `http://localhost:${PORT}`;
  const nets = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        ips.push(net.address);
      }
    }
  }

  console.log(`====================================================`);
  console.log(`   APLIKASI AGENDA, PRESENSI & NILAI GURU`);
  console.log(`   SMK NEGERI 2 WONOGIRI`);
  console.log(`====================================================`);
  console.log(`💻 Akses dari Laptop / Komputer : ${url}`);
  if (ips.length > 0) {
    ips.forEach(ip => {
      console.log(`📱 Akses dari HP Android        : http://${ip}:${PORT}`);
    });
    console.log(`   (Pastikan HP Android & Laptop berada di Wi-Fi / Hotspot yang sama)`);
  }
  console.log(`====================================================`);
  console.log(`Tekan Ctrl+C untuk menghentikan server.`);

  // Buka otomatis di browser default Windows
  exec(`start ${url}`);
});
