// node tools/new-app.mjs "My App" [--kind finance]  → registers a NEW app with a unique Fusion recipe
import fs from 'fs';await import('../tokens/tokens.js');await import('../tokens/fusion.js');
const R=globalThis.RMiM.fusion,a=process.argv.slice(2),id=a.find(x=>!x.startsWith('--')),ki=a.indexOf('--kind'),kind=ki>-1?a[ki+1]:'general';
if(!id){console.log('usage: node tools/new-app.mjs "My App" [--kind general|finance|health|social|commerce|productivity]');process.exit(1)}
const f='tokens/fusion-registry.json',reg=JSON.parse(fs.readFileSync(f,'utf8'));
if(reg.apps.some(e=>e.id.toLowerCase()===id.toLowerCase())){console.log('"'+id+'" is already registered:',reg.apps.find(e=>e.id.toLowerCase()===id.toLowerCase()).fingerprint);process.exit(0)}
const r=R.unique(id,reg.apps,{kind,min:reg.apps.length?reg['min-distance']:0});
reg.apps.push({id,salt:r.salt,kind,fingerprint:r.fingerprint,genes:r.genes,palette:r.palette,accents:r.accents,created:new Date().toISOString().slice(0,10)});fs.writeFileSync(f,JSON.stringify(reg,null,1)+'\n');
console.log(`Registered "${id}"  ${r.fingerprint}  (distance to nearest existing app: ${r.distance>=99?'—':r.distance}/33)\n\nUse it:\n  RMiM.init(${JSON.stringify(id)}, {kind:${JSON.stringify(kind)}${r.salt?', salt:'+r.salt:''}});   // Fusion is the default`);
