const http = require('http');

// 設定伺服器，只要有人來訪問，就回傳這句話
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('嗨！我是你的後端伺服器！(ﾉ>ω<)ﾉ\n');
});

// 讓伺服器聽 3000 這個連接埠的聲音
server.listen(3000, () => {
  console.log('後端伺服器已經在 http://localhost:3000 跑起來囉！');
});
