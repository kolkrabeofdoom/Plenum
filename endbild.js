'use strict';
/* Das Ergebnis als Bild: ein Flugblatt. Wird im Browser gemalt und geht nirgends hin, solange mensch es nicht selbst weitergibt.
   Die Texte stehen in karten.js bei KARTE.blatt. nacht: was spiel.js dazu weiß, also nr, grad, satz [Uhrzeit, Text] und titel, falls das Ende offen ist. */
const ergebnisbild=(()=>{
/* ---------- Werkzeug ---------- */
const TINTE='#17131a',KOPF='"Londrina Solid",Impact,sans-serif',BROT='"Atkinson Hyperlegible",Verdana,sans-serif';
const lade1=pfad=>new Promise((ja,nein)=>{const b=new Image();b.onload=()=>ja(b);b.onerror=nein;b.src=pfad});
/* Schiefes Zeichnen: f malt um den Punkt x, y herum, gedreht um w Grad */
const schief=(g,x,y,w,f)=>{g.save();g.translate(x,y);g.rotate(w*Math.PI/180);f();g.restore()};
const kasten=(g,x,y,b,h,farbe,rand=0,schatten=0)=>{if(schatten){g.fillStyle='#17131a33';g.fillRect(x+schatten,y+schatten,b,h)}if(rand){g.fillStyle=TINTE;g.fillRect(x-rand,y-rand,b+2*rand,h+2*rand)}g.fillStyle=farbe;g.fillRect(x,y,b,h)};
/* Setzt die größte Schrift zwischen klein und gross, die in die Breite passt, und sagt, wie groß sie wurde */
const passend=(g,t,schnitt,familie,gross,breite,klein=16)=>{let n=gross;for(;;n-=2){g.font=`${schnitt} ${n}px ${familie}`;if(n<=klein||g.measureText(t).width<=breite)return n}};
const zeilen=(g,t,breite)=>{const r=[];let z='';for(const w of t.split(' ')){const v=z?z+' '+w:w;if(z&&g.measureText(v).width>breite){r.push(z);z=w}else z=v}r.push(z);return r};
/* Figur in einen Kasten stellen, unten bündig und mittig */
const figur=(g,b,x,y,breite,hoehe)=>{const m=Math.min(breite/b.width,hoehe/b.height);const x0=x+(breite-b.width*m)/2,y0=y+hoehe-b.height*m;g.drawImage(b,x0,y0,b.width*m,b.height*m);
  /* Foucaults Pupillen bewegen sich im Spiel und fehlen deshalb in der Bilddatei */
  if(b.src.endsWith('/ka.webp')){g.save();g.translate(x0,y0);g.scale(m*5.1,m*5.1);g.translate(-16.8,-9);g.fillStyle='#000';g.fill(new Path2D('M76.1 50.7q6.400 14.600 0 29.200q-6.400-14.600 0-29.200ZM127.5 50.9q6.400 14.600 0 29.200q-6.400-14.600 0-29.200Z'));g.restore()}
  return m};
/* Schwarzes Schild mit gelbem Zettel dran, wie auf dem Startbild */
function schild(g,x,y,gross,titel,zettel){
  schief(g,x,y,-2,()=>{g.textBaseline='alphabetic';g.textAlign='left';g.font=`900 ${gross}px ${KOPF}`;const b=g.measureText(titel).width;g.fillStyle=TINTE;g.fillRect(0,0,b+gross*.32,gross*1.08);g.fillStyle='#fff';g.fillText(titel,gross*.16,gross*.88)});
  schief(g,x+gross*.7,y+gross*.97,1.2,()=>{g.font=`400 ${gross*.34}px ${KOPF}`;const b=g.measureText(zettel).width;g.fillStyle='#ffe04a';g.fillRect(0,0,b+gross*.28,gross*.47);g.fillStyle=TINTE;g.fillText(zettel,gross*.14,gross*.35)});
}
async function leinwand(...schriften){
  await Promise.all(schriften.map(f=>document.fonts?.load(f).catch(()=>{})));
  const c=document.createElement('canvas');c.width=1080;c.height=1350;return[c,c.getContext('2d')];
}

return async(s,offen,nacht)=>{
  const k=KARTE,b=k.blatt,x=E[s.aus],wer=offen?b.statt[s.aus]||[x[2]]:['pz'],farbe=offen?x[3]:'#f26a3d';
  const[[c,g],...leute]=await Promise.all([leinwand(`900 90px ${KOPF}`,`400 90px ${KOPF}`,`400 40px ${BROT}`,`700 40px ${BROT}`),...wer.map(i=>lade1(`bilder/figuren/${i}.webp`))]);
  g.fillStyle=farbe;g.fillRect(0,0,1080,1350);
  /* Strahlen wie auf jedem anständigen Plakat, und Raster wie aus dem Kopierer */
  g.fillStyle='#ffffff4d';for(let i=0;i<24;i+=2){g.beginPath();g.moveTo(540,500);for(const j of[i,i+1])g.lineTo(540+1500*Math.cos(j*Math.PI/12),500+1500*Math.sin(j*Math.PI/12));g.fill()}
  g.fillStyle='#17131a1c';for(let y=8;y<1350;y+=15)for(let j=8;j<1080;j+=15)g.fillRect(j,y,3,3);
  /* Überschrift, höchstens zwei Zeilen. Je höher sie wird, desto weiter rückt sie nach oben. */
  const titel=(offen?x[0].replaceAll('\u00ad',''):b.zu).toUpperCase();let n=passend(g,titel,900,KOPF,150,880),z=[titel];
  if(n<104&&titel.includes(' ')){n=104;do{g.font=`900 ${n}px ${KOPF}`;z=zeilen(g,titel,880);n-=4}while(z.length>2||z.some(t=>g.measureText(t).width>880));n+=4}
  const hoch=z.length*n*.96+30,oben=z.length>1?614:690,viele=leute.length>1,platz=(viele?960:760)/leute.length;
  leute.forEach((f,i)=>viele?figur(g,f,30+i*platz,oben-355,platz+60,365):figur(g,f,300,150,platz,oben-140));
  schild(g,56,66,140,'PLENUM',b.nr.replace('{n}',nacht.nr));
  schief(g,540,oben,-1,()=>{kasten(g,-480,0,960,hoch,TINTE,0,14);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='alphabetic';g.font=`900 ${n}px ${KOPF}`;z.forEach((t,i)=>g.fillText(t,0,n*.9+8+i*n*.96))});
  let y=oben+hoch+2;
  const unter=offen?x[5]:b.spaeter;schief(g,540,y,.8,()=>{g.font=`400 42px ${KOPF}`;const w=g.measureText(unter).width;g.fillStyle='#ffe04a';g.fillRect(-w/2-22,0,w+44,62);g.fillStyle=TINTE;g.textAlign='center';g.fillText(unter,0,45)});
  y+=86;
  /* Ein Satz aus dem Protokoll füllt, was bis zu den Leisten übrig ist */
  if(nacht.satz){
    const h=1068-y;let gr=34,r;g.font=`400 ${gr}px ${BROT}`;for(;(r=zeilen(g,nacht.satz[1],880)).length*gr*1.28>h-66&&gr>24;)g.font=`400 ${--gr}px ${BROT}`;
    const hh=Math.min(h,r.length*gr*1.28+66);kasten(g,60,y,960,hh,'#fff',6);g.textAlign='left';g.fillStyle=TINTE;g.font=`700 24px ${BROT}`;g.fillText(b.satz.replace('{t}',nacht.satz[0]),88,y+38);g.font=`400 ${gr}px ${BROT}`;r.forEach((t,i)=>g.fillText(t,88,y+44+gr*(1+i*1.28)));
  }
  /* Die fünf Werte */
  kasten(g,60,1094,960,108,TINTE);
  'keswm'.split('').forEach((a,i)=>{const{n,lage}=werte(s,a),x0=76+i*189;g.textAlign='left';g.fillStyle='#fff';g.font=`400 30px ${KOPF}`;g.fillText(b.werte[a],x0,1134);for(let j=0;j<5;j++){g.fillStyle=j<n?['#7ac143','#ffd23c','#e0352b'][lage]:'#57515e';g.fillRect(x0+j*33,1150,28,28)}});
  kasten(g,60,1228,960,90,'#fff',6);g.fillStyle=TINTE;g.textAlign='center';const info=b.info.replace('{g}',nacht.grad).replace('{t}',s.log.at(-1)[0]);g.font=`400 30px ${KOPF}`;g.fillText(info,540,1264);g.font=`700 28px ${BROT}`;g.fillText(k.adresse.replace('https://',''),540,1302);
  return c;
};
})();
