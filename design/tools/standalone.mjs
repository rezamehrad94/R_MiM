// node tools/standalone.mjs → dist/RMiM-Showcase.html : ONE file (css, js, Vazirmatn embedded) that works offline
import fs from 'fs';fs.mkdirSync('dist',{recursive:true});
let css=['tokens','base','components'].map(f=>fs.readFileSync(`tokens/${f}.css`,'utf8')).join('\n');
css=css.replace(/url\('\.\.\/fonts\/([\w-]+\.woff2)'\)/g,(_,f)=>'url(data:font/woff2;base64,'+fs.readFileSync('fonts/'+f).toString('base64')+')');
let h=fs.readFileSync('preview/showcase.html','utf8');
h=h.replace(/<link rel="stylesheet" href="\.\.\/tokens\/tokens\.css"><link[^>]*base\.css"><link[^>]*components\.css">/,()=>'<style>'+css+'</style>');
h=h.replace(/<script src="\.\.\/tokens\/([\w.]+)"><\/script>/g,(_,f)=>'<script>'+fs.readFileSync('tokens/'+f,'utf8')+'</script>');
fs.writeFileSync('dist/RMiM-Showcase.html',h);console.log('dist/RMiM-Showcase.html',(h.length/1024).toFixed(0)+'KB');
