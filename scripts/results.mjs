import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { truckMultiplier } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.regimes.map(r=>({ ...r, mult: truckMultiplier(r.void_pct/100) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['regime,void_pct,truck_multiplier', ...rows.map(r=>`${r.id},${r.void_pct},${r.mult.toFixed(2)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — E-Commerce Box Void-Air Tax', '',
  `Shipping at **45% empty void** multiplies required truck volume by **${rows[2].mult.toFixed(2)}×**; at **60% void**, it hits **${rows[3].mult.toFixed(2)}×** — putting **+${((rows[3].mult-rows[1].mult)/rows[1].mult*100).toFixed(0)}% more cube-out trucks** on the road than 20%-void box-on-demand packing.`, '',
  '## What This Calculation Cannot Say',
  '- Protective air-pillows reduce breakage claims, which can outweigh freight savings for fragile electronics.',
  '- Last-mile vans sometimes run out of driver shift hours before hitting cubic capacity.', ''
].join('\n'));
console.log('Wrote box void air results');
