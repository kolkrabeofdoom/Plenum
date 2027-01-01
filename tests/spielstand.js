// Beschädigte und manipulierte Spielstände: heil() darf nie abstürzen, und was es durchlässt, muss bis zum Ende spielbar sein
const lade=require('./kern.js');const k=lade(process.argv[2]),N=+(process.argv[3]||6000);const {K,E,STUFEN,NACHT}=k;
let r=4711;const z=n=>{r=(Math.imul(r,1103515245)+12345)>>>0;return (r>>>8)%n};
const MUELL=[null,undefined,true,0,-1,1e9,-1e9,.5,NaN,'','x','constructor','__proto__','<img src=x onerror=alert(1)>',[],{},[null],{id:'toString',at:0},['constructor'],'9'.repeat(5000)];
const fehler=[];let gueltig=0,verworfen=0;
function stand(){ // echter Stand mitten in einer Nacht
  k.saat(z(1e9));k.M.runden=2;k.M.gesehen={};k.M.haus={strom:z(2),laminiert:z(2)};k.neu(Object.keys(STUFEN)[z(4)]);
  for(let i=z(34);i>0&&!k.S.aus;i--)k.tu(k.S.n<NACHT&&k.S.cur!=='rettung'&&z(9)===0?2:z(2));
  return k.S.aus?stand():JSON.parse(JSON.stringify(k.S));
}
function kaputt(o){ // an ein bis vier zufälligen Stellen Müll einsetzen, Felder löschen oder vertauschen
  for(let i=1+z(4);i>0;i--){let x=o;for(let t=z(3);t>0;t--){const f=Object.keys(x).filter(a=>x[a]&&typeof x[a]==='object');if(!f.length)break;x=x[f[z(f.length)]]}
    const f=Object.keys(x);if(!f.length)continue;const a=f[z(f.length)];if(z(5)===0)delete x[a];else if(z(4)===0)x[a]=x[f[z(f.length)]];else x[a]=structuredClone(MUELL[z(MUELL.length)])}
  return o;
}
const sauber=s=>{
  const p=[];if(!Object.hasOwn(K,s.cur))p.push('cur');if(!Object.hasOwn(STUFEN,s.st))p.push('st');for(const a of 'nkeswm')if(!Number.isFinite(s[a]))p.push(a);
  if(!(s.rang===null||Number.isInteger(s.rang)))p.push('rang '+s.rang);if(!s.raus.every(i=>Object.hasOwn(k.NAMEN,i)))p.push('raus');if(!s.deck.every(i=>Object.hasOwn(K,i))||!s.q.every(x=>Object.hasOwn(K,x.id)))p.push('Stapel');
  if(!s.log.every(l=>typeof l[0]==='string'&&typeof l[1]==='string'&&Number.isInteger(l[2])))p.push('Protokoll');for(const i in s.vt)if(!Number.isInteger(s.vt[i]))p.push('vt');
  if(JSON.stringify(JSON.parse(JSON.stringify(s)))!==JSON.stringify(s))p.push('kein reines JSON');return p};
function spielbar(s,was){
  try{const p=sauber(s);if(p.length)return fehler.push(was+': ungeprüft '+p);k.S=s;let c=0;while(!k.S.aus&&c++<150){k.zens(K[k.S.cur][1]);k.S.log.map(k.zeile);k.tu(z(2))}
    if(!Object.hasOwn(E,k.S.aus||'x'))fehler.push(was+': kein Ende nach '+c+' Zügen')}catch(e){fehler.push(was+': '+e.message)}
}
// 1. Unbeschädigte Stände kommen unverändert zurück
let gleich=0;for(let i=0;i<1500;i++){const a=stand(),b=k.heil(JSON.parse(JSON.stringify(a)));const n=x=>JSON.stringify(Object.keys(x).sort().map(f=>[f,f==='folge'?Object.entries(x[f]).sort():x[f]]).filter(([f])=>!['still','stillBei'].includes(f)));if(b&&n(a)===n(b))gleich++;else if(fehler.length<5)fehler.push('Unbeschädigter Stand verändert: '+Object.keys(a).filter(f=>JSON.stringify(a[f])!==JSON.stringify(b?.[f])).map(f=>f+' '+JSON.stringify(a[f])+'→'+JSON.stringify(b?.[f])).join(', ').slice(0,200))}
// 2. Zufällig zerstörte Stände
for(let i=0;i<N;i++){let s;const o=kaputt(stand()),t=JSON.stringify(o);try{s=k.heil(JSON.parse(t))}catch(e){fehler.push('heil stürzt ab: '+e.message);continue}if(!s)verworfen++;else{gueltig++;spielbar(s,'Stand '+i)}}
for(const m of MUELL){try{if(k.heil(m)!==null)fehler.push('Müll angenommen')}catch(e){fehler.push('heil stürzt ab bei '+String(m).slice(0,20)+': '+e.message)}}
// 3. Das Gedächtnis zwischen den Nächten
for(let i=0;i<N;i++){const o=kaputt({enden:['k0','tagt'],leise:false,stufe:'kron',runden:3,letzt:'tagt',haus:{strom:1},gesehen:{wort:2},schimmel:1,erkl:{zug:1},name:'Rosa',micha:'raus',besuch:'v_bleib'});
  try{const m=k.gedaechtnis(o,null);if(!m.enden.every(e=>Object.hasOwn(E,e))||m.stufe&&!Object.hasOwn(STUFEN,m.stufe)||!Number.isInteger(m.runden)||!Number.isInteger(m.schimmel)||m.letzt&&!Object.hasOwn(E,m.letzt)||![undefined,'raus','bleibt'].includes(m.micha)||m.besuch!==undefined&&!Object.hasOwn(K,m.besuch)||m.name!==undefined&&(typeof m.name!=='string'||/[<>&"'{}█]/.test(m.name)||[...m.name].length>14)||Object.values(m.gesehen).some(x=>!Number.isInteger(x)))fehler.push('Gedächtnis ungeprüft: '+JSON.stringify(m).slice(0,120))}catch(e){fehler.push('Gedächtnis: '+e.message)}}
// 4. Der Name für Dieters Liste kommt von Hand
for(const [ein,aus] of [['  Rosa  L. ','Rosa L.'],['<img src=x onerror=alert(1)>','img srcx onerr'],['{dein}{du}','deindu'],['$&$1','1'],['Jörg-Ümit 2','Jörg-Ümit 2'],['Нестор','Нестор'],['𝔄'.repeat(20),'𝔄'.repeat(14)],['Emma  Goldman  Jr','Emma Goldman J'],['abcdefghijklm nop','abcdefghijklm'],['x'.repeat(99),'x'.repeat(14)],['🔥🔥',''],[null,''],[['a'],''],['\n\t','']]){const n=k.nurName(ein);if(n!==aus)fehler.push('Name: '+JSON.stringify(ein)+' wird '+JSON.stringify(n));k.M.name=n||undefined;const t=k.namentlich(K.l_0[1])+k.namentlich(E.liste[1]);if(/[{}<>]|undefined/.test(t))fehler.push('Name im Text: '+t)}
k.M.name=undefined;
console.log(`Spielstände: ${gleich} von 1500 unverändert, ${N} zerstörte: ${gueltig} repariert und zu Ende gespielt, ${verworfen} verworfen`);
if(fehler.length){console.log('✗ '+fehler.length+' Fehler\n   '+[...new Set(fehler)].slice(0,8).join('\n   '));process.exitCode=1}else console.log('Keine Fehler');
