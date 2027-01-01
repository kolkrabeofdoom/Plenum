'use strict';
/* Regeln und Oberfläche. Die Texte stehen in karten.js, das vor dieser Datei geladen wird. */
{
/* ---------- Figuren ---------- */
const I='#17131a';
const svg=(id,a='')=>`<svg viewBox="0 0 200 170" preserveAspectRatio="xMidYMax meet" aria-hidden="true" ${a}>${figur(id)}</svg>`;
/* Ein Bild wird geholt, sobald es jemensch braucht, und bleibt dann im Vorrat. Klappt es nicht, versucht es die nächste Karte noch mal. */
function hol(i){
  let b=document.getElementById('fig-'+i);if(b)return b;
  b=document.createElementNS('http://www.w3.org/2000/svg','image');b.id='fig-'+i;
  ['x','y','width','height'].forEach((a,n)=>b.setAttribute(a,F[i].b[n]));
  b.addEventListener('error',()=>b.remove());
  b.setAttribute('href',`bilder/figuren/${i}.webp`);document.querySelector('#vorrat defs').append(b);return b;
}
/* Foucaults Pupillen sind extra, weil sie sich bewegen */
const figur=i=>hol(i)&&`<use href="#fig-${i}"/>`+(i==='ka'?`<g class="pup"><path d="M76.1 50.7q6.400 14.600 0 29.200q-6.400-14.600 0-29.200ZM127.5 50.9q6.400 14.600 0 29.200q-6.400-14.600 0-29.200Z" fill="#000"/></g>`:'');
const LISTE=['th','jo','ma','ul','le','wi','hu','ka','sc','us','do','an','ar','ro'];
const NAMEN={th:/Thorstens?/g,jo:/Jonas|JONAS/g,ma:/Majas?/g,ul:/Ullas?/g,le:/\bLeas?\b/g,wi:/Frau Wischnewskis?/g,hu:/\bHund\b|Bakunins?/g,ka:/\bKatze\b|Foucaults?/g,sc:/Schimmels?/g,us:/Usagis?/g,do:/Dörtes?/g,an:/(?:Hamas-)?\bAnnas?\b/g,ar:/\bArthurs?\b/g,ro:/Kropotkins?|\b(?:Saugr|R)oboters?\b/g,di:/Dieter(?:chen|s)?/g,du:/Moderation(?:sstuhl)?/g};
/* Wer gestrichen ist, wird überall geschwärzt, auch rückwirkend */
const zens=t=>(S?.raus||[]).reduce((x,i)=>x.replace(NAMEN[i],m=>'█'.repeat(Math.min(m.length,8))),t);
function foto(raus){
  const r=raus.filter(i=>i!=='di'&&i!=='du'),l=[...r,...['th','ma','jo','ul'].filter(i=>!r.includes(i))].slice(0,4);l.splice(2,0,'di');
  const p=i=>`<svg x="${i*66}" y="${i%2?4:34}" width="176" height="150" viewBox="0 0 200 170" class="${raus.includes(l[i])?'weg':''}">${figur(l[i])}</svg>`;
  return `<svg viewBox="0 0 440 184" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${[1,3,0,4,2].map(p).join('')}</svg>`;
}
/* Führt Micha das Protokoll, rutscht es Eintrag für Eintrag ins Polizeideutsch */
const AMT=[[/Thorsten(s?)\b/g,'T.','männlich, Vollbart'],[/Jonas()\b/g,'J.','Mütze, rot'],[/Maja(s?)\b/g,'M.','Wortführerin'],[/Ulla(s?)\b/g,'U.','amtsbekannt seit 1981'],[/Lea(s?)\b/g,'L.','Haare blau'],[/Dieter(s?)\b/g,'D.','Selbstanzeige liegt vor'],[/Frau Wischnewski(s?)\b/g,'Frau W.','bewaffnet mit Suppe'],[/Bakunin(s?)\b/g,'B.','unangeleint'],[/Foucault(s?)\b/g,'F.','verweigert die Aussage'],[/Usagi(s?)\b/g,'Us.','Haare wie Ohren'],[/Dörte(s?)\b/g,'Dö.','erstattet Anzeige gegen Flyer'],[/(?:Hamas-)?\bAnna(s?)\b/g,'A.','laut eigener Angabe Studentin'],[/\bArthur(s?)\b/g,'Ar.','führt Bleistift mit sich'],[/Kropotkin(s?)\b/g,'Kr.','fahrendes Gerät'],[/\bNoa()\b/g,'N.','unbeteiligt'],[/\bKarim(s?)\b/g,'K.','unbeteiligt'],[/Micha(s?)\b/g,'Kollege M.',''],[/Behrens()\b/g,'Chef','']];
const FLOSKEL=[['',''],['',' Keine besonderen Vorkommnisse.'],['Sodann: ',''],['',' Widerstand wurde nicht geleistet.'],['',' Dem Verfasser wurde ein Keks angeboten. Der Keks wurde sichergestellt.'],['Eigene Wahrnehmung: ',''],['',' Der Verfasser musste lachen (dienstlich).'],['',' Rädelsführer: unklar. Vermutlich die Katze.'],['Lage: ',' Verstärkung nicht erforderlich.'],['',' Anmerkung: Es ist eigentlich sehr schön hier.'],['Sodann: ',' Der sichergestellte Keks ist aufgegessen.'],['',' Bitte diesen Bericht nicht dem Chef zeigen.']];
function amtlich(t,i){
  if(!i)return t;
  if(i>2){
    for(const [re,kurz,zus] of AMT){let erst=!!zus;t=t.replace(re,(m,g)=>{const x=kurz+(g?'s':erst?` (${zus})`:'');if(!g)erst=false;return x})}
    t=t.replace(/\bHaus\b/g,'Objekt').replace(/\bgekauft\b/g,'käuflich erworben').replace(/\bgegessen\b/g,'in Verzehr gebracht').replace(/\bgeputzt\b/g,'einer Reinigung zugeführt').replace(/\brausgeworfen\b/g,'des Objekts verwiesen').replace(/\.\.(?!\.)/g,'.');
  }
  const f=FLOSKEL[i<=FLOSKEL.length?i-1:2+(i%4)];
  return f[0]+t+zens(f[1]);
}
const zeile=l=>amtlich(zens(l[1]),l[2]);
const FOTO={liste:['th','jo','ma','ul'],rein:['th','jo','ma','ul','di'],balkon:[]};
const bild=(x,raus)=>x==='foto'?foto(raus):svg(x,raus?.includes(x)?'class="weg"':'');

const FEST=['mi1','wi1','in1','sc1','us1','an1'];
/* Diese Karten kommen nur über Auslöser, nie aus dem Stapel. Das $ am Ende ist wichtig: „spaet“ darf nicht auch „spaeter“ treffen. */
const AUSLOESER=/^(a1|a1b|a2|th[23]|mi\d|wi\d|in\d|sc\d|us\d|do\d|an\d|ar\d|silv|neuj|g\d|st2|macht|kruemel|rettung|spaet|weg2?|l_\w+|r_\w+|v_\w+|b\d[lmr]?|f1)$/;
const POOL=Object.keys(K).filter(i=>!AUSLOESER.test(i));
const NACHT=24, VMAX=8;
/* Kekse wiegen schwerer als der Rest, und dreimal pro Nacht verschwinden welche */
const KEKS=1.3, KLAU=9, KLAUZEIT=[7,13,19];
/* Balance je Härtegrad. wucht: Stärke der Karten, steig: Zuschlag bis zum Ende der Nacht, drift: was mit jeder Karte von selbst passiert, ohneLeitung: so viel Macht darf mensch um sechs höchstens haben, damit „Niemensch zu sprechen“ kommt */
const STUFEN={
  lese:{n:'Lesekreis',t:'Zum Warmwerden. Nachher gehen alle noch was trinken.',wucht:1.67,steig:.1,drift:{k:-1.3,s:.6,w:-1.4,m:1.8},ohneLeitung:39},
  plenum:{n:'Plenum',t:'Je später die Nacht, desto härter die Karten. Und deine Macht wächst von allein.',wucht:1.83,steig:.25,drift:{k:-1.4,s:.8,w:-1.6,m:2.6},ohneLeitung:51},
  kron:{n:'Kronstadt',t:'Keine Punkte, keine Gnade. Du weißt ja, wie das 1921 ausging.',wucht:1.94,steig:.35,drift:{k:-1.4,s:.8,w:-1.6,m:2.8},ohneLeitung:38,blind:1},
  dieter:{n:'Dieters Liste',t:'Alle paar Karten fehlt jemensch, auch im Protokoll. Du stehst auch drauf. Noch weit unten.',wucht:1.88,steig:.33,drift:{k:-1.3,s:1,w:-1.5,m:2.4},ohneLeitung:38,liste:1}
};

const N={k:'Konsens',e:'Kekse',s:'Schlaf',w:'Revolution',m:'Macht'};
const $=i=>document.getElementById(i);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- Spielzustand (reines JSON) ---------- */
let S=null,view='start',zurueck='start';
const M={enden:[],leise:false}; /* überdauert die Nacht: Enden, Härtegrad, was das Haus sich merkt */
const KEY='plenum-spiel-1';
/* „Verdeckt: ein Plenum-Game“ erzählt, was vorher war. Liegt es auf derselben Adresse und wurde im selben Browser gespielt, steht hier, wie es zuletzt ausging.
   Gelesen wird nur dieses eine Wort, und es zählt nur, wenn es dazu eine Karte gibt. */
function vorgeschichte(){
  try{
    const r=JSON.parse(localStorage.getItem('verdeckt-1')),e=r.letzt??r.enden?.at(-1);
    return typeof e==='string'&&Object.hasOwn(K,'v_'+e)?'v_'+e:null;
  }catch{return null}
}
let gespeichert=null; /* was nach dem letzten Lesen oder Schreiben dieses Tabs im Speicher stand */
const lies=()=>{gespeichert=localStorage.getItem(KEY)};
const merk=()=>{try{localStorage.setItem(KEY,JSON.stringify({...M,lauf:S&&!S.aus?S:null}))}catch{}try{lies()}catch{}}; /* nachlesen, falls das Schreiben scheitert */
/* Wer zum ersten Mal spielt, fängt im Lesekreis an */
const gewaehlt=()=>M.stufe||(M.runden?'plenum':'lese');
const misch=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const RUECK={nachbarn:'r_sieg',tagt:'r_sieg'};
/* 31. Dezember und 1. Januar */
const feiertag=()=>{const d=new Date(),t=d.getMonth()*100+d.getDate();return t===1131?'silv':t===1?'neuj':''};
function neu(st=gewaehlt()){
  const erst=!M.runden,h=M.haus||{},q=[{id:erst||Math.random()<.4?'a1':'a1b',at:0},{id:'macht',at:11}];
  if(erst||Math.random()<.35)q.push({id:'a2',at:1});
  const r=M.letzt&&(RUECK[M.letzt]||'r_'+M.letzt);
  if(K[r])q.push({id:r,at:2});
  if(h.strom)q.push({id:'r_strom',at:8});
  /* Einmal kommt der Besuch aus der Vorgeschichte sicher, danach nur noch ab und zu. Der Micha von dort stellt sich dann nicht noch mal als Neuer vor. */
  const v=vorgeschichte(),besuch=!!v&&(M.besuch!==v||Math.random()<.2);
  if(besuch)q.push({id:v,at:3});
  /* Geschichten und Karten, die selten dran waren, kommen zuerst */
  const g=M.gesehen||={},selten=l=>misch(l).sort((a,b)=>(g[a]||0)-(g[b]||0));
  selten(besuch?FEST.filter(i=>i!=='mi1'):FEST).slice(0,3).forEach((id,i)=>q.push({id,at:4+i*2}));
  const li=STUFEN[st].liste;
  if(li){
    q[0].id='l_0';const a=q.findIndex(x=>x.id==='a2');if(a>0)q.splice(a,1);
    q.unshift(...misch(LISTE).slice(0,5).map((w,i)=>({id:'l_'+w,at:3+i*4})),{id:'l_d',at:22});
  }
  const f=feiertag();if(f)q.unshift({id:f,at:f==='silv'?13:3}); /* 13 ist Viertel vor zwölf */
  S={v:2,st,n:0,k:50,e:50,s:55,w:50,m:20,deck:selten(POOL).reverse(),q,fl:{},haus:{},lam:!!h.laminiert,log:[],frisch:0,zuege:0,dieb:0,vt:{},vz:0,blind:0,gleit:0,raus:[],rang:li?5:null,boss:0,cur:null,aus:null,folge:{},zwi:null,zwiBei:0,rede:{}};
  /* Eine von hundert Nächten geht einfach glatt. Wer sonst alles gefunden hat, muss nicht hundert Nächte warten. */
  const offen=Object.keys(E).filter(i=>!M.enden.includes(i));
  if(!erst&&!li&&!STUFEN[st].blind&&(offen.join()==='frueh'||Math.random()<.01)){S.fl.glatt=1;S.q=['g1','g2','g3','g4'].map((id,at)=>({id,at}))}
  zieh();
}
const finale=()=>['b1',S.lam?'b2l':'b2',S.fl.micha?'b3m':S.fl.robo&&!S.raus.includes('ro')?'b3r':'b3','b4','b6','b5','f1'];
/* Wirkung einer Wahl ohne das, was von selbst passiert. Wer sich durchsetzt, sammelt Macht; wer Konsens sucht, gibt welche ab. */
function wirkt(id,d){
  if(d===2)return{s:-6-3*S.vz,m:-2};
  const r=K[id][2+d][1],w=STUFEN[S.st].wucht*(1+STUFEN[S.st].steig*Math.min(1,S.n/NACHT)),o={};
  for(const a of 'kesw')if(r[a])o[a]=Math.round(r[a]*w*(a==='e'?KEKS:1));
  o.m=r.m??(r.k<=-6?5:r.k>=7?-4:0);
  return o;
}
const gezeigt=()=>{M.gesehen[S.cur]=(M.gesehen[S.cur]||0)+1};
function zieh(){
  if(S.n>=NACHT){S.cur=finale()[S.boss++]||'f1';return}
  const i=S.q.findIndex(x=>x.at<=S.n);
  if(i>=0){S.cur=S.q.splice(i,1)[0].id;if(FEST.includes(S.cur))gezeigt();if(S.cur.startsWith('v_'))M.besuch=S.cur;return}
  const h=new Date().getHours();
  if(h>=1&&h<5&&S.n>2&&!S.fl.spaet&&bleibt('spaet')){S.fl.spaet=1;S.cur='spaet';return}
  S.cur=S.deck.pop()||S.q.shift()?.id||'nick';
  gezeigt();
}
const zeit=n=>{const m=19*60+Math.round(n*660/(NACHT+6));return String((m/60|0)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const top_=()=>S.cur==='f1'?'TOP 3: Räumung':S.n>=NACHT?'TOP 2: Putzplan':S.n<5?'TOP 1: Tagesordnung':S.n<11?'TOP 1: noch Tagesordnung':S.n<18?'TOP 1b: Nachtrag zu TOP 1':'TOP 1c: Rückfragen zum Nachtrag';
/* Protokollzeile: [Uhrzeit, Text, Michas wievielter Eintrag (0 = jemensch anderes schreibt)] */
function notiz(t,x){S.log.push([t,x,S.fl.schreibt?S.fl.schreibt++:0]);S.frisch++}
/* ---------- Ein Zug ---------- */
/* Alle Zahlen im Spiel haben höchstens eine Nachkommastelle. Ohne Runden bleiben Reste wie 0,00000000000001, und mensch überlebt bei null. */
const zehntel=x=>Math.round(x*10)/10;
/* Gestrichene kommen nicht mehr zu Wort. Nur Dieters Liste und der Putzplan laufen weiter. */
const bleibt=id=>!S.raus.includes(K[id][0])||/^(l_|b\d)/.test(id);
const plane=(id,inRunden)=>{if(bleibt(id))S.q.push({id,at:S.n+inRunden})};
function vertage(id,t){
  S.vt[id]=(S.vt[id]||0)+1;S.vz++;
  const wieder=S.n+4<NACHT;if(wieder)plane(id,4);
  notiz(t,F[K[id][0]].n+(S.vt[id]>1?` zum ${S.vt[id]}. Mal`:'')+' vertagt. '+(wieder?'Kommt wieder.':'Kommt heute nicht mehr dran.')+(S.vz===5?' Maja seufzt hörbar.':S.vz===7?' Maja hat aufgehört zu seufzen. Das ist schlimmer.':''));
}
/* Dieter streicht jemenschen: Die Karten der Person verschwinden, im Gruppenfoto bleibt eine Lücke */
function streiche(wer){
  S.raus.push(wer);
  S.deck=S.deck.filter(bleibt);S.q=S.q.filter(o=>bleibt(o.id));
  const z=S.raus.length;if(wer!=='di'&&(z===1||z===3))plane(z===1?'weg':'weg2',2);
}
/* Zerreißen geht nur gemeinsam: Mindestens zwei Leute müssen vorher verteidigt worden sein */
function zerreisse(){
  if(S.rang>3)return false;
  S.raus=[];S.fl.riss=1;S.rang=null;return true;
}
/* Entscheidungen, die erst viel später etwas auslösen */
const MERKT={nachbarn:'Die Nachbarschaft merkt sich das',schimmel:'Der Schimmel merkt sich das',micha:'Micha merkt sich das',schreibt:'Micha schreibt jetzt mit'};
function entscheide(id,dir,t){
  const [,,log,x={}]=K[id][2+dir],drift=STUFEN[S.st].drift;
  if(id!=='f1'&&id!=='rettung')for(const a in drift)S[a]+=drift[a];
  const merkt=x.nett?'Frau Wischnewski merkt sich das':x.haus?'Das Haus merkt sich das':MERKT[x.setz];
  if(merkt)S.folge.merkt=merkt;
  if(x.dann)plane(x.dann,x.in);
  if(x.setz)S.fl[x.setz]=1;
  if(x.lass)delete S.fl[x.lass];
  if(x.nett)S.fl.nett=1;
  if(x.haus)S.haus[x.haus]=1;
  if(x.merke)M.micha=x.merke;
  if(x.rang)S.folge.platz=--S.rang;
  if(x.raus)streiche(x.raus);
  const klappt=!x.riss||zerreisse();
  if(x.riss||x.raus==='di')S.q=S.q.filter(o=>!/^(l_|weg)/.test(o.id));
  S.blind=x.blind||Math.max(0,S.blind-1);
  S.gleit=x.gleit||Math.max(0,S.gleit-1);
  notiz(t,klappt?log:x.sonst);
}
/* Dreimal pro Nacht verschwinden Kekse */
function klaue(t){
  if(!(S.n+1>=KLAUZEIT[S.dieb]))return;
  S.dieb++;S.e-=KLAU;S.folge.e=(S.folge.e||0)-KLAU;
  const ohneUlla=S.raus.includes('ul');
  notiz(t,ohneUlla?'Es fehlen weiterhin Kekse. Ulla war es offenbar nie.':['Außerdem fehlen Kekse. Niemensch war es.','Schon wieder fehlen Kekse. Die Krümelspur führt zu Ulla.','Es fehlen Kekse. Ulla nennt die Krümelspur eine Inszenierung.'][S.dieb-1]);
  if(S.dieb===2&&!ohneUlla)plane('kruemel',3);
}
/* Ist die Nacht vorbei, und wenn ja, wie? Die Reihenfolge ist die Rangfolge. */
function bilanz(id,dir){
  if(S.rang===0){S.raus.push('du');return 'liste'}
  if(id==='g4')return 'frueh';
  if(S.vz>=VMAX||dir===2&&S.s<=0)return 'diff';
  if(S.m>=100)return 'm1';
  for(const a of 'wsek'){if(S[a]>=100)return a+1;if(S[a]<=0)return a+0}
  if(id!=='f1')return null;
  return S.fl.riss?'balkon':S.raus.length>=4?'rein':S.m<=STUFEN[S.st].ohneLeitung?'niemand':S.fl.nachbarn?'nachbarn':S.fl.schimmel?'schimmel':'tagt';
}
/* Einmal pro Nacht gibt es Suppe, falls mensch nett zu Frau Wischnewski war */
function rette(){
  if(!/^[kesw][01]$/.test(S.aus)||!S.fl.nett||S.fl.suppe||S.raus.includes('wi'))return false;
  S.fl.suppe=1;S.aus=null;S.cur='rettung';S.folge={};
  /* auch die übrigen Werte vom Rand wegholen, sonst bringt einen die Suppe selbst um */
  for(const a of 'kesw')S[a]=S[a]<=0?22:S[a]>=100?78:clamp(S[a],15,85);
  return true;
}
/* Wer redet wie lange? Gezählt in Buchstaben. Thorsten hat zu jeder Karte eine kurze Rückfrage, die ist länger als die Karte. */
const spricht=(wer,n)=>{S.rede[wer]=(S.rede[wer]||0)+n};
function redezeit(){
  const alle=Object.values(S.rede).reduce((a,b)=>a+b,0)||1,l=Object.keys(S.rede).filter(i=>i!=='du'&&i!=='hu').sort((a,b)=>S.rede[b]-S.rede[a]).slice(0,S.rede.hu?3:4);
  /* Den Hund lassen wir nicht unter den Tisch fallen, auch wenn er da liegt */
  if(S.rede.hu)l.push('hu');
  const z=[...l,'du'].map(i=>({wer:i,name:i==='du'?'Du':F[i].n,anteil:Math.max(S.rede[i]?1:0,Math.floor(100*(S.rede[i]||0)/alle))}));
  return[...z,{wer:'',name:'Gemurmel',anteil:Math.max(0,100-z.reduce((a,b)=>a+b.anteil,0))}];
}
const REDE={th:'Bei Thorsten sind die Rückfragen mitgerechnet.',ma:'Maja hat vor allem geseufzt. Das zählt.',ul:'Ulla lässt die Rauchpausen mitzählen.',jo:'Jonas lehnt Prozente ab. Sie setzen ein Ganzes voraus.',mi:'Micha hat alles mitgeschrieben. Für sich.',wi:'Frau Wischnewski hat weniger geredet und mehr Kuchen verteilt.',
ka:'Foucault hat kein Wort gesagt. Zugehört haben trotzdem alle.',hu:'Der Hund hatte recht.',be:'Behrens hatte ein Megafon. Das zählt doppelt.',in:'Dr. von Hoheneck würde die Redezeit gern vermieten.',sc:'Der Schimmel spricht im Plural. Abgerechnet wird pro Spore.',pu:'Der Putzplan stand auf keiner Redeliste.',
ge:'Das Gespenst war gar nicht angemeldet.',ku:'Der Kühlschrank hat gebrummt. Das galt als Zustimmung.',st:'Der Stuhl hat wenig gesagt. Alle wussten, was er meint.',di:'Dieter hält das Ergebnis für eine vorläufige Mehrheit.',le:'Lea hat die Statistik schon als Kachel.',sp:'Der Spiegel hat nur wiederholt, was du gesagt hast.',
kt:'Der Kapitalismus hat für seine Redezeit bezahlt.',fo:'Auf dem Gruppenfoto redet niemensch mehr.',us:'Usagi hat vor allem gefragt, ob er darf.',do:'Dörte findet die Balken in dieser Grafik auffällig lang.',an:'Anna hat Arthurs Anteil nachgemessen. Zweimal.',ar:'Arthur hat Annas Anteil nachgemessen. Zweimal.',ro:'Kropotkin hat nur gebrummt.'};
/* Der Name kommt von Hand und landet im HTML: Es bleiben nur Buchstaben, Ziffern und ein paar harmlose Zeichen übrig */
const nurName=x=>typeof x==='string'?[...x.normalize('NFC').replace(/[^\p{L}\p{N} .’-]/gu,'').replace(/ +/g,' ').trim()].slice(0,14).join('').trim():'';
const namentlich=t=>t.replace('{du}',()=>'Du stehst auch drauf, '+(M.name||'als „verweigert die Aussage“')).replace('{dein}',()=>M.name?'Dein Name, '+'█'.repeat(M.name.length)+',':'Dein Name');
/* ---------- Bekennerschreiben ---------- */
const TAT={niemand:'ein Haus gerettet, und zwar ohne Leitung',balkon:'ein Haus gerettet und eine Liste zerrissen',nachbarn:'ein Haus gerettet, im Bademantel',schimmel:'ein Haus gerettet, leicht feucht',tagt:'eine Hundertschaft in einen Stuhlkreis verwickelt',frueh:'ein Plenum um halb neun beendet',
diff:'etwas getan, das noch nachgereicht wird',k0:'uns gespalten. Vom Plenum (Original) gibt es ein eigenes Schreiben, es ist wortgleich',k1:'uns in allem geeinigt',e0:'den letzten Keks gegessen',e1:'eine Keksfabrik gegründet',s0:'eine Räumung verschlafen',s1:'die Revolution verschlafen',w0:'einen eingetragenen Verein gegründet',w1:'die Weltrevolution ausgelöst',
m1:'einen Staat gegründet. „Wir“ heißt in diesem Schreiben: ich',liste:'jemenschen von einer Liste gestrichen. Wen, wissen wir nicht mehr',rein:'vollständige Einigkeit hergestellt. Es war ja nur noch eine Stimme da'};
function bekenntnis(){
  const n=['zwei','drei','vier','fünf','sechs','sieben','acht'][S.vz-2],
  /* Was in der Nacht sonst noch war: höchstens drei Sätze, jede Nacht andere, beim zweiten Öffnen dieselben */
  auch=[S.fl.robo&&'Den Tatort hat Kropotkin gesaugt. Spuren gibt es keine.',S.rede.us&&'Die Musik war von Einvernehmlich Laut. Wir haben vorher gefragt.',S.rede.an&&S.rede.ar&&'Zwei von uns geben an, sich nicht zu kennen. Sie halten dabei Händchen.',S.dieb>1&&'Zu den fehlenden Keksen bekennt sich niemensch. Ulla bittet, das festzuhalten.',
    S.raus.length&&'Die geschwärzten Namen waren nie dabei.',S.fl.suppe&&'Unterstützt wurden wir von einer Suppe.',S.rede.do&&'Dörte findet das Wort „Bekenner“ übergriffig.',S.vz>1&&`Wir hatten ${n} Forderungen. Sie sind vertagt.`,S.rede.ge&&'Ein Gespenst war auch dabei. Es geht noch um.',
    S.rede.in&&'Dr. von Hoheneck hat für dieses Schreiben bereits ein Angebot gemacht.',S.rede.sc&&'Der Schimmel solidarisiert sich, flächendeckend.',S.rede.ka&&'Die Katze hat ein Alibi. Sie saß auf dem Drucker.',
    'Das Motiv klärt derzeit eine AG.','Die Rechtschreibung haben wir absichtlich nicht geprüft. Sie ist auch nur eine Ordnung.','Dieses Schreiben ist vorläufig.'].filter(Boolean),
  sonst=auch.map((t,i)=>[(i+3)*(S.zuege+5)*31%97,i,t]).sort((a,b)=>a[0]-b[0]).slice(0,3).sort((a,b)=>a[1]-b[1]).map(x=>x[2]);
  return zens([`In der vergangenen Nacht haben wir ${TAT[S.aus]}.`,
    S.aus==='frueh'?'Wir übernehmen dafür die volle Verantwortung, einschließlich Thorsten. Der hatte keine Frage.':'Wir übernehmen dafür die volle Verantwortung, abzüglich Thorsten. Der hat noch eine Frage.',
    sonst.join(' '),'Für ein Leben ohne Putzplan!',
    'Das Plenum, bei einer Enthaltung'+(S.fl.schreibt?'\nAufgesetzt von Micha, ganz normaler Aktivist, Dienstnummer 0815':'')].filter(Boolean).join('\n\n'));
}
/* dir: 0 links, 1 rechts, 2 vertagen */
function tu(dir){
  const id=S.cur,t=zeit(S.n),f=wirkt(id,dir),runden=dir<2&&K[id][2+dir][3]?.zurueck||0;
  S.frisch=0;S.zuege++;S.folge={...f}; /* nur für die Anzeige: was dieser Zug bewegt hat, ohne das, was von allein passiert */
  for(const a in f)S[a]+=f[a];
  spricht(K[id][0],K[id][1].length);spricht('du',(dir<2?K[id][2+dir][0]:'Vertagen').length);if(!S.fl.glatt&&!S.raus.includes('th'))spricht('th',150);
  if(dir===2)vertage(id,t);else entscheide(id,dir,t);
  if(id!=='rettung')klaue(t);
  for(const a of 'keswm')S[a]=clamp(zehntel(S[a]),0,100);
  S.aus=bilanz(id,dir);
  S.n=Math.max(1,S.n+1-runden); /* runden: so weit läuft die Uhr rückwärts */
  if(!rette()&&!S.aus)zieh();
}
/* Thorsten fragt, was sich alle fragen. Jede Frage kommt genau einmal, kostet nichts und lässt sich abstellen. */
const FRAGEN={
  zug:['th','Kurze Verständnisfrage: Was hat deine Antwort eben bewirkt? Ach, da oben, die Pfeile! {folge}. Zwei Pfeile heißen stark.',['Genau so',{}],['Kenn ich alles',{},1]],
  punkte:['th','Und woher weiß ich VORHER, was eine Antwort bewegt? (Knopf länger halten oder Karte ein Stück ziehen. Oben zeigen Punkte, was sich bewegt, aber nicht, wohin. Das ist nur Gucken. Erst ein kurzer Tipp antwortet.)',['Hier halten',{k:9,s:-9}],['Oder hier',{e:9,w:-20}]],
  drift:['th','Komisch, deine Macht wächst ja von allein! (Ja, mit jeder Karte. Konsens und Revolution bröckeln dabei, der Schlaf erholt sich etwas. Macht wirst du los, wenn du Einigkeit suchst.)',['Danke, Thorsten',{}],['Erklär nichts mehr',{},1]],
  rot:['th','Da oben ist was rot! Ist das schlimm? (Ja. „{rot}“ ist fast {wie}, und bei ganz {wie} ist Schluss. Tipp auf das Symbol, da steht, was hilft.)',['Danke, Thorsten',{}],['Erklär nichts mehr',{},1]],
  vertagt:['th','Vertagt heißt also: weg? (Nein, die Karte kommt bald wieder. Jedes Vertagen kostet mehr Schlaf als das davor, und beim achten Mal ist alles vertagt, auch das Ende.)',['Danke, Thorsten',{}],['Erklär nichts mehr',{},1]],
  liste:['th','Und wenn Dieter jetzt jemenschen streicht? (Dann ist die Person weg, und du bekommst Macht. Verteidigst du sie, rückst du selbst einen Listenplatz vor. Bei null bist du dran.)',['Danke, Thorsten',{}],['Erklär nichts mehr',{},1]]};
/* ---------- Gespeichertes prüfen ---------- */
/* In den Speicher können auch andere Seiten derselben Adresse schreiben. Deshalb wird jedes Feld einzeln geprüft und der Stand neu aufgebaut, statt ihn zu übernehmen.
   Object.hasOwn statt K[i]: Sonst gälte auch „constructor“ als Karte. */
const gibt=(o,i)=>typeof i==='string'&&Object.hasOwn(o,i);
const zahl=(x,a,b,sonst=a)=>Number.isFinite(x)?clamp(x,a,b):sonst;
const ganz=(...x)=>Math.round(zahl(...x));
const feld=x=>Array.isArray(x)?x:[];
const auswahl=(o,erlaubt,wert)=>Object.fromEntries(Object.keys(o&&typeof o==='object'?o:{}).filter(erlaubt).map(i=>[i,wert(o[i])]));
const MERKER=['robo','glatt','schreibt','micha','nachbarn','schimmel','nett','suppe','riss','spaet'],HAUS=['strom','laminiert'];
const hausOrdnung=o=>auswahl(o,i=>HAUS.includes(i),()=>1);
/* Laufende Nacht: gibt einen gültigen Stand zurück oder null */
function heil(l){
  if(!l||typeof l!=='object'||l.aus||![l.q,l.deck,l.log].every(Array.isArray))return null;
  if(!l.v){ /* erste Fassung: ein Härtegrad, keine Macht, kürzeres Finale */
    l={...l,v:2,st:'plenum',m:20};
    if(l.boss){const i=['b1','b2','b3','b4','b6','b5','f1'].indexOf(l.cur==='b3m'?'b3':l.cur);l.n=NACHT+Math.max(0,i)}
  }
  const cur=l.cur;
  if(!gibt(K,cur)||!gibt(STUFEN,l.st)||![...'nkeswm'].every(a=>Number.isFinite(l[a])))return null;
  const n=ganz(l.n,0,NACHT+6),f=l.folge&&typeof l.folge==='object'?l.folge:{},folge=auswahl(f,i=>gibt(N,i),x=>zahl(x,-99,99,0));
  if(Number.isInteger(f.platz))folge.platz=clamp(f.platz,1,5);
  if(typeof f.merkt==='string')folge.merkt=f.merkt.slice(0,60);
  const log=l.log.filter(Array.isArray).map(([t,x,i])=>[String(t).slice(0,5),String(x).slice(0,400),ganz(i,0,999)]);
  return{v:2,st:l.st,cur,aus:null,n,log,folge,
    ...Object.fromEntries([...'kesw'].map(a=>[a,clamp(zehntel(l[a]),.1,99.9)])),m:clamp(zehntel(l.m),0,99.9),
    deck:l.deck.filter(i=>gibt(K,i)),q:l.q.filter(x=>gibt(K,x?.id)).map(x=>({id:x.id,at:ganz(x.at,0,99)})),
    fl:auswahl(l.fl,i=>MERKER.includes(i),x=>ganz(x,1,999)),haus:hausOrdnung(l.haus),lam:!!l.lam,
    vt:auswahl(l.vt,i=>gibt(K,i),x=>ganz(x,1,VMAX)),vz:ganz(l.vz,0,VMAX-1),
    raus:[...new Set(feld(l.raus))].filter(i=>gibt(NAMEN,i)),rang:Number.isInteger(l.rang)&&STUFEN[l.st].liste?clamp(l.rang,1,5):null,
    boss:n<NACHT?0:n-NACHT+(cur==='rettung'?0:1), /* folgt aus der Uhrzeit */
    blind:ganz(l.blind,0,3),gleit:ganz(l.gleit,0,4),frisch:ganz(l.frisch,0,9,1),zuege:ganz(l.zuege,0,999,log.length),dieb:ganz(l.dieb,0,KLAUZEIT.length,KLAUZEIT.filter(x=>n>=x).length),
    zwi:gibt(FRAGEN,l.zwi)?l.zwi:null,zwiBei:ganz(l.zwiBei,0,999),rede:auswahl(l.rede,i=>i==='du'||gibt(F,i),x=>ganz(x,0,99999)),still:ganz(l.still,0,9),stillBei:ganz(l.stillBei,-1,999,-1)};
}
/* Alles, was die Nacht überdauert */
function gedaechtnis(r,laeuftWas){
  const enden=[...new Set(feld(r.enden))].filter(i=>gibt(E,i)),alt=r.runden==null; /* alt: erste Fassung, da gab es noch keinen Zähler */
  return{enden,name:nurName(r.name)||undefined,micha:['raus','bleibt'].includes(r.micha)?r.micha:undefined,besuch:gibt(K,r.besuch)?r.besuch:undefined,leise:r.leise===true,stufe:gibt(STUFEN,r.stufe)?r.stufe:laeuftWas?.st,runden:alt?enden.length:ganz(r.runden,0,1e6),letzt:alt?enden.at(-1):gibt(E,r.letzt)?r.letzt:undefined,
    haus:hausOrdnung(r.haus),gesehen:alt&&(enden.length||laeuftWas)?Object.fromEntries(ALT.map(i=>[i,1])):auswahl(r.gesehen,i=>gibt(K,i),x=>ganz(x,0,1e6)),
    schimmel:r.schimmel==null?+enden.includes('schimmel'):ganz(r.schimmel,0,99),erkl:auswahl(r.erkl,i=>i==='aus'||gibt(FRAGEN,i),()=>1)};
}
/* Zugang für Tests und Neugierige in der Browserkonsole */
if(typeof window!=='undefined')window.__plenum={neu,tu,get S(){return S},wirkt,amtlich,K,M,STUFEN,POOL,F};

/* ---------- Ton ---------- */
let ac;
/* Der Song läuft als Schleife, solange das Plenum tagt, auch am Schluss und über mehrere Nächte. Auf dem Startbild macht er Pause und geht danach an derselben Stelle weiter. */
const LIED='das-plenum.mp3';
let lied,tagt=false;
function musik(){
  if(!tagt||M.leise||document.hidden){lied?.pause();return}
  if(!lied){
    lied=new Audio(LIED);lied.loop=true;
    /* Manche Server liefern Musik nicht häppchenweise aus: dann einmal am Stück holen. Klappt auch das nicht, bleibt es still. */
    lied.onerror=()=>{lied.onerror=null;fetch(LIED).then(a=>a.ok?a.blob():Promise.reject()).then(b=>{lied.src=URL.createObjectURL(b);musik()}).catch(()=>{})};
  }
  if(lied.paused)lied.play().catch(()=>{}); /* Browser erlauben Musik erst nach einem Tippen, siehe unten */
}
function ton(f,d=.09,art='triangle',v=.09,ziel){
  if(M.leise)return;
  try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume();
    const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;
    o.type=art;o.frequency.setValueAtTime(f,t);if(ziel)o.frequency.exponentialRampToValueAtTime(ziel,t+d);
    g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);
    o.connect(g).connect(ac.destination);o.start();o.stop(t+d)}catch{}
}
/* Gefiltertes Rauschen. huelle sagt, wie laut es von 0 (Anfang) bis 1 (Ende) ist */
function rauschen(dauer,art,hz,laut,huelle){
  if(M.leise)return;
  try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume();
    const l=ac.sampleRate*dauer|0,b=ac.createBuffer(1,l,ac.sampleRate),d=b.getChannelData(0);
    for(let i=0;i<l;i++)d[i]=(Math.random()*2-1)*huelle(i/l);
    const q=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
    f.type=art;f.frequency.value=hz;g.gain.value=laut;q.buffer=b;q.connect(f).connect(g).connect(ac.destination);q.start()}catch{}
}
const wisch=()=>rauschen(.14,'bandpass',2400,.22,x=>Math.sin(Math.PI*x));
const knall=()=>rauschen(.6,'lowpass',900,.3,x=>(1-x)**3);

