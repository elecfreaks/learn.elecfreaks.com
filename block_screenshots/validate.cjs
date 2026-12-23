const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const {PNG} = require(process.env.PNGJS_MODULE || path.join(process.env.LOCALAPPDATA, 'codex-playwright/node_modules/pngjs'));
const manifest = require('./manifest.json');
const problems = [], seen = new Map();
for (const item of manifest.items) {
  try {
    if (item.status !== 'success') throw new Error('status is not success');
    const data = fs.readFileSync(path.join(__dirname, ...item.image.split('/')));
    const hash = crypto.createHash('sha256').update(data).digest('hex');
    if (hash !== item.sha256) throw new Error('checksum mismatch');
    if (seen.has(hash)) problems.push(`${item.blockId}: duplicate of ${seen.get(hash)}`); else seen.set(hash,item.blockId);
    const img = PNG.sync.read(data);
    if (img.width !== item.width || img.height !== item.height) throw new Error('dimension mismatch');
    let blue=0, edge=0;
    for(let y=0;y<img.height;y++) for(let x=0;x<img.width;x++) {
      const i=(y*img.width+x)*4, r=img.data[i], g=img.data[i+1], b=img.data[i+2], a=img.data[i+3];
      if (x%4===0 && y%4===0 && b>120 && b>r*1.3 && b>g*1.05) blue++;
      if ((x===0||y===0||x===img.width-1||y===img.height-1) && (a!==255||r<245||g<245||b<245)) edge++;
    }
    if (blue<50) problems.push(`${item.blockId}: blank or no blue block`);
    if (edge) problems.push(`${item.blockId}: nonwhite edge, possible clipping`);
  } catch(e) { problems.push(`${item.blockId}: ${e.message}`); }
}
console.log(`Checked ${manifest.items.length} images; problems: ${problems.length}`);
for(const problem of problems) console.error(problem);
if(problems.length) process.exitCode=1;
