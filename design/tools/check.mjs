// R’MiM checks (node tools/check.mjs): contrast (WCAG), Fusion uniqueness, CSS variable integrity, docs ↔ code.
import fs from 'fs';import {hex2rgb as H,contrast as C,fx} from './lib.mjs';
const T=JSON.parse(fs.readFileSync('tokens/tokens.json','utf8'));let fail=0,n=0;
const ok=(c,msg)=>{n++;if(!c){fail++;console.log('FAIL',msg)}};
const INK='#1A1426',WHITE='#FFFFFF';
// 1 contrast: the three personalities
for(const [s,d] of Object.entries(T.styles))for(const m of ['light','dark']){const k=d[m],S=T.semantic[m],c=(a,b)=>C(H(a),H(b)),L=`${s}/${m}`;
 for(const bg of ['bg','surface'])ok(c(k.text,k[bg])>=7,`${L} text/${bg} ${c(k.text,k[bg]).toFixed(1)}`);
 for(const bg of ['bg','surface','raised'])ok(c(k.muted,k[bg])>=4.5,`${L} muted/${bg} ${c(k.muted,k[bg]).toFixed(2)}`);
 ok(c(k.primary,k['on-primary'])>=4.5,`${L} primary/on-primary ${c(k.primary,k['on-primary']).toFixed(2)}`);ok(c(k.primary,k.bg)>=3,`${L} primary/bg ${c(k.primary,k.bg).toFixed(2)}`);
 k.tiles.forEach(([bg,fg],i)=>ok(c(bg,fg)>=4.5,`${L} tile${i+1} ${c(bg,fg).toFixed(2)}`));
 for(const t of ['danger','success','warning'])for(const bg of ['bg','surface','raised'])ok(c(S[t],k[bg])>=4.5,`${L} ${t}/${bg} ${c(S[t],k[bg]).toFixed(2)}`);
 ok(c(S.danger,S['on-danger'])>=4.5,`${L} danger/on-danger`)}
// 2 contrast: every Fusion palette x temperature x mode (same formulas as the CSS)
const F=T.fusion;let fxN=0;
for(const [pn,p] of Object.entries(F.palettes))for(const [tn,t] of Object.entries(F.temps))for(const m of ['light','dark']){const S=T.semantic[m],k=Object.fromEntries(Object.entries(F.semantic[m]).map(([a,sp])=>[a,fx(sp,p,t,p.s||0)])),c=(a,b)=>C(a,b),L=`fusion ${pn}/${tn}/${m}`;fxN++;
 const onp=H(m==='dark'?INK:WHITE);
 for(const bg of ['bg','surface'])ok(c(k.text,k[bg])>=7,`${L} text/${bg} ${c(k.text,k[bg]).toFixed(1)}`);
 for(const bg of ['bg','surface','raised'])ok(c(k.muted,k[bg])>=4.5,`${L} muted/${bg} ${c(k.muted,k[bg]).toFixed(2)}`);
 ok(c(k.primary,onp)>=4.5,`${L} primary/on-primary ${c(k.primary,onp).toFixed(2)}`);ok(c(k.primary,k.bg)>=3,`${L} primary/bg ${c(k.primary,k.bg).toFixed(2)}`);
 for(const t2 of ['danger','success','warning'])for(const bg of ['bg','surface','raised'])ok(c(H(S[t2]),k[bg])>=4.5,`${L} ${t2}/${bg} ${c(H(S[t2]),k[bg]).toFixed(2)}`)}
