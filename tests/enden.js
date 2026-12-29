// Wie oft erreicht jemand ein Ende, wenn er gezielt und mit vollem Wissen darauf spielt?
const lade=require('./kern.js');const k=lade(process.argv[2]||require('path').join(__dirname,'../index.html'));const {K,E,STUFEN,NACHT}=k;const N=+(process.argv[3]||1500);
const seltsam=c=>['suppe','rettung'].includes(c)&&K[c][0]==='wi';
function nach(d){const S=k.S,b=STUFEN[S.st],f=k.wirkt(S.cur,d),o={};for(const a of 'keswm')o[a]=S[a]+(f[a]||0)+(d<2&&S.cur!=='f1'?(b.drift?b.drift[a]||0:a==='m'?b.m:-b[a]):0);
  if(S.n+1>=k.KLAUZEIT[S.dieb])o.e-=9;return o}
const gefahr=(o,ohne)=>{let g=0;for(const a of 'kesw')if(a!==ohne){const x=Math.abs(o[a]-50);g=Math.max(g,x>=50?1000:x)}if(ohne!=='m')g=Math.max(g,o.m>=100?1000:Math.max(0,o.m-55));return g};
const nurSchritt=(wert)=>()=>{const S=k.S,x=nach(0),y=nach(1);return wert(x,0)<=wert(y,1)?0:1};
const ex=d=>K[k.S.cur][2+d][3]||{};
const ziel={
  tagt:nurSchritt((o,d)=>gefahr(o)+(ex(d).setz==='nachbarn'||ex(d).setz==='schimmel'?500:0)+(o.m<STUFEN[k.S.st].ohneLeitung+4?20:0)),
  nachbarn:nurSchritt((o,d)=>gefahr(o)-(ex(d).setz==='nachbarn'?400:0)+(o.m<STUFEN[k.S.st].ohneLeitung+4?20:0)),
  schimmel:nurSchritt((o,d)=>gefahr(o)-(ex(d).dann==='sc2'||ex(d).setz==='schimmel'?400:0)+(o.m<STUFEN[k.S.st].ohneLeitung+4?20:0)),
  niemand:nurSchritt((o,d)=>gefahr(o,'m')+Math.max(0,o.m-10)*1.1),
  balkon:nurSchritt((o,d)=>gefahr(o)-(ex(d).riss?400:0)-(ex(d).rang&&k.S.rang>3?60:0)+(ex(d).rang&&k.S.rang<=1?900:0)),
  rein:nurSchritt((o,d)=>gefahr(o)-(ex(d).raus?300:0)),
  liste:nurSchritt((o,d)=>gefahr(o)-(ex(d).rang?300:0)),
  m1:nurSchritt((o,d)=>gefahr(o,'m')-o.m*1.2),
  frueh:()=>0,
  diff:()=>{const S=k.S,p=6+3*S.vz;if(S.n<NACHT&&!seltsam(S.cur)&&(S.s>p+4||S.vz>=7))return 2;const w=(o)=>gefahr(o,'s')*.8+(o.s>=100?1000:o.s<=0?1000:0)-o.s*1.3;return w(nach(0))<=w(nach(1))?0:1},
  'diff (nur Vertagen drücken)':()=>k.S.n<NACHT&&!seltsam(k.S.cur)?2:0,
};
for(const a of 'kesw')for(const e of[0,1])ziel[a+e]=nurSchritt(o=>gefahr(o,a)+(e?-1:1)*o[a]*1.3);
const stufen=Object.keys(STUFEN);
console.log('Ziel'.padEnd(30)+stufen.map(s=>s.padStart(9)).join(''));
for(const [z,p] of Object.entries(ziel)){const e=z.split(' ')[0];
  console.log(z.padEnd(30)+stufen.map((st,i)=>{if(['balkon','rein','liste'].includes(e)&&!STUFEN[st].liste)return '–'.padStart(9);let t=0;for(let g=0;g<N;g++){k.saat(g*7+i+1);k.M.runden=2;k.M.letzt=null;k.M.haus={};k.M.gesehen={};k.M.enden=e==='frueh'?Object.keys(E).filter(i=>i!=='frueh'):[];k.neu(st);let c=0;while(!k.S.aus&&c++<120)k.tu(p());if(k.S.aus===e)t++}return ((100*t/N).toFixed(1)+' %').padStart(9)}).join(''));
}
