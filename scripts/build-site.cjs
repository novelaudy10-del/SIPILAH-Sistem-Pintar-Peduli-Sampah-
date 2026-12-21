// Keep Vercel's static output and the offline game on the same file list.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const list = sw.match(/\bconst\s+files\s*=\s*(\[[\s\S]*?\]);/);
if (!list) throw new Error('Daftar aset di sw.js tidak ditemukan.');
const assets = new Set(JSON.parse(list[1]));
if (!assets.has('index.html')) throw new Error('index.html belum terdaftar.');
assets.add('sw.js');
assets.add('assets/suara/ATRIBUSI.md');
for (const name of fs.readdirSync(path.join(root, 'assets/vendor'))) {
  if (name.endsWith('.LICENSE')) assets.add('assets/vendor/' + name);
}
for (const file of assets) {
  if (!/^(?:(?:assets|css|js)\/[\w./-]+|index\.html|manifest\.json|favicon\.ico|sw\.js)$/.test(file)
      || file.split('/').includes('..')) throw new Error('Berkas di luar paket game: ' + file);
  const target = path.join(out, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(root, file), target);
}
console.log('SIPILAH siap terbit dengan ' + assets.size + ' berkas.');
