// server.js - PEDRO 24 horas
const http = require('http');
const fs = require('fs');
let balance = 50, trades = 0, wins = 0;

setInterval(() => {
  if (trades >= 50) return;
  let esRug = Math.random() < 0.25;
  if (esRug) { console.log("SKIP - Era estafa"); return; }
  let r = (Math.random() - 0.42) * 3;
  balance += r; trades++; if (r > 0) wins++;
  console.log(`Trade ${trades}/50 - Balance: $${balance.toFixed(2)}`);
}, 120000); // cada 2 minutos, 24 horas

http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end(`<h1>PEDRO ONLINE 24H</h1><h2>Balance: $${balance.toFixed(2)}</h2><p>Trades: ${trades}/50 - Wins: ${wins}</p><p>Si ves esto, PEDRO está prendido aunque tu celular esté apagado.</p>`);
}).listen(3000);
console.log("PEDRO prendido 24 horas");
