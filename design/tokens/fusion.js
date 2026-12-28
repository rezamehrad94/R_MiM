/* R’MiM Fusion engine 2.0 — a unique, deterministic mix of Nocturne / Terra / Velvet for every app.
   Needs tokens/tokens.js first.  RMiM.init('my-app',{kind:'finance'})  ·  RMiM.fusion.unique('my-app',registry) */
(function(g){'use strict';
const R=g.RMiM=g.RMiM||{},TK=R.tokens;if(!TK)throw new Error('RMiM: load tokens/tokens.js before fusion.js');
const F=TK.fusion,P=['nocturne','terra','velvet'],DIMS=F.dims,ROLES=F['role-list'];
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>16;h=Math.imul(h,2246822507);h^=h>>>13;h=Math.imul(h,3266489909);return(h^h>>>16)>>>0};
const prng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const idx=(a,v)=>a.indexOf(v);
function genes(r){const g=[idx(Object.keys(F.palettes),r.palette),idx(Object.keys(F['accent-sets']),r.accents),idx(Object.keys(F.temps),r.temp),idx(F.charts,r.chart),idx(F.lists,r.list),idx(F.navs,r.nav),idx(F.rhythms,r.rhythm),r.hero];
 ROLES.forEach(k=>DIMS.forEach(d=>g.push(idx(P,r.roles[k][d]))));return g}
const fingerprint=r=>'FX-'+hash(genes(r).join('.')).toString(36).toUpperCase().padStart(7,'0').slice(0,7);
function recipe(id,o){o=o||{};id=String(id==null||id===''?'app':id).trim();const salt=o.salt|0,kind=F.kinds[o.kind]?o.kind:'general',K=F.kinds[kind];
 const rnd=prng(hash(id.toLowerCase()+'#'+salt+'#'+kind)),pick=a=>a[Math.floor(rnd()*a.length)];
 const r={id,salt,kind,palette:pick(Object.keys(F.palettes)),accents:pick(Object.keys(F['accent-sets'])),temp:pick(Object.keys(F.temps)),chart:pick(F.charts),list:pick(F.lists),nav:pick(F.navs),rhythm:pick(F.rhythms),hero:1+Math.floor(rnd()*5),roles:{}};
 const lead={};ROLES.forEach(k=>{const a=K[k];lead[k]=(a&&rnd()<F['lead-p'])?a:pick(P)});
 P.forEach(p=>{if(!ROLES.some(k=>lead[k]===p)){const c=ROLES.filter(k=>ROLES.filter(j=>lead[j]===lead[k]).length>1);lead[pick(c)]=p}});   // every personality leads somewhere
 ROLES.forEach(k=>{const sec=pick(P.filter(p=>p!==lead[k])),m=DIMS.map(()=>rnd()<F['blend-p']);
  if(!m.some(Boolean))m[Math.floor(rnd()*DIMS.length)]=true;if(m.every(Boolean))m[Math.floor(rnd()*DIMS.length)]=false;   // each role is a true blend of exactly two personalities
  const d={lead:lead[k],second:sec};DIMS.forEach((x,i)=>d[x]=m[i]?sec:lead[k]);r.roles[k]=d});
 Object.assign(r,o.over||{});r.genes=genes(r);r.fingerprint=fingerprint(r);return r}
const distance=(a,b)=>{const x=a.genes||genes(a),y=b.genes||genes(b);let d=0;for(let i=0;i<x.length;i++)if(x[i]!==y[i])d++;return d};
/* uniqueness: re-roll (salt) until the recipe is at least min-distance away from every registered app */
function unique(id,registry,o){o=o||{};const min=o.min==null?F['min-distance']:o.min,reg=(registry||[]).map(e=>e.genes?e:recipe(e.id,{salt:e.salt,kind:e.kind}));let best=null;
 for(let s=o.salt|0;s<(o.salt|0)+128;s++){const r=recipe(id,Object.assign({},o,{salt:s})),d=reg.length?Math.min(...reg.map(e=>distance(r,e))):99;r.distance=d;if(d>=min)return r;if(!best||d>best.distance)best=r}return best}
function roleVars(d){const S=TK.styles,T=TK.traits,m=TK.motion.personality[T[d.motion].motion];
 return {rc:S[d.shape]['r-card'],rt:S[d.shape]['r-tile'],rk:S[d.shape]['r-control'],bd:T[d.depth].bd,sh:T[d.depth].sh,pad:T[d.density].pad+'px',gap:T[d.density].gap+'px',track:T[d.type].track,'fw-h':T[d.type]['fw-h'],'fw-n':T[d.type]['fw-n'],dur:m.dur+'ms',ease:m.ease}}
const ATTR=['palette','chart','list','nav','rhythm'];
function apply(a){a=a||{};const root=a.root||document.documentElement,style=a.style||'fusion',fus=style==='fusion',r=fus?(a.recipe||recipe(a.id,a)):null;
 root.dataset.style=style;if(a.theme)root.dataset.theme=a.theme;root.dataset.fusion=fus?'on':'off';
 ROLES.forEach(k=>{const v=roleVars(fus?r.roles[k]:{shape:style,depth:style,density:style,type:style,motion:style});for(const x in v)root.style.setProperty('--fx-'+k+'-'+x,v[x])});
 const mk=['--fx-h','--fx-s','--fx-t','--hero','--hero-fg'].concat([1,2,3,4,5].map(i=>['--t'+i,'--t'+i+'-fg']).flat());
 if(fus){const p=F.palettes[r.palette];root.style.setProperty('--fx-h',p.h);root.style.setProperty('--fx-s',(p.s||0)+'%');root.style.setProperty('--fx-t',F.temps[r.temp]);
  F['accent-sets'][r.accents].forEach((n,i)=>{root.style.setProperty('--t'+(i+1),'var(--accent-'+n+')');root.style.setProperty('--t'+(i+1)+'-fg','var(--accent-'+n+'-fg)')});
  root.style.setProperty('--hero','var(--t'+r.hero+')');root.style.setProperty('--hero-fg','var(--t'+r.hero+'-fg)');ATTR.forEach(k=>root.dataset[k]=r[k])}
 else{mk.forEach(k=>root.style.removeProperty(k));const d=F.defaults[style];delete root.dataset.palette;['chart','list','nav','rhythm'].forEach(k=>root.dataset[k]=d[k])}
 return r}
const KEY='rmim.prefs.',mq=g.matchMedia?g.matchMedia('(prefers-color-scheme: dark)'):null;
function set(p){const s=R.state=Object.assign({style:'fusion',theme:'system',lang:'en',app:'rmim-app',kind:'general',salt:0,smartRandom:false},R.state,p),root=document.documentElement,theme=s.theme==='system'?(mq&&mq.matches?'dark':'light'):s.theme;
 root.lang=s.lang;root.dir=s.lang==='fa'?'rtl':'ltr';s.recipe=apply({root,style:s.style,theme,id:s.app,kind:s.kind,salt:s.salt});
 try{localStorage.setItem(KEY+s.app,JSON.stringify({style:s.style,theme:s.theme,lang:s.lang,smartRandom:!!s.smartRandom}))}catch(e){}
 if(R.localize)R.localize();document.dispatchEvent(new CustomEvent('rmim:change',{detail:s}));return s}
function init(app,o){o=o||{};let saved={};try{saved=JSON.parse(localStorage.getItem(KEY+app)||'{}')}catch(e){}
 const s=set(Object.assign({style:'fusion',theme:'system',lang:document.documentElement.lang==='fa'?'fa':'en',smartRandom:false},o,saved,{app,kind:o.kind||'general',salt:o.salt|0}));
 if(mq&&mq.addEventListener)mq.addEventListener('change',()=>{if(R.state.theme==='system')set({})});return s}
R.fusion={recipe,apply,unique,distance,genes,fingerprint,roleVars,personalities:P};R.set=set;R.init=init;R.version=TK.version;
})(typeof window==='undefined'?globalThis:window);
