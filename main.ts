import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const file = readdirSync(process.env.MAKEFUN_INPUT_DIR)[0];
writeFileSync(process.env.MAKEFUN_OUTPUT_DIR + '/' + file.slice(0, -2) + 'out', readFileSync(process.env.MAKEFUN_INPUT_DIR + '/' + file).map(c=>(c&223)>64&&(c&223)<91?c^32:c));
