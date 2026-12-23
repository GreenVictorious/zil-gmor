/* Zil Gmor : l'interface */
{
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])).replace(/« /g,"«\u00a0").replace(/ ([»:;!?])/g,"\u00a0$1");
const store={get(k,d){try{const v=localStorage.getItem("zil."+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("zil."+k,JSON.stringify(v))}catch(e){}}};
const add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const JOURS=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"],MABR=["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1),j1=n=>n==1?"1er":n;
const fdate=d=>`${JOURS[d.getDay()]} ${j1(d.getDate())} ${MOIS[d.getMonth()]} ${d.getFullYear()}`;
const fr=h=>`${j1(h.d)} ${MN[h.m][0]} ${h.y}`,hebd=h=>`${hnum(h.d)} ב${MN[h.m][1]} ${hnum(h.y)}`;
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g,"'").replace(/œ/g,"oe").toLowerCase();
const he=(s,c="")=>`<span lang="he"${c?` class="${c}"`:""}>${s}</span>`;
/* mots tactiles : le même découpage en hébreu et en phonétique, pour passer de l'un à l'autre */
const WR=/[\u05d0-\u05ea][\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4-\u05c7\u05d0-\u05ea]*/g;
const wrap=(s,re,f,g)=>{let o="",i=0;for(const m of s.matchAll(re)){o+=g(s.slice(i,m.index))+f(m[0]);i=m.index+m[0].length}return o+g(s.slice(i))};
const hw=s=>wrap(s,WR,x=>`<span class="w">${esc(x)}</span>`,esc);
const phw=s=>wrap(s,new RegExp(WR.source+"\\u05be?","g"),x=>`<span class="w" data-mh="${esc(x.replace("\u05be",""))}">${esc(phon(x).replace(/-$/,""))}</span>`+(x.endsWith("\u05be")?"-":""),x=>esc(x.replace(/[\u05c0\u05c3\u05be\u05f3\u05f4\u200d]/g,"")));
const today=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const BK=Object.fromEntries(BOOKS.map(b=>[b.a,b]));
let CAL=null,off=0,ville=VILLES.find(v=>v.n==store.get("ville","Paris"))||VILLES[0];
const hm=t=>t&&!isNaN(t)?new Intl.DateTimeFormat("fr-FR",{hour:"2-digit",minute:"2-digit",timeZone:ville.tz}).format(t).replace(":"," h "):"–";
function toast(t){const e=$("toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2300)}
function copy(t){if(navigator.share&&self===top){navigator.share({text:t}).catch(()=>{});return}
  (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast("Copié"),()=>toast("La copie n'est pas possible ici"))}

/* ---------- couches : le bouton Retour d'Android ferme la fiche, puis le lecteur ---------- */
const layers=[];let dl=false;
const push=f=>{layers.push(f);history.pushState({l:layers.length},"")};
addEventListener("popstate",()=>{const f=layers.pop();if(f)f()});
const shut=()=>{dl=false;if($("dlg").open)$("dlg").close()};
function sheet(html){const d=$("dlg");$("dlgc").innerHTML=`<button class="x" aria-label="Fermer">×</button>`+html;$("dlgc").querySelector(".x").onclick=()=>history.back();if(!d.open){d.showModal();dl=true;push(shut)}d.scrollTop=0}
$("dlg").addEventListener("cancel",e=>{e.preventDefault();if(dl)history.back()});
$("dlg").addEventListener("close",()=>{if(dl){dl=false;history.back()}});
$("dlg").addEventListener("click",e=>{if(e.target==$("dlg"))history.back()});

document.body.insertAdjacentHTML("afterbegin",DEFS);
[["prieres","kotel"],["rites","chabbat"],["tanakh","torah"],["savoir","arbre"]].forEach(([v,a])=>document.querySelector(`#v-${v} .top`).insertAdjacentHTML("afterbegin",`<div class="tart" aria-hidden="true">${ART[a]()}</div>`));

/* ---------- le jour ---------- */
const evs=h=>events(CAL,h,ville.il);
function info(d){
  const h=hdate(d),ev=evs(h),F=ev.filter(k=>FETES[k]).map(k=>({k,...FETES[k]})),han=hanouka(h),om=omerDay(h),R=reading(CAL,h,ville.il);
  if(han)F.unshift({k:"han",g:"m",n:`'Hanoucca, ${han==1?"premier":han+"e"} jour`,h:"חֲנֻכָּה",d:han<8?`Fête des lumières. Ce soir, on allume ${han+1} bougies, plus le chamach.`:"Dernier jour de la fête des lumières. Les huit bougies ont brûlé hier soir."});
  const rh=ev.find(k=>/^Rosh Chodesh/.test(k));
  if(rh){const nx=h.d==30?h.Y.m[h.mi+1]:h.Y.m[h.mi];F.push({k:rh,g:"r",n:`Roch 'Hodech ${MN[nx.k][0]}`,h:"רֹאשׁ חֹדֶשׁ",d:`Le nouveau mois de ${MN[nx.k][0]}. On récite le Hallel.`})}
  const nis=h.Y.m.find(m=>m.k=="ni").o,ta=h.Y.m.find(m=>m.k=="ta").o,av=h.Y.m.find(m=>m.k=="av").o,i=h.i,dow=d.getDay();
  const jeuneAv=av+8+(((h.Y.s+av+8)%7==6)?1:0);
  const p=i<10?"tichri":i>=13&&i<23?"souccot":han||hanouka(hdate(add(d,1)))?"hanouka":ev.some(k=>/^(Erev )?Purim|Shushan/.test(k))?"pourim":i>=nis+13&&i<nis+22?"pessah":ev.some(k=>/Shavuot/.test(k))?"chavouot":ev.includes("Tu BiShvat")?"arbre":dow==5||dow==6?"chabbat":i>=ta+16&&i<=jeuneAv?"deuil":om?"omer":"lune";
  return{d,h,F,han,om,R,p,main:F.find(f=>"yhjmnv".includes(f.g)&&f.k!="Leil Selichot")};
}
const PCOL={tichri:["#ffffff","#14182a"],souccot:["#2c6a3b","#fff"],hanouka:["#0f3f55","#fff"],pourim:["#8d2566","#fff"],pessah:["#a13a22","#fff"],chavouot:["#2f7350","#fff"],arbre:["#2f7350","#fff"],chabbat:["#5c1027","#fff"],deuil:["#33353f","#fff"],omer:["#83530d","#fff"],lune:["#16266b","#fff"]};
const PN=x=>Array.isArray(x.p)?x.p:[x.p],pname=x=>PN(x).map(p=>PARA[p-1][0]).join(" – ");
function nextPar(d){let s=add(d,(6-d.getDay()+7)%7),skip=null;for(let k=0;k<5;k++,s=add(s,7)){const r=reading(CAL,hdate(s),ville.il);if(r&&r.p)return{s,r,skip};if(r&&!skip)skip={s,r}}}
/* entrée d'un jour chômé : avant le coucher du soleil, ou à la nuit si la veille était déjà chômée */
function entree(d){const e=add(d,-1),y=e.getDay()==6||evs(hdate(e)).some(k=>FETES[k]?.g=="y");return{d:e,t:y?zmanim(e,ville).nuit:zmanim(e,ville).bougies,y}}
function renderJour(){
  const d=add(today(),off),I=info(d),h=I.h,col=PCOL[I.p],rs=document.documentElement.style,z=zmanim(d,ville);
  rs.setProperty("--lit",col[0]);rs.setProperty("--litink",col[1]);document.body.classList.toggle("white",I.p=="tichri");
  $("dlabel").textContent=off==0?"Aujourd'hui, "+fdate(d).replace(/ \d{4}$/,""):fdate(d);
  const M=I.main,sh=d.getDay()==6;
  $("title").textContent=M?M.n:sh&&I.R?.p?"Chabbat "+pname(I.R):fr(h);
  $("hhe").textContent=M?M.h:sh&&I.R?.p?"שַׁבַּת "+I.R.h:hebd(h);
  $("subt").innerHTML=M?esc(M.d):"";
  const tags=[];if(M||sh)tags.push(fr(h),);
  I.F.filter(f=>f!=M).forEach(f=>tags.push(f.n));
  if(I.om)tags.push(I.om+"e jour de l'Omer");
  if(M&&M.g=="y"){const e=entree(d);tags.push(`Entrée ${JOURS[e.d.getDay()]} ${e.y?"à la nuit, ":""}${hm(e.t)}`)}
  const now=new Date();if(off==0&&now>z.coucher){const t=hdate(add(d,1));tags.push("Depuis le coucher du soleil : "+fr(t))}
  $("tags").innerHTML=tags.map(t=>`<span class="tag">${esc(t)}</span>`).join("");
  $("art").innerHTML=I.p=="hanouka"?hanoukkia(Math.min(8,hanouka(hdate(add(d,1)))||8),99):I.p=="lune"?lune(h.d):ART[I.p]();
  $("art").querySelectorAll("[role=button]").forEach(x=>x.removeAttribute("role"));$("art").querySelectorAll("[tabindex]").forEach(x=>x.removeAttribute("tabindex"));
  $("today").hidden=off==0;
  const rk=riteDuJour(d);$("gorit").textContent={chabbat:"Rite du vendredi soir",havdala:"Rite de la havdala",hanouka:"Allumer la hanoukkia",seder:"Le séder pas à pas",omer:"Compter l'Omer"}[rk];$("gorit").onclick=()=>{rite=rk;renderRites();location.hash="rites"};
  /* paracha */
  const N=nextPar(d);
  if(N){const ps=PN(N.r);
    $("par").innerHTML=`<div><div class="muted">Paracha du ${esc(fdate(N.s).replace(/ \d+$/,""))}</div><h2 style="margin:4px 0 0">${esc(pname(N.r))}</h2></div>${he(N.r.h,"phe")}${ps.map(p=>`<p><b>« ${esc(PARA[p-1][1])} »</b> ${esc(PARA[p-1][2])}</p>`).join("")}`;
    const go=()=>openPar(N.r);$("gopar").onclick=go;
    $("parb").innerHTML=`<button class="lk" data-x="p">La paracha entière</button><button class="lk" data-x="a">Haftara${N.r.s?" achkénaze":""}</button>${N.r.s?`<button class="lk" data-x="s">Haftara séfarade</button>`:""}`;
    $("parb").onclick=e=>{const x=e.target.dataset?.x;if(x=="p")go();else if(x)openSegs("Haftara "+pname(N.r),[[x=="s"?"Rite séfarade":N.r.s?"Rite achkénaze":"Tous les rites",N.r[x]]])}}
  const L=[];if(I.R&&!I.R.p&&I.R.k)L.push([M?M.n:"ce jour",I.R]);if(N?.skip&&off==0&&N.skip.s>d)L.push([(info(N.skip.s).main?.n||"chabbat")+", "+fdate(N.skip.s).replace(/ \d+$/,""),N.skip.r]);
  $("lecj").innerHTML=L.map(([n],i)=>`<button class="btn ink" style="margin-top:14px" data-i="${i}">Lectures : ${esc(n)}</button>`).join(" ");
  $("lecj").onclick=e=>{const i=e.target.dataset?.i;if(i)openRead(L[i][0],L[i][1])};
  renderQuote();
  /* horaires */
  const sm=add(d,(6-d.getDay()+7)%7),ve=add(sm,-1);
  $("times").innerHTML=`<div>Entrée, vend. ${ve.getDate()} ${MABR[ve.getMonth()]}<b>${hm(zmanim(ve,ville).bougies)}</b></div><div>Sortie, sam. ${sm.getDate()} ${MABR[sm.getMonth()]}<b>${hm(zmanim(sm,ville).nuit)}</b></div>`;
  $("ville").textContent=ville.n+" · changer de ville";
  const zl=[["Aube",z.aube],["Lever du soleil",z.lever],["Fin du Chema du matin",z.chema],["Fin de l'office du matin",z.tefila],["Milieu du jour",z.midi],["Min'ha, au plus tôt",z.minha],["Plag hamin'ha",z.plag],["Coucher du soleil",z.coucher],["Sortie des étoiles",z.nuit]];
  const nx=off==0?zl.findIndex(x=>x[1]&&x[1]>now):-1;
  $("zl").innerHTML=zl.map((x,i)=>`<li class="${i==nx?"now":""}"><span>${x[0]}</span><b>${hm(x[1])}</b></li>`).join("");
  const f=daf(h.a,DAFS);$("daf").textContent=f[0]+" "+f[1];
  /* prochaines fêtes */
  const out=[];let last="";
  for(let i=1;i<400&&out.length<12;i++){const x=add(d,i),J=info(x);const m=J.F.find(f=>f.k=="han"?J.han==1:"yjmn".includes(f.g)&&!/(II|VIII|VII)$|Shushan|Meshulash|Leil|Zikaron|Bechorot|Sheni$/.test(f.k)||f.k=="Pesach VII"&&0);if(m)out.push([i,x,m])}
  $("nextl").innerHTML=out.map(([i,x,m])=>`<li><button data-i="${i}"><span class="dt">${j1(x.getDate())} ${MABR[x.getMonth()]}<br>${JOURS[x.getDay()].slice(0,3)}.</span><span><b>${esc(m.n.replace(/, premier jour$/,""))}</b><small>${GENRE[m.g]}, ${i==1?"demain":"dans "+i+" jours"}</small></span></button></li>`).join("");
  mo=h;renderCal();
}
let mo=null;
function renderCal(){
  const m=mo.Y.m[mo.mi],a0=mo.Y.s+m.o,sel=absOf(add(today(),off));let H="dlmmjvs".split("").map(c=>`<span>${c}</span>`).join("")+(a0%7?`<span style="grid-column:span ${a0%7}"></span>`:"");
  $("calt").textContent=`${MN[m.k][0]} ${mo.y}`;
  for(let i=0;i<m.n;i++){const d=dateOf(a0+i),I=info(d),g=I.F.find(f=>f.g=="y")?"y":I.F.find(f=>f.g=="j")?"j":I.F.find(f=>"mhn".includes(f.g))?"m":"";
    H+=`<button class="${g} ${d.getDay()==6?"s":""} ${a0+i==sel?"on":""}" data-a="${a0+i}" aria-label="${esc(fdate(d))}${I.main?", "+esc(I.main.n):""}"><b>${i+1}</b>${d.getDate()} ${MABR[d.getMonth()]}</button>`}
  $("cal").innerHTML=H;
}
const cm=n=>{const m=mo.Y.m[mo.mi];mo=hdate(n>0?mo.Y.s+m.o+m.n:mo.Y.s+m.o-1);renderCal()};
$("cp").onclick=()=>cm(-1);$("cn").onclick=()=>cm(1);
const goDay=n=>{off=n;renderJour();scrollTo(0,0);snap()};
$("cal").onclick=e=>{const b=e.target.closest("button");if(b)goDay(b.dataset.a-absOf(today()))};
$("nextl").onclick=e=>{const b=e.target.closest("button");if(b)goDay(off+ +b.dataset.i)};
$("prev").onclick=()=>goDay(off-1);$("next").onclick=()=>goDay(off+1);$("today").onclick=()=>goDay(0);
$("ville").onclick=()=>{sheet(`<h2>Votre ville</h2><p class="muted">Elle sert à calculer les horaires. En Israël, les fêtes et les lectures suivent le calendrier local.</p><div class="glist">${VILLES.map((v,i)=>`<button data-i="${i}">${esc(v.n)}${v==ville?" ✓":""}</button>`).join("")}</div>`);
  $("dlgc").querySelector(".glist").onclick=e=>{const b=e.target.closest("button");if(!b)return;ville=VILLES[b.dataset.i];store.set("ville",ville.n);renderJour();history.back()}};
let qo=0;
function renderQuote(){const q=QUOTES[((absOf(add(today(),off))+qo)%QUOTES.length+QUOTES.length)%QUOTES.length];$("qhe").innerHTML=hw(q[0]);$("qw").dataset.line=q[0];$("qph").innerHTML=phw(q[0]);$("qfr").innerHTML=esc("« "+q[1]+" »");$("qsrc").textContent=q[2];$("qs").onclick=()=>copy(`${q[0]}\n${phon(q[0])}\n« ${q[1]} »\n${q[2]}`)}
$("qn").onclick=()=>{qo++;renderQuote()};

/* ---------- affichage des langues, commun aux prières, aux rites et au lecteur ---------- */
let lang=store.get("lang",{he:1,ph:1,fr:1}),rl=store.get("rl",{he:1,ph:1,fr:1});
const LN={he:"עברית",ph:"Phonétique",fr:"Français"};
const lchips=o=>Object.keys(LN).map(k=>`<button data-l="${k}" class="${o[k]?"on":""}" aria-pressed="${!!o[k]}">${LN[k]}</button>`).join("");
const lcls=(el,o)=>{for(const k in LN)el.classList.toggle("no-"+k,!o[k])};
const flip=(o,k)=>{o[k]=o[k]?0:1;if(!o.he&&!o.ph&&!o.fr)o[k]=1};
let LM=store.get("lm",{});const lkey=h=>bare(h).replace(/\s+/g," ").trim();
const lmk=m=>m?(m.f?`<span class="mk">★</span>`:"")+(m.n?`<span class="mk">✎ ${esc(m.n)}</span>`:""):"";
const lines=(H,F)=>{const seen=new Set();return H.map((l,i)=>{const m=LM[lkey(l)];return`<div class="pl ${m?.h?"h-"+m.h:""}" data-line="${esc(l)}">${he(hw(l),"he")}<span class="ph">${phw(l)}</span><span class="fr">${gl(F[i]||"",seen)}<span class="lm">${lmk(m)}</span></span></div>`}).join("")};
$("lang").onclick=e=>{const k=e.target.dataset?.l;if(!k)return;flip(lang,k);store.set("lang",lang);langUI()};
function langUI(){$("lang").innerHTML=lchips(lang);lcls($("plist"),lang);lcls($("rit"),lang)}
function renderPrieres(){
  $("plist").innerHTML=PSEC.map(([t,ks])=>`<div class="sec">${esc(t)}</div>`+ks.map(k=>`<details class="pr" data-k="${k}"><summary><span>${esc(PR[k].t)}</span>${he(PR[k].h)}</summary><div class="pb"></div></details>`).join("")).join("");
  $("plist").querySelectorAll("details").forEach(x=>x.addEventListener("toggle",()=>{if(x.open)fillPr(x)}));
}
async function fillPr(x){const p=PR[x.dataset.k],b=x.querySelector(".pb");if(b.dataset.ok)return;let H=p.he,F=p.fr;
  if(p.ref){b.innerHTML=`<p class="muted">Chargement…</p>`;try{const[a,c]=p.ref.split(" "),t=await book(a);H=t.h[c-1];F=t.f[c-1]}catch(e){b.innerHTML=OFFL;return}}
  b.dataset.ok=1;b.innerHTML=(p.n?`<p class="note">${esc(p.n)}</p>`:"")+lines(H,F)+(p.x?`<p class="note">${esc(p.x)}</p>`:"")+`<p class="small muted">${p.ref?"Traduction : Bible du Rabbinat.":p.src?`Traduction : ${esc(p.src)}.`:"Traduction propre à l'application."}</p>`}
const OFFL=`<p class="card">Ce texte n'a pas pu être chargé. Vérifiez la connexion, puis réessayez.</p>`;

/* ---------- rites ---------- */
let rite="chabbat",rp=store.get("rp",{}),om=store.get("omer",{}),pl=-1,hn=null,hk=0;
const RL=[["chabbat","Vendredi soir"],["havdala","Havdala"],["hanouka","'Hanoucca"],["seder","Séder"],["omer","Omer"]];
function riteDuJour(d){const h=hdate(d),t=hdate(add(d,1)),ni=h.Y.m.find(m=>m.k=="ni").o;if(hanouka(t))return"hanouka";if(h.i>=ni-7&&h.i<=ni+15)return"seder";if(d.getDay()==6)return"havdala";if(d.getDay()==5)return"chabbat";if(omerDay(t)||omerDay(h))return"omer";return"chabbat"}
function renderRites(){
  $("rset").innerHTML=RL.map(([k,t])=>`<button data-k="${k}" class="${k==rite?"on":""}">${esc(t)}</button>`).join("");
  $("rset").querySelector(".on")?.scrollIntoView({block:"nearest",inline:"center"});
  if(rite=="hanouka")return hanView();if(rite=="omer")return omView();
  const R=RITES[rite],n=R.st.length,i=rp[rite]||0;$("rsub").textContent=R.s;
  if(i>=n){$("rit").innerHTML=`<div class="card done"><span class="big">${{chabbat:"שבת שלום",havdala:"שבוע טוב",seder:"חג שמח"}[rite]}</span><h2>${esc(R.t)} : terminé</h2><div class="qa" style="justify-content:center"><button class="btn ink" id="r0">Recommencer</button><button class="lk" id="rb">Revenir à la dernière étape</button></div></div>`;$("r0").onclick=()=>rgo(0);$("rb").onclick=()=>rgo(n-1);return}
  const s=R.st[i],art=s[5]=="plateau"?plateau(pl):ART[s[5]]();
  $("rit").innerHTML=`<div class="rit"><div><div id="ra">${art}</div><div id="rpl"></div></div><div><div class="step">Étape ${i+1} sur ${n}</div><div class="rt"><h2>${esc(s[0])}</h2>${he(s[1])}</div><div class="prog"><div style="width:${(i+1)/n*100}%"></div></div><p>${esc(s[2])}</p>${s[3].length?`<div class="card">${lines(s[3],s[4])}</div>`:""}<div class="rb"><button id="rb" ${i?"":"disabled"}>Précédent</button><button class="go" id="rn">${i==n-1?"Terminer":"Suivant : "+esc(R.st[i+1][0])}</button></div><div class="rj">${R.st.map((x,k)=>`<button data-i="${k}" class="${k==i?"on":k<i?"dn":""}">${esc(x[0])}</button>`).join("")}</div>${i?`<button class="lk" id="r0">↺ Recommencer</button>`:""}</div></div>`;
  $("rb").onclick=()=>rgo(i-1);$("rn").onclick=()=>rgo(i+1);if($("r0"))$("r0").onclick=()=>rgo(0);
  $("rit").querySelector(".rj").onclick=e=>{const b=e.target.closest("button");if(b)rgo(+b.dataset.i)};
  if(s[5]=="plateau"){const f=e=>{const g=e.target.closest("[data-p]");if(!g||e.type=="keydown"&&e.key!="Enter")return;pl=+g.dataset.p;$("ra").innerHTML=plateau(pl);sel()};$("ra").onclick=f;$("ra").onkeydown=f;
    const sel=()=>$("rpl").innerHTML=pl<0?`<p class="small muted" style="text-align:center">Touchez un symbole du plateau.</p>`:`<div class="card" style="margin-top:12px"><b>${esc(PLATEAU[pl][0])}</b> ${he(PLATEAU[pl][1])} <i class="muted">${phw(PLATEAU[pl][1])}</i><br>${esc(PLATEAU[pl][2])}</div>`;sel()}
}
function rgo(i){rp[rite]=Math.max(0,i);store.set("rp",rp);renderRites();const y=$("rit").getBoundingClientRect().top+scrollY-12;if(scrollY>y)scrollTo(0,y)}
$("rset").onclick=e=>{const b=e.target.closest("button");if(!b)return;rite=b.dataset.k;renderRites();snap()};
function hanView(){
  const t=hanouka(hdate(add(today(),1)));if(!hn){hn=t||1;hk=0}
  $("rsub").textContent=t?`Ce soir : ${t==1?"première bougie":t+"e bougie"}.`:"Choisissez un soir, puis touchez la hanoukkia pour allumer.";
  const max=hn+1,b=HAN.b.slice(0,hn==1?3:2);
  $("rit").innerHTML=`<div class="rit"><div id="ra">${hanoukkia(hn,hk)}</div><div><div class="rt"><h2>${hn==1?"Premier":hn+"e"} soir</h2>${he("חֲנֻכָּה")}</div><div class="rj">${[1,2,3,4,5,6,7,8].map(i=>`<button data-i="${i}" class="${i==hn?"on":""}">${i}</button>`).join("")}</div><p>On place les bougies de droite à gauche, et on allume d'abord la nouvelle, de gauche à droite, à l'aide du chamach. ${hk==max?"<b>'Hanoucca saméa'h !</b>":""}</p><div class="rb"><button id="r0" ${hk?"":"disabled"}>Éteindre</button><button class="go" id="rn" ${hk==max?"disabled":""}>${hk==0?"Allumer le chamach":hk<max?`Allumer la bougie ${hk} sur ${hn}`:"Tout est allumé"}</button></div><div class="sec">Avant d'allumer</div>${lines(b.map(x=>x[0]),b.map(x=>x[1]))}<div class="sec">Après l'allumage</div>${lines(HAN.s.map(x=>x[0]),HAN.s.map(x=>x[1]))}</div></div>`;
  const go=()=>{if(hk<max){hk++;hanView()}};$("rn").onclick=go;$("ra").onclick=go;$("ra").onkeydown=e=>{if(e.key=="Enter")go()};$("r0").onclick=()=>{hk=0;hanView()};
  $("rit").querySelector(".rj").onclick=e=>{const b=e.target.closest("button");if(b){hn=+b.dataset.i;hk=0;hanView()}};
}
let os=0;
function omView(){
  const h=hdate(add(today(),1)),t=omerDay(h);let y=h.y;const ni=hyear(y).m.find(m=>m.k=="ni").o;if(h.i>ni+15+50)y++;const Y=hyear(y),a0=Y.s+Y.m.find(m=>m.k=="ni").o+15;
  const C=new Set(om[y]||[]);if(!os)os=t||1;const w=Math.floor((os-1)/7),d=(os-1)%7,eve=dateOf(a0+os-2);
  $("rsub").textContent=t?`Ce soir : ${t}e jour. On compte à la nuit tombée.`:`Le compte de ${y} commence le soir du ${fdate(dateOf(a0-1))}, dans ${a0-1-absOf(today())} jours.`;
  $("rit").innerHTML=`<div class="rit"><div><div class="om">${[...Array(49)].map((_,i)=>`<button data-i="${i+1}" class="${C.has(i+1)?"dn":""} ${i+1==os?"on":""} ${i+1==t?"td":""}">${i+1}</button>`).join("")}</div><div class="prog"><div style="width:${C.size/49*100}%"></div></div><p class="small muted">${C.size} jour${C.size>1?"s":""} compté${C.size>1?"s":""} sur 49.</p></div><div><div class="rt"><h2>${os==1?"1er":os+"e"} jour</h2>${he(OMER.s[d][1]+" שֶׁבְּ"+OMER.s[w][1])}</div><p class="ph" style="margin:0">${phw(OMER.s[d][1]+" שֶׁבְּ"+OMER.s[w][1])}</p><p>${esc(OMER.s[d][0])} dans ${esc(OMER.s[w][0])} : ${OMER.s[d][2]} au sein de ${OMER.s[w][2]}. À compter le soir du ${fdate(eve)}.</p><div class="card">${lines([OMER.b,omerText(os)],[OMER.f,omerFr(os)])}</div><div class="rb"><button id="rx">Effacer tout</button><button class="go" id="rn">${C.has(os)?"Décocher ce jour":"J'ai compté ce jour"}</button></div></div></div>`;
  const sv=()=>{om[y]=[...C];store.set("omer",om);omView()};
  $("rn").onclick=()=>{C.has(os)?C.delete(os):C.add(os);sv()};
  let sure=0;$("rx").onclick=e=>{if(!sure){sure=1;e.target.textContent="Vraiment ?";return}C.clear();sv()};
  $("rit").querySelector(".om").onclick=e=>{const b=e.target.closest("button");if(b){os=+b.dataset.i;omView()}};
}

/* ---------- Tanakh : liste ---------- */
const bc={},book=a=>bc[a]||(bc[a]=fetch("tanakh/"+a+".json").then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{delete bc[a];throw e}));
let lu=store.get("lu",{}),marks=store.get("marks",{}),bf="tout",bq="";
const TOT=Object.values(CHN).reduce((a,b)=>a+b),PSEG=[];
function parSegs(p){if(!PSEG.length)CAL.E.forEach(e=>{if(e.p&&!Array.isArray(e.p)&&!PSEG[e.p]&&e.k.filter(x=>/^[1-7]$/.test(x[0])).length==7&&!e.r)PSEG[e.p]=e});return PSEG[p]||CAL.E.find(e=>e.p==p)}
function renderBooks(){
  const n=Object.values(lu).reduce((t,a)=>t+a.length,0);
  $("bstat").textContent=`Vingt-quatre livres selon la tradition, trente-neuf dans nos éditions. ${n?`Vous avez lu ${n} chapitre${n>1?"s":""} sur ${TOT}.`:`${TOT} chapitres, en hébreu et en français.`}`;
  $("bf").innerHTML=[["tout","Tout"],["t","Torah"],["n","Prophètes"],["k","Écrits"],["p","Parachiot"]].map(([k,t])=>`<button data-k="${k}" class="${k==bf?"on":""}">${t}</button>`).join("");
  const q=norm(bq.trim());let g="",H="";
  if(bf=="p"){H=PARA.map((p,i)=>[p,i]).filter(([p])=>!q||norm(p.join(" ")).includes(q)).map(([p,i])=>`<button class="bk" data-p="${i+1}"><span><b>${i+1}. ${esc(p[0])}</b><small>${esc(p[2])}</small></span>${he(i==53?"וְזֹאת הַבְּרָכָה":parSegs(i+1).h,"bh")}</button>`).join("")}
  else for(const b of BOOKS){if(bf!="tout"&&b.g!=bf||q&&!norm([b.n,b.tr,b.s,b.a].join(" ")).includes(q)&&!(bare(bq)&&b.h.includes(bare(bq).trim())))continue;
    if(b.g!=g){g=b.g;H+=`<div class="sec"><span>${SECT[g][0]}</span>${he(SECT[g][1])}</div>`}
    const r=(lu[b.a]||[]).length;H+=`<button class="bk" data-a="${b.a}"><span><b>${esc(b.n)}</b> <span class="muted">${esc(b.tr)}</span><small>${esc(b.s)}</small></span><span>${he(b.h,"bh")}<span class="small muted" style="display:block;text-align:right">${CHN[b.a]} ch.</span>${r?`<div class="mini"><div style="width:${r/CHN[b.a]*100}%"></div></div>`:""}</span></button>`}
  $("blist").innerHTML=H||`<p class="muted">Aucun livre ne porte ce nom. Touchez « Chercher dans tout le texte ».</p>`;
}
$("bf").onclick=e=>{const b=e.target.closest("button");if(b){bf=b.dataset.k;$("bres").innerHTML="";renderBooks()}};
$("bq").oninput=e=>{bq=e.target.value;renderBooks()};
$("bq").onkeydown=e=>{if(e.key=="Enter"){e.target.blur();search(bq)}};
$("bfull").onclick=()=>search(bq);
$("blist").onclick=e=>{const b=e.target.closest(".bk");if(!b)return;if(b.dataset.p){const p=+b.dataset.p;p==54?openSegs(PARA[53][0],[["Dernière paracha","Dt 33:1-34:12"]]):openPar(parSegs(p))}else openBook(b.dataset.a)};
function openBook(a){const b=BK[a],r=new Set(lu[a]||[]);
  sheet(`<h2 style="margin:4px 0">${esc(b.n)}</h2>${he(b.h,"bh")} <span class="muted">${esc(b.tr)}</span><p>${esc(b.s)}</p><div class="chg">${[...Array(CHN[a])].map((_,i)=>`<button data-c="${i+1}" class="${r.has(i+1)?"rd":""}">${i+1}</button>`).join("")}</div><p class="small muted">Les chapitres lus sont colorés. On marque un chapitre comme lu en bas de sa page.</p>`);
  $("dlgc").querySelector(".chg").onclick=e=>{const c=e.target.dataset?.c;if(c)openCh(a,+c)}}
async function all(cb){const o=[];for(let i=0;i<BOOKS.length;i+=6){await Promise.all(BOOKS.slice(i,i+6).map(b=>book(b.a)));cb&&cb(Math.min(39,i+6))}return BOOKS.map(b=>[b.a,null])}
const heb=s=>/[\u05d0-\u05ea]/.test(s);
async function scan(q,word,cb){await all(cb);const H=heb(q),n=H?bare(q).trim():norm(q.trim()),re=H&&word?new RegExp("(^|\\s)"+n+"(\\s|$)"):null,out=[];let tot=0;
  for(const b of BOOKS){const t=await book(b.a);(H?t.h:t.f).forEach((c,i)=>c.forEach((v,j)=>{const x=H?bare(v):norm(v);if(re?re.test(x):x.includes(n)){tot++;if(out.length<150)out.push([b.a,i+1,j+1])}}))}return{out,tot}}
const markFr=(t,q)=>{const n=norm(t),k=norm(q.trim()),i=n.length==t.length?n.indexOf(k):-1;return i<0?esc(t):esc(t.slice(0,i))+"<mark>"+esc(t.slice(i,i+k.length))+"</mark>"+esc(t.slice(i+k.length))};
async function hits(R,q){const H=heb(q);let s="";for(const[a,c,v]of R){const t=await book(a);s+=`<button class="hit" data-r="${a} ${c} ${v}"><b>${esc(BK[a].n)} ${c}, ${v}</b>${H?he(t.h[c-1][v-1].split(" ").map(w=>bare(w).split(" ").includes(bare(q).trim())?`<mark>${esc(w)}</mark>`:esc(w)).join(" "))+`<span class="ph">${esc(phon(t.h[c-1][v-1]))}</span>`:""}${H?esc(t.f[c-1][v-1]):markFr(t.f[c-1][v-1],q)}</button>`}return s}
async function search(q){
  if(norm(q.trim()).length<2){toast("Écrivez au moins deux lettres");return}
  const el=$("bres");el.innerHTML=`<p class="muted" id="bw">Recherche…</p>`;
  try{const R=await scan(q,false,n=>{if($("bw"))$("bw").textContent=`Lecture des livres : ${n} sur 39`});
    el.innerHTML=`<h2>${R.tot} verset${R.tot>1?"s":""} pour « ${esc(q.trim())} »</h2>${R.tot>150?`<p class="muted">Voici les 150 premiers.</p>`:""}${await hits(R.out,q)}<div style="height:30px"></div>`}catch(e){el.innerHTML=OFFL}}
$("bres").onclick=e=>{const b=e.target.closest("[data-r]");if(b){const[a,c,v]=b.dataset.r.split(" ");openCh(a,+c,+v)}};
$("bmine").onclick=async()=>{const K=Object.keys(marks).sort((x,y)=>marks[y].t-marks[x].t);const P=Object.values(LM).sort((x,y)=>y.t-x.t);if(!K.length&&!P.length){sheet(`<h2>Mes passages</h2><p>Rien encore. Touchez un verset ou une phrase de prière pour la surligner, la garder ou y écrire une note.</p>`);return}
  let s="";try{for(const k of K){const[a,c,v]=k.split(" "),t=await book(a),m=marks[k];s+=`<button class="hit" data-r="${k}"><b>${m.f?"★ ":""}${esc(BK[a].n)} ${c}, ${v}</b><span class="${m.h?"h-"+m.h:""}">${esc(t.f[c-1][v-1])}</span>${m.n?`<br><i>${esc(m.n)}</i>`:""}</button>`}}catch(e){s=OFFL}
  if(P.length)s+=`<div class="sec">Prières et paroles</div>`+P.map(m=>`<div class="hit"><b>${m.f?"★ ":""}${he(esc(m.he))}</b><span class="${m.h?"h-"+m.h:""}">${esc(m.fr)}</span>${m.n?`<br><i>${esc(m.n)}</i>`:""}</div>`).join("");sheet(`<h2>Mes passages</h2>`+s);$("dlgc").onclick=e=>{const b=e.target.closest("[data-r]");if(b){const[a,c,v]=b.dataset.r.split(" ");$("dlgc").onclick=null;openCh(a,+c,+v)}}};

/* ---------- lecteur ---------- */
let cur=null,fs=store.get("fs",18);
const setFs=n=>{fs=Math.max(14,Math.min(30,n));store.set("fs",fs);document.documentElement.style.setProperty("--fs",fs+"px")};setFs(fs);
$("rdm").onclick=()=>setFs(fs-1);$("rdp").onclick=()=>setFs(fs+1);$("rdx").onclick=()=>history.back();
$("rdl").onclick=e=>{const k=e.target.dataset?.l;if(!k)return;flip(rl,k);store.set("rl",rl);draw(true)};
function showR(v){cur=v;const op=!$("reader").hidden,clo=()=>{$("reader").hidden=true;cur=null;renderBooks()};
  if($("dlg").open){if(op)history.back();else{dl=false;$("dlg").close();layers[layers.length-1]=clo;$("reader").hidden=false}}
  else if(!op){$("reader").hidden=false;push(clo)}
  draw()}
const refFr=r=>r.split("; ").map(s=>{const[a,x]=s.split(" "),[b,e]=x.split("-");const[c1,v1]=b.split(":"),[c2,v2]=e.split(":");return`${BK[a].n} ${c1}, ${v1}${b==e?"":c1==c2?"-"+v2:` à ${c2}, ${v2}`}`}).join(" ; ");
const openCh=(a,c,v)=>showR({a,c,v});
const openSegs=(t,S)=>showR({t,S});
const openPar=r=>showR({t:pname(r),S:r.k.map(([k,x])=>[k=="M"?"Maftir":k=="1"?"1re montée":k+"e montée",x]),r});
const openRead=(t,r)=>showR({t,S:[...r.k.map(([k,x])=>[k=="M"?"Maftir":k=="1"?"1re montée":k+"e montée",x]),...(r.a?[["Haftara",r.a]]:[]),...(r.s?[["Haftara séfarade",r.s]]:[])]});
/* noms et mots du dictionnaire dans la traduction */
const GF=new Map();DICO.forEach((g,i)=>g.f.forEach(f=>GF.set(f,i)));const GR=new RegExp("(?<![\\p{L}])("+[...GF.keys()].sort((a,b)=>b.length-a.length).join("|")+")(?![\\p{L}])","gu");
const gl=(t,seen)=>esc(t).replace(GR,m=>{const i=GF.get(m);if(seen.has(i))return m;seen.add(i);return m});
function verse(a,c,v,t,seen,hl){const k=`${a} ${c} ${v}`,m=marks[k]||{},H=t.h[c-1][v-1],F=t.f[c-1][v-1];
  return`<div class="vs ${m.h?"h-"+m.h:""} ${hl?"hl":""}" data-r="${k}">${he(`<span class="vn">${hnum(v,false)}</span>${hw(H)}`,"he")}${rl.ph?`<span class="ph">${phw(H)}</span>`:""}<span class="fr"><span class="vn">${v}</span>${F?gl(F,seen):`<i class="muted">Ce verset, absent de certains manuscrits, n'est pas traduit dans la Bible du Rabbinat.</i>`}${m.f?`<span class="mk">★</span>`:""}${m.n?`<span class="mk">✎ ${esc(m.n)}</span>`:""}</span></div>`}
async function draw(keep){
  const C=cur,box=$("rdc"),y=$("rdb").scrollTop;$("rdl").innerHTML=lchips(rl);lcls(box,rl);
  if(!keep)box.innerHTML=`<p class="muted">Chargement…</p>`;
  $("rdt").textContent=C.t||`${BK[C.a].n} ${C.c}`;$("rds").textContent=C.t?"":BK[C.a].tr+" "+hnum(C.c);$("rdj").hidden=!C.S||C.S.length<2;
  const seen=new Set();let s="";
  try{
    if(C.S){$("rdj").innerHTML=C.S.map((x,i)=>`<button data-i="${i}">${esc(x[0])}</button>`).join("");
      for(let i=0;i<C.S.length;i++){const[l,ref]=C.S[i];s+=`<div class="sec" id="sg${i}"><span>${esc(l)}</span></div><div class="small muted">${esc(refFr(ref))}</div>`;
        for(const p of ref.split("; ")){const[a,x]=p.split(" "),[b,e]=x.split("-").map(z=>z.split(":").map(Number)),t=await book(a);for(let c=b[0];c<=e[0];c++)for(let v=c==b[0]?b[1]:1;v<=(c==e[0]?e[1]:t.h[c-1].length);v++)s+=verse(a,c,v,t,seen)}}
      if(C.r)s+=`<div class="rfoot">${C.r.a?`<button data-h="a">Haftara${C.r.s?" achkénaze":""}</button>`:""}${C.r.s?`<button data-h="s">Haftara séfarade</button>`:""}</div>`}
    else{const t=await book(C.a),n=t.h.length,r=(lu[C.a]||[]).includes(C.c);s=t.h[C.c-1].map((_,i)=>verse(C.a,C.c,i+1,t,seen,C.v==i+1)).join("");
      s+=`<div class="rfoot"><button data-n="-1" ${C.c<2?"disabled":""}>‹ Précédent</button><button data-lu="1">${r?"✓ Lu":"Marquer comme lu"}</button><button class="go" data-n="1" ${C.c>=n?"disabled":""}>Suivant ›</button></div>`}
  }catch(e){s=OFFL}
  if(cur!=C)return;box.innerHTML=`<p class="tip">Touchez un mot pour le rechercher. Touchez le numéro du verset pour le surligner ou le noter.</p>`+s;$("rdb").scrollTop=keep?y:0;if(!keep&&C.v)box.querySelector(".hl")?.scrollIntoView({block:"center"});
}
$("rdj").onclick=e=>{const i=e.target.dataset?.i;if(i)$("sg"+i).scrollIntoView()};
$("rdc").onclick=e=>{const t=e.target;
  if(t.dataset.h)return openSegs("Haftara "+cur.t,[[t.dataset.h=="s"?"Rite séfarade":"Haftara",cur.r[t.dataset.h]]]);
  if(t.dataset.n){cur={a:cur.a,c:cur.c+ +t.dataset.n};return draw()}
  if(t.dataset.lu){const S=new Set(lu[cur.a]||[]);S.has(cur.c)?S.delete(cur.c):S.add(cur.c);lu[cur.a]=[...S];store.set("lu",lu);t.textContent=S.has(cur.c)?"✓ Lu":"Marquer comme lu";return}};
async function openV(k){const[a,c,v]=k.split(" "),t=await book(a),H=t.h[c-1][v-1],F=t.f[c-1][v-1],ref=`${BK[a].n} ${c}, ${v}`;
  document.querySelector(`#rdc .vs[data-r="${k}"]`)?.classList.add("sel");
  fiche({t:ref,H,F,get:()=>marks[k]||{},set:n=>{if(n)marks[k]=n;else delete marks[k];store.set("marks",marks);draw(true)},go:cur?.S?()=>openCh(a,+c,+v):0})}

/* ---------- la fiche d'une phrase : surligner, garder, copier, partager, noter ---------- */
const COUL=[["j","Jaune"],["v","Vert"],["b","Bleu"],["r","Rose"]];
const share=t=>navigator.share?navigator.share({text:t}).catch(()=>{}):copy(t);
function fiche(o){const m=o.get(),sv=p=>{const n=Object.assign({},o.get(),p);if(!n.h&&!n.f&&!n.n)o.set(null);else{n.t=Date.now();o.set(n)}};
  sheet(`<h2>${esc(o.t)}</h2><div class="phr">${lines([o.H],[o.F])}</div><div class="sw" role="group" aria-label="Surligner">${COUL.map(([x,n])=>`<button class="h-${x} ${m.h==x?"on":""}" data-h="${x}" aria-label="Surligner en ${n.toLowerCase()}"></button>`).join("")}<button class="x0" data-h="">Effacer</button></div><div class="qa"><button class="lk" id="vf">${m.f?"★ Gardé":"☆ Garder"}</button><button class="lk" id="vc">Copier</button><button class="lk" id="vs">Partager</button>${o.go?`<button class="lk" id="vx">Voir le chapitre</button>`:""}</div><p style="margin-bottom:6px"><label for="vn">Ma note</label></p><textarea id="vn" placeholder="Une pensée, une question, une résolution…">${esc(m.n||"")}</textarea>`);
  const D=$("dlgc"),P=D.querySelector(".phr .pl");P.className="pl"+(m.h?" h-"+m.h:"");D.querySelectorAll(".phr .lm").forEach(x=>x.remove());
  D.querySelector(".sw").onclick=e=>{const x=e.target.dataset?.h;if(x==null)return;sv({h:x});P.className="pl"+(x?" h-"+x:"");D.querySelectorAll(".sw button").forEach(b=>b.classList.toggle("on",!!x&&b.dataset.h==x))};
  $("vf").onclick=()=>{const f=!o.get().f;sv({f});$("vf").textContent=f?"★ Gardé":"☆ Garder";toast(f?"Ajouté à vos passages":"Retiré de vos passages")};
  const T=`${o.H}\n${phon(o.H)}\n« ${o.F} »${o.t=="Cette phrase"?"":"\n"+o.t}`;$("vc").onclick=()=>copy(T);$("vs").onclick=()=>share(T);if(o.go)$("vx").onclick=o.go;
  $("vn").oninput=e=>sv({n:e.target.value.trim()})}
const texte=L=>{const f=L.querySelector(".fr,.qfr")?.cloneNode(true);f?.querySelectorAll(".mk,.vn,.lm").forEach(x=>x.remove());return f?f.textContent.trim().replace(/^«\s*|\s*»$/g,""):""};
function openL(h,F){const k=lkey(h);document.querySelectorAll("[data-line]").forEach(x=>{if(!x.closest("#dlg")&&x.dataset.line==h)x.classList.add("sel")});
  fiche({t:"Cette phrase",H:h,F,get:()=>LM[k]||{},set:n=>{if(n)LM[k]={...n,he:h,fr:F};else delete LM[k];store.set("lm",LM);
    document.querySelectorAll(".pl[data-line]").forEach(x=>{if(x.closest("#dlg")||lkey(x.dataset.line)!=k)return;COUL.forEach(([c])=>x.classList.toggle("h-"+c,LM[k]?.h==c));const s=x.querySelector(".lm");if(s)s.innerHTML=lmk(LM[k])})}})}

/* ---------- rechercher un mot, partout ----------
   Toucher un mot, n'importe où dans l'application, ouvre sa recherche. Sur un bouton, qui a déjà son action, l'appui long fait de même.
   Le mot est retrouvé sous le doigt sans toucher à la page. */
const FWR=/aujourd[’']hui|(?<!\p{L})['’]h\p{L}+|(?!(?:qu|lorsqu|jusqu|puisqu|quoiqu)['’])\p{L}{2,}['’]h\p{L}*(?:-\p{L}+)*|\p{L}+(?:-\p{L}+)*/giu;
const CTRL="button,a,input,textarea,select,summary,label,[role=button]",HORS="nav,svg,input,textarea,select,a,.x";
function motA(x,y,t){if(!t?.closest||t.closest(HORS))return null;const w=t.closest(".w");if(w)return{w,t};
  for(const n of t.childNodes){if(n.nodeType!=3||!/\p{L}/u.test(n.data))continue;const heb=/[\u05d0-\u05ea]/.test(n.data);
    for(const m of n.data.matchAll(heb?WR:FWR)){if(m[0].length<2)continue;const g=document.createRange();g.setStart(n,m.index);g.setEnd(n,m.index+m[0].length);
      for(const q of g.getClientRects())if(x>=q.left-3&&x<=q.right+3&&y>=q.top-4&&y<=q.bottom+4)return{g,heb,t,m:m[0]}}}
  return null}
const allume=o=>{if(o.w)o.w.classList.add("press");else if(window.Highlight)CSS.highlights.set("mot",new Highlight(o.g))};
const eteint=()=>{document.querySelectorAll(".press").forEach(x=>x.classList.remove("press"));window.CSS?.highlights?.delete("mot")};
/* garde la fiche ouverte pour pouvoir y revenir */
function garder(){const D=$("dlgc"),N=[...D.childNodes],oc=D.onclick,y=$("dlg").scrollTop;return()=>{eteint();D.replaceChildren(...N);D.onclick=oc;$("dlg").scrollTop=y}}
function mot(o){const L=o.t.closest("[data-line],.vs"),dans=o.t.closest("#dlg"),ret=dans?garder():null;
  const ph=!L||dans?null:L.dataset.r?()=>openV(L.dataset.r):()=>openL(L.dataset.line,texte(L));
  if(dans)$("dlgc").onclick=null;if(o.w)return tapW(o.w,ret,ph);allume(o);o.heb?openW([o.m],0,"",ret,ph):openF(o.m,ret,ph)}
let sup=false,lp=null;
const stopLP=()=>{if(lp){clearTimeout(lp.t);lp=null;if(!$("dlg").open)eteint()}};
document.addEventListener("pointerdown",e=>{sup=false;stopLP();if(e.button||!e.isPrimary)return;const o=motA(e.clientX,e.clientY,e.target);if(!o)return;
  const y=e.target.closest("#dlg");lp={x:e.clientX,y:e.clientY,t:setTimeout(()=>{lp=null;sup=true;navigator.vibrate?.(18);mot(o)},420)};if(!y&&!e.target.closest(CTRL))allume(o)});
document.addEventListener("pointermove",e=>{if(lp&&Math.hypot(e.clientX-lp.x,e.clientY-lp.y)>10)stopLP()});
for(const k of["pointerup","pointercancel"])document.addEventListener(k,stopLP);
addEventListener("scroll",stopLP,true);
document.addEventListener("click",e=>{if(sup){sup=false;e.preventDefault();e.stopPropagation()}},true);
document.addEventListener("contextmenu",e=>{if(e.pointerType!="mouse"&&!e.target.closest?.("a,input,textarea"))e.preventDefault()});
$("dlg").addEventListener("close",()=>{document.querySelectorAll(".sel,.w.on").forEach(x=>x.classList.remove("sel","on"));eteint()});
document.addEventListener("click",e=>{const t=e.target;if(!t.closest||t.closest(CTRL)||String(getSelection()))return;
  const o=motA(e.clientX,e.clientY,t);if(o)return mot(o);if(t.closest("#dlg"))return;
  const L=t.closest(".vs,.pl[data-line]");if(L)L.dataset.r?openV(L.dataset.r):openL(L.dataset.line,texte(L))});
/* la loupe : écrire un mot */
function loupe(){sheet(`<h2>Rechercher un mot</h2><form id="lf"><input class="search" id="lq" type="search" enterkeyhint="search" autocomplete="off" placeholder="En français ou en hébreu" aria-label="Mot à rechercher"><button class="btn ink" style="margin-top:12px">Rechercher</button></form><p class="tip" style="margin-top:14px">Vous pouvez aussi toucher un mot, partout où vous lisez.</p>`);
  $("lq").focus();$("lf").onsubmit=e=>{e.preventDefault();const q=$("lq").value.trim();if(q.length<2)return toast("Écrivez au moins deux lettres");$("lq").blur();const ret=garder();/[\u05d0-\u05ea]/.test(q)?openW(q.match(WR),0,"",ret):openF(q,ret)}}
document.querySelectorAll(".top h1").forEach(h=>h.insertAdjacentHTML("afterend",'<button class="lp" aria-label="Rechercher un mot"></button>'));
$("rdm").insertAdjacentHTML("beforebegin",'<button class="lp" aria-label="Rechercher un mot"></button>');
document.querySelector(".hero").insertAdjacentHTML("beforeend",'<button class="lp" aria-label="Rechercher un mot"></button>');
document.querySelectorAll(".lp").forEach(b=>{b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/></svg>';b.onclick=loupe});
if(!store.get("tip",0)){document.body.insertAdjacentHTML("beforeend",'<div class="bulle" id="bulle"><span>Touchez un mot, n\'importe où, pour le rechercher.</span><button>Compris</button></div>');$("bulle").querySelector("button").onclick=()=>{store.set("tip",1);$("bulle").remove()}}
async function wiki(w){const r=await wm("https://fr.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(w.replace(/ /g,"_")));if(!r.ok)return null;const j=await r.json();return j.extract&&j.type!="disambiguation"?{t:j.title,x:j.extract}:null}
/* un mot français : dictionnaire de l'application, puis Wiktionnaire */
const dict=store.get("dict",{});
/* le Wiktionnaire limite le débit : on réessaie un peu plus tard */
async function wm(u){for(let i=0;;i++){try{const r=await fetch(u);if(r.status!=429||i>2)return r}catch(e){if(i>2)throw e}await new Promise(z=>setTimeout(z,1000*(i+1)))}}
async function wikt(w){const r=await wm("https://fr.wiktionary.org/w/api.php?action=parse&prop=text&format=json&formatversion=2&redirects=1&disableeditsection=1&disabletoc=1&origin=*&page="+encodeURIComponent(w));
  if(!r.ok)throw Error(r.status);const j=await r.json();if(j.error||!j.parse)return null;
  const h=new DOMParser().parseFromString(j.parse.text,"text/html").getElementById("Français");if(!h)return null;const S=[];let c=null;
  for(let n=(h.closest(".mw-heading")||h.closest("h2")||h).nextElementSibling;n;n=n.nextElementSibling){if(n.matches(".mw-heading2,h2"))break;
    const td=n.querySelector(".titredef");if(td){c={t:td.textContent.trim(),d:[]};S.push(c);continue}if(n.matches(".mw-heading"))c=null;
    if(n.tagName=="OL"&&c&&!c.d.length)[...n.children].forEach((li,i)=>{const k=li.cloneNode(true);k.querySelectorAll("ul,ol,dl,.sources,sup.reference,style").forEach(x=>x.remove());const t=k.textContent.replace(/\s+/g," ").trim();if(t&&c.d.length<4)c.d.push(t);
      if(!i&&/^Forme/.test(c.t)){const A=[...li.querySelectorAll("a[title]")].filter(a=>!/:/.test(a.title));if(A.length)c.lem=A[A.length-1].title}})}
  const o=S.filter(x=>x.d.length).slice(0,4);return o.length?{w:j.parse.title,s:o}:null}
async function lookup(w){if(dict[w])return dict[w];const low=w.toLowerCase();let d=await wikt(low);if(!d&&low!=w)d=await wikt(w);if(!d&&/['’]/.test(w))d=await wikt(low.replace(/['’]/g,""));
  if(d&&d.s.every(x=>/^Forme/.test(x.t))){const l=d.s.find(x=>x.lem)?.lem;if(l&&l!=d.w)d.l=await wikt(l)}
  if(d){const K=Object.keys(dict);if(K.length>300)delete dict[K[0]];dict[w]=d;store.set("dict",dict)}return d}
const defs=d=>d.s.map(x=>`<div class="sec" style="margin-top:16px">${esc(x.t)}</div><ol class="defs">${x.d.map(t=>`<li>${esc(t)}</li>`).join("")}</ol>`).join("");
const retb=r=>r?`<button class="lk ret">‹ Retour</button>`:"";
const phb=p=>p?`<button class="lk" id="wph">Surligner ou noter la phrase</button>`:"";
const pose=(ret,ph)=>{if(ret)$("dlgc").querySelector(".ret").onclick=ret;if(ph)$("wph").onclick=ph};
const TI=new Map(DICO.map((g,i)=>[g.t.toLowerCase(),i]));
async function occur(q,heb,el){el.innerHTML=`<p class="muted" id="ww">Recherche…</p>`;
  try{const R=await scan(q,heb,n=>{if($("ww"))$("ww").textContent=`Lecture des livres : ${n} sur 39`});
    el.innerHTML=`<p>${R.tot?`« ${esc(q)} » apparaît dans <b>${R.tot}</b> verset${R.tot>1?"s":""} du Tanakh.${R.tot>40?" Voici les 40 premiers.":""}`:`« ${esc(q)} » n'apparaît pas tel quel dans le Tanakh.`}</p>`+await hits(R.out.slice(0,40),q);
    el.onclick=e=>{const b=e.target.closest("[data-r]");if(b){const[a,c,v]=b.dataset.r.split(" ");openCh(a,+c,+v)}}}catch(e){el.innerHTML=OFFL}}
async function openF(w,ret,ph){const gi=GF.get(w)??GF.get(w[0].toUpperCase()+w.slice(1))??TI.get(w.toLowerCase()),g=DICO[gi];
  sheet(`${retb(ret)}<h2 style="margin:10px 44px 10px 0">${esc(w)}</h2>${g?`<div class="card"><b>${esc(g.t)}</b> <span lang="he">${hw(g.h)}</span> <i class="muted">${phw(g.h)}</i><p style="margin:6px 0 0">${esc(g.d)}</p></div>`:""}<div id="fd"></div><div class="qa"><button class="lk" id="fo">Où ce mot revient-il ?</button>${phb(ph)}</div><div id="wr"></div>`);
  pose(ret,ph);$("fo").onclick=()=>occur(w,false,$("wr"));const box=$("fd");
  if(g&&w[0]!=w[0].toLowerCase())return;box.innerHTML=`<p class="muted">Recherche de la définition…</p>`;
  let h;try{const d=await lookup(w),k=d?null:await wiki(w),src=(u,t,n)=>`<p class="small muted">Source : <a href="https://fr.${u}.org/wiki/${encodeURIComponent(t)}" target="_blank" rel="noopener">${n}</a> (CC BY-SA).</p>`;
    h=d?defs(d)+(d.l?`<h3 style="margin-top:22px">${esc(d.l.w)}</h3>`+defs(d.l):"")+src("wiktionary",d.w,"Wiktionnaire"):k?`<p>${esc(k.x)}</p>`+src("wikipedia",k.t,"Wikipédia"):`<p class="muted">Pas de définition trouvée pour ce mot.</p>`}
  catch(e){h=`<p class="muted">La définition n'a pas pu être chargée. Elle demande une connexion internet, et le Wiktionnaire est parfois très sollicité.</p><button class="lk" id="fr2">Réessayer</button>`}
  box.innerHTML=h;const R=box.querySelector("#fr2");if(R)R.onclick=()=>openF(w,ret,ph)}
/* un mot touché : on retrouve sa phrase, sa place, et l'hébreu correspondant */
function tapW(w,ret,ph){const st=w.closest(".strip");if(st)return openW(ctx.W,[...st.querySelectorAll(".w")].indexOf(w),ctx.fr,ctx.ret,ctx.ph);
  const L=w.closest("[data-line],.vs"),row=w.closest(".ph,.he,.qhe");if(!L||!row){const F=[...w.parentElement.querySelectorAll(":scope>.w")];return openW(F.map(x=>x.dataset.mh||x.textContent),F.indexOf(w),"",ret,ph)}
  const i=[...row.querySelectorAll(".w")].indexOf(w),H=[...L.querySelectorAll(".he .w,.qhe .w")].map(x=>x.textContent);
  L.querySelectorAll(".he,.ph,.qhe").forEach(r=>r.querySelectorAll(".w")[i]?.classList.add("on"));openW(H,i,texte(L),ret,ph)}
let ctx={};
const lets=s=>[...bare(s).replace(/\s/g,"")];
const FIN={ך:"כ",ם:"מ",ן:"נ",ף:"פ",ץ:"צ"};
function openW(W,wi,cfr,ret,ph){ctx={W,fr:cfr,ret,ph};const w0=W[wi],SN=sens(bare(w0).trim()),nav=W.length>1;const w=w0.replace(/[^\u05b0-\u05ea]/g,"").replace(/^\u05be+|\u05be+$/g,"").replace(/[\u05c3\u05c0]/g,""),nom=/^[ובכלמשה]*(יהוה|ייי|יי)$/.test(bare(w));
  sheet(`${retb(ret)}<span class="big" lang="he">${esc(w)}</span><p style="text-align:center;font-size:22px;margin:0"><i>${/[\u05b0-\u05bb\u05c7]/.test(w)?esc(phon(w)):""}</i></p><p class="sens">${SN?`${SN[1]?`${PREF[SN[1]]} + `:""}${esc(SN[0])}${/ ; /.test(SN[0])?`<small>Plusieurs sens possibles : la phrase tranche.</small>`:SN[1]?`<small>Le début ${SN[1]} est un petit mot collé devant.</small>`:""}`:`<small>Ce mot n'est pas encore dans le lexique${nav?" : aidez-vous de la phrase":""}.</small>`}</p>${nav?`<div class="strip" lang="he">${W.map((x,i)=>`<span class="w ${i==wi?"on":""}">${esc(x)}</span>`).join(" ")}</div>${cfr?`<p style="margin:0 0 10px">${esc(cfr)}</p>`:""}<div class="wnav"><button class="lk" id="wp" ${wi?"":"disabled"}>‹ Mot précédent</button><button class="lk" id="wn" ${wi<W.length-1?"":"disabled"}>Mot suivant ›</button></div>`:""}${nom?`<p class="note" style="margin:12px auto">Le Nom de quatre lettres ne se prononce pas : on lit « Adonaï » dans la prière, « Hachem » dans la conversation.</p>`:""}<div class="lets">${lets(w).map(c=>{const A=ALEF.find(x=>x[0]==(FIN[c]||c));return`<div><b>${c}</b>${esc(A[1])}<br>${LET[c]}</div>`}).join("")}</div><p style="text-align:center">Valeur numérique : <b>${gem(w)}</b></p><div class="qa" style="justify-content:center"><button class="lk" id="wo">Où ce mot revient-il ?</button><button class="lk" id="wc">Copier</button>${phb(ph)}</div><div id="wr"></div>`);
  pose(ret,ph);$("wc").onclick=()=>copy(w);if(nav){$("wp").onclick=()=>openW(W,wi-1,cfr,ret,ph);$("wn").onclick=()=>openW(W,wi+1,cfr,ret,ph);const st=$("dlgc").querySelector(".strip"),on=st.querySelector(".on");st.scrollTop=on.offsetTop-st.offsetTop-40}
  $("wo").onclick=()=>occur(bare(w).trim(),true,$("wr"))}
function openGl(i){const g=DICO[i];sheet(`<div class="muted">${DG[g.g]}</div><h2 style="margin:4px 0">${esc(g.t)}</h2><span class="big" lang="he">${hw(g.h)}</span><p class="ph" style="text-align:center;margin:0">${phw(g.h)}</p><p style="font-size:18px">${esc(g.d)}</p>${g.f.length?`<button class="lk" id="gs">Chercher dans le Tanakh</button>`:""}`);
  if($("gs"))$("gs").onclick=async()=>{history.go(-layers.length);setTimeout(()=>{location.hash="tanakh";bq=g.f[0];$("bq").value=bq;renderBooks();search(bq)},120)}}

/* ---------- savoir ---------- */
let sv="abc",le=1,gw="חי",hf="tout",gq="",gg="tout",qz=null;
$("sset").onclick=e=>{const b=e.target.closest("button");if(b){sv=b.dataset.k;renderSav();snap()}};
function renderSav(){
  $("sset").innerHTML=[["abc","Alef-bet"],["hist","Histoire"],["dico","Dictionnaire"],["quiz","Quiz"]].map(([k,t])=>`<button data-k="${k}" class="${k==sv?"on":""}">${t}</button>`).join("");
  ({abc:abcV,hist:histV,dico:dicoV,quiz:quizV})[sv]();
}
function abcV(){
  const A=ALEF[le];
  $("sav").innerHTML=`<h2>Vingt-deux lettres</h2><div class="abc">${ALEF.map((a,i)=>`<button data-i="${i}" class="${i==le?"on":""}"><b lang="he">${a[0]}</b>${esc(a[1])}</button>`).join("")}</div>
  <div class="ldet card"><span class="big" lang="he">${A[0]}</span><div><h3>${esc(A[1])} <span class="muted">vaut ${A[2]}</span></h3><p style="margin:6px 0"><b>Se lit :</b> ${esc(A[3])}.${A[7]?` À la fin d'un mot, elle s'écrit ${he(A[7])}.`:""}<br>${esc(A[4])}</p><p style="margin:0">${he(`<span class="w" style="font-size:30px">${A[5]}</span>`)} <i>${esc(phon(A[5]))}</i>, « ${esc(A[6])} »</p></div></div>
  <h2 style="margin-top:34px">Les voyelles</h2><p class="muted" style="margin-top:-6px">De petits signes sous, dans ou au-dessus des lettres. Ici avec un mem.</p><div class="voy">${VOY.map(v=>`<div><b lang="he">מ${v[0]}</b><span>${esc(v[1])}<br><span class="muted">${esc(v[2])}</span></span></div>`).join("")}</div>
  <h2 style="margin-top:34px">Guematria</h2><p class="muted" style="margin-top:-6px">Chaque lettre est un nombre. Composez un mot et voyez sa valeur.</p><div class="card"><div class="gem"><span lang="he" id="gw">${gw||"&nbsp;"}</span></div><p style="text-align:center;margin:4px 0"><b id="gv" style="font-size:22px">${gem(gw)}</b></p><div class="kb">${Object.keys(LET).map(c=>`<button data-c="${c}" lang="he">${c}</button>`).join("")}</div><div class="qa"><button class="lk" data-w="-">Effacer une lettre</button><button class="lk" data-w="">Vider</button>${[["חי","vivant"],["אהבה","amour"],["אחד","un"],["שלום","paix"]].map(x=>`<button class="lk" data-w="${x[0]}">${he(x[0])} ${x[1]}</button>`).join("")}</div><p class="small muted" style="margin-bottom:0">« Amour » et « un » valent tous deux 13. Ensemble, ils font 26, la valeur du Nom.</p></div>`;
  const s=$("sav");s.querySelector(".abc").onclick=e=>{const b=e.target.closest("button");if(b){le=+b.dataset.i;abcV();const r=$("sav").querySelector(".ldet").getBoundingClientRect();if(r.bottom>innerHeight-70)scrollBy({top:r.bottom-innerHeight+90,behavior:"smooth"})}};
  const up=()=>{$("gw").textContent=gw||"\u00a0";$("gv").textContent=gem(gw)};
  s.querySelector(".kb").onclick=e=>{const c=e.target.dataset?.c;if(c&&gw.length<14){gw+=c;up()}};
  s.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{const w=b.dataset.w;gw=w=="-"?gw.slice(0,-1):w;up()});
}
function histV(){
  $("sav").innerHTML=`<div class="chips">${[["tout","Tout"],["s","Récit biblique"],["h","Histoire documentée"]].map(([k,t])=>`<button data-k="${k}" class="${k==hf?"on":""}">${t}</button>`).join("")}</div><ul class="tl">${TL.map(([t,c,it])=>{const x=it.filter(i=>hf=="tout"||i[1]==hf);return x.length?`<li class="era" style="--c:${c}">${esc(t)}</li>`+x.map(i=>`<li class="it"><span class="yr">${esc(i[0])}</span><span><b>${esc(i[2])}</b><p>${esc(i[3])}</p>${i[4]?`<button class="xr" data-r="${i[4]}">Lire ${esc(BK[i[4].split(" ")[0]].n)} ${i[4].split(" ")[1]}</button>`:""}</span></li>`).join(""):""}).join("")}</ul><p class="small muted">« av. è. c. » : avant l'ère commune. Les dates anciennes sont approximatives.</p>`;
  $("sav").querySelector(".chips").onclick=e=>{const b=e.target.closest("button");if(b){hf=b.dataset.k;histV()}};
  $("sav").querySelector(".tl").onclick=e=>{const r=e.target.dataset?.r;if(r){const[a,c]=r.split(" ");openCh(a,+c)}};
}
function dicoV(){
  $("sav").innerHTML=`<input class="search" id="gq" type="search" placeholder="Chercher (ex. chofar, Jérusalem, Talmud)" aria-label="Chercher dans le dictionnaire" value="${esc(gq)}"><div class="chips" id="gf"></div><div class="glist" id="gl"></div>`;
  const L=()=>{$("gf").innerHTML=[["tout","Tout"],...Object.entries(DG)].map(([k,t])=>`<button data-k="${k}" class="${k==gg?"on":""}">${t}</button>`).join("");const q=norm(gq.trim());$("gl").innerHTML=DICO.map((g,i)=>[g,i]).filter(([g])=>(gg=="tout"||g.g==gg)&&(!q||norm(g.t+" "+g.d).includes(q))).sort((a,b)=>a[0].t.localeCompare(b[0].t,"fr")).map(([g,i])=>`<button data-i="${i}"><span>${esc(g.t)}</span>${he(g.h)}</button>`).join("")||`<p class="muted">Aucune fiche.</p>`};L();
  $("gq").oninput=e=>{gq=e.target.value;L()};$("gf").onclick=e=>{const b=e.target.closest("button");if(b){gg=b.dataset.k;L()}};$("gl").onclick=e=>{const b=e.target.closest("button");if(b)openGl(+b.dataset.i)};
}
function newQ(){const o=[...QZ.keys()];for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}qz={o:o.slice(0,10),i:0,s:0,a:null}}
function quizV(){
  if(!qz)newQ();const el=$("sav");
  if(qz.i>=qz.o.length){el.innerHTML=`<div class="card done"><span class="big">${qz.s} / ${qz.o.length}</span><h2>${qz.s>=8?"Yichar koa'h, bravo !":qz.s>=5?"Bien joué.":"Zil gmor : va, étudie !"}</h2><button class="btn ink" id="qr">Rejouer</button></div>`;$("qr").onclick=()=>{newQ();quizV();snap()};return}
  const[q,O,ok,x]=QZ[qz.o[qz.i]];
  el.innerHTML=`<div class="card"><div class="small muted">Question ${qz.i+1} sur ${qz.o.length}, score ${qz.s}</div><div class="q">${esc(q)}</div><div class="opts">${O.map((o,i)=>`<button data-i="${i}" class="${qz.a==null?"":i==ok?"ok":i==qz.a?"ko":""}" ${qz.a!=null?"disabled":""}>${esc(o)}</button>`).join("")}</div>${qz.a!=null?`<p>${qz.a==ok?"<b>Exact.</b>":"<b>Pas tout à fait.</b>"} ${esc(x)}</p><button class="btn ink" id="qx">Continuer</button>`:""}</div>`;
  el.querySelector(".opts").onclick=e=>{const b=e.target.closest("button");if(!b||qz.a!=null)return;qz.a=+b.dataset.i;if(qz.a==ok)qz.s++;quizV();snap()};
  if($("qx"))$("qx").onclick=()=>{qz.i++;qz.a=null;quizV();snap()};
}

/* ---------- navigation et démarrage ---------- */
const VW=["jour","prieres","rites","tanakh","savoir"];let pv="";
function route(){const v=VW.includes(location.hash.slice(1))?location.hash.slice(1):"jour";if(v==pv)return;pv=v;VW.forEach(x=>$("v-"+x).classList.toggle("on",x==v));document.querySelectorAll("nav.tabs a").forEach(a=>a.classList.toggle("on",a.dataset.v==v));scrollTo(0,0)}
addEventListener("hashchange",route);
function snap(){window.claude?.hot?.snapshot?.(()=>({off,rite,sv,qz}))}
async function start(s){
  s=s||{};if(typeof s.off=="number")off=s.off;if(["abc","hist","dico","quiz"].includes(s.sv))sv=s.sv;if(s.qz&&Array.isArray(s.qz.o))qz=s.qz;
  route();
  try{CAL=await fetch("data/calendrier.json").then(r=>{if(!r.ok)throw 0;return r.json()})}catch(e){$("subt").textContent="Le calendrier n'a pas pu être chargé. Vérifiez la connexion, puis rouvrez l'application.";return}
  rite=RL.some(r=>r[0]==s.rite)?s.rite:riteDuJour(today());
  renderJour();renderPrieres();renderRites();langUI();renderBooks();renderSav();snap();
}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
/* à minuit ou au retour dans l'app, le jour se met à jour */
let dj=+today();document.addEventListener("visibilitychange",()=>{if(!document.hidden&&CAL&&+today()!=dj){dj=+today();off=0;renderJour()}});
if("serviceWorker"in navigator&&self===top&&!window.claude&&location.protocol=="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});
}
