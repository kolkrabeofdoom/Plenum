'use strict';
/* Das Ergebnis zum Weitergeben, als kurze Karte aus Emojis. Die Texte dazu stehen in karten.js bei KARTE. grad ist der Name des Härtegrads. */
function ergebniskarte(s,grad,offen){
  const k=KARTE,leiste=a=>{const v=s[a],n=v<=0?0:v>=100?5:Math.min(4,Math.max(1,Math.round(v/20))),tief=a==='m'?50:v; /* wenig Macht ist keine Gefahr */
    return k.werte[a]+' '+k.farbe[v>=88||tief<=12?2:v>=75||tief<=25?1:0].repeat(n)+k.leer.repeat(5-n)};
  const mal=(n,[eins,viele])=>(n===1?eins:viele).replace('{n}',n);
  return[k.kopf.replace('{n}',grad).replace('{t}',s.log.at(-1)[0]),...'kesw'.split('').map(leiste),leiste('m'),mal(s.zuege,k.karten)+(s.vz?k.vertagt.replace('{n}',s.vz):''),
    s.raus.length?mal(s.raus.length,k.raus):null,k.ergebnis+(offen?E[s.aus][0].replaceAll('\u00ad',''):k.zu),'',k.adresse].filter(x=>x!==null).join('\n');
}
/* Füllt das Element kiste mit Karte und Knöpfen. karte(offen) liefert den Text, mit offen steht das Ende dabei.
   Hier geht nichts von allein raus: Bluesky öffnet nur einen fertigen Entwurf in einem neuen Tab, abschicken muss mensch selbst. */
function teilkarte(kiste,karte){
  let offen=false;
  const neu=(art,klasse,text,tun)=>{const e=document.createElement(art);e.className=klasse;e.textContent=text;if(art==='button')e.type='button';if(tun)e.onclick=tun;return e};
  const feld=neu('p','karte',''),reihe=neu('div','kn',''),weiter=neu('button','go alt','Weitergeben',()=>navigator.share({text:karte(offen)}).catch(e=>{if(e.name!=='AbortError')weiter.textContent='Geht hier nicht'}));
  const bsky=neu('a','go','Auf Bluesky');bsky.target='_blank';bsky.rel='noopener noreferrer';
  const kopie=neu('button','go alt','Kopieren',async()=>{try{await navigator.clipboard.writeText(karte(offen));kopie.textContent='Kopiert'}catch{kopie.textContent='Blockiert, bitte markieren'}});
  const ende=neu('button','go alt','',()=>{offen=!offen;mal()});
  const mal=()=>{const t=karte(offen);feld.textContent=t;bsky.href='https://bsky.app/intent/compose?text='+encodeURIComponent(t);ende.textContent=offen?'Ende schwärzen':'Ende verraten';kopie.textContent='Kopieren'};
  weiter.hidden=!navigator.share;reihe.append(bsky,weiter,kopie,ende);kiste.replaceChildren(feld,reihe);mal();
}
