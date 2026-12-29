// Lädt den Spielkern (Karten, Regeln, Zustand) aus der HTML-Datei, ohne Browser
const fs=require('fs'),vm=require('vm');
module.exports=function(pfad,opt={}){
  const h=fs.readFileSync(pfad,'utf8');
  const s=h.slice(h.lastIndexOf('<script>')+8,h.lastIndexOf('</script>'));
  const cut=s.indexOf('/* ---------- Ton ---------- */');
  if(cut<0)throw Error('Marke nicht gefunden');
  const namen=['neu','tu','wirkt','zieh','zeit','zens','amtlich','zeile','K','F','E','M','N','STUFEN','POOL','NAMEN','LISTE','FEST','ALT','NACHT','VMAX','KLAUZEIT','foto','bild','FOTO','AMT','FLOSKEL','top_','misch','heil','gedaechtnis','FRAGEN','MERKER','redezeit','bekenntnis','nurName','namentlich','TAT','REDE','feiertag'];
  const code=s.slice(0,cut)+`\n;globalThis.__k={${namen.map(n=>`${n}:typeof ${n}==='undefined'?undefined:${n}`).join(',')},get S(){return S},set S(x){S=x}}}`;
  const ctx={console,localStorage:{getItem:()=>opt.speicher||null,setItem(){}} ,document:{getElementById:()=>null}};
  if(opt.Date)ctx.Date=opt.Date;
  ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(code,ctx,{filename:'kern'});
  const k=ctx.__k;k.ctx=ctx;
  k.saat=n=>{ctx.__s=n>>>0;vm.runInContext('Math.random=()=>{__s=(__s+0x6D2B79F5)|0;let t=Math.imul(__s^__s>>>15,1|__s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}',ctx)};
  if(k.M.runden==null){k.M.runden=1;k.M.gesehen={}}
  k.html=h;k.skript=s;return k;
};
