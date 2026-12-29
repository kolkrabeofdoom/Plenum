// Gewinnquoten je Härtegrad und Spielweise, dazu Todesursachen
const lade=require('./kern.js');const N=+(process.argv[3]||4000);const k=lade(process.argv[2]||require('path').join(__dirname,'../index.html'));const {K,STUFEN,NACHT}=k;const SIEG=['balkon','niemand','nachbarn','tagt','schimmel','frueh'];
const suppe=()=>['suppe','rettung'].includes(k.S.cur)&&K[k.S.cur][0]==='wi';
for(const st of Object.keys(STUFEN)){
  for(const art of ['ohne Vertagen','Vertagen in Not','spät vertagen','vorsichtig']){
    let w=0,su=0;const e={};
    for(let g=0;g<N;g++){k.saat(g*11+5);k.M.runden=1;k.M.letzt=null;k.M.haus={};k.M.gesehen={};k.neu(st);let c=0;
      while(!k.S.aus&&c++<150){const S=k.S;
        const sc=i=>{const r=k.wirkt(S.cur,i),x=K[S.cur][2+i][3]||{};if(x.rang&&S.rang===1)return 99;let m=0;for(const a of 'kesw')m=Math.max(m,Math.abs(S[a]+(r[a]||0)-50));return Math.max(m,S.m+(r.m||0)-50)};
        let d=art==='vorsichtig'||Math.random()<.55?(sc(0)<sc(1)?0:1):(Math.random()<.5?0:1);const preis=-k.wirkt(S.cur,2).s,darf=S.n<NACHT&&!suppe()&&S.vz<7;
        if(art==='spät vertagen'&&darf&&S.n>=17&&S.s>8+preis)d=2;if(art==='Vertagen in Not'&&darf&&S.s>14+preis&&Math.min(sc(0),sc(1))>30)d=2;
        k.tu(d)}
      if(k.S.fl.suppe)su++;e[k.S.aus]=(e[k.S.aus]||0)+1;if(SIEG.includes(k.S.aus))w++}
    const p=(...x)=>Math.round(100*x.reduce((a,b)=>a+(e[b]||0),0)/N);
    console.log(st.padEnd(7),art.padEnd(16),('gerettet '+p(...SIEG)+' %').padEnd(15),`Konsens ${p('k0','k1')} Kekse ${p('e0','e1')} Schlaf ${p('s0','s1')} Revolution ${p('w0','w1')} Macht ${p('m1')} diff ${p('diff')} | Suppe ${Math.round(100*su/N)} %`);
  }
}
