// Passt alles zusammen? Verweise, Bilder, Versionsnummern und die Sicherheitsrichtlinie
const fs=require('fs'),{join}=require('path');const o=process.argv[2]||join(__dirname,'..');
const lies=f=>fs.readFileSync(join(o,f),'utf8'),gibt=f=>fs.existsSync(join(o,f)),fehler=[];
const html=lies('index.html'),stil=lies('stil.css'),spiel=lies('spiel.js'),karten=lies('karten.js'),{version}=JSON.parse(lies('package.json'));
const {F,E,K}=require('./kern.js')(o);
// Jede genannte Datei liegt auch da
const genannt=[...html.matchAll(/(?:src|href)="([^"#:]+)"/g),...stil.matchAll(/url\(([^#)]+)\)/g)].map(m=>m[1]);
for(const f of genannt)if(!gibt(f.split('?')[0]))fehler.push('Datei fehlt: '+f);
if(!gibt(spiel.match(/LIED='([^']+)'/)[1]))fehler.push('Der Song fehlt');
for(const [,f] of spiel.matchAll(/'(bilder\/[\w-]+\.webp)'/g))if(!gibt(f))fehler.push('Bild fehlt: '+f);
// Jede Figur hat ein Bild und jedes Bild eine Figur
const bilder=fs.readdirSync(join(o,'bilder/figuren')).map(f=>f.replace('.webp',''));
for(const i in F)if(i!=='fo'&&(!bilder.includes(i)||F[i].b?.length!==4))fehler.push('Figur ohne Bild: '+i);
for(const i of bilder)if(!F[i])fehler.push('Bild ohne Figur: '+i);
for(const i in E)if(E[i][2]!=='foto'&&!F[E[i][2]])fehler.push('Ende ohne Figur: '+i);
// Eine Version für alle, sonst mischt der Browser nach einem Update alte und neue Dateien
const v=[...html.matchAll(/\?v=([\d.]+)/g)].map(m=>m[1]);
if(v.length!==3||v.some(x=>x!==version)||!html.includes('Version '+version.replace(/\.0$/,'')))fehler.push(`Versionen passen nicht zusammen: ${v} in der Seite, ${version} in package.json`);
// Die Richtlinie verbietet eingebettete Skripte und Stile. Dann darf auch nirgends einer stehen, er täte einfach nichts.
const csp=html.match(/Content-Security-Policy" content="([^"]+)"/)?.[1]||'';
if(!/default-src 'none'/.test(csp)||/unsafe|https?:|\*/.test(csp))fehler.push('Richtlinie zu locker: '+csp);
for(const [f,t] of Object.entries({html,spiel,karten}))if(/\sstyle="|<style|\son\w+="|<script(?![^>]*\ssrc=)/.test(t))fehler.push('Eingebetteter Stil oder eingebettetes Skript: '+f);
for(const [f,t] of Object.entries({spiel,karten}))if(/\beval\(|new Function|document\.write|insertAdjacentHTML/.test(t))fehler.push('Gefährlicher Aufruf: '+f);
// Zahlen, die in der README stehen. Der Putzplan hat zwei Bilder und zählt trotzdem nur einmal.
const les=lies('README.md'),soll=[Object.keys(K).length+' Karten',Object.keys(F).length-1+' Figuren',Object.keys(E).length+' Enden'];
for(const x of soll)if(!les.includes(x))fehler.push('README stimmt nicht mehr, richtig wäre: '+x);
console.log(`${genannt.length} Verweise, ${bilder.length} Figurenbilder, Version ${version}`);
if(fehler.length){console.log('✗ '+fehler.join('\n  '));process.exitCode=1}else console.log('Alles da');
