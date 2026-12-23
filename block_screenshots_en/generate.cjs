// Run with Node >= 20 after installing Playwright; set PLAYWRIGHT_MODULE if needed.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || path.join(process.env.LOCALAPPDATA, 'codex-playwright/node_modules/playwright'));
const out = __dirname;
const sourceUrl = 'https://raw.githubusercontent.com/elecfreaks/pxt-planetx-ai/08b7b001cf02a58d1f32404c886779d13f8f256c/main.ts';
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function definitions(source) {
  const found = [];
  for (const m of source.matchAll(/((?:\s*\/\/%[^\n]*\n)+)\s*export\s+function\s+(\w+)\s*\(/g)) {
    const meta = m[1];
    if (!/subcategory="AI Lens Pro"/.test(meta) || !/\/\/%\s*block=/.test(meta)) continue;
    const group = meta.match(/group="([^"]+)"/)?.[1];
    const label = meta.match(/\/\/%\s*block="([^"]+)"/)?.[1];
    const explicitId = meta.match(/blockId=(\w+)/)?.[1];
    if (!group || !label) throw new Error(`Incomplete annotation for ${m[2]}`);
    found.push({ name: label, extension: 'pxt-PlanetX-AI', category: group, blockId: explicitId || `PlanetX_AILens_${m[2]}`, api: `PlanetX_AILens.${m[2]}`, status: 'pending' });
  }
  return found;
}
function writeManifest(rows) {
  const json = { source: sourceUrl, version: 'v1.1.2', project: 'https://makecode.microbit.org/_HRoYLXfHbEA0', language: 'en-US', items: rows };
  fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(json, null, 2) + '\n');
  const lines = ['# AI Lens Pro MakeCode 积木', '', '扩展：pxt-PlanetX-AI v1.1.2；语言：英文。每张图片保留积木库中的默认参数。', '', '| 分类 | 积木 | Block ID | API | 图片 | 状态 |', '| --- | --- | --- | --- | --- | --- |'];
  for (const r of rows) lines.push(`| ${r.category} | ${r.displayName || r.name} | \`${r.blockId}\` | \`${r.api}\` | ${r.image ? `[PNG](${r.image})` : '—'} | ${r.status}${r.reason ? ': ' + r.reason.replace(/\|/g, '/') : ''} |`);
  fs.writeFileSync(path.join(out, 'index.md'), lines.join('\n') + '\n');
}
(async () => {
  const response = await fetch(sourceUrl); if (!response.ok) throw new Error(`Source HTTP ${response.status}`);
  const rows = definitions(await response.text());
  if (!rows.length) throw new Error('No annotated AI Lens Pro blocks found');
  const oldPath = path.join(out, 'manifest.json');
  let previous = {}; if (fs.existsSync(oldPath)) for (const x of JSON.parse(fs.readFileSync(oldPath, 'utf8')).items) previous[x.blockId] = x;
  const browser = await chromium.launch({channel:'chrome', headless:false});
  const context = await browser.newContext({viewport:{width:1920,height:1080}, deviceScaleFactor:2, locale:'en-US'});
  const page = await context.newPage();
  try {
    await page.goto('https://makecode.microbit.org/?lang=en#pub:_HRoYLXfHbEA0', {waitUntil:'domcontentloaded', timeout:90000});
    await page.locator('.blocklyTreeRow[data-ns=PlanetX_AILens]').first().waitFor({timeout:120000});
    await page.locator('.blocklyTreeRow[data-ns=PlanetX_AILens]').first().click();
    await page.getByText('AI Lens Pro',{exact:true}).first().click({force:true});
    await page.locator('.blocklyFlyout .PlanetX_AILens_initAiLensPro').waitFor({state:'attached',timeout:90000});
    await page.waitForTimeout(2000);
    const rendered = await page.evaluate(() => [...document.querySelectorAll('.blocklyFlyout .blocklyBlockCanvas > g.blocklyDraggable')].map(e => ({id:[...e.classList].find(x=>x.startsWith('PlanetX_AILens_')), label:e.querySelector(':scope > path.blocklyPath')?.getAttribute('aria-label')})).filter(x=>x.id));
    const map = new Map(rendered.map(x=>[x.id,x]));
    console.log(`Source ${rows.length}; rendered ${rendered.length}; categories ${new Set(rows.map(x=>x.category)).size}`);
    for (const row of rows) {
      row.image = `planetx-ai/${slug(row.category)}/${row.blockId}-en.png`;
      const file = path.join(out, ...row.image.split('/'));
      const old = previous[row.blockId];
      if (old?.status === 'success' && old.rendererVersion === 2 && old.sha256 && fs.existsSync(file) && crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex') === old.sha256) { Object.assign(row, old); continue; }
      if (!map.has(row.blockId)) { row.status='failed'; row.reason='源码中有定义，但工具箱中未显示'; continue; }
      row.displayName = map.get(row.blockId).label;
      fs.mkdirSync(path.dirname(file), {recursive:true});
      for (let attempt=0; attempt<2; attempt++) {
        try {
          const size = await page.evaluate((id) => {
            document.getElementById('capture-block')?.remove();
            const original = [...document.querySelectorAll('.blocklyFlyout .blocklyBlockCanvas > g.blocklyDraggable')].find(e=>e.classList.contains(id));
            if (!original) throw new Error('Block missing in flyout');
            const box=original.getBBox();
            if (!box.width || !box.height) throw new Error('Empty block bounding box');
            const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
            svg.id='capture-block'; svg.setAttribute('class','blocklySvg');
            svg.setAttribute('width',Math.ceil(box.width+24)); svg.setAttribute('height',Math.ceil(box.height+24));
            svg.setAttribute('viewBox',`${box.x-12} ${box.y-12} ${Math.ceil(box.width+24)} ${Math.ceil(box.height+24)}`);
            svg.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;overflow:visible;background:white;';
            const copy=original.cloneNode(true); copy.removeAttribute('transform');
            const src=[original,...original.querySelectorAll('*')], dst=[copy,...copy.querySelectorAll('*')];
            for(let i=0;i<src.length;i++) {
              const css=getComputedStyle(src[i]);
              for(const key of ['fill','fill-opacity','stroke','stroke-width','stroke-opacity','font-family','font-size','font-weight','font-style','text-anchor','dominant-baseline','opacity','display','visibility']) dst[i].style.setProperty(key, css.getPropertyValue(key), 'important');
            }
            const background=document.createElementNS('http://www.w3.org/2000/svg','rect');
            background.setAttribute('x',box.x-12); background.setAttribute('y',box.y-12); background.setAttribute('width',Math.ceil(box.width+24)); background.setAttribute('height',Math.ceil(box.height+24)); background.setAttribute('fill','#fff'); svg.appendChild(background);
            svg.appendChild(copy); document.body.appendChild(svg);
            return {width:box.width,height:box.height};
          }, row.blockId);
          await page.locator('#capture-block').screenshot({path:file, animations:'disabled'});
          const data=fs.readFileSync(file); if (data.length<500) throw new Error('PNG too small');
          row.width = data.readUInt32BE(16); row.height = data.readUInt32BE(20); row.sha256=crypto.createHash('sha256').update(data).digest('hex');
          row.rendererVersion=2; row.status='success'; delete row.reason; console.log(`${row.blockId}: ${row.width}x${row.height}`); break;
        } catch (error) { row.status='failed'; row.reason=String(error.message || error).slice(0,250); }
      }
      writeManifest(rows);
    }
    const missing = rendered.filter(x=>!rows.some(r=>r.blockId===x.id));
    if(missing.length) console.log('Toolbox items not in source:',JSON.stringify(missing));
    writeManifest(rows);
  } finally { await browser.close(); }
  console.log(`Complete: ${rows.filter(x=>x.status==='success').length}/${rows.length}`);
})().catch(error=>{console.error(error);process.exitCode=1});