/* ---------- Anzeige ---------- */
const ICON={
k:'<g fill="#fff"><rect x="7" y="9" width="6" height="20" rx="3" transform="rotate(-14 10 20)"/><rect x="13" y="3" width="6" height="22" rx="3"/><rect x="20" y="2" width="6" height="22" rx="3"/><rect x="26.500" y="6" width="5.500" height="20" rx="2.700" transform="rotate(10 29 16)"/><rect x="29" y="17" width="6" height="16" rx="3" transform="rotate(42 32 25)"/><path d="M10 20h21v8c0 7-4 11-10 11S10 35 10 28Z"/></g>',
e:'<circle cx="20" cy="21" r="17" fill="#fff"/><g fill="#000"><circle cx="36" cy="8" r="8"/><circle cx="13" cy="15" r="2.800"/><circle cx="23" cy="13" r="2.300"/><circle cx="19" cy="24" r="3"/><circle cx="29" cy="25" r="2.500"/><circle cx="12" cy="28" r="2.200"/><circle cx="22" cy="33" r="2"/></g>',
s:'<circle cx="19" cy="21" r="17" fill="#fff"/><circle cx="28" cy="14" r="14.500" fill="#000"/><path d="M26 6h9l-8 10h9" stroke="#fff" stroke-width="3" fill="none" stroke-linejoin="round"/>',
m:'<path d="M4 29L2 9l10 8L20 3l8 14 10-8-2 20Z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M4 32.500h32V38H4Z" fill="#fff"/><g fill="#000"><circle cx="20" cy="21" r="3.200"/><circle cx="11" cy="23.500" r="2"/><circle cx="29" cy="23.500" r="2"/></g>',
w:'<circle cx="18" cy="24" r="15" fill="#fff"/><g stroke="#000" stroke-width="2" fill="none"><ellipse cx="18" cy="24" rx="6.500" ry="15"/><path d="M3 24h30M5 16.500h26M5 31.500h26"/></g><path d="M25 14V1h14l-4 4.500 4 4.500H28v4Z" fill="#fff"/>'};
const WARN=20; /* Abstand zum Rand, ab dem ein Wert rot wird */
const kippt=a=>S[a]>=100-WARN||a!=='m'&&S[a]<=WARN;
const stark=(a,x)=>Math.abs(x)>=(a==='m'?9:17); /* großer statt kleiner Punkt */
$('werte').innerHTML=Object.keys(N).map(a=>`<div><div id="w-${a}" role="meter" aria-label="${N[a]}" aria-valuemin="0" aria-valuemax="100"><i></i><svg viewBox="0 0 40 40" aria-hidden="true"><mask id="m-${a}">${ICON[a]}</mask><g mask="url(#m-${a})"><rect width="40" height="40" fill="#5d5963"/><rect class="f" width="40" height="40" fill="#ffe04a"/></g></svg><span>${N[a]}</span><svg class="pf" viewBox="0 0 12 22" aria-hidden="true"></svg></div><button type="button" class="frag" data-a="${a}" aria-label="${N[a]}: Was heißt das?" aria-expanded="false" aria-controls="info"></button></div>`).join('');
/* ---------- Erklärungen im laufenden Spiel ---------- */
/* Was einen Wert hebt und was ihn senkt. Grob, aber ehrlich: nachgezählt an allen Karten. */
const WAS={
k:['Zuhören, Nachgeben, Teilen','Machtworte, Rauswürfe, klare Kante'],
e:['alles, was nach Essen oder Geld klingt','Teilen, Verschenken, Ulla'],
s:['Abkürzen, Hinlegen, Bequemlichkeit','lange Debatten, Lärm, Arbeit und jedes Vertagen'],
w:['Frechheit, Wagnis, Selbermachen','Kompromisse, Bequemlichkeit, Dienstweg'],
m:['Machtworte','Einigkeit suchen, Ämter abgeben']};
const stumm=()=>!!STUFEN[S.st].blind; /* Kronstadt erklärt nichts */
const inWoerter=()=>Object.keys(N).filter(a=>S.folge[a]).map(a=>N[a]+(S.folge[a]>0?' rauf':' runter')).join(', ');
/* Welche Frage passt gerade? Höchstens jede zweite Karte eine, außer sie duldet keinen Aufschub. */
function frage(d){
  const h=M.erkl;
  if(h.aus||S.aus||S.fl.glatt||stumm()||S.gleit||S.n>=NACHT||S.cur==='rettung'||S.raus.includes('th'))return null;
  if(d===2&&!h.vertagt&&S.n+3<NACHT)return 'vertagt';
  if(!h.liste&&S.rang&&K[S.cur][2][3]?.raus&&K[S.cur][3][3]?.rang)return 'liste';
  if(!h.zug&&inWoerter())return 'zug';
  if(S.zuege-(S.zwiBei||0)<2)return null;
  if(!h.rot&&Object.keys(N).some(kippt))return 'rot';
  return !h.punkte?'punkte':!h.drift&&S.n>4?'drift':null;
}
const kopfzeile=()=>S.zwi?'Zwischenfrage, kostet nichts':top_();
const karteJetzt=()=>S.zwi?FRAGEN[S.zwi]:K[S.cur];
const wirkung=d=>S.zwi?FRAGEN[S.zwi][2+d]?.[1]||{}:wirkt(S.cur,d);
function ausfuellen(t){
  const a=Object.keys(N).find(kippt)||'k';
  return t.replace('{folge}',inWoerter()).replace('{rot}',N[a]).replaceAll('{wie}',S[a]>50?'voll':'leer');
}
/* Ein oder zwei Dreiecke, untereinander neben dem Symbol oder nebeneinander im Text */
const dreieck=(x,y,auf)=>auf?`M${x+6} ${y}l6 10h-12Z`:`M${x+6} ${y+10}l-6-10h12Z`;
const pfeilHoch=(auf,viel)=>`<path d="${viel?dreieck(0,0,auf)+dreieck(0,11.5,auf):dreieck(0,6,auf)}"/>`;
const pfeilQuer=(auf,viel)=>`<svg viewBox="0 0 ${viel?26:12} 10" aria-hidden="true"><path d="${dreieck(0,0,auf)+(viel?dreieck(14,0,auf):'')}"/></svg>`;
let pfUhr;
const pfeileWeg=()=>{clearTimeout(pfUhr);document.querySelectorAll('.kopf .da').forEach(e=>e.classList.remove('da'))};
function pfeileZeigen(){
  pfeileWeg();if(stumm())return;
  for(const a in N){const x=S.folge[a];if(!x)continue;const w=$('w-'+a);w.querySelector('.pf').innerHTML=pfeilHoch(x>0,stark(a,x));void w.offsetWidth;w.classList.add('da')}
  if(S.zwi!=='zug')pfUhr=setTimeout(pfeileWeg,3500);
}
/* Dasselbe zum Nachlesen, hinter dem Protokolltext */
function folgen(){
  if(stumm())return;
  const p=$('prot'),e=(k,t)=>{const x=document.createElement('span');x.className=k;x.textContent=t;return x};
  for(const a in N){const x=S.folge[a];if(!x)continue;
    const c=e('ch','');c.innerHTML=`<span aria-hidden="true"><span class="na">${N[a]}</span><svg class="sy" viewBox="0 0 40 40">${ICON[a]}</svg>${pfeilQuer(x>0,stark(a,x))}</span>`;
    c.append(e('sr',N[a]+(x>0?' steigt':' sinkt')+(stark(a,x)?' stark':'')+', '));p.append(c)}
  if(S.folge.platz!=null)p.append(e('ch',(M.name||'Du')+': Listenplatz '+S.folge.platz));
  if(S.folge.merkt)p.append(e('ch merkt',zens(S.folge.merkt)));
}
const stand=a=>{const v=S[a];return a==='m'?v<=20?'angenehm klein':v<50?'spürbar':v<100-WARN?'ungemütlich groß':'fast voll':v<=WARN?'fast leer':v<40?'eher leer':v<=60?'schön in der Mitte':v<100-WARN?'eher voll':'fast voll'};
function infoZu(){$('info').hidden=true;document.querySelectorAll('.frag').forEach(b=>b.setAttribute('aria-expanded','false'))}
$('werte').onclick=e=>{
  const b=e.target.closest('.frag');if(!b)return;
  const offen=b.getAttribute('aria-expanded')==='true',a=b.dataset.a;infoZu();if(offen)return;
  b.setAttribute('aria-expanded','true');$('info').hidden=false;
  $('info').innerHTML=`<div><p><strong>${N[a]}</strong>${stand(a)}</p>${REGEL[a].map(t=>`<p>${t}</p>`).join('')}</div>`;
};
$('info').onclick=infoZu;
addEventListener('keydown',e=>{if(e.key==='Escape')infoZu()});
/* Ein Doppeltipp darf nicht schon den Knopf treffen, der gerade erst unter dem Finger aufgetaucht ist. Tastatur und Screenreader (detail 0) warten nicht. */
let frisch=-1e9;
const neuesBild=()=>{frisch=performance.now()};
addEventListener('click',e=>{if(e.detail&&performance.now()-frisch<300){e.preventDefault();e.stopPropagation()}},true);
function zeig(v,fokus=true){
  view=v;neuesBild();if(v==='start')tagt=false;else if(v==='spiel'||v==='ende')tagt=true;
  infoZu();bandZu();musik();for(const i of ['start','spiel','ende','samml','regeln'])$(i).classList.toggle('on',i===v);
  if(v==='start')stufig();
  if(fokus)$(v).focus({preventScroll:true});
}
const karte=$('karte');
function mal(neu=true,gezogen=false){
  if(neu)neuesBild();
  const c=karteJetzt(),f=F[c[0]],zwi=S.zwi,liste=!!c[4]&&c[0]==='di',rettung=!zwi&&S.cur==='rettung',v=!zwi&&S.vt[S.cur],glatt=!!S.fl.glatt,fest=S.n>=NACHT||rettung||!!zwi||glatt;
  /* Dekonstruierte Antworten gibt es nie dort, wo sich etwas nicht zurücknehmen lässt */
  const verdeckt=S.blind>0&&!fest&&!liste;
  infoZu();
  for(const a in N){
    const e=$('w-'+a),w=Math.round(S[a]);
    e.querySelector('.f').style.transform=`translateY(${40-S[a]*.4}px)`;
    e.classList.toggle('not',kippt(a));
    e.setAttribute('aria-valuenow',w);e.setAttribute('aria-valuetext',w+' von 100'+(kippt(a)?', kurz vorm Kippen':''));
  }
  /* Bedeutung gleitet: Die Namen rutschen Karte für Karte weiter, die Symbole bleiben wahr */
  const namen=Object.values(N),rutsch=S.gleit?namen.length-S.gleit:0;
  namen.forEach((_,i)=>{$('werte').children[i].querySelector('span').textContent=namen[(i+rutsch)%namen.length]});
  const tag=clamp((S.n-NACHT+2)*13,0,100);
  /* Morgendämmerung: von Küchenpetrol nach Rosa */
  $('spiel').style.backgroundColor=`rgb(${[[18,245],[99,154],[106,165]].map(([a,b])=>Math.round(a+(b-a)*tag/100)).join(',')})`;$('spiel').classList.toggle('hell',tag>50);
  clearTimeout(wieder);$('top').textContent=kopfzeile();$('uhr').textContent=zeit(S.n)+' Uhr';
  $('prot').textContent=S.log.length?'Protokoll: '+S.log.slice(-Math.max(1,S.frisch)).map(zeile).join(' ')+' ':'Wisch nach links oder rechts. Kein Wert darf voll werden, und leer sein darf nur die Macht. Tipp auf ein Symbol, dann steht da, was es bedeutet.';
  $('prot').classList.toggle('zeichen',S.gleit>0);
  if(S.log.length)folgen();
  if(gezogen)pfeileZeigen();else pfeileWeg();
  const jetzt=new Date().toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});
  const titel=liste?'Dieters Liste':zens(f.n),unter=liste?'Nächster Name: '+F[c[4]].n:S.raus.includes(c[0])?'hat hier nie gewohnt':f.s;
  karte.style.cssText='--paper:'+f.c;
  karte.innerHTML=`<div class="bild">${bild(c[4]||c[0],S.raus)}${S.rang?`<span class="zettel platz">${M.name||'Du'}: Listenplatz ${S.rang}</span>`:''}${v?`<span class="zettel">${v>1?v+'-mal vertagt':'vertagt'}</span>`:''}${zwi?'<span class="zettel frage">Verständnisfrage</span>':''}</div><div class="text"><h2>${titel}</h2><p>${unter}</p><p class="rede${zwi?' lang':''}">${zwi?ausfuellen(c[1]):namentlich(zens(c[1])).replace('{uhr}',jetzt)}</p></div><div id="stempel" aria-hidden="true"><b></b></div>`;
  $('b-links').textContent=verdeckt?'Signifikant':zens(c[2][0]);$('d-links').textContent=inWorten(0);
  $('b-rechts').textContent=verdeckt?'Signifikat':zens(c[3][0]);$('d-rechts').textContent=inWorten(1);
  $('b-oben').disabled=fest;
  $('b-oben').innerHTML=rettung?'Suppe wird<br>nicht vertagt':zwi?'Thorsten<br>wartet gern':glatt?'Heute wird<br>nichts vertagt':fest?'Hier hilft<br>kein Vertagen':`Vertagen<small>kostet ${S.vz>4?'sehr viel ':S.vz>1?'viel ':''}Schlaf</small>`;
  /* Maus oder Tastatur stehen noch auf einer Antwort: Punkte gleich für die neue Karte zeigen */
  const d=KNOEPFE.findIndex(i=>!$(i).disabled&&(zeiger==='mouse'&&$(i).matches(':hover')||$(i).matches(':focus-visible')));
  vorschau(d<0?null:d,true);
  zoeger();
  if(neu){karte.classList.remove('neu');void karte.offsetWidth;karte.classList.add('neu')}
}
const KNOEPFE=['b-links','b-rechts','b-oben']; /* Reihenfolge wie dir in tu */
let zeiger=''; /* womit zuletzt gezeigt wurde: mouse, touch oder pen */
function vorschau(d,vonAllein){
  const f=d==null||stumm()?{}:wirkung(d);
  if(d!=null&&!vonAllein&&S.zwi!=='zug')pfeileWeg();
  for(const a in N){const x=f[a]||0,k=$('w-'+a).classList;k.toggle('p1',!!x&&!stark(a,x));k.toggle('p2',!!x&&stark(a,x))}
  $('b-links').classList.toggle('an',d===0);$('b-rechts').classList.toggle('an',d===1);
}
/* Dieselbe Auskunft wie die Punkte, für Screenreader */
function inWorten(d){
  const f=stumm()?{}:wirkung(d),t=Object.keys(N).filter(a=>f[a]).map(a=>N[a]+(stark(a,f[a])?' stark':' etwas'));
  return t.length?'Bewegt: '+t.join(', '):'';
}
function klang(){
  const rot=Object.keys(N).some(kippt);
  if(K[S.cur][0]==='pu')ton(70,.5,'sawtooth',.07,45);else ton(rot?196:330,.1,'triangle',.07,rot?150:392);
}
let zu=null; /* schließt die laufende Wischbewegung ab */
function wahl(d){
  if(zu||view!=='spiel'||d===2&&$('b-oben').disabled)return;
  z=null;vorschau(null);wisch();
  karte.classList.remove('neu');
  karte.style.transition='transform .22s ease-in,opacity .22s';
  karte.style.transform=d===2?'translateY(-110%) rotate(3deg)':`translateX(${(d?.8:-.8)*innerWidth}px) rotate(${d?22:-22}deg)`;
  karte.style.opacity=0;
  const uhr=setTimeout(()=>zu(),230);
  zu=()=>{
    clearTimeout(uhr);zu=null;
    if(S.zwi){ /* Thorstens Frage ist beantwortet, die Nacht geht weiter, wo sie war */
      const genug=FRAGEN[S.zwi][2+d]?.[2];spricht('th',FRAGEN[S.zwi][1].length);S.zwi=null;if(genug)M.erkl.aus=1;
      merk();mal();klang();
      if(genug)$('prot').textContent='Thorsten nickt und fragt nichts mehr. In den Spielregeln kannst du ihn wieder einschalten.';
      return;
    }
    const war=S.cur;tu(d);
    if(war==='silv'&&d<2)knallt=d?1:2; /* Mit Thorsten fängt das neue Jahr eine Karte später an */
    S.zwi=frage(d);if(S.zwi){M.erkl[S.zwi]=1;S.zwiBei=S.zuege}
    merk();
    if(S.aus)ende();else{mal(true,true);klang();if(knallt&&!--knallt)feuerwerk()}
  };
}
/* Mitternacht an Silvester: links und oben in Prozent, Größe, Farbe, Start in Millisekunden */
const SALVE=[[24,30,210,'#ff8fb6',0],[76,25,180,'#8ccdf2',420],[50,40,240,'#ffe04a',900],[17,46,170,'#b6e35a',1450],[82,42,220,'#ff8fb6',1900]];
let knallt=0; /* so viele Karten noch, dann geht es los */
function feuerwerk(){
  $('salve')?.remove();
  const s=document.createElement('div');s.id='salve';s.setAttribute('aria-hidden','true');
  s.innerHTML=SALVE.map(()=>`<div><i></i><svg viewBox="-85 -85 170 170"><path d="${STERN}"/><path d="${STERN}"/></svg></div>`).join('');
  SALVE.forEach(([x,y,g,farbe,ab],i)=>{
    const e=s.children[i];Object.assign(e.style,{left:x+'%',top:y+'%',width:g+'px',color:farbe});e.style.setProperty('--ab',ab+'ms');
    setTimeout(()=>{if(view==='spiel')ton(380,.5,'sine',.022,1500)},ab);setTimeout(()=>{if(view==='spiel')knall()},ab+500);
  });
  $('spiel').append(s);setTimeout(()=>s.remove(),4300);
}
/* Wer mitten in der Bewegung woanders hintippt, bekommt erst das Ergebnis seiner Karte */
const ausSpiel=ziel=>()=>{zu?.();if(view==='spiel')ziel()};
/* Wischen */
let z=null;
/* Bleibt eine Karte lange liegen, meldet sich Thorsten. Kostet nichts. */
const STILL=['Längeres Schweigen. Thorsten wertet es als Wortmeldung.','Erneutes Schweigen. Thorsten stimmt ihm in allen Punkten zu.','Wieder Schweigen. Thorsten hat dazu nur eine kurze Verständnisfrage.'];
let ruhe;
function zoeger(){
  clearTimeout(ruhe);
  ruhe=setTimeout(()=>{
    if(view!=='spiel'||zu||S.aus||S.zwi)return;
    if(z||document.hidden)return zoeger();
    const n=S.still||0;if(n>=STILL.length||S.stillBei===S.zuege)return;
    S.still=n+1;S.stillBei=S.zuege;S.frisch=1;S.folge={};S.log.push([zeit(S.n),STILL[n],0]);
    $('prot').textContent='Protokoll: '+zeile(S.log.at(-1));merk();
  },45000);
}
const ri=(x,y)=>y<-60&&-y>Math.abs(x)*1.2&&!$('b-oben').disabled?2:Math.abs(x)>22?(x>0?1:0):null;
karte.addEventListener('pointerdown',e=>{
  if(zu||z||e.button)return; /* ein Finger, eine Taste */
  z={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};
  karte.setPointerCapture(e.pointerId);karte.classList.remove('neu');karte.style.transition='none';
});
karte.addEventListener('pointermove',e=>{
  if(!z||e.pointerId!==z.id)return;
  z.dx=e.clientX-z.x;z.dy=Math.min(20,e.clientY-z.y);
  karte.style.transform=`translate(${z.dx}px,${z.dy*.7}px) rotate(${z.dx*.055}deg)`;
  const d=ri(z.dx,z.dy),s=$('stempel');vorschau(d);
  s.className=d===0?'l':d===1?'r':'o';
  s.firstChild.textContent=d===2?'Vertagen':d===0?$('b-links').textContent:$('b-rechts').textContent;
  s.style.opacity=d==null?0:clamp((Math.max(Math.abs(z.dx),-z.dy)-18)/50,0,1);
});
const los=e=>{
  if(!z||e.pointerId!==z.id)return;
  const {dx,dy}=z,d=e.type==='pointerup'?ri(dx,dy):null;z=null;
  if(d===2&&dy<-95||d!=null&&d<2&&Math.abs(dx)>Math.min(95,karte.offsetWidth*.27))return wahl(d);
  vorschau(null);$('stempel').style.opacity=0;karte.style.transition='transform .25s cubic-bezier(.3,1.5,.5,1)';karte.style.transform='';
};
for(const t of ['pointerup','pointercancel','lostpointercapture'])karte.addEventListener(t,los);
/* Auf dem Touchscreen ist langes Halten nur Gucken, erst ein kurzer Tipp antwortet. Tastatur und Screenreader (detail 0) antworten immer. */
const HALTEN=450;
let gedrueckt=0,wieder;
const lange=()=>gedrueckt&&performance.now()-gedrueckt>HALTEN;
KNOEPFE.forEach((i,d)=>{
  const b=$(i);b.onclick=e=>{if(!e.detail||!lange())wahl(d)};
  b.onpointerdown=e=>{gedrueckt=e.pointerType==='mouse'?0:performance.now()};
  b.onpointerup=()=>{if(!lange()||b.disabled)return;$('top').textContent='Nur geguckt. Kurz tippen zählt.';clearTimeout(wieder);wieder=setTimeout(()=>{if(S)$('top').textContent=kopfzeile()},2600)};
  b.onpointerenter=()=>{if(!b.disabled&&!zu)vorschau(d)};b.onpointerleave=()=>vorschau(null);
  b.onfocus=()=>{if(b.matches(':focus-visible'))vorschau(d)};b.onblur=()=>vorschau(null);
});
addEventListener('keydown',e=>{
  if(view!=='spiel'||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  const d={ArrowLeft:0,ArrowRight:1,ArrowUp:2}[e.key];
  if(d==null)return;
  e.preventDefault();
  if(!$('info').hidden)infoZu();else if(!e.repeat)wahl(d);
});

const WARUM={niemand:'Um sechs hattest du kaum noch Macht.',balkon:'Ihr habt Dieters Liste gemeinsam zerrissen.',nachbarn:'Frau Wischnewski durfte nachts telefonieren.',schimmel:'Der Schimmel hat Stimmrecht bekommen.',tagt:'Alle Werte haben bis sechs Uhr gehalten.',frueh:'Alle hatten die Unterlagen vorher gelesen.',liste:'Du bist auf der Liste ganz nach oben gerückt.',rein:'Mindestens vier Leute sind gestrichen.'};
function warum(){
  if(S.aus==='diff')return S.vz>=VMAX?`Du hast ${VMAX}-mal vertagt.`:'Beim Vertagen ist der Schlaf ausgegangen.';
  const [a,voll]=S.aus;
  return WARUM[S.aus]||`„${N[a]}“ war ${+voll?'voll':'leer'}. Geholfen hätte: ${WAS[a][voll]}.`;
}
function ende(){
  const x=E[S.aus],neuE=!M.enden.includes(S.aus);
  if(neuE)M.enden.push(S.aus);
  if(S.fl.schimmel)M.schimmel=(M.schimmel||0)+1;
  M.runden=(M.runden||0)+1;M.letzt=S.aus;M.haus=S.haus;merk();
  $('ende').style.setProperty('--paper',x[3]);
  document.querySelector('#ende .kunst').innerHTML=bild(x[2],S.aus==='liste'?[...S.raus,...FOTO.liste]:S.aus==='rein'?[...S.raus,'di']:S.raus);
  $('e-t').textContent=x[0];$('e-x').textContent=namentlich(zens(x[1]));$('e-g').textContent='Woran es lag: '+zens(warum());
  $('e-z').textContent=(x[4]?'Räumung überstanden':'Schluss war um '+S.log.at(-1)[0]+' Uhr')+`, Härtegrad ${STUFEN[S.st].n}, nach ${S.zuege===1?'einer Karte':S.zuege+' Karten'}. `+(neuE?'Neues Ende, ':'Kennst du schon, ')+`${M.enden.length} von ${Object.keys(E).length} gefunden.`+(M.enden.length===Object.keys(E).length?' Das waren alle. Unter „Enden ansehen“ liegt deine Urkunde.':'');
  $('liste').replaceChildren(...S.log.map(([t,p,i])=>{const li=document.createElement('li'),a=document.createElement('time'),b=document.createElement('span');a.textContent=t;b.textContent=zeile([t,p,i]);li.append(a,b);return li}));
  $('b-kopie').textContent='Protokoll kopieren';
  $('brief').hidden=$('teil').hidden=true;for(const b of ['b-brief','b-teil'])$(b).setAttribute('aria-expanded','false');
  const rz=redezeit();
  $('e-r').replaceChildren(...rz.map(({wer,name,anteil})=>{const d=document.createElement('div');d.className=wer==='du'?'du':'';
    d.innerHTML='<dt></dt><dd class="bal" aria-hidden="true"><i></i></dd><dd class="pz"></dd>';d.children[0].textContent=wer==='du'?name:zens(name);d.querySelector('i').style.width=anteil+'%';d.children[2].textContent=anteil+' %';return d}));
  const redner=rz.map(q=>q.wer).filter(i=>REDE[i]&&i!=='hu');$('e-rs').textContent=zens([REDE[redner[S.zuege%redner.length]],S.rede.hu&&REDE.hu].filter(Boolean).join(' '));
  zeig('ende');$('ende').scrollTop=0;
  if(x[4])[392,494,587,784].forEach((f,i)=>setTimeout(()=>ton(f,.25),i*120));else [294,247,196].forEach((f,i)=>setTimeout(()=>ton(f,.3),i*170));
}
function sammlung(von){
  zurueck=von;const ids=Object.keys(E),g=M.enden.length;
  $('s-z').textContent=g?`${g} von ${ids.length} Enden gefunden. ${g===ids.length?'Mehr kommt nicht. Geh putzen.':g===ids.length-1&&!M.enden.includes('frueh')?'Eins fehlt noch. Dafür müsste einmal alles glattgehen. Versuch es im Lesekreis oder im Plenum.':'Der Rest wird nachgereicht.'}`:`Noch keins gefunden. ${ids.length} warten auf dich, ${ids.filter(i=>E[i][4]).length} davon sind sogar schön.`;
  $('enden').innerHTML=ids.map(i=>M.enden.includes(i)?`<li data-i="${i}">${bild(E[i][2],FOTO[i])}<b>${E[i][0]}</b><small>${E[i][5]}</small></li>`:'<li class="zu"><b>Noch vertagt</b></li>').join('');
  for(const e of $('enden').querySelectorAll('[data-i]'))e.style.setProperty('--c',E[e.dataset.i][3]);
  const u=$('urkunde');u.hidden=g<ids.length;
  if(!u.hidden)u.innerHTML=`${svg('pz')}<h3>Urkunde</h3><p>Du hast alle ${ids.length} Enden erlebt und überlebt. Zum Dank wirst du dort verewigt, wo es wirklich zählt.</p><ul>${[['Klo','Micha, im Wechsel mit seinem Gewissen'],['Herd','Du','du'],['Dusche','Ulla, seit 1984 geplant'],['Müll','Acht Milliarden Menschen, abwechselnd'],['Kühlschrank','Jonas, nur seine Hafermilch'],['Treppenhaus','Dieter, freiwillig und ohne Liste'],['Bad','Der Schimmel, in Selbstverwaltung'],['Boden','Kropotkin, freiwillig und ohne Vertrag'],['Fragen dazu','Thorsten']].map(([a,b,c])=>`<li class="${c||''}"><b>${a}</b><span>${b}</span></li>`).join('')}</ul><p>Gezeichnet: der Putzplan</p>`;
  zeig('samml');$('samml').scrollTop=0;
}
const start=()=>{M.stufe=gewaehlt();knallt=0;neu();proben();merk();zeig('spiel');mal();ton(330,.12,'triangle',.08,440)};
const laeuft=()=>S&&!S.aus&&S.st===gewaehlt();
/* Generalprobe für Silvester, siehe Mond. Dann kommt der Countdown gleich mit der nächsten Karte. */
let probe=false;
let geprobt=null; /* die Nacht, in der es schon so weit war */
const proben=()=>{if(!probe||geprobt===S||S.cur==='silv'||S.n+1>=NACHT)return;geprobt=S;S.q=[{id:'silv',at:0},...S.q.filter(x=>x.id!=='silv')]};
/* Über dem Haus knallt es, und Bakunin versteckt sich hinter der Gitarre. Das Bild vom Haus ohne ihn wird nur geholt, wenn es gebraucht wird. */
function schmuecken(an){
  const h=document.querySelector('.haus'),o=$('ohne'),bange=ja=>{h.classList.toggle('bange',ja);$('hund').lastElementChild.setAttribute('d',ja?'M120 1000h308v210H120Z':'M200 1000h228v210H200Z')};
  h.classList.toggle('feier',an);
  if(!an||o.hasAttribute('href'))return bange(an);
  const b=new Image();b.onload=()=>{o.setAttribute('href',OHNE);bange(h.classList.contains('feier'))};b.src=OHNE;
}
const OHNE='bilder/ohne-hund.webp';
function stufig(){
  moos();$('blase').hidden=true;
  const fest=probe?'silv':feiertag();schmuecken(!!fest);
  $('s-satz').textContent=fest==='silv'?'Um Mitternacht kommt das neue Jahr, um sechs die Räumung. Zu beidem haben wir noch keine Position.':fest?'Das neue Jahr ist da. Die Räumung kommt um sechs. Sie hatte wohl keine Vorsätze.':'Um sechs kommt die Räumung. Bis dahin musst du nur noch das Plenum überleben.';
  const a=gewaehlt(),t=$('s-t');
  for(const b of $('stufe').children)b.setAttribute('aria-pressed',b.dataset.s===a);
  $('s-name').hidden=!STUFEN[a].liste;$('start').classList.toggle('liste',!!STUFEN[a].liste);$('b-name').value=M.name||'';
  document.querySelectorAll('.haus [data-wer]').forEach(e=>e.classList.toggle('weg',!!S?.raus?.includes(e.dataset.wer)));
  if(laeuft()){t.textContent=`Deine Nacht steht bei ${zeit(S.n)} Uhr. `;delete vorn.dataset.sicher;vorn.textContent='Von vorn anfangen';t.append(vorn)}
  else t.textContent=STUFEN[a].t+(S&&!S.aus?` Deine angefangene Nacht (${STUFEN[S.st].n}) ist dann vorbei.`:'');
  $('b-los').textContent=laeuft()?'Weiter tagen':'Plenum eröffnen';
}
const vorn=document.createElement('button');vorn.id='b-vorn';
vorn.onclick=()=>{if(vorn.dataset.sicher)start();else{vorn.dataset.sicher=1;vorn.textContent='Wirklich? Dann noch mal tippen.';neuesBild()}};
$('stufe').innerHTML=Object.keys(STUFEN).map(i=>`<button type="button" data-s="${i}">${STUFEN[i].n}</button>`).join('');
$('stufe').onclick=e=>{const b=e.target.closest('button');if(b){M.stufe=b.dataset.s;merk();stufig()}};
$('b-name').oninput=e=>{M.name=nurName(e.target.value)||undefined;merk()};
$('b-name').onblur=e=>{e.target.value=M.name||'';scrollTo(0,0)};
$('b-name').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')e.target.blur()};
$('b-los').onclick=()=>{if(laeuft()){proben();merk();zeig('spiel');mal()}else start()};
$('b-haus').onclick=ausSpiel(()=>zeig('start'));$('b-stufe').onclick=()=>zeig('start');
$('b-neu').onclick=start;
$('b-samml').onclick=()=>sammlung('start');$('b-samml2').onclick=()=>sammlung('ende');
$('b-zur').onclick=()=>zeig(zurueck);
$('b-kopie').onclick=async()=>{
  const x=E[S.aus],t=`Protokoll des Plenums\n\n${S.log.map(l=>l[0]+'  '+zeile(l)).join('\n')}\n\nErgebnis: ${x[0].replace('\u00ad','')}\n${namentlich(zens(x[1]))}`;
  try{await navigator.clipboard.writeText(t);$('b-kopie').textContent='Protokoll kopiert'}catch{$('b-kopie').textContent='Kopieren blockiert, unten markieren'}
};
/* Der Satz fürs Flugblatt: der späteste, der lang genug ist, um komisch zu sein. Die letzte Zeile verriete das Ende. */
const satz=s=>{const l=s.log.slice(0,-1).map(l=>[l[0],zeile(l)]).filter(([,t])=>!/vertagt/.test(t));const gut=l.filter(([,t])=>t.length>45&&t.length<150);return gut.at(-1)||l.at(-1)||null};
$('b-teil').onclick=()=>{const k=$('teil');k.hidden=!k.hidden;$('b-teil').setAttribute('aria-expanded',String(!k.hidden));if(!k.hidden){const s=S,nacht={nr:M.runden,grad:STUFEN[s.st].n,satz:satz(s)};teilkarte(k,offen=>ergebniskarte(s,nacht.grad,offen),offen=>ergebnisbild(s,offen,nacht),'Plenum-Flugblatt');k.scrollIntoView({block:'nearest'})}};
/* Bekennerschreiben zeigen, kopieren, weitergeben */
['BEKENNER','SCHREIBEN'].forEach((wort,j)=>{
  const reihe=document.createElement('b');document.querySelector('.schnipsel').append(reihe);
  [...wort].forEach((x,n)=>{
    const s=document.createElement('span'),i=n+j*8,f=i*5%6;reihe.append(s);s.textContent=i%4===2?x.toLowerCase():x;
    Object.assign(s.style,{background:['#ffe04a','#fff','#ff8fb6','#17131a','#8ccdf2','#b6e35a'][f],color:f===3?'#fff':I,fontFamily:['var(--head)','Georgia,serif','Impact,sans-serif','Courier New,monospace'][i*7%4],fontWeight:i%3?900:400,transform:`rotate(${[-5,3,-2,6,-4,2,-6][i%7]}deg)`});
  });
});
const brief=()=>bekenntnis()+'\n\nSelbst schuldig werden: https://kolkrabeofdoom.github.io/Plenum/',brieftext=()=>'BEKENNERSCHREIBEN\n\n'+brief();
$('b-brief').onclick=()=>{
  const b=$('brief');b.hidden=!b.hidden;$('b-brief').setAttribute('aria-expanded',String(!b.hidden));if(b.hidden)return;
  $('b-text').replaceChildren(...brief().split('\n\n').map(t=>{const p=document.createElement('p');p.textContent=t;return p}));
  $('b-bkopie').textContent='Schreiben kopieren';$('b-teilen').hidden=!navigator.canShare?.({text:'x'});$('b-teilen').textContent='Weitergeben';b.scrollIntoView({block:'nearest'});
};
$('b-bkopie').onclick=async()=>{try{await navigator.clipboard.writeText(brieftext());$('b-bkopie').textContent='Schreiben kopiert'}catch{$('b-bkopie').textContent='Kopieren blockiert, oben markieren'}};
$('b-teilen').onclick=()=>navigator.share({text:brieftext()}).catch(e=>{if(e.name!=='AbortError')$('b-teilen').textContent='Geht hier nicht, bitte kopieren'});
const tonbild=()=>{for(const b of [$('b-ton'),$('b-ton2')]){b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="#17131a" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9v6h4l6 5V4L7 9Z" fill="#17131a"/>${M.leise?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 8.500q3 3.500 0 7M20 6q5 6 0 12"/>'}</svg>`;b.setAttribute('aria-label',M.leise?'Ton einschalten':'Ton ausschalten')}};
$('b-ton').onclick=$('b-ton2').onclick=()=>{M.leise=!M.leise;tonbild();merk();musik();ton(440)};

/* ---------- Spielregeln ---------- */
const REGEL={
k:['Wie einig ihr euch seid.',`<b>Rauf:</b> ${WAS.k[0]}.`,`<b>Runter:</b> ${WAS.k[1]}.`,'<b>Leer:</b> Ihr spaltet euch.','<b>Voll:</b> Ihr seid eine Sekte.'],
e:['Der Treibstoff jeder Bewegung. Nachts verschwinden welche, und niemensch war es.',`<b>Rauf:</b> ${WAS.e[0]}.`,`<b>Runter:</b> ${WAS.e[1]}.`,'<b>Leer:</b> Alle gehen.','<b>Voll:</b> Dir gehört jetzt eine Fabrik.'],
s:['Wie ausgeruht das Haus ist.',`<b>Rauf:</b> ${WAS.s[0]}.`,`<b>Runter:</b> ${WAS.s[1]}.`,'<b>Leer:</b> Bei der Räumung schlafen alle.','<b>Voll:</b> Es ist niemensch mehr aufgestanden.'],
w:['Wie ernst ihr es noch meint.',`<b>Rauf:</b> ${WAS.w[0]}.`,`<b>Runter:</b> ${WAS.w[1]}.`,'<b>Leer:</b> Ihr seid ein eingetragener Verein.','<b>Voll:</b> Sie ist da, und du bist für den Müll zuständig.'],
m:['Darf leer sein, aber nie voll. Voll heißt: Du bist der Staat.','Sie wächst mit jeder Karte von allein. Wer sich durchsetzt, bekommt mehr davon. Wer Einigung sucht oder etwas abgibt, wird welche los. Wer sie bis sechs Uhr klein hält, erlebt etwas Seltenes.']};
const regel=a=>`<div><svg viewBox="0 0 40 40" aria-hidden="true"><mask id="r-${a}">${ICON[a]}</mask><g mask="url(#r-${a})"><rect width="40" height="40" fill="#5d5963"/><rect y="${a==='m'?28:20}" width="40" height="40" fill="#ffe04a"/></g></svg><dt>${N[a]}</dt>${REGEL[a].map(t=>`<dd>${t}</dd>`).join('')}</div>`;
$('r-werte').innerHTML=[...'kesw'].map(regel).join('');$('r-macht').innerHTML=regel('m');
$('r-nacht').innerHTML=[[0,'Tagesordnung. Dauert länger als gedacht.'],[11,'Jemensch stellt die Machtfrage. An dich.'],[NACHT,'Der Putzplan. Endgegner, hängt seit 1997.'],[NACHT+6,'Räumung. Wer jetzt noch tagt, hat gewonnen. Meistens.']].map(([n,t])=>`<li><b>${zeit(n)}</b><span>${t}</span></li>`).join('');
const STUFENREGEL={lese:'Zum Reinkommen. Die Karten bleiben die ganze Nacht fast gleich stark.',plenum:'Der Normalfall. Die Karten werden gegen Morgen härter, und deine Macht wächst schneller.',kron:'Noch härter. Punkte und Pfeile fehlen, und Thorsten erklärt nichts.',dieter:'Dieter will Leute streichen. Gibst du nach, verschwinden sie, und deine Macht wächst. Verteidigst du sie, rückst du selbst einen Listenplatz vor. Von Platz fünf aus geht das viermal gut. Wer genug Leute verteidigt, kann die Liste spät in der Nacht loswerden.'};
$('r-stufen').innerHTML=Object.keys(STUFEN).map(i=>`<div><dt>${STUFEN[i].n}</dt><dd>${STUFENREGEL[i]}</dd></div>`).join('');
$('r-wisch').innerHTML=`<g font-family="Londrina Solid,Impact,sans-serif" font-size="22" fill="${I}">
<rect x="140" y="62" width="160" height="200" rx="3" fill="#fff" transform="rotate(-4 220 162)"/>
<g transform="rotate(5 220 262)"><rect x="140" y="62" width="160" height="200" rx="3" fill="#ffe04a" stroke="${I}" stroke-width="4"/><svg x="146" y="68" width="148" height="126" viewBox="0 0 200 170">${figur('th')}</svg><path d="M142 196h156" stroke="${I}" stroke-width="4"/><path d="M154 214h120M154 229h132M154 244h84" stroke="${I}" stroke-width="5" stroke-linecap="round"/></g>
<g fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M112 168H44M66 146l-22 22 22 22M336 168h60M374 146l22 22-22 22M220 50V12M200 30l20-20 20 20"/></g>
<text x="76" y="220" text-anchor="middle">Links</text><text x="368" y="220" text-anchor="middle">Rechts</text><text x="256" y="34">Vertagen</text></g>`;
$('r-auf').innerHTML=pfeilQuer(true)+'ist gestiegen';$('r-ab').innerHTML=pfeilQuer(false)+'ist gesunken';
$('b-frag').onclick=()=>{M.erkl={};merk();$('b-frag').textContent='Thorsten freut sich'};
let vorRegeln='start';
const regeln=()=>{$('b-frag').textContent='Thorsten soll noch mal alles fragen';vorRegeln=view;
  $('regeln').classList.toggle('krit',(M.runden||0)>1);document.querySelectorAll('#regeln [data-ab]').forEach(e=>{e.hidden=(M.runden||0)<+e.dataset.ab});
  zeig('regeln');$('regeln').scrollTop=0};
const regelnZu=()=>{zeig(vorRegeln);if(vorRegeln==='spiel')mal(false)};
$('b-regeln').onclick=regeln;$('b-hilfe').onclick=ausSpiel(regeln);
document.querySelectorAll('.zu-regeln').forEach(b=>b.onclick=regelnZu);
addEventListener('keydown',e=>{if(e.key==='Escape'&&view==='regeln')regelnZu()});

/* ---------- Kulissen ---------- */
/* Das Haus ist gemalt. Was sich bewegt, ist derselbe Ausschnitt noch einmal, ein bisschen größer. */
const augen=`<svg x="331" y="290" width="186" height="174" viewBox="331 290 186 174">${[400.5,457.5].map(x=>`<ellipse cx="${x}" cy="370" rx="7" ry="15.500" fill="#a4dc12"/><g class="pup"><path d="M${x} 354.500q9 15.500 0 31q-9-15.500 0-31Z" fill="#0d0c10"/></g><circle cx="${x-5.500}" cy="361" r="4" fill="#fff"/>`).join('')}</svg>`;
/* Ein Feuerwerksstern, für den Himmel überm Haus und für Mitternacht */
const STERN='M0-20v-26M0 20v26M-20 0h-26M20 0h26M-14-14l-19-19M14-14l19-19M-14 14l-19 19M14 14l19 19M-10-58l-3-14M10-58l3-14M-10 58l-3 14M10 58l3 14M-58-10l-14-3M58-10l14-3M-58 10l-14 3M58 10l14 3';
document.querySelector('.haus').innerHTML=`
<defs><clipPath id="f-ka"><rect x="331" y="290" width="186" height="174"/></clipPath><clipPath id="f-jo"><rect x="716" y="290" width="195" height="173"/></clipPath><clipPath id="f-ul"><rect x="320" y="732" width="200" height="173"/></clipPath><clipPath id="f-wi"><rect x="708" y="733" width="203" height="172"/></clipPath><clipPath id="u-hu"><polygon points="250 1018 238 1019 222 1026 212 1042 207 1060 210 1077 218 1087 230 1088 237 1081 240 1094 246 1104 238 1110 238 1122 224 1140 216 1162 214 1190 217 1203 232 1206 355 1206 372 1200 398 1194 392 1180 383 1175 393 1160 400 1148 402 1130 401 1110 396 1097 386 1092 374 1094 369 1104 374 1114 372 1128 367 1138 360 1146 346 1126 339 1116 339 1108 329 1104 334 1094 337 1082 346 1085 357 1081 364 1066 364 1050 356 1032 344 1022 330 1018 319 1019 304 1013 285 1010 268 1012"/></clipPath><clipPath id="u-rabe"><polygon points="735 111 726 111 723 107 733 92 755 66 772 50 790 40 803 36 812 25 824 17 838 13 851 18 860 26 872 29 888 39 868 43 856 46 849 53 846 63 838 76 824 87 817 91 818 97 800 98 795 92 775 91 762 96 745 107"/></clipPath><clipPath id="u-gitarre"><polygon points="757 985 760 960 773 949 790 945 800 950 801 964 794 986 783 996 766 1090 778 1097 781 1110 776 1126 769 1140 771 1157 766 1180 752 1195 725 1199 700 1194 683 1181 678 1163 687 1145 700 1130 703 1115 701 1095 708 1078 722 1069 732 1076 736 1072 755 1000"/></clipPath><linearGradient id="himmel" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1190"><stop stop-color="#01343f"/><stop offset=".37" stop-color="#01414e"/><stop offset=".55" stop-color="#096071"/><stop offset=".9" stop-color="#013440"/></linearGradient></defs>
<path d="M-4000 0H5200V1190H-4000Z" fill="url(#himmel)"/>
<g fill="#fff"><circle cx="-120" cy="120" r="4"/><circle cx="-330" cy="60" r="3"/><circle cx="-560" cy="210" r="4"/><circle cx="1390" cy="90" r="3"/><circle cx="1600" cy="220" r="4"/><circle cx="1880" cy="70" r="3"/></g>
<path d="M-4000 1190V760h300v-90h160v120h260v-80h210v130h240v-160h180v90h240v-120h200v140h220v-90h180v120h260v-150h170v90h240v-60h210v110h230v-70h260v70h210v-120h180v120h240v-90h230v60h200v-110h240v150h260v-90h220v490Z" fill="#012831"/>
<path d="M-250 800h16v22h-16ZM-226 800h16v22h-16ZM-560 880h16v22h-16ZM-536 880h16v22h-16ZM-900 800h16v22h-16ZM1450 830h16v22h-16ZM1474 830h16v22h-16ZM1760 900h16v22h-16ZM1784 900h16v22h-16ZM2140 830h16v22h-16Z" fill="#ffd34a"/>
<path d="M-4000 1186H5200v90H-4000Z" fill="#33434f"/><path d="M-4000 1188H5200" stroke="${I}" stroke-width="7"/>
<use href="#bild"/>
<image id="ohne" x="200" y="1003" width="234" height="212"/>
<g id="mond"><circle cx="969" cy="90" r="96" fill="#0000"/></g>
<g id="feuer" fill="none" stroke-width="7" stroke-linecap="round"><g transform="translate(585 62)"><path d="${STERN}" stroke="#ff8fb6"/></g><g transform="translate(118 338) scale(.8)"><path d="${STERN}" stroke="#ffe04a"/></g><g transform="translate(1120 330)"><path d="${STERN}" stroke="#8ccdf2"/></g></g>
<g id="rabe" role="button" tabindex="0" aria-label="Kolkrabe antippen"><g class="kopie" clip-path="url(#u-rabe)"><use href="#bild"/></g><path d="M714 7h184v130H714Z" fill="#0000"/></g>
<g class="fenster" clip-path="url(#f-ka)"><g class="o-ka"><use href="#bild" class="kopie"/>${augen}<polygon class="luecke" data-wer="ka" points="340 466 345 445 356 428 369 418 361 405 360 380 363 360 360 330 361 310 365 307 388 322 404 331 430 329 450 331 470 320 492 309 495 314 494 340 490 360 493 380 491 402 483 418 497 434 505 466"/></g></g>
<g class="fenster" clip-path="url(#f-jo)"><g class="o-jo"><use href="#bild" class="kopie"/><polygon class="luecke" data-wer="jo" points="716 464 716 442 728 425 741 418 736 408 741 400 746 396 746 388 758 384 768 383 766 372 767 362 764 350 762 338 768 330 772 312 784 300 800 294 818 293 838 299 850 310 858 326 866 332 868 348 862 356 865 366 860 380 858 392 911 405 907 425 901 441 907 450 907 464"/></g></g>
<g class="fenster" clip-path="url(#f-ul)"><g class="o-ul"><use href="#bild" class="kopie"/><polygon class="luecke" data-wer="ul" points="320 906 324 890 332 880 334 868 345 858 360 855 383 843 380 838 372 843 367 836 367 826 361 815 363 810 350 810 362 800 345 782 365 783 355 754 374 766 372 738 390 752 396 732 404 732 416 752 428 732 433 732 438 755 460 739 455 768 476 759 464 780 479 782 460 800 460 815 455 830 476 836 474 848 462 846 450 843 441 852 462 862 478 865 484 875 493 884 499 900 503 906"/></g></g>
<g class="fenster" clip-path="url(#f-wi)"><g class="o-wi"><use href="#bild" class="kopie"/><polygon class="luecke" data-wer="wi" points="778 906 780 866 795 860 797 852 783 843 777 830 775 815 772 802 768 795 776 792 780 775 795 760 815 755 826 752 828 738 840 733 868 733 880 742 884 756 878 770 888 785 894 803 890 825 878 837 866 840 862 848 872 855 885 862 898 878 908 900 908 906"/></g></g>
<g id="moos" data-wer="sc" stroke="${I}" stroke-width="7" stroke-linejoin="round"></g>
<g id="hund" role="button" tabindex="0" aria-label="Bakunin streicheln"><g class="kopie" clip-path="url(#u-hu)"><use href="#bild"/></g><polygon class="luecke" data-wer="hu" points="250 1018 238 1019 222 1026 212 1042 207 1060 210 1077 218 1087 230 1088 237 1081 240 1094 246 1104 238 1110 238 1122 224 1140 216 1162 214 1190 217 1203 232 1206 355 1206 372 1200 398 1194 392 1180 383 1175 393 1160 400 1148 402 1130 401 1110 396 1097 386 1092 374 1094 369 1104 374 1114 372 1128 367 1138 360 1146 346 1126 339 1116 339 1108 329 1104 334 1094 337 1082 346 1085 357 1081 364 1066 364 1050 356 1032 344 1022 330 1018 319 1019 304 1013 285 1010 268 1012"/><path d="M200 1000h228v210H200Z" fill="#0000"/></g>
<g id="gitarre" role="button" tabindex="0" aria-label="Gitarre von Einvernehmlich Laut antippen"><g class="kopie" clip-path="url(#u-gitarre)"><use href="#bild"/></g><g class="koffer" stroke="${I}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" transform="translate(727 1206) rotate(11.500)"><path d="M-27-276q27-14 54 0l5 128c36 6 46 30 38 60-3 12 6 20 5 40-2 38-34 48-75 48s-73-10-75-48c-1-20 8-28 5-40-8-30 2-54 38-60Z" fill="#3a4a63"/><path d="M-12-262q12-6 24 0l5 126" fill="none" stroke="#8ccdf2" stroke-width="4"/><path d="M-20-225h40M-22-180h44M-73-60h-9M73-60h9" stroke="#ffd34a" stroke-width="9"/><path d="M0-34c-26-17-32-27-26-38s20-6 26 6c6-12 20-17 26-6s0 21-26 38Z" fill="#ff8fb6" stroke-width="6"/></g><path d="M676 940h130v268H676Z" fill="#0000"/></g>`;
/* Steht das Haus, kommen die übrigen Figuren nach, drei auf einmal. Danach braucht das Spiel kein Netz mehr. */
const rest=Object.keys(F).filter(i=>F[i].b);
function nachladen(){
  const i=rest.shift();if(!i)return;
  if($('fig-'+i))return nachladen();
  const b=hol(i);b.addEventListener('load',nachladen);b.addEventListener('error',nachladen);
}
hol('ma'); /* Maja eröffnet fast jede Nacht und soll dann schon da sein */
/* Solange das Haus noch lädt, bleiben die Fenster zu, sonst schweben Foucaults Augen im Dunkeln */
{const h=document.querySelector('.haus'),b=new Image(),weiter=()=>{for(let i=0;i<3;i++)nachladen()};
h.classList.add('leer');b.onload=()=>{h.classList.remove('leer');weiter()};b.onerror=weiter;b.src='bilder/haus.webp'}
/* Foucault sieht dich */
const blick=e=>{for(const p of document.querySelectorAll('.view.on .pup')){
  const b=p.closest('svg').getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height*.46,l=Math.hypot(x,y)||1,k=Math.min(1,l/60);
  p.setAttribute('transform',`translate(${(x/l*k*9).toFixed(1)} ${(y/l*k*3).toFixed(1)})`)}};
for(const t of ['pointermove','pointerdown'])addEventListener(t,e=>{zeiger=e.pointerType;blick(e)});
/* Bakunin streicheln */
const WUFF=['(wedelt)','(wedelt freiwillig)','(betrachtet das als freie Vereinbarung)','(hat dich als Bezugsgruppe anerkannt)','(wedelt für die Weltrevolution)','(wedelt nur für dich)','(streitet das sofort ab)','(wedelt)','(denkt über Machtverhältnisse nach)','(lehnt Streicheln ab heute als paternalistisch ab)','(Warum hörst du auf?)','(Das war kein Befehl. Das war eine Bitte unter Gleichen.)'];
let wuff=0,blaseWeg;
/* Sprechblase neben etwas auf dem Startbild, oben drüber oder, wenn da kein Platz ist, darunter */
function sagt(wer,text){
  const b=$('blase'),o=$('start').getBoundingClientRect(),r=wer.lastElementChild.getBoundingClientRect();
  b.textContent=text;b.hidden=false;b.style.left=clamp(r.left-o.left,12,Math.max(12,o.width-b.offsetWidth-12))+'px';
  const oben=r.top-o.top-b.offsetHeight-8;b.style.top=(oben<8?r.bottom-o.top+8:oben)+'px';
  clearTimeout(blaseWeg);blaseWeg=setTimeout(()=>b.hidden=true,Math.max(3200,text.length*75));
}
const wackeln=(e,k)=>{e.classList.remove(k);void e.getBBox();e.onanimationend=()=>e.classList.remove(k);requestAnimationFrame(()=>e.classList.add(k))};
const antippbar=(id,f)=>{$(id).onclick=f;$(id).onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}};
/* An Silvester hat er andere Sorgen */
const BANGE=['(zittert)','(sieht dich nicht, also siehst du ihn auch nicht)','(ist gegen Verbote. Außer gegen dieses eine.)','(hält das für eine Räumung)','(fordert Asyl in der Suppenküche)','(ist gar kein Hund, sondern eine Gitarre)'];
let bang=0;
antippbar('hund',()=>{
  if(document.querySelector('.haus.bange')&&!S?.raus?.includes('hu')){ton(760,.35,'sine',.035,430);return sagt($('hund'),BANGE[bang++%BANGE.length])}
  wackeln($('hund'),'wedel');ton(520,.07,'square',.03,760);
  sagt($('hund'),S?.raus?.includes('hu')?'(Hier ist kein Hund. Er wedelt trotzdem.)':wuff<WUFF.length?WUFF[wuff]:WUFF[wuff%4]);wuff++;
});
/* Der Kolkrabe hat fertig gezeichnet und weiß jetzt nicht, wohin mit sich */
const KRAH=['Krah. Alle Bilder sind fertig. Ich bin jetzt arbeitslos.','Westwind, Stärke sieben. Der Stift ist aus Friesland zurück.','Ich hab genau einen Strich gemacht. War der Horizont.','Das Urlaubsprojekt ist fertig. Der Urlaub leider auch bald.','Die Pommes hier heißen „Krieg“. Wir haben Frieden geschlossen, mit Mayo.','Von Dieter gab es eine zweite Skizze. Die Möwe fand ihn zu salzig.','Die Inspiration stand bei Lelystad im Stau. Jetzt ist sie da und will gefüttert werden.','Ich könnte noch was zeichnen. Morgen. Das ist aber eine bürgerliche Kategorie.','Auf dem Gruppenfoto fehle ich. Ich war’s, der es gemacht hat. Krah.'];
let krah=0;
antippbar('rabe',()=>{wackeln($('rabe'),'krah');ton(310,.13,'sawtooth',.05,190);setTimeout(()=>ton(290,.16,'sawtooth',.05,170),170);sagt($('rabe'),KRAH[krah++%KRAH.length])});
/* Dreimal auf den Mond tippen: Generalprobe für Silvester. Noch mal dreimal, und sie ist vorbei. Beim Neuladen auch. */
let mond=0,mondUhr;
$('mond').onclick=()=>{
  clearTimeout(mondUhr);mondUhr=setTimeout(()=>mond=0,1500);
  if(++mond<3)return;
  mond=0;probe=!probe;stufig();
  if(probe){ton(380,.5,'sine',.022,1500);setTimeout(knall,500)}
  sagt($('mond'),probe?'Generalprobe! Ab jetzt ist Silvester. Fang an zu tagen, der Countdown kommt mit der nächsten Karte.':'Probe vorbei. Wir tun alle so, als wäre nichts gewesen.');
};
/* Einvernehmlich Laut: drei Akkorde, aber nur, wenn es okay ist */
let krachAus,bandUhr,auftritte=0;
function krach(){
  if(M.leise)return;
  try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume();
    const t0=ac.currentTime+.06,A=.17,form=ac.createWaveShaper(),tief=ac.createBiquadFilter(),aus=krachAus=ac.createGain();
    form.curve=Float32Array.from({length:257},(_,i)=>Math.tanh((i/128-1)*6));tief.type='lowpass';tief.frequency.value=2600;aus.gain.value=.1;form.connect(tief).connect(aus).connect(ac.destination);
    /* Tonika, Subdominante, Dominante, Tonika: [Grundton, ab Achtel, Länge] */
    for(const [f,ab,n] of [[82.4,0,8],[110,8,4],[123.5,12,4],[82.4,16,6]]){
      const g=ac.createGain(),t=t0+ab*A,einmal=ab===16;g.gain.value=0;g.connect(form);
      for(const h of [1,1.498,2.004]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f*h;o.connect(g);o.start(t);o.stop(t+n*A)}
      for(let i=0;i<(einmal?1:n);i++){const x=t+i*A;g.gain.setValueAtTime(.5,x);g.gain.exponentialRampToValueAtTime(einmal?.02:.15,x+(einmal?n*A:A*.9))}
    }
    const rausch=ac.createBuffer(1,ac.sampleRate*.12|0,ac.sampleRate),d=rausch.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**2;
    for(let i=0;i<=16;i+=2){const x=t0+i*A,g=ac.createGain();g.connect(aus);
      if(i%4){const q=ac.createBufferSource();q.buffer=rausch;g.gain.value=3;q.connect(g);q.start(x)}
      else{const o=ac.createOscillator();o.frequency.setValueAtTime(150,x);o.frequency.exponentialRampToValueAtTime(45,x+.12);g.gain.setValueAtTime(5,x);g.gain.exponentialRampToValueAtTime(.01,x+.16);o.connect(g);o.start(x);o.stop(x+.17)}}
  }catch{}
}
function band(text,ja,nein){
  neuesBild();$('band-t').textContent=text;$('band').hidden=false;$('band').classList.toggle('live',!ja);$('blase').hidden=true;
  [ja,nein].forEach((x,i)=>{const b=$('band-'+(i+1));b.hidden=!x;if(x){b.textContent=x[0];b.onclick=x[1]}});
  if(ja&&zeiger!=='touch')$('band-1').focus({preventScroll:true});
}
function bandZu(){clearTimeout(bandUhr);$('band').hidden=true;document.querySelector('.haus').classList.remove('rockt');try{krachAus?.disconnect()}catch{}krachAus=null}
function auftritt(){
  auftritte++;band(M.leise?'Dein Ton ist aus. Wir spielen nur die Pausen.':'Eins. Zwei. Einvernehmlich!');
  document.querySelector('.haus').classList.add('rockt');krach();
  bandUhr=setTimeout(()=>{document.querySelector('.haus').classList.remove('rockt');
    const danke=t=>band(t,['Gern',bandZu]);
    band('Das war unser ganzes Set. Dörte merkt an: Ein Akkord heißt Dominante, einer Subdominante. „Muss ich das wirklich erklären?“ Wie war es für dich?',['Laut',()=>danke('Danke. Das nehmen wir mit in die Nachbereitung, Dienstag, 19 Uhr.')],['Einvernehmlich',()=>danke('Das hat noch nie jemensch über unsere Musik gesagt. Usagi muss kurz raus.')]);
  },3900);
}
const eingepackt=x=>document.querySelector('.haus').classList.toggle('zu',x);
antippbar('gitarre',()=>document.querySelector('.haus.zu')?band('Wir haben eingepackt, wie du es wolltest. Hat sich für dich etwas geändert?',['Ja, spielt',()=>{eingepackt(false);auftritt()}],['Nein',bandZu])
  :band(auftritte?'Wir fragen jedes Mal neu. Dürfen wir noch mal?':'Wir sind Einvernehmlich Laut. Dürfen wir kurz spielen?',['Ja, gern',auftritt],['Nein, danke',()=>{eingepackt(true);band('Danke, dass du deine Grenze kommunizierst. Wir packen ein und fühlen uns gut dabei.',['Schon okay',bandZu])}]));
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('band').hidden)bandZu()});
/* Der Schimmel wächst: ein Fleck je Nacht mit Stimmrecht */
const FLECKEN=[[962,768,27],[980,732,20],[946,806,21],[600,776,28],[634,744,22],[572,816,20],[450,1084,22],[318,976,20],[590,302,28],[624,334,20],[574,338,20],[974,336,24],[986,374,19],[300,238,22],[640,958,22],[610,238,24]];
function moos(){
  $('moos').innerHTML=FLECKEN.slice(0,M.schimmel||0).map(([x,y,g],i)=>`<path d="M${x-g} ${y+g*.5}c${-g*.9} ${-g*.3} ${-g*.6} ${-g*1.4} ${g*.2} ${-g*1.2}c${g*.1} ${-g} ${g*1.5} ${-g} ${g*1.5} ${-g*.1}c${g} ${-g*.1} ${g} ${g*1.2} 0 ${g*1.2}c${-g*.2} ${g*.7} ${-g*1.5} ${g*.8} ${-g*1.700} ${g*.1}Z" fill="#6fae3c"/>`+(i%3===2?`<g stroke-width="4"><circle cx="${x-7}" cy="${y-2}" r="9" fill="#fff"/><circle cx="${x+14}" cy="${y-4}" r="7" fill="#fff"/></g><g stroke="none" fill="${I}"><circle cx="${x-5}" cy="${y}" r="4"/><circle cx="${x+15}" cy="${y-3}" r="3.200"/></g>`:'')).join('');
}
/* Küche: Fliesen und Plakate */
document.querySelector('.deko').innerHTML=`<defs><pattern id="fl" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M0 0H46V46" fill="none" stroke="#ffffff1f" stroke-width="2"/></pattern></defs><rect width="100%" height="100%" fill="url(#fl)"/>
<g class="plakat" transform="translate(26 124) rotate(-3)"><rect width="150" height="200" fill="#ffa04d"/><circle cx="75" cy="76" r="48" fill="none" stroke="${I}" stroke-width="9"/><path d="M44 126L75 22l31 104M34 90h82" fill="none" stroke="${I}" stroke-width="9"/><path d="M22 160h106M22 178h70" stroke="${I}" stroke-width="7"/></g>
<svg class="plakat" x="100%" y="112" overflow="visible"><g transform="translate(-190 0) rotate(3)"><rect width="156" height="196" fill="#c9b3ff"/><g fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"><path d="M20 70q30-30 58 0t58-10M78 70q-20 40-50 46M78 70q30 30 20 62M50 102q30 10 50 0t36 20"/></g><g fill="${I}"><circle cx="20" cy="70" r="8"/><circle cx="78" cy="70" r="10"/><circle cx="136" cy="60" r="7"/><circle cx="28" cy="116" r="7"/><circle cx="98" cy="132" r="8"/><circle cx="136" cy="122" r="6"/></g><path d="M22 164h110" stroke="${I}" stroke-width="7"/></g></svg>`;

/* ---------- Start ---------- */
const boot=()=>{
  let r={};
  try{lies();r=JSON.parse(gespeichert)}catch{}
  if(!r||typeof r!=='object')r={};
  const l=heil(r.lauf);
  for(const i in M)delete M[i];
  Object.assign(M,gedaechtnis(r,l));
  tonbild();S=l;
  zeig('start',false);
};
/* Zwei offene Tabs: Wer zurückkommt, spielt mit dem weiter, was zuletzt gespeichert wurde, statt es zu überschreiben */
function abgleich(){
  if(document.hidden||zu)return;
  let t;try{t=localStorage.getItem(KEY)}catch{return}
  if(t!==gespeichert)boot();
}
addEventListener('visibilitychange',abgleich);
/* Musik: Pause, wenn die Seite im Hintergrund ist. Verweigert der Browser den Start, klappt es beim nächsten Tippen. */
for(const x of ['visibilitychange','click','pointerup','keydown'])addEventListener(x,musik);
addEventListener('storage',e=>{if(e.key===KEY||e.key===null)abgleich()});
boot();
}
