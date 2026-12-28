// shared helpers: colour math used by build + check (single implementation)
export const hex2rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
export const lum=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
export const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
export function hsl([h,s,l]){h=((h%360)+360)%360;s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return [f(0),f(8),f(4)].map(v=>Math.round(v*255))}
// Fusion semantic colour from tokens.fusion.semantic spec ["t"|"h"|"hs", s, l]
export const fx=(spec,pal,temp,sBoost)=>{const [k,s,l]=spec;const h=k==='t'?pal.h+temp:pal.h;return hsl([h,k==='hs'?s+sBoost:s,l])};
