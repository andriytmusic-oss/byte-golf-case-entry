import fs from 'fs';
const { MAKEFUN_INPUT_DIR: src, MAKEFUN_OUTPUT_DIR: dst } = process.env;
const id = fs.readdirSync(src)[0];
const buf = fs.readFileSync(src + '/' + id);
for (let i = buf.length; i--;) {
  const c = buf[i] | 32;
  if (c > 96 && c < 123) buf[i] ^= 32;
}
fs.writeFileSync(dst + '/' + id.replace('.in', '.out'), buf);
