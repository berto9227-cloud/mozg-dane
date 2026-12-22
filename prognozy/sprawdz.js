// Sprawdzenie podpisów: node prognozy/sprawdz.js — dla każdej strategii łańcuch skrótów SHA-256 musi się zgadzać.
// Każdy wpis zawiera skrót poprzedniego wpisu tej samej strategii, więc zmiana składu po fakcie psuje cały łańcuch.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const canon = v => Array.isArray(v) ? '[' + v.map(canon).join(',') + ']' : v && typeof v === 'object' ? '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}' : JSON.stringify(v);
const body = r => canon({ sid: r.sid, ym: r.ym, d: r.d, pxd: r.pxd, gen: r.gen, ver: r.ver, set: r.set, picks: r.picks, etf: r.etf, why: r.why, prev: r.prev });
const dir = __dirname, all = fs.readdirSync(dir).filter(f => /^\d{4}-\d{2}\.json$/.test(f)).sort().flatMap(f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
const by = {}; all.forEach(r => (by[r.sid] = by[r.sid] || []).push(r)); let bad = 0, n = 0;
for (const [sid, L] of Object.entries(by)) { L.sort((a, b) => a.d < b.d ? -1 : 1); let prev = 'START';
  for (const r of L) { n++; const h = crypto.createHash('sha256').update(body(r)).digest('hex'); if (h !== r.hash || r.prev !== prev) { bad++; console.log('BŁĄD', sid, r.ym, h !== r.hash ? 'skrót' : 'łańcuch'); } prev = r.hash; } }
console.log(bad ? `${bad} z ${n} wpisów NIE zgadza się` : `OK: ${n} wpisów, ${Object.keys(by).length} strategii — wszystkie podpisy się zgadzają`); process.exit(bad ? 1 : 0);
