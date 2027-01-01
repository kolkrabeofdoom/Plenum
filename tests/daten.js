// Statische Prüfung der Kartendaten
const lade=require('./kern.js');const k=lade(process.argv[2]);const {K,F,E,POOL}=k;
const roh=k.skript;const ids={};
// alle Kartendefinitionen im Quelltext (auch überschriebene)
for(const m of roh.matchAll(/^([a-z_0-9]+):\['([a-z]+)','((?:[^'\\]|\\.)*)'/gm))if(!(m[1] in E)||F[m[2]]&&/\n  \[/.test(roh.slice(m.index+m[0].length,m.index+m[0].length+6)))(ids[m[1]]||=[]).push(m[2]+': '+m[3].slice(0,60));
const dop=Object.entries(ids).filter(([,v])=>v.length>1);
console.log('Karten im Quelltext',Object.values(ids).flat().length,'| im Spiel',Object.keys(K).length,'| im Stapel',POOL.length);
console.log('Doppelte IDs:',JSON.stringify(dop,null,1));
// Erreichbarkeit: Stapel, feste Warteschlange, Ketten
const start=new Set([...POOL,'a1','a1b','a2','macht','mi1','wi1','in1','sc1','us1','an1','b1','b2','b2l','b3','b3m','b3r','silv','neuj','g1','g2','g3','g4','b4','b5','b6','f1','r_strom','v_bleib','v_befoerdert','kruemel','spaet','weg','weg2','l_0','l_d',...k.LISTE.map(x=>'l_'+x)]);
for(const e in E){const r={nachbarn:'r_sieg',tagt:'r_sieg'}[e]||'r_'+e;if(K[r])start.add(r);else console.log('FEHLT Erinnerung für',e)}
if(roh.includes("S.cur='suppe'"))start.add('suppe');if(roh.includes("S.cur='rettung'"))start.add('rettung');
let n;do{n=start.size;for(const i of [...start])for(const d of[2,3]){const x=K[i]?.[d]?.[3];if(x?.dann)start.add(x.dann)}}while(n!==start.size);
console.log('Nie erreichbar:',Object.keys(K).filter(i=>!start.has(i)));
console.log('Verweise ins Leere:',[...start].filter(i=>!K[i]));
// Struktur
const erl=new Set(['dann','in','setz','lass','nett','blind','gleit','zurueck','haus','raus','rang','riss','sonst','merke']),p=[];
for(const [i,c] of Object.entries(K)){
  if(!F[c[0]])p.push(i+': Figur '+c[0]);if(c[4]&&c[4]!=='foto'&&!F[c[4]])p.push(i+': Bild');
  if(c.length<4||c.length>5)p.push(i+': Länge '+c.length);
  for(const d of[2,3]){const o=c[d];if(!Array.isArray(o)||o.length<3||o.length>4)p.push(i+': Antwort '+d);
    for(const a in o[1])if(!'keswm'.includes(a)||typeof o[1][a]!=='number')p.push(i+': Wirkung '+a);
    for(const a in o[3]||{})if(!erl.has(a))p.push(i+': extra '+a);if(o[3]?.dann&&!o[3].in)p.push(i+': dann ohne in')}
  const g=x=>Object.entries(x).filter(([a])=>a!=='m').map(([,v])=>v);
  if(i!=='f1')for(const d of[2,3]){const v=g(c[d][1]);if(!v.length&&!c[d][1].m)p.push(i+': ohne Wirkung '+d)}
}
// Sprache: mensch, jemensch, niemensch. Nur Dieter und Behrens reden noch wie früher, und zwar nur auf der Karte selbst.
const alt=/\b(man|jemand(en|em)?|niemand(en|em)?)\b/i;
for(const [i,c] of Object.entries(K)){
  if(alt.test(c[1])&&!['di','be'].includes(c[0]))p.push(i+': Sprache in der Rede');
  if(/\b[jn]iemensch|\bjemensch|\bmensch\b/.test(c[1])&&['di','be'].includes(c[0]))p.push(i+': Dieter und Behrens sagen das nicht');
  for(const d of[2,3])for(const t of[c[d][0],c[d][2],c[d][3]?.sonst||''])if(alt.test(t.replace('Dieter rückt ein Stück ab. Man weiß ja nie.','')))p.push(i+': Sprache in Antwort oder Protokoll')}
for(const i in E)if(alt.test(E[i].slice(0,2).join(' ')+E[i][5]))p.push(i+': Sprache im Ende');
console.log('Strukturfehler:',p);
const l=Object.entries(K).map(([i,c])=>[c[1].length,i]).sort((a,b)=>b[0]-a[0]).slice(0,4);console.log('Längste Texte:',l.join(' | '));
if(dop.length||p.length||Object.keys(K).some(i=>!start.has(i))||[...start].some(i=>!K[i])){console.log('✗ Kartendaten fehlerhaft');process.exitCode=1}
