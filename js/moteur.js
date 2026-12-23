/* Zil Gmor : calendrier hébraïque, horaires solaires, phonétique, valeur des lettres. Aucune dépendance à la page. */

/* ---------- calendrier hébraïque ---------- */
/* n° de jour absolu (R.D.) : 1 = lundi 1er janvier de l'an 1 grégorien ; abs % 7 = 0 le dimanche */
const G0=Date.UTC(1970,0,1)/864e5,RD0=719163;
const absOf=d=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5-G0+RD0;
const dateOf=a=>{const u=new Date((a-RD0)*864e5);return new Date(u.getUTCFullYear(),u.getUTCMonth(),u.getUTCDate())};
const leap=y=>(7*y+1)%19<7;
const elapsed=y=>{const m=Math.floor((235*y-234)/19),p=12084+13753*m;let d=29*m+Math.floor(p/25920);if(3*(d+1)%7<3)d++;return d};
const ny=y=>{const a=elapsed(y-1),b=elapsed(y),c=elapsed(y+1);return -1373427+b+(c-b==356?2:b-a==382?1:0)};
const ylen=y=>ny(y+1)-ny(y);
/* mois dans l'ordre de l'année civile, à partir de Tichri */
const MN={ti:["Tichri","תשרי"],he:["'Hechvan","חשוון"],ki:["Kislev","כסלו"],te:["Tevet","טבת"],ch:["Chevat","שבט"],ad:["Adar","אדר"],a1:["Adar I","אדר א׳"],a2:["Adar II","אדר ב׳"],ni:["Nissan","ניסן"],iy:["Iyar","אייר"],si:["Sivan","סיוון"],ta:["Tamouz","תמוז"],av:["Av","אב"],el:["Eloul","אלול"]};
const ycache={};
function hyear(y){
  if(ycache[y])return ycache[y];
  const L=ylen(y),lp=leap(y),x=L%10;
  const ms=[["ti",30],["he",x==5?30:29],["ki",x==3?29:30],["te",29],["ch",30],...(lp?[["a1",30],["a2",29]]:[["ad",29]]),["ni",30],["iy",29],["si",30],["ta",29],["av",30],["el",29]];
  let o=0;const m=ms.map(([k,n])=>{const r={k,n,o};o+=n;return r});
  return ycache[y]={y,s:ny(y),L,m,type:(ny(y)%7)+"-"+L};
}
function hdate(d){
  const a=typeof d=="number"?d:absOf(d);let y=Math.floor((a+1373429)/365.2468)-1;
  while(ny(y+1)<=a)y++;while(ny(y)>a)y--;
  const Y=hyear(y),i=a-Y.s;let mi=Y.m.length-1;while(Y.m[mi].o>i)mi--;
  return{a,y,Y,i,mi,m:Y.m[mi].k,d:i-Y.m[mi].o+1};
}
const HU=["","א","ב","ג","ד","ה","ו","ז","ח","ט"],HT=["","י","כ","ל","מ","נ","ס","ע","פ","צ"],HH=["","ק","ר","ש","ת","תק","תר","תש","תת","תתק"];
function hnum(n,g=true){
  n%=1000;let s=HH[Math.floor(n/100)];const r=n%100;
  s+=r==15?"טו":r==16?"טז":HT[Math.floor(r/10)]+HU[r%10];
  return !g?s:s.length>1?s.slice(0,-1)+"״"+s.slice(-1):s+"׳";
}
/* CAL = data/calendrier.json : pour chacun des 14 types d'année, fêtes et lectures selon le rang du jour */
function events(CAL,h,il){return (CAL.T[h.Y.type][il?1:0][1][h.i]||[]).map(i=>CAL.V[i]).filter(v=>v!="Birkat Hachamah")}
function reading(CAL,h,il){const i=CAL.T[h.Y.type][il?1:0][0][h.i];return i==null?null:CAL.E[i]}
/* rang de 'Hanoucca : 1 à 8, sinon 0 */
const hanouka=h=>{const k=h.Y.m[2].o+24,n=h.i-k+1;return n>=1&&n<=8?n:0};
/* jour de l'Omer : 1 à 49, sinon 0 */
const omerDay=h=>{const k=h.Y.m.find(m=>m.k=="ni").o+15,n=h.i-k+1;return n>=1&&n<=49?n:0};
const OU=["","אֶחָד","שְׁנֵי","שְׁלֹשָׁה","אַרְבָּעָה","חֲמִשָּׁה","שִׁשָּׁה","שִׁבְעָה","שְׁמוֹנָה","תִּשְׁעָה","עֲשָׂרָה"],OT=["","","עֶשְׂרִים","שְׁלֹשִׁים","אַרְבָּעִים"];
const OX=["","אַחַד","שְׁנֵים","שְׁלֹשָׁה","אַרְבָּעָה","חֲמִשָּׁה","שִׁשָּׁה","שִׁבְעָה","שְׁמוֹנָה","תִּשְׁעָה"],OV=["","אֶחָד","שְׁנַיִם",...OU.slice(3,10)];
function omerText(n){
  const cnt=n==1?"יוֹם אֶחָד":n==2?"שְׁנֵי יָמִים":n<=10?OU[n]+" יָמִים":n<20?OX[n-10]+" עָשָׂר יוֹם":(n%10?OV[n%10]+(n%10==2||n%10==8?" וְ":" וְ").replace(" "," "):"")+OT[Math.floor(n/10)]+" יוֹם";
  let c=cnt.replace("וְעֶשְׂרִים","וְעֶשְׂרִים").replace("וְשְׁלֹשִׁים","וּשְׁלֹשִׁים").replace("וְאַרְבָּעִים","וְאַרְבָּעִים");
  const w=Math.floor(n/7),r=n%7;
  if(w){c+=", שֶׁהֵם "+(w==1?"שָׁבוּעַ אֶחָד":w==2?"שְׁנֵי שָׁבוּעוֹת":OU[w]+" שָׁבוּעוֹת");
    if(r){const v=r==1?"יוֹם אֶחָד":(r==2?"שְׁנֵי":OU[r])+" יָמִים";c+=" "+(r==1?"וְ":/^[אהחע]ֲ/.test(v)?"וַ":/^.ׁ?ְ/.test(v)?"וּ":"וְ")+v}}
  return "הַיּוֹם "+c+" לָעֹמֶר.";
}
function omerFr(n){const w=Math.floor(n/7),r=n%7;return `Aujourd'hui, ${n==1?"un jour":n+" jours"}${w?`, c'est-à-dire ${w==1?"une semaine":w+" semaines"}${r?` et ${r==1?"un jour":r+" jours"}`:""}`:""} de l'Omer.`}
/* Daf yomi : 14e cycle ouvert le 5 janvier 2020 */
function daf(a,DAFS){
  let n=((a-737429)%2711+2711)%2711;
  for(const[t,last]of DAFS){const first=t=="Kinnim"?23:t=="Tamid"?26:t=="Middot"?34:2,c=last-first+1;if(n<c)return[t,first+n];n-=c}
}

/* ---------- soleil : équations de la NOAA ---------- */
const rad=Math.PI/180;
function solar(jd){
  const T=(jd-2451545)/36525,L=(280.46646+T*(36000.76983+T*.0003032))%360,M=357.52911+T*(35999.05029-.0001537*T),e=.016708634-T*(.000042037+.0000001267*T);
  const C=Math.sin(M*rad)*(1.914602-T*(.004817+.000014*T))+Math.sin(2*M*rad)*(.019993-.000101*T)+Math.sin(3*M*rad)*.000289;
  const om=125.04-1934.136*T,lam=L+C-.00569-.00478*Math.sin(om*rad),ob=23+(26+(21.448-T*(46.815+T*(.00059-T*.001813)))/60)/60+.00256*Math.cos(om*rad);
  const dec=Math.asin(Math.sin(ob*rad)*Math.sin(lam*rad))/rad,y=Math.tan(ob*rad/2)**2;
  const eq=4/rad*(y*Math.sin(2*L*rad)-2*e*Math.sin(M*rad)+4*e*y*Math.sin(M*rad)*Math.cos(2*L*rad)-.5*y*y*Math.sin(4*L*rad)-1.25*e*e*Math.sin(2*M*rad));
  return{dec,eq};
}
/* instant où le soleil est à « alt » degrés ; dir -1 matin, 1 soir ; null si cela n'arrive pas ce jour-là */
function sunAt(d,v,alt,dir){
  const u0=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());let t=u0+(720-4*v.lo)*6e4;
  for(let i=0;i<4;i++){const{dec,eq}=solar(t/864e5+2440587.5);
    let m=720-4*v.lo-eq;
    if(dir){const c=(Math.sin(alt*rad)-Math.sin(v.la*rad)*Math.sin(dec*rad))/(Math.cos(v.la*rad)*Math.cos(dec*rad));if(Math.abs(c)>1)return null;m+=dir*4*Math.acos(c)/rad}
    t=u0+m*6e4}
  return new Date(t);
}
function zmanim(d,v){
  const lev=sunAt(d,v,-.833,-1),cou=sunAt(d,v,-.833,1),h=(cou-lev)/12,at=x=>new Date(+lev+x*h);
  return{aube:sunAt(d,v,-16.1,-1),talit:sunAt(d,v,-11.5,-1),lever:lev,chema:at(3),tefila:at(4),midi:at(6),minha:at(6.5),plag:at(10.75),coucher:cou,nuit:sunAt(d,v,-8.5,1),bougies:new Date(+cou-v.b*6e4)};
}

/* ---------- hébreu ---------- */
const LET={א:1,ב:2,ג:3,ד:4,ה:5,ו:6,ז:7,ח:8,ט:9,י:10,כ:20,ך:20,ל:30,מ:40,ם:40,נ:50,ן:50,ס:60,ע:70,פ:80,ף:80,צ:90,ץ:90,ק:100,ר:200,ש:300,ת:400};
const bare=s=>s.normalize("NFD").replace(/[\u0591-\u05c7]/g,m=>m=="\u05be"?" ":"").replace(/[^\u05d0-\u05ea\s]/g,"");
const gem=s=>[...bare(s)].reduce((t,c)=>t+(LET[c]||0),0);
/* phonétique à la française, prononciation israélienne / séfarade */
const PHX={"ירושלם":"Yerouchalayim","בירושלם":"birouchalayim","מירושלם":"mirouchalayim","לירושלם":"lirouchalayim","וירושלם":"virouchalayim","אדני":"Adonaï"};
const KATAN=/^(ו?[בכלמשה]?)(חכמ|קדש|אזנ|עני|ערל|עמק|רחב|ארכ|גדל|אהל|עז|חק|רנ)/;
function phonWord(w,maq){
  const n=w.normalize("NFD").replace(/[\u0591-\u05af\u05bd\u05bf\u05c0\u05c3\u05c6]/g,"").replace(/\u05ba/g,"\u05b9");
  const b=n.replace(/[^\u05d0-\u05ea]/g,"");
  if(PHX[b])return PHX[b];
  /* le Nom ne se prononce pas comme il s'écrit */
  const mN=/^([ובכלמשה]*)(יהוה|ייי|יי)$/.exec(b);
  if(mN&&(mN[2]!="יי"||/ְיָ$/.test(n))){const p=mN[1],el=mN[2]=="יהוה"&&/ִה$/.test(n),N=el?"Élohim":"Adonaï";
    if(!p)return N;const q={ו:"v",ב:"b",כ:"k",ל:"l"}[p];
    if(q)return q+(el?"é":"a")+N.slice(1);
    return phonLetters(n.slice(0,n.length-n.replace(/^[^י]*/,"").length)).replace(/e$/,"é")+"-"+N}
  return phonLetters(n,maq,b);
}
function phonLetters(n,maq,b=""){
  const L=[];for(const m of n.matchAll(/([\u05d0-\u05ea])([\u05b0-\u05c7]*)/g)){const k=m[2];L.push({c:m[1],dg:k.includes("\u05bc"),sin:k.includes("\u05c2"),v:(k.match(/[\u05b0-\u05b9\u05bb\u05c7]/)||[""])[0]})}
  const V={"\u05b1":"é","\u05b2":"a","\u05b3":"o","\u05b4":"i","\u05b5":"é","\u05b6":"è","\u05b7":"a","\u05b8":"a","\u05b9":"o","\u05bb":"ou","\u05c7":"o"};
  const isV=x=>x&&x.v&&x.v!="\u05b0";
  let out="",prevV="";/* prevV : la syllabe précédente se termine par une voyelle */
  for(let i=0;i<L.length;i++){
    const x=L[i],p=L[i-1],q=L[i+1],last=i==L.length-1;
    /* mères de lecture */
    if(x.c=="ו"&&i&&!x.v&&x.dg&&!isV(p)){out+="ou";prevV="u";continue}
    if(x.c=="ו"&&x.dg&&!x.v&&!i){out+="ou";prevV="u";continue}
    if(x.c=="ו"&&x.v=="\u05b9"&&!x.dg&&i&&!(isV(p)||p.v=="\u05b0")){out+="o";prevV="o";continue}
    if(x.c=="ו"&&!x.v&&!x.dg&&prevV=="o"&&p&&p.v=="\u05b9"){continue}
    if(x.c=="י"&&!x.v&&!x.dg&&i){
      if(p.v=="\u05b4"||p.v=="\u05b5"||p.v=="\u05b6")continue;
      if(p.v=="\u05b8"&&q&&q.c=="ו"&&!q.v&&!q.dg)continue;
      if(p.v=="\u05b7"||p.v=="\u05b8"){out+="ï";prevV="";continue}
      if(prevV=="o"||prevV=="u"){out+="ï";prevV="";continue}
      if(!p.v)continue;
    }
    if(x.c=="א"&&!x.v)continue;
    if(x.c=="ה"&&!x.v&&!x.dg&&last)continue;
    if(x.c=="ה"&&x.dg&&last){out+="h";continue}
    /* pata'h furtif */
    if(last&&x.v=="\u05b7"&&/[חע]/.test(x.c)&&i&&prevV!=""){out+=(prevV=="a"?"":"a")+(x.c=="ח"?"'h":"");break}
    let c;
    switch(x.c){
      case"א":case"ע":c="";break;case"ב":c=x.dg?"b":"v";break;case"ג":c="g";break;case"ד":c="d";break;case"ה":c="h";break;case"ו":c="v";break;case"ז":c="z";break;
      case"ח":c="'h";break;case"ט":case"ת":c="t";break;case"י":c="y";break;case"כ":c=x.dg?"k":"kh";break;case"ך":c=x.dg?"k":"kh";break;case"ל":c="l";break;case"מ":case"ם":c="m";break;
      case"נ":case"ן":c="n";break;case"ס":c="s";break;case"פ":c=x.dg?"p":"f";break;case"ף":c="f";break;case"צ":case"ץ":c="ts";break;case"ק":c="k";break;case"ר":c="r";break;case"ש":c=x.sin?"s":"ch";break}
    let v="";
    if(x.v=="\u05b0"){/* cheva */
      if(last)v="";
      else if(!i)v="e";
      else if(p.v=="\u05b0"&&!out.endsWith("e"))v="e";
      else if(x.dg&&prevV&&!/[בגדכפת]/.test(x.c))v="e";
      else if(x.dg&&prevV&&isV(p))v="e";
      else if(q&&(q.c==x.c||LET[q.c]==LET[x.c]))v="e";
      if(/[אע]/.test(x.c)&&v=="e")v="";
      if(!v&&q&&/[אע]/.test(q.c)&&isV(q))v="'";
    }else if(x.v){
      v=V[x.v];
      if(x.v=="\u05b8"){
        if(b=="כל"&&maq||/^[ובכלמשה]*כל$/.test(b)&&maq)v="o";
        else if(/^ו?[בכלמשה]?כל$/.test(b)&&x.c=="כ")v="o";
        else if(q&&q.v=="\u05b3")v="o";
        else if(q&&q.v=="\u05b0"&&L[i+2]&&(L[i+2].dg&&/[בגדכפת]/.test(L[i+2].c)&&!q.dg||KATAN.test(b))&&i<L.length-2)v="o";
        else if(q&&q.dg&&KATAN.test(b)&&!/[וה]/.test(q.c)&&i<L.length-2&&/^(ו?[בכלמשה]?)(עז|חק|רנ)/.test(b))v="o";
      }
    }
    if(c=="g"&&/^[eéèi]/.test(v))c="gu";
    if(c=="s"&&/[aeéèiou]$/.test(out)&&v&&v!="")c="ss";
    if(v&&v!=""&&c==""&&/[aeéèiouï]$/.test(out)){
      const l=out.slice(-1);
      if(v[0]=="i")v="ï"+v.slice(1);else if(v=="ou"||l==v[0]||l=="i"&&v=="é")v=l=="o"&&v=="ou"?"-"+v:l==v[0]&&v.length==1?"'"+v:v;
    }
    out+=c+v;prevV=v&&v!="e"&&v!="'"?(v=="ou"?"u":/[oa]/.test(v)?v.slice(-1):v):"";
  }
  return out;
}
function phon(s){
  return s.replace(/[\u05d0-\u05ea][\u0591-\u05bd\u05bf\u05c1-\u05c7\u05d0-\u05ea]*(\u05be)?/g,(m,q)=>{const w=phonWord(m.replace(/\u05be/,""),!!q);return w+(q?"-":"")}).replace(/[\u05c0\u05c3]/g,".").replace(/\s*\.\s*$/,".").replace(/[\u200d\u05f3\u05f4]/g,"");
}
if(typeof module!="undefined")module.exports={hdate,hyear,absOf,dateOf,events,reading,hanouka,omerDay,omerText,omerFr,daf,zmanim,sunAt,phon,gem,bare,hnum,MN,ny};
