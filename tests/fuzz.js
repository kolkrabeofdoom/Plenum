// Tausende Zufallspartien, nach jedem Zug werden Invarianten geprüft
const lade=require('./kern.js');const pfad=process.argv[2],N=+(process.argv[3]||6000);
let std=20,tag=[2026,11,28];class D extends Date{constructor(...a){a.length?super(...a):super(...tag,std,7)}}
const k=lade(pfad,{Date:D});const {K,F,E,STUFEN,NACHT}=k;const fehler={};
const NAME={th:/Thorsten/,jo:/Jonas|JONAS/,ma:/Maja/,ul:/Ulla/,le:/\bLea\b/,wi:/Wischnewski/,hu:/\bHund\b|Bakunin/,ka:/\bKatze\b|Foucault/,sc:/Schimmel/,di:/Dieter/,us:/Usagi/,do:/Dörte/,an:/\bAnna/,ar:/\bArthur/,ro:/Kropotkin|\b(Saugr|R)oboter/};
const f=(art,info)=>{(fehler[art]||={n:0,bsp:new Set()}).n++;if(fehler[art].bsp.size<6)fehler[art].bsp.add(info)};
const enden={},gesehen={},laengen=[];
for(let g=0;g<N;g++){
  k.saat(g+1);std=g%5===0?3:20;tag=g%9===0?[2026,11,31]:g%9===1?[2027,0,1]:[2026,11,28];const st=Object.keys(STUFEN)[g%4];
  const alle=Object.keys(E);k.M.runden=g%7?3:0;k.M.letzt=g%7?alle[g%alle.length]:null;k.M.haus={strom:g%3===0,laminiert:g%4===1};k.M.gesehen={};
  // Jede zweite Partie hat eine Vorgeschichte aus „Verdeckt“, auch mal eine kaputte
  const vor=['{"enden":["raus","bleib"]}','{"letzt":"befoerdert","enden":["bleib"]}','{"letzt":"constructor"}','{"letzt":["bleib"],"enden":7}','kaputt','null'][g%12]??null;
  k.ctx.localStorage.getItem=i=>i==='verdeckt-1'?vor:null;k.M.besuch=undefined;
  k.neu(st);
  const soll={0:'v_bleib',1:'v_befoerdert'}[g%12],q=k.S.q.filter(x=>x.id.startsWith('v_')).map(x=>x.id);
  if(!k.S.fl.glatt&&q.join()!==(soll||''))f('Falscher Besuch aus der Vorgeschichte',vor+' → '+q);if(soll&&k.S.q.some(x=>x.id==='mi1'))f('Micha kommt doppelt',vor);let zuege=0;
  while(true){
    const S=k.S;
    if(S.aus)break;
    if(++zuege>120){f('Partie endet nicht',st);break}
    const c=K[S.cur];gesehen[S.cur]=1;
    if(!c){f('Karte fehlt',String(S.cur));break}
    // Gestrichene dürfen nicht mehr sprechen (außer Putzplan-Finale) und nirgends lesbar sein
    if(S.raus.includes(c[0])&&!/^b\d/.test(S.cur))f('Gestrichene spricht noch',S.cur+' ('+c[0]+')');
    if(S.raus.length){const t=[['Name',k.zens(F[c[0]].n)],['Text',k.zens(c[1])],['links',k.zens(c[2][0])],['rechts',k.zens(c[3][0])],...S.log.map(l=>['Protokoll',k.zeile(l)])];
      for(const w of S.raus)if(NAME[w])for(const[o,x]of t)if(NAME[w].test(x))f('Name nicht geschwärzt',w+' '+o+': '+x.slice(0,95));
      for(const[o,x]of t)if(/█[a-zäöüß]/.test(x)&&!/█(s|chen)\b/.test(x))f('Schwärzung mitten im Wort',o+': '+x.slice(0,95))}
    // Werte
    for(const a of 'keswm')if(!Number.isFinite(S[a])||S[a]<0||S[a]>100)f('Wert ungültig',a+'='+S[a]);
    if(S.n>NACHT+6)f('Zeit nach 06:00',S.cur+' n='+S.n);
    // Speicher: Zustand muss reines JSON sein
    if(JSON.stringify(JSON.parse(JSON.stringify(S)))!==JSON.stringify(S))f('Kein reines JSON',S.cur);
    const vorher=JSON.parse(JSON.stringify(S));
    const darfV=!S.fl.glatt&&S.n<NACHT&&!['suppe','rettung'].includes(S.cur)||(S.cur==='suppe'&&c[0]==='ul'&&S.n<NACHT);
    const r=Math.random(),d=darfV&&r<.12?2:r<.56?0:1;
    k.tu(d);const T=k.S;
    if(d===2&&!T.aus){const l=T.log.map(x=>x[1]).filter(x=>/vertagt/.test(x)).at(-1);if(/Kommt wieder/.test(l)&&vorher.n+4>=NACHT)f('„Kommt wieder“ stimmt nicht mehr','bei n='+vorher.n)}
    // Suppe rettet und direkt danach Schluss ohne eigenes Zutun
    if(/^(suppe|rettung)$/.test(vorher.cur)&&K[vorher.cur][0]==='wi'&&T.aus)f('Ende direkt nach der Suppe',T.aus);
    const bes=vorher.cur&&K[vorher.cur][2+(d<2?d:0)]?.[3]||{};
    if(d<2&&bes.dann&&T.raus.includes(K[bes.dann][0])&&T.q.some(q=>q.id===bes.dann))f('Kette führt zu Gestrichenem',vorher.cur+' → '+bes.dann);
    if(T.aus&&!k.skript.includes("S.log.at(-1)[0]+' Uhr'")&&T.log.at(-1)[0]!==k.zeit(T.n-1))f('Endzeit weicht vom Protokoll ab',`${T.log.at(-1)[0]} statt ${k.zeit(T.n-1)} (${vorher.cur})`);
  }
  const S=k.S;if(S.aus){if(!E[S.aus])f('Unbekanntes Ende',S.aus);enden[S.aus]=(enden[S.aus]||0)+1;laengen.push(S.zuege);
    // Die Karte zum Teilen: passt zu Bluesky, fünf volle Leisten, und verrät das Ende nur auf Wunsch
    for(const offen of[false,true]){const t=k.ergebniskarte(S,STUFEN[S.st].n,offen),z=t.split('\n'),lang=x=>[...new Intl.Segmenter('de').segment(x)].length;
      if(lang(t)>300||/undefined|null|NaN|[{}\u00ad]/.test(t)||z.slice(1,6).some(x=>lang(x)!==7))f('Karte kaputt',t);
      if(t.includes('Ergebnis: '+E[S.aus][0].replaceAll('\u00ad',''))!==offen)f('Karte verrät das Ende',t)}

    const t=k.namentlich(k.zens(E[S.aus][1]));if(/[{}]|undefined/.test(t+k.bekenntnis()))f('Platzhalter im Schluss',S.aus);const rz=k.redezeit();if(rz.some(x=>!(x.anteil>=0&&x.anteil<=100))||rz.some(x=>x.wer!=='du'&&x.wer&&!k.REDE[x.wer])||rz.reduce((a,x)=>a+x.anteil,0)<100||rz.reduce((a,x)=>a+x.anteil,0)>103)f('Redezeit',JSON.stringify(rz));for(const w of S.raus)if(NAME[w]&&NAME[w].test(k.bekenntnis()))f('Bekennerschreiben nicht geschwärzt',w);for(const w of S.raus)if(NAME[w]&&NAME[w].test(t))f('Endtext nicht geschwärzt',S.aus+': '+w)}
}
console.log(N+' Partien, Züge min/mittel/max',Math.min(...laengen),(laengen.reduce((a,b)=>a+b)/laengen.length).toFixed(1),Math.max(...laengen));
console.log('Nie gezeigt:',Object.keys(K).filter(i=>!gesehen[i]).join(', ')||'keine');
if(!Object.keys(fehler).length)console.log('Keine Verstöße');else process.exitCode=1;
for(const[a,x]of Object.entries(fehler))console.log('\n✗ '+a+' ('+x.n+'×)\n   '+[...x.bsp].join('\n   '));