for(const [a,v] of Object.entries(T.accent)){const fg=C(H(v),H(INK))>=C(H(v),H(WHITE))?INK:WHITE;ok(C(H(v),H(fg))>=4.5,`accent ${a} ${C(H(v),H(fg)).toFixed(2)}`)}
console.log(`contrast: ${fxN} fusion palettes + 6 personality modes checked`);
// 3 Fusion uniqueness / coherence
await import('../tokens/tokens.js');await import('../tokens/fusion.js');const R=globalThis.RMiM.fusion,P=R.personalities,N=3000;
const rs=Array.from({length:N},(_,i)=>R.recipe('app-'+i,{kind:['general','finance','health','social','commerce','productivity'][i%6]}));
ok(new Set(rs.map(r=>r.fingerprint)).size===N,'fingerprint collision in '+N+' recipes');
let min=99,sum=0,pairs=0;for(let i=0;i<400;i++)for(let j=i+1;j<400;j++){const d=R.distance(rs[i],rs[j]);min=Math.min(min,d);sum+=d;pairs++}
const vec=r=>['data','list','action'].map(k=>r.roles[k].lead[0]).join(''),hist={};rs.forEach(r=>hist[vec(r)]=(hist[vec(r)]||0)+1);const top=Math.max(...Object.values(hist))/N;
ok(rs.every(r=>P.every(p=>Object.values(r.roles).some(x=>x.lead===p))),'a personality leads no role');
ok(rs.every(r=>Object.values(r.roles).every(x=>new Set(['shape','depth','density','type','motion'].map(d=>x[d])).size===2)),'a role is not a two-personality blend');
ok(top<.3,'one lead order used by '+(top*100).toFixed(0)+'% of apps');
ok(R.recipe('wallet').fingerprint===R.recipe('wallet').fingerprint&&R.recipe('wallet').fingerprint!==R.recipe('Wallet 2').fingerprint,'determinism');
const reg=[];for(let i=0;i<60;i++){const r=R.unique('my-app-'+i,reg);reg.push(r)}let md=99;for(let i=0;i<reg.length;i++)for(let j=i+1;j<reg.length;j++)md=Math.min(md,R.distance(reg[i],reg[j]));ok(md>=F['min-distance'],'registry min distance '+md);
console.log(`fusion: ${N} recipes, 0 collisions, mean distance ${(sum/pairs).toFixed(1)}/33 (min ${min}), most common lead order ${(top*100).toFixed(1)}%, registry of 60 apps min distance ${md}`);
// 4 CSS integrity: every var(--x) used in components.css is defined (no fallback => must exist)
const css=fs.readFileSync('tokens/tokens.css','utf8')+fs.readFileSync('tokens/components.css','utf8')+fs.readFileSync('tokens/base.css','utf8'),def=new Set([...css.matchAll(/--([\w-]+)\s*:/g)].map(m=>m[1]));
const used=new Set([...fs.readFileSync('tokens/components.css','utf8').matchAll(/var\(--([\w-]+)\s*\)/g)].map(m=>m[1]));
const undef=[...used].filter(v=>!def.has(v)&&!['i','v','end','tint','tint-fg','tone','b','f','dirx','sa-b','sa-t'].includes(v));ok(!undef.length,'undefined css vars: '+undef.join(', '));
// 5 docs ↔ code: classes documented in COMPONENTS.md exist; file paths mentioned in docs exist
const cc=fs.readFileSync('tokens/components.css','utf8'),cm=fs.existsSync('COMPONENTS.md')?fs.readFileSync('COMPONENTS.md','utf8'):'';
const docCls=[...new Set([...cm.matchAll(/\.(c-[a-z0-9_-]+)/g)].map(m=>m[1]))],missing=docCls.filter(c=>!cc.includes('.'+c));ok(docCls.length>40&&!missing.length,'COMPONENTS.md mentions classes missing in components.css: '+missing.join(', '));
const files=[...new Set(fs.readdirSync('.').filter(f=>f.endsWith('.md')).flatMap(f=>[...fs.readFileSync(f,'utf8').matchAll(/`((?:tokens|tools|preview|fonts|references|dist)\/[\w./-]+\.[a-z0-9]+)`/g)].map(m=>m[1])))],gone=files.filter(f=>!fs.existsSync(f));ok(!gone.length,'docs reference missing files: '+gone.join(', '));
console.log(`docs: ${docCls.length} documented classes, ${files.length} referenced files verified`);
// 6 Navigation 2.1 contract: shared-progress controller, root edge guard, Smart Random excludes Fusion.
const nav=fs.readFileSync('tokens/navigation.js','utf8'),showcase=fs.readFileSync('preview/showcase.html','utf8');
ok(nav.includes('R.navigation = { create') && nav.includes('setSmartRandom'),'navigation controller API missing');
ok(nav.includes("G.edge && dx > 0") && nav.includes("else G.kind = 'blocked'"),'root left-edge Back must not fall through to tab swipe');
ok(nav.includes("const personalities = ['nocturne', 'terra', 'velvet']") && !nav.includes("personalities = ['fusion'"),'Smart Random candidates must exclude Fusion');
ok(nav.includes('rmim-nav-scrim') && nav.includes('positionIndicator') && nav.includes('setProgress'),'shared progress must drive scrim and tab indicator');
ok(showcase.includes('id="navigation"') && showcase.includes('R.navigation.create') && showcase.includes('id="smart-random"'),'showcase navigation lab / Smart Random wiring missing');
console.log('navigation: controller, edge guard, Smart Random, shared progress and showcase verified');
console.log(`\n${n-fail}/${n} checks passed`);process.exit(fail?1:0);
