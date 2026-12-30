import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('dist');
async function walk(dir){const items=await readdir(dir,{withFileTypes:true});return (await Promise.all(items.map(x=>x.isDirectory()?walk(path.join(dir,x.name)):path.join(dir,x.name)))).flat();}
const files=await walk(root);
let checked=0;
for(const file of files.filter(f=>f.endsWith('.html'))){
  const html=await readFile(file,'utf8');
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,`One h1: ${file}`);
  assert.match(html,/<html lang="(ar|en)" dir="(rtl|ltr)">/);
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length,new Set(ids).size,`Unique IDs: ${file}`);
  for(const [,ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
    if(/^(https?:|mailto:|tel:|data:)/.test(ref)) continue;
    assert(!ref.startsWith('/'),`Relative links required for repository hosting: ${ref}`);
    const [relative,hash]=ref.split('#');
    let target=relative?path.resolve(path.dirname(file),relative):file;
    assert(target===root||target.startsWith(root+path.sep),`Link outside build: ${ref}`);
    if((await stat(target)).isDirectory()) target=path.join(target,'index.html');
    assert((await stat(target)).isFile(),`Missing file: ${ref}`);
    if(hash&&target.endsWith('.html')) assert((await readFile(target,'utf8')).includes(`id="${hash}"`),`Missing anchor: ${ref}`);
    checked++;
  }
  if(!file.includes('/guide/')) assert.equal((html.match(/class="component-card"/g)||[]).length,22);
  assert(!/localhost|127\.0\.0\.1|\/private\/|utm_source=dashboard|identifier=833/.test(html),'No local or merchant-only URLs');
}
for (const font of ['Regular','Medium','Bold']) assert((await stat(path.join(root,'assets/fonts/IBMPlexSansArabic-'+font+'.woff2'))).size>1000);
assert((await stat(path.join(root,'assets/fonts/OFL.txt'))).size>0);
console.log(`Passed: ${files.filter(f=>f.endsWith('.html')).length} pages, ${checked} local links and assets, 22 components per landing page, licensed fallback fonts.`);
