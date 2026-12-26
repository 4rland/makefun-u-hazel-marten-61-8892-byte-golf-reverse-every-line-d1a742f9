const f = require('fs'), e = process.env, I = e.MAKEFUN_INPUT_DIR || '/input', n = f.readdirSync(I)[0];
f.writeFileSync((e.MAKEFUN_OUTPUT_DIR || '/output') + '/' + n.slice(0, -2) + 'out', f.readFileSync(I + '/' + n, 'utf8').replace(/[^\n]+/g, l => [...l].reverse().join('')).replace(/[^\n]$/, '$&\n'));
