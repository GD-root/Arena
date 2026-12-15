/* Shadowboxing: telas, cronômetro, voz e progresso. */
import "./estilos.css";
import { FIGCFG, Fig, ANIM, comboAnim } from "./boneco.js";
import { cenaRua, animaRingue } from "./academia.js";
import { adversarioSVG } from "./dias.js";
import { LEVELS, LKEYS, FOCI, TIPS, COND_AK, WARM_AK, GUIDE, TECH, FOCUS_TECH, ADV, NOT_BASIC, dayInfo, buildDay, warmSteps, coolSteps, SPRINT } from "./treino.js";

const LVL_ICON={
 basico:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><path d="M15 31V19a9 9 0 0 1 9-9h5a8 8 0 0 1 8 8v6a7 7 0 0 1-7 7z"/><path d="M15 23a5 5 0 0 1 5-5"/><rect x="15" y="31" width="16" height="7" rx="2"/></svg>`,
 intermediario:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><g transform="rotate(-18 18 26)"><path d="M8 32V21a8 8 0 0 1 8-8h4a7 7 0 0 1 7 7v5a7 7 0 0 1-7 7z"/><rect x="8" y="32" width="14" height="6" rx="2"/></g><g transform="rotate(18 30 26)"><path d="M40 32V21a8 8 0 0 0-8-8h-4a7 7 0 0 0-7 7v5a7 7 0 0 0 7 7z"/><rect x="26" y="32" width="14" height="6" rx="2"/></g></svg>`,
 avancado:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><rect x="2" y="17" width="44" height="14" rx="3"/><rect x="6" y="19.5" width="6" height="9" rx="1.5"/><rect x="36" y="19.5" width="6" height="9" rx="1.5"/><circle cx="24" cy="24" r="11" fill="var(--panel)"/><circle cx="24" cy="24" r="11"/><path d="M24 17.5l1.9 4 4.3.4-3.3 2.9 1 4.2-3.9-2.3-3.9 2.3 1-4.2-3.3-2.9 4.3-.4z" fill="currentColor" stroke-width="1"/></svg>`
};
const ICO={play:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>`,eye:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`,flame:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z"/></svg>`,muscle:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15c2-6 4-9 6-10 2 0 3 1 2 3l-2 2c3-1 7 0 9 3 2 4-2 7-8 7-4 0-6-2-7-5z"/></svg>`};

const cache={};const DAY=(lv,n)=>cache[lv+n]||(cache[lv+n]=buildDay(lv,n));
const total=d=>d.steps.reduce((a,s)=>a+s.dur,0);
const fmt=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const fmtMin=s=>Math.round(s/60)+" min";
const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today=()=>ymd(new Date());
const FIG_STYLES={academia:{name:"Academia",desc:"Lutador de protetor, short e luvas, como na academia."},pixel:{name:"Pixel art",desc:"Boxeador de jogo antigo, em pixels."},esboco:{name:"Esboço",desc:"Traço de lápis tremido, de caderno."},traco:{name:"Traço",desc:"Linhas finas, o desenho original."},neon:{name:"Neon",desc:"Linhas brilhantes com rastro."}};
const sw=t=>{t=String(t);if(store.hand!=="C")return t;const m={esquerda:"direita",direita:"esquerda",esquerdo:"direito",direito:"esquerdo",Esquerda:"Direita",Direita:"Esquerda",Esquerdo:"Direito",Direito:"Esquerdo"};return t.replace(/[Ee]squerd[ao]|[Dd]ireit[ao]/g,w=>m[w]||w)};
const leadHand=()=>store.hand==="C"?"direita":"esquerda";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

let store={level:"intermediario",prog:{basico:{},intermediario:{},avancado:{}},voice:true,beep:true,hand:"D",figStyle:"academia",nums:false};
try{const v=JSON.parse(localStorage.getItem("roundfantasma2")||"null");if(v)store=Object.assign(store,v);
 else{const o=JSON.parse(localStorage.getItem("roundfantasma")||"null");if(o&&o.done){store.prog.intermediario=o.done;store.voice=o.voice!==false;store.beep=o.beep!==false}}}catch(e){}
LKEYS.forEach(k=>{if(!store.prog[k])store.prog[k]={}});
/* versão Academia: o lutador detalhado vira o desenho padrão (dá para voltar a outro estilo nas configurações) */
if(!store.academia){store.figStyle="academia";store.academia=1}
syncFig();
function syncFig(){FIGCFG.hand=store.hand==="C"?"C":"D";FIGCFG.style=FIG_STYLES[store.figStyle]?store.figStyle:"academia"}
function save(){try{localStorage.setItem("roundfantasma2",JSON.stringify(store))}catch(e){}}
const LV=()=>store.level;const done=(lv=LV())=>store.prog[lv];
const nextN=(lv=LV())=>{const ks=Object.keys(store.prog[lv]).map(Number);return ks.length?Math.max(...ks)+1:1};
let selPlan=nextN(),selHoje=null,techFilter="Todas";
const $=id=>document.getElementById(id);
function allDates(){const s=new Set();LKEYS.forEach(k=>Object.values(store.prog[k]).forEach(x=>s.add(x.date)));return s}
function streak(){const ds=allDates();let s=0;const d=new Date();if(!ds.has(today()))d.setDate(d.getDate()-1);while(ds.has(ymd(d))){s++;d.setDate(d.getDate()-1)}return s}
function bestStreak(){const ds=[...allDates()].sort();let best=0,cur=0,prev=null;ds.forEach(x=>{const d=new Date(x+"T12:00");if(prev&&(d-prev)/864e5<1.5)cur++;else cur=1;best=Math.max(best,cur);prev=d});return best}
function toast(t){const el=$("toast");el.textContent=t;el.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>el.hidden=true,2200)}

function techForDay(d){
  if(d.rec)return["base","guarda","esquiva"].filter(k=>TECH[k]);
  let ks=FOCUS_TECH[d.di].filter(k=>TECH[k]);
  if(d.lv==="basico")ks=ks.filter(k=>!NOT_BASIC.has(k));else if(d.lv==="intermediario")ks=ks.filter(k=>!ADV.has(k));
  if(d.lv==="avancado")ks=[...ks.filter(k=>ADV.has(k)),...ks.filter(k=>!ADV.has(k))];
  const cond=[...new Set(d.steps.filter(s=>s.k==="cond").map(s=>COND_AK[s.title]).filter(Boolean))];
  return [...ks,...cond.filter(k=>!ks.includes(k))];
}
function techChips(keys){return `<div class="techrow">${keys.map(k=>`<button type="button" class="tchip" data-tech="${k}"><span class="tfig" data-static="${k}"></span><span>${esc(sw(TECH[k].name))}</span><em>${ICO.eye.replace('<svg','<svg width="9" height="9"')} Ver movimento</em></button>`).join("")}</div>`}
function mountStatics(root){root.querySelectorAll("[data-static]").forEach(el=>{if(el.firstChild)return;const f=new Fig(el,{label:TECH[el.dataset.static]?.name||""});f.showStatic(ANIM[el.dataset.static])})}
function wireTech(root){root.querySelectorAll("[data-tech]").forEach(b=>b.onclick=()=>openTech(b.dataset.tech))}

function timeline(d){
  const rows=[];
  d.steps.forEach(s=>{
    if(s.k==="rest"&&rows.length&&rows[rows.length-1].k==="cond"){rows[rows.length-1].dur+=s.dur;return}
    if(s.k==="rest"){const p=rows[rows.length-1];if(p&&p.k==="rests"){p.n++;p.dur+=s.dur}else rows.push({k:"rests",n:1,dur:s.dur,one:s.dur});return}
    if(s.k==="round"){rows.push({k:"round",nm:nomes(s.title),sub:s.tag,dur:s.dur});return}
    const last=rows[rows.length-1];if(last&&last.k===s.k){last.items.push(s.title);last.dur+=s.dur;return}
    rows.push({k:s.k,items:[s.title],dur:s.dur});
  });
  const name={warm:"Aquecimento",sprint:"Sprint",cond:"Condicionamento",cool:"Volta à calma"};
  return `<ul class="tl">${rows.filter(r=>r.k!=="rests").map(r=>r.k==="round"?`<li><span class="dot round"></span><span class="nm">${esc(sw(r.nm))}<small>${r.sub}</small></span><span class="d">${fmt(r.dur)}</span></li>`:`<li><span class="dot ${r.k}"></span><span class="nm">${name[r.k]}<small>${r.items.map(esc).join(" · ")}</small></span><span class="d">${fmt(r.dur)}</span></li>`).join("")}</ul>${d.steps.some(s=>s.k==="rest")?`<p class="note" style="margin:0">Descanso entre rounds: ${fmt(d.steps.find(s=>s.k==="rest").dur)}.</p>`:""}`;
}
function dayDetail(d){
  const calls=d.rec?[]:[...new Set(d.steps.find(s=>s.k==="round").calls)];
  return `  <div class="card"><div class="sec-h"><h3>O treino</h3><span class="eyebrow">${fmtMin(total(d))}</span></div>${timeline(d)}</div>
  ${calls.length?`<div class="card"><div class="sec-h"><h3>Combinações do dia</h3><span class="eyebrow">uma sequência a cada ${d.every} s ou mais</span></div><div class="cloud">${calls.map(c=>`<span>${esc(sw(nomes(c)))}</span>`).join("")}</div>${d.mus?`<div class="mus">${ICO.muscle}<span><b>Músculos mais trabalhados.</b> ${esc(d.mus)}</span></div>`:""}${d.cond?`<div class="mus">${ICO.muscle}<span><b>Condicionamento de hoje: ${esc(d.cond.nome)}.</b> ${esc(d.cond.musculos)}</span></div>`:""}</div>`:""}`;
}

// ---------- HOJE ----------
let heroFig=null,heroTok=0;
function renderHoje(){
  const cur=nextN(),n=selHoje||cur,d=DAY(LV(),n),isDone=!!done()[n],W=d.week;
  const wst=d.w*7+1;
  const label=n===cur?"Treino de hoje":isDone?"Treino feito":"Prévia";
  const host=$("tab-hoje");
  host.innerHTML=`
  <section class="hero" aria-label="${label}">
    <div class="hero-txt">
      <div class="eyebrow">${label} · Dia ${n}</div>
      <h1>${esc(d.name).replace(/ (\S+)$/," <em>$1</em>")}</h1>
      <div class="meta"><span>${esc(W.name)}</span>${d.cycle>1?`<span>Ciclo ${d.cycle}</span>`:""}<span>${fmtMin(total(d))}</span>${d.rec?"<span>Opcional</span>":""}</div>
      <p style="margin:0;color:var(--heromuted);font-size:15px;max-width:42ch">${esc(d.desc)}</p>
      <div class="noringue"><span>No ringue</span><b id="heroCall" aria-live="off"></b></div>
      <div class="hero-actions"><button type="button" class="cta" id="hStart">${ICO.play} ${isDone?"Treinar de novo":"Começar treino"}</button><button type="button" class="ghostbtn" id="hMark">${isDone?"Desmarcar":"Marcar feito"}</button></div>
    </div>
  </section>
  ${levelUpBanner()}
  ${meuCard()}
  ${dayDetail(d)}
  <p class="direitos">© 2026 GD-root · Todos os direitos reservados</p>`;
  $("hMeuEd").onclick=abreMeu;{const g=$("hMeuGo");if(g)g.onclick=()=>start(diaMeu())}
  $("hStart").onclick=()=>start(d);
  $("hMark").onclick=()=>{toggleDone(d);};
  const g=$("goUp");if(g)g.onclick=goUp;
  mountStatics(host);wireTech(host);
  heroLoop(d);
}
/* O lutador e o instrutor do ringue, no fundo, treinam as combinações do dia */
let pararRingue=null;
function heroLoop(d){
  const pool=d.rec?["1-2","Esquiva, 2","1-1-2"]:[...new Set(d.steps.find(s=>s.k==="round").calls)];
  if(pararRingue)pararRingue();
  const svg=$("fundoAc").querySelector("svg");
  pararRingue=animaRingue(svg,pool,(c)=>{const el=$("heroCall");if(el)el.textContent=sw(nomes(c))});
}
function levelUpBanner(){
  if(LV()==="avancado"||Object.keys(done()).length<21)return"";
  const nx=LV()==="basico"?"Intermediário":"Avançado";
  return `<div class="banner">${LVL_ICON[LV()==="basico"?"intermediario":"avancado"]}<div>Você completou os 3 módulos do ${LEVELS[LV()].name}. Se a técnica está limpa mesmo cansado, suba para o <button type="button" class="linkbtn" id="goUp">${nx}</button>. Seu progresso aqui fica guardado.</div></div>`;
}
function goUp(){store.level=LV()==="basico"?"intermediario":"avancado";save();selHoje=null;selPlan=nextN();renderAll();toast("Nível "+LEVELS[LV()].name)}
function toggleDone(d){const p=store.prog[d.lv];if(p[d.n])delete p[d.n];else p[d.n]={date:today(),min:Math.round(total(d)/60)};save();selHoje=null;selPlan=nextN();renderAll();toast(p[d.n]?"Dia "+d.n+" marcado como feito":"Dia "+d.n+" desmarcado")}

// ---------- PLANO ----------
function renderPlano(){
  const host=$("tab-plano");const I=dayInfo(selPlan),L=LEVELS[LV()],W=L.weeks[I.phase],wst=I.w*7+1,cur=nextN();
  const d=DAY(LV(),selPlan),isDone=!!done()[selPlan];
  host.innerHTML=`
  <div class="sec-h"><h2>Seu nível</h2><span class="eyebrow">cada nível tem seu progresso</span></div>
  <div class="levels">${LKEYS.map((k,i)=>{const nd=Object.keys(store.prog[k]).length,cy=dayInfo(nextN(k)).cycle;return `<button type="button" class="lvl${k===LV()?" on":""}" data-k="${k}" aria-pressed="${k===LV()}"><span class="ic">${LVL_ICON[k]}</span><span class="ln">${LEVELS[k].name}</span><span class="lw">${LEVELS[k].who}</span><span class="steps">${[0,1,2].map(j=>`<i class="${j<=i?"f":""}"></i>`).join("")}<small>${nd?`${nd} dias · ciclo ${cy}`:"novo"}</small></span></button>`}).join("")}</div>
  <div class="card"><div class="sec-h"><h3>Dicas do nível ${L.name}</h3></div><ul class="tips">${TIPS[LV()].map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div>
  <div class="sec-h"><h2>Os módulos</h2><span class="eyebrow">1 semana cada · depois recomeça</span></div>
  <div class="phases">${L.weeks.map((w,i)=>`<div class="phase${i===I.phase?" now":""}"><b>${esc(w.name)}</b><p>${esc(w.note)}</p></div>`).join("")}<div class="phase"><b>Novo ciclo</b><p>Volta ao módulo 1 com combinações a mais e chamadas um pouco mais rápidas.</p></div></div>
  <div class="card">
    <div class="weeknav"><button type="button" class="wbtn" id="wPrev" aria-label="Módulo anterior">‹</button><h3>${esc(W.name.split(" · ")[0])}${I.cycle>1?` · ciclo ${I.cycle}`:""}</h3><button type="button" class="wbtn" id="wToday">Hoje</button><button type="button" class="wbtn" id="wNext" aria-label="Próximo módulo">›</button></div>
    <div class="weekstrip">${Array.from({length:7},(_,i)=>{const m=wst+i,dd=DAY(LV(),m);return `<button type="button" class="wd${dd.rec?" rec":""}${done()[m]?" done":""}${m===cur?" cur":""}${m===selPlan?" sel":""}" data-n="${m}" aria-label="Dia ${m}: ${esc(dd.name)}${done()[m]?" (feito)":""}">${adversarioSVG(m,done()[m]?"feito":m===cur?"hoje":"falta")}<small>${m===cur?"Hoje":"Dia "+m}</small></button>`}).join("")}</div>
    <div class="sec-h"><div><div class="eyebrow">Dia ${selPlan}${selPlan===cur?" · treino de hoje":isDone?" · feito":""}</div><h3 style="font-size:28px">${esc(d.name)}</h3></div><div class="rowbtns"><button type="button" class="btn primary" id="pStart">Começar</button><button type="button" class="btn" id="pMark">${isDone?"Desmarcar":"Marcar feito"}</button></div></div>
  </div>
  ${dayDetail(d)}`;
  host.querySelectorAll(".lvl").forEach(b=>b.onclick=()=>{store.level=b.dataset.k;save();selHoje=null;selPlan=nextN();renderAll()});
  host.querySelectorAll(".wd").forEach(b=>b.onclick=()=>{selPlan=+b.dataset.n;renderPlano()});
  $("wPrev").disabled=wst===1;
  $("wPrev").onclick=()=>{selPlan=Math.max(1,selPlan-7);renderPlano()};
  $("wNext").onclick=()=>{selPlan+=7;renderPlano()};
  $("wToday").onclick=()=>{selPlan=nextN();renderPlano()};
  $("pStart").onclick=()=>start(d);$("pMark").onclick=()=>toggleDone(d);
  mountStatics(host);wireTech(host);
}

// ---------- TÉCNICAS ----------
function renderTecnicas(){
  const host=$("tab-tecnicas");const cats=["Todas",...GUIDE.map(c=>c.cat),"Básico","Intermediário","Avançado"];
  const NV={"Básico":"basico","Intermediário":"intermediario","Avançado":"avancado"};
  const list=GUIDE.flatMap(c=>c.items.map(it=>TECH[it.id]).filter(Boolean)).filter(t=>techFilter==="Todas"||(NV[techFilter]?t.nivel===NV[techFilter]:t.cat===techFilter));
  host.innerHTML=`<div class="sec-h"><h2>Técnicas</h2><button type="button" class="linkbtn" id="goStyle">Trocar estilo do boneco</button></div>
  <div class="filters" role="tablist">${cats.map(c=>`<button type="button" class="${c===techFilter?"on":""}" data-f="${esc(c)}">${esc(c)}</button>`).join("")}</div>
  <div class="tgrid">${list.map(t=>`<div class="tcard"><span data-static="${t.key}"></span><div style="min-width:0"><h4>${t.num?`<b>${t.num}</b>`:""}${esc(sw(t.name))}${t.adv?'<span class="tag">Avançado</span>':t.nivel==="intermediario"?'<span class="tag inter">Intermediário</span>':""}</h4><p>${esc(sw(t.desc))}</p><button type="button" class="vbtn" data-tech="${t.key}">${ICO.eye} Ver movimento</button></div></div>`).join("")}</div>
  <p class="note">No desenho, o vermelho é o lado da frente. Você está no modo ${store.hand==="C"?"canhoto (C): pé e mão direitos à frente":"destro (D): pé e mão esquerdos à frente"}. Para trocar, toque na luva CONF no topo.</p>`;
  host.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{techFilter=b.dataset.f;renderTecnicas()});
  $("goStyle").onclick=()=>{openConfig();setTimeout(()=>{const e=document.querySelector("#cfg .styles");if(e)e.scrollIntoView({behavior:"smooth",block:"center"})},80)};
  mountStatics(host);wireTech(host);
}
function openTech(k){
  const t=TECH[k];if(!t)return;$("mCat").textContent=t.cat+(t.adv?" · Avançado":t.nivel==="intermediario"?" · Intermediário":"");$("mTitle").textContent=(t.num?t.num+" · ":"")+sw(t.name);$("mDesc").textContent=sw(t.desc);$("mErr").innerHTML="<b>Erro comum:</b> "+esc(sw(t.err));$("mMus").innerHTML=t.mus?"<b>Músculos:</b> "+esc(sw(t.mus)):"";$("mLegL").textContent="lado da frente (mão "+leadHand()+")";$("mLegR").textContent="lado de trás";
  const st=$("mStage");st.innerHTML="";const f=new Fig(st,{ghost:true,label:t.name});f.play(ANIM[k],{force:true});
  $("mPause").textContent="Pausar";$("mSlow").textContent="Câmera lenta";
  $("mPause").onclick=()=>{f.setPaused(!f.paused);$("mPause").textContent=f.paused?"Continuar":"Pausar"};
  $("mSlow").onclick=()=>{const s=f.speed===1?.4:1;f.setSpeed(s);$("mSlow").textContent=s===1?"Câmera lenta":"Velocidade normal"};
  $("modal").hidden=false;openTech.f=f;setTimeout(()=>$("mClose").focus(),50);
}
function closeModal(){$("modal").hidden=true;if(openTech.f)openTech.f.stop()}
$("mClose").onclick=closeModal;$("modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("modal").hidden)closeModal()});

// ---------- PROGRESSO ----------
function renderProgresso(){
  const host=$("tab-progresso"),cur=nextN(),m=feitosPorData(),hoje=new Date();if(!calMes)calMes=new Date(hoje.getFullYear(),hoje.getMonth(),1);
  const pref=calMes.getFullYear()+"-"+String(calMes.getMonth()+1).padStart(2,"0");
  const doMes=Object.entries(m).filter(([k])=>k.startsWith(pref)).flatMap(([,v])=>v);
  /* semanas seguidas com pelo menos um treino */
  const sem=k=>{const d=new Date(k+"T12:00");d.setDate(d.getDate()-((d.getDay()+6)%7));return ymd(d)};
  const ss=new Set(Object.keys(m).map(sem));let seq=0;const c=new Date();c.setDate(c.getDate()-((c.getDay()+6)%7));if(!ss.has(ymd(c)))c.setDate(c.getDate()-7);while(ss.has(ymd(c))){seq++;c.setDate(c.getDate()-7)}
  host.innerHTML=`<div class="sec-h"><h2>Evolução</h2></div>
  <div class="stats evo"><div class="stat"><b>${doMes.length}</b><small>treinos no mês</small></div><div class="stat"><b>${doMes.reduce((a,x)=>a+(x.min||0),0)}</b><small>minutos no mês</small></div><div class="stat"><b>${seq}</b><small>semanas seguidas</small></div></div>
  ${pesoHTML()}
  <div class="card"><h3>Por nível</h3>${LKEYS.map(k=>{const nd=Object.keys(store.prog[k]).length;return `<div class="lbar"><span>${LEVELS[k].name}</span><div><i style="width:${Math.min(100,nd/21*100)}%"></i></div><span>${nd}/21</span></div>`}).join("")}<p class="note" style="margin:0">A barra mostra o primeiro ciclo de 28 dias de cada nível.</p></div>
  ${calendarioHTML(cur)}`;
  ligaCalendario(host,cur);ligaPeso(host);
}
/* ---------- peso: o mesmo registro da Academia (as duas partes do Arena leem a mesma lista) ---------- */
const lePeso=()=>{try{return JSON.parse(localStorage.getItem("arena-peso"))||[]}catch(e){return []}};
const kgF=v=>(Math.round(v*10)/10).toLocaleString("pt-BR");
function pesoHTML(){const P=lePeso(),ini=P[0],ult=P[P.length-1],dif=ini&&ult?ult.kg-ini.kg:0;
  let graf="";if(P.length>1){const ks=P.map(p=>p.kg),mn=Math.min(...ks),mx=Math.max(...ks),r=mx-mn||1,w=300,h=70;
    const pts=P.map((p,i)=>`${(i/(P.length-1)*w).toFixed(1)},${(h-6-(p.kg-mn)/r*(h-12)).toFixed(1)}`).join(" ");
    graf=`<svg viewBox="-4 0 308 ${h}" class="pgraf" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="var(--rope)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`}
  return `<section class="card peso" aria-label="Peso"><h3>Peso</h3>
    ${ini?`<div class="pnums"><span><small>Início</small><b>${kgF(ini.kg)} kg</b><i>${ini.data.split("-").reverse().slice(0,2).join("/")}</i></span><span><small>Agora</small><b>${kgF(ult.kg)} kg</b><i>${ult.data.split("-").reverse().slice(0,2).join("/")}</i></span><span><small>Diferença</small><b>${dif>0?"+":""}${kgF(dif)} kg</b><i>${P.length} registros</i></span></div>${graf}`:`<p class="note" style="margin:0 0 8px">Registre seu peso para acompanhar a evolução. Vale para o Shadowboxing e para a Academia.</p>`}
    <form class="pform" id="pForm"><input id="pKg" type="number" inputmode="decimal" step="0.1" min="25" max="300" placeholder="Seu peso hoje (kg)" aria-label="Peso em quilos"><button type="submit" class="cta">Registrar</button></form></section>`}
function ligaPeso(host){const f=host.querySelector("#pForm");if(!f)return;f.onsubmit=e=>{e.preventDefault();const v=parseFloat(String($("pKg").value).replace(",","."));if(!(v>=25&&v<=300)){toast("Digite um peso entre 25 e 300 kg");return}
  const P=lePeso().filter(p=>p.data!==today());P.push({data:today(),kg:v});P.sort((a,b)=>a.data<b.data?-1:1);try{localStorage.setItem("arena-peso",JSON.stringify(P))}catch(e){}renderProgresso();toast("Peso registrado")}}
function renderConfig(){
  const host=$("cfgBody");
  host.innerHTML=`<div class="card"><h3>Sua guarda</h3>
    <div class="seg" role="radiogroup" aria-label="Guarda"><button type="button" role="radio" aria-checked="${store.hand==="D"}" data-hand="D"><span class="hball">D</span><span><b>Destro</b><small>Guarda ortodoxa · esquerda à frente</small></span></button><button type="button" role="radio" aria-checked="${store.hand==="C"}" data-hand="C"><span class="hball">C</span><span><b>Canhoto</b><small>Guarda canhota · direita à frente</small></span></button></div>
    <p class="note" style="margin:0">A numeração não muda: 1 é sempre o jab da mão da frente, 2 o direto da mão de trás. Os desenhos e os textos se ajustam ao lado escolhido.</p>
  </div>
  <div class="card"><h3>Estilo do boneco</h3>
    <div class="styles">${Object.entries(FIG_STYLES).map(([k,v])=>`<button type="button" class="stl${store.figStyle===k?" on":""}" data-style="${k}" aria-pressed="${store.figStyle===k}"><span class="stlfig" data-prev="${k}"></span><b>${v.name}</b><small>${v.desc}</small></button>`).join("")}</div>
  </div>
  <div class="card"><h3>App e som</h3>
    <div class="set"><span>Chamar combinações por voz</span><button type="button" class="switch" role="switch" aria-checked="${store.voice}" id="sVoice" aria-label="Voz"></button></div>
    <div class="set"><span>Golpes por número (1-2-3) em vez do nome</span><button type="button" class="switch" role="switch" aria-checked="${store.nums}" id="sNums" aria-label="Números"></button></div>
    <div class="set"><span>Sinal sonoro (gongo e avisos)</span><button type="button" class="switch" role="switch" aria-checked="${store.beep}" id="sBeep" aria-label="Som"></button></div>
    <p class="note" style="margin:0">Instale o Shadowboxing na tela inicial. No Android (Chrome): toque em Instalar app ou no menu ⋮ › Instalar app. No iPhone (Safari): Compartilhar › Adicionar à Tela de Início. Depois de aberto uma vez com internet, ele funciona offline, com voz, cronômetro e animações. Para trazer o progresso de outra versão, use o backup abaixo.</p>
    <div class="rowbtns"><button type="button" class="btn primary" id="bInstall" hidden>Instalar app</button><button type="button" class="btn" id="bkCopy">Copiar meu progresso</button></div>
    <label for="bkIn" class="eyebrow">Colar progresso</label><textarea id="bkIn" placeholder="Cole aqui o código copiado na outra versão"></textarea>
    <div class="rowbtns"><button type="button" class="btn" id="bkLoad">Restaurar progresso</button></div>
  </div>`;
  host.querySelectorAll("[data-hand]").forEach(b=>b.onclick=()=>setHand(b.dataset.hand));
  host.querySelectorAll("[data-style]").forEach(b=>b.onclick=()=>{store.figStyle=b.dataset.style;save();syncFig();renderAll();toast("Estilo "+FIG_STYLES[store.figStyle].name)});
  host.querySelectorAll("[data-prev]").forEach(el=>{const f=new Fig(el,{style:el.dataset.prev,ghost:el.dataset.prev==="neon",label:"Prévia do estilo "+FIG_STYLES[el.dataset.prev].name});f.play(comboAnim("1-2-3"),{force:true})});
  $("sVoice").onclick=()=>{store.voice=!store.voice;save();renderConfig()};
  $("sNums").onclick=()=>{store.nums=!store.nums;save();renderAll()};
  $("sBeep").onclick=()=>{store.beep=!store.beep;save();renderConfig()};
  $("bkCopy").onclick=async()=>{const code="RF1:"+btoa(unescape(encodeURIComponent(JSON.stringify({level:store.level,prog:store.prog}))));try{await navigator.clipboard.writeText(code);toast("Código copiado")}catch(e){$("bkIn").value=code;$("bkIn").select();toast("Selecione e copie o código")}};
  $("bkLoad").onclick=()=>{try{const raw=$("bkIn").value.trim().replace(/^RF1:/,"");const v=JSON.parse(decodeURIComponent(escape(atob(raw))));LKEYS.forEach(k=>Object.assign(store.prog[k],(v.prog||{})[k]||{}));if(v.level)store.level=v.level;save();selHoje=null;selPlan=nextN();renderAll();toast("Progresso restaurado")}catch(e){toast("Código inválido. Copie de novo na outra versão.")}};
}
function openConfig(){renderConfig();$("cfg").hidden=false;setTimeout(()=>$("cfgClose").focus(),50)}
function closeConfig(){$("cfg").hidden=true;$("cfgBody").innerHTML=""}
$("cConf").onclick=openConfig;$("cfgClose").onclick=closeConfig;
$("cfg").addEventListener("click",e=>{if(e.target.id==="cfg")closeConfig()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("cfg").hidden)closeConfig()});

function setHand(h){store.hand=h;save();syncFig();renderAll();toast(h==="C"?"Canhoto: pé e mão direitos à frente":"Destro: pé e mão esquerdos à frente")}
// ---------- navegação ----------
const TABS=["hoje","plano","tecnicas","progresso"];let curTab="hoje";
function avisaArena(){try{parent!==window&&parent.postMessage({shadowboxing:{aba:curTab,player:!!P}},"*")}catch(e){}}
function showTab(t,push){if(!TABS.includes(t))t="hoje";curTab=t;setTimeout(avisaArena,0);TABS.forEach(x=>{$("tab-"+x).classList.toggle("on",x===t)});document.querySelectorAll(".bnav button").forEach(b=>{b.classList.toggle("on",b.dataset.tab===t);b.setAttribute("aria-current",b.dataset.tab===t?"page":"false")});
  if(push){try{history.replaceState(null,"","#"+t)}catch(e){location.hash=t}}window.scrollTo({top:0})}
document.querySelectorAll(".bnav button").forEach(b=>b.onclick=()=>showTab(b.dataset.tab,true));
window.addEventListener("hashchange",()=>showTab(location.hash.slice(1)));
function renderTop(){const n=streak(),el=$("cStreak");el.className="streak"+(n?"":" zero")+(n>9?" two":"")+(n>99?" three":"");el.setAttribute("aria-label",n+(n===1?" dia seguido":" dias seguidos"));el.title=el.getAttribute("aria-label");
  el.innerHTML=`<svg viewBox="0 0 54 50" aria-hidden="true"><rect x="21" y="1" width="12" height="48" rx="3" fill="#7A4E2A"/><rect x="23" y="3" width="2" height="44" rx="1" fill="#ffffff22"/><circle cx="27" cy="25" r="19" class="bdome"/><circle cx="27" cy="25" r="19" fill="none" stroke="#00000040" stroke-width="1.5"/><circle cx="27" cy="25" r="14" fill="none" stroke="#00000030" stroke-width="1.5"/><path d="M15 15a16 16 0 0 1 9-5" fill="none" stroke="#ffffff88" stroke-width="2.4" stroke-linecap="round"/><path d="M46 38l6 8" stroke="#7A4E2A" stroke-width="3" stroke-linecap="round"/><circle cx="45" cy="37" r="3.2" fill="#3a3a3a"/></svg><b>${n}</b>`}
function renderAll(){renderTop();renderHoje();renderPlano();renderTecnicas();renderProgresso();if(!$("cfg").hidden)renderConfig();showTab(curTab)}

// ---------- som e voz ----------
let ac=null;
function tone(f,d,when=0,vol=.25){if(!store.beep)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.type="sine";const t=ac.currentTime+when;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
/* gongo de ringue: parciais metálicas fora da série harmônica e decaimento longo; n batidas */
function gongo(n=1){if(!store.beep)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();
  for(let i=0;i<n;i++){const t=ac.currentTime+i*.34;
    [[1,.32,2.4],[2.76,.16,1.6],[5.4,.09,1],[8.93,.05,.6],[1.5,.07,1.8]].forEach(([r,v,d])=>{const o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.value=740*r;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.05)})}}catch(e){}}
/* claque de madeira: o aviso de 10 segundos do canto do ringue */
function claque(){if(!store.beep)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();
  for(const w of [0,.16]){const t=ac.currentTime+w,len=Math.floor(ac.sampleRate*.05),b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,4);
    const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type="bandpass";f.frequency.value=1900;f.Q.value=2.5;g.gain.value=.9;s.connect(f).connect(g).connect(ac.destination);s.start(t)}}catch(e){}}
const bell=()=>gongo(1);
const pip=()=>tone(880,.15);
const NUM={"1":"um","2":"dois","3":"três","4":"quatro","5":"cinco","6":"seis"};
const NOME={"1":"Jab","2":"Direto","3":"Cruzado","4":"Cruzado de direita","5":"Upper","6":"Upper de direita"};
const GOLPES=/(?<!\d)[1-6](?:-[1-6])*(?!\d)/g;
/* "1-2-3 no corpo" vira "Jab, Direto, Cruzado no corpo" (ou fica em números, se preferir) */
const nomes=t=>store.nums?String(t):String(t).replace(GOLPES,m=>m.split("-").map(x=>NOME[x]).join(", "));
function speak(t){if(!store.voice||!("speechSynthesis" in window))return;try{const s=store.nums?String(t).replace(GOLPES,m=>m.split("-").map(x=>NUM[x]).join(", ")):nomes(t);speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);u.lang="pt-BR";u.rate=1.15;speechSynthesis.speak(u)}catch(e){}}
/* sequência longa ganha tempo para ser executada antes da próxima chamada; "rajada 30 segundos" espera os 30 s */
function tempoExtra(t){const s=String(t);const seg=s.match(/(\d+) segundos/);if(seg)return +seg[1]+1;const g=(s.match(/[1-6]/g)||[]).length+(s.match(/,/g)||[]).length;return Math.max(0,g-3)*.55}

// ---------- calendário (no lugar da fileira de bonecos) ----------
let calMes=null,calSel=null;
const MESES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
/* tudo o que foi treinado, por data: dias do plano (de qualquer nível) e treinos personalizados */
function feitosPorData(){const m={};LKEYS.forEach(lv=>Object.entries(store.prog[lv]||{}).forEach(([n,v])=>{if(v&&v.date)(m[v.date]=m[v.date]||[]).push({nome:"Dia "+n+" · "+DAY(lv,+n).name,min:v.min,lv})}));
  (store.hist||[]).forEach(h=>(m[h.date]=m[h.date]||[]).push({nome:h.name,min:h.min,lv:"custom"}));return m}
function sequencia(m){let n=0;const d=new Date();if(!m[ymd(d)])d.setDate(d.getDate()-1);while(m[ymd(d)]){n++;d.setDate(d.getDate()-1)}return n}
function calendarioHTML(cur){
  const hoje=new Date();if(!calMes)calMes=new Date(hoje.getFullYear(),hoje.getMonth(),1);
  const m=feitosPorData(),hj=today(),y=calMes.getFullYear(),mo=calMes.getMonth();
  /* hoje é o próximo dia do plano (ou amanhã, se o de hoje já foi feito); daí para a frente, um dia do plano por data */
  const base=new Date(hoje.getFullYear(),hoje.getMonth(),hoje.getDate()+(m[hj]?1:0));
  const planoEm=dt=>{const k=Math.round((dt-base)/864e5);return k>=0?cur+k:null};
  const ini=(new Date(y,mo,1).getDay()+6)%7,dias=new Date(y,mo+1,0).getDate();
  let cel="";for(let i=0;i<ini;i++)cel+=`<span class="cd vazio"></span>`;
  for(let d=1;d<=dias;d++){const dt=new Date(y,mo,d),k=ymd(dt),f=m[k],p=!f&&planoEm(dt),rec=p&&DAY(LV(),p).rec;
    cel+=`<button type="button" class="cd${f?" feito":""}${k===hj?" hoje":""}${rec?" desc":""}${p?" plano":""}${calSel===k?" sel":""}" data-k="${k}"${p?` data-n="${p}"`:""} aria-label="${d} de ${MESES[mo]}${f?": treino feito":rec?": descanso":p?": dia "+p+" do plano":""}"><b>${d}</b>${f?`<i aria-hidden="true">✓</i>`:p?`<small>${rec?"desc.":"D"+p}</small>`:""}</button>`}
  const doMes=Object.keys(m).filter(k=>k.startsWith(y+"-"+String(mo+1).padStart(2,"0"))).length;
  let det="";
  if(calSel&&m[calSel])det=`<div class="caldet"><b>${calSel.split("-").reverse().join("/")}</b>${m[calSel].map(x=>`<span>${esc(x.nome)} · ${x.min} min</span>`).join("")}</div>`;
  return `<section class="card cal" aria-label="Calendário de treinos">
    <div class="calcab"><button type="button" class="calnav" data-mv="-1" aria-label="Mês anterior">‹</button><h3>${MESES[mo]} ${y}</h3><button type="button" class="calnav" data-mv="1" aria-label="Próximo mês">›</button></div>
    <div class="calres"><span><b>${sequencia(m)}</b> dias seguidos</span><span><b>${doMes}</b> treinos no mês</span></div>
    <div class="calsem">${["S","T","Q","Q","S","S","D"].map(x=>`<span>${x}</span>`).join("")}</div>
    <div class="calgrade">${cel}</div>${det}
    <p class="calleg"><span class="lg feito"></span>feito <span class="lg hoje"></span>hoje <span class="lg plano"></span>próximos do plano</p>
  </section>`;
}
function ligaCalendario(host,cur){
  host.querySelectorAll(".calnav").forEach(b=>b.onclick=()=>{calMes=new Date(calMes.getFullYear(),calMes.getMonth()+ +b.dataset.mv,1);calSel=null;renderProgresso()});
  /* dia futuro do plano abre a prévia no Hoje; dia feito mostra o que foi treinado */
  host.querySelectorAll(".cd[data-k]").forEach(b=>b.onclick=()=>{if(b.dataset.n){const n=+b.dataset.n;selHoje=n===cur?null:n;calSel=null;renderHoje();showTab("hoje");scrollTo(0,0)}else{calSel=calSel===b.dataset.k?null:b.dataset.k;renderProgresso()}});
}

// ---------- monte seu treino ----------
const PEC={golpes:[["1","Jab"],["2","Direto"],["3","Cruzado"],["4","Cruzado de direita"],["5","Upper"],["6","Upper de direita"]],
  defesa:["Esquiva","Pêndulo","Bloqueia","Pull back","Parry","Cobertura","Clinch"],
  pernas:["Avança","Recua","Sai","Passo lateral","Pivô","Saltita"]};
const TRAS=new Set(["2","4","6"]);
let ed=null;  // rascunho do editor
const novoMeu=()=>({rounds:6,work:180,rest:60,sprint:1,warm:true,cool:true,combos:[]});
function meu(){return store.meu||(store.meu=novoMeu())}
/* transforma as peças em texto do app: golpes seguidos viram "1-2-3"; golpe no corpo fica sozinho, "3 no corpo" */
function serial(t){const out=[];let g=[];const fecha=()=>{if(g.length){out.push(g.join("-"));g=[]}};
  t.forEach(p=>{if(p.g){if(p.corpo){fecha();out.push(p.g+" no corpo")}else g.push(p.g)}else{fecha();out.push(p.a)}});fecha();
  return out.map((s,i)=>i?s.charAt(0).toLowerCase()+s.slice(1):s).join(", ").replace(/^(\w)/,c=>c.toUpperCase())}
/* lê a sequência e diz se encaixa; cada aviso pode trazer uma correção de um toque */
function analisa(t){const av=[];const gs=t.filter(p=>p.g);
  if(!t.length)return av;
  if(gs.length>8)av.push({n:"aviso",txt:"Mais de 8 golpes fica difícil de executar e de ouvir. Divida em duas sequências."});
  for(let i=1;i<t.length;i++){const a=t[i-1],b=t[i];
    if(a.g&&b.g&&TRAS.has(a.g)&&TRAS.has(b.g)){av.push({n:"aviso",txt:`${NOME[a.g]} e ${NOME[b.g]} seguidos com a mão de trás desequilibram a base. Coloque um golpe da frente ou uma esquiva entre eles.`,fix:"Colocar esquiva no meio",fn:x=>x.splice(i,0,{a:"Esquiva"})});break}
    if(a.g==="1"&&b.g==="5"){av.push({n:"dica",txt:"O upper da frente logo depois do jab sai de longe. Encaixe um direto antes: Jab, Direto, Upper.",fix:"Colocar o direto",fn:x=>x.splice(i,0,{g:"2"})});break}
    if(a.a==="Clinch"&&b.g){av.push({n:"aviso",txt:"No clinch você está colado no adversário. Saia antes de voltar a bater.",fix:"Colocar a saída",fn:x=>x.splice(i,0,{a:"Sai"})});break}
    if(i>=2&&a.g&&b.g&&a.g===b.g&&t[i-2].g===a.g&&a.g!=="1"){av.push({n:"dica",txt:`Três ${NOME[a.g].toLowerCase()}s seguidos travam o quadril. Alterne com um golpe da outra mão.`,fix:"Trocar o último",fn:x=>{x[i]={g:TRAS.has(a.g)?"3":"2"}}});break}
  }
  const ul=t[t.length-1];
  if(gs.length>=4&&ul.g)av.push({n:"dica",txt:"Depois de uma sequência longa, termine saindo da linha para não ficar parado na frente.",fix:"Terminar com esquiva",fn:x=>x.push({a:"Esquiva"})});
  if(!av.length&&gs.length>=1)av.push({n:"ok",txt:gs.length===1&&t.length===1?"Golpe isolado: bom para trabalhar distância.":"Encaixa bem: a sequência flui de um golpe para o outro."});
  return av;
}
const DURS=[[60,"1:00"],[120,"2:00"],[180,"3:00"]],DESC=[[30,"30 s"],[45,"45 s"],[60,"1:00"]],SPR=[[0,"Não"],[1,"1×"],[2,"2×"],[3,"3×"]];
function seg(id,ops,v){return `<div class="mseg" data-campo="${id}">${ops.map(([k,l])=>`<button type="button" data-v="${k}" aria-pressed="${k===v}">${l}</button>`).join("")}</div>`}
function abreMeu(){ed={...JSON.parse(JSON.stringify(meu())),seq:[],corpo:false};$("meuM").hidden=false;document.body.style.overflow="hidden";pintaMeu()}
function fechaMeu(){$("meuM").hidden=true;document.body.style.overflow="";ed=null}
function pintaMeu(){
  const host=$("meuB"),av=analisa(ed.seq),min=Math.round(((ed.warm?300:0)+ed.rounds*ed.work+(ed.rounds-1)*ed.rest+(ed.sprint?ed.rest+ed.sprint*30+(ed.sprint-1)*30:0)+(ed.cool?180:0))/60);
  host.innerHTML=`
  <section class="mbloco"><h4>Estrutura</h4>
    <div class="mlin"><span>Rounds</span><div class="mstep"><button type="button" data-st="-1" aria-label="Menos rounds">−</button><b>${ed.rounds}</b><button type="button" data-st="1" aria-label="Mais rounds">+</button></div></div>
    <div class="mlin"><span>Duração do round</span>${seg("work",DURS,ed.work)}</div>
    <div class="mlin"><span>Descanso</span>${seg("rest",DESC,ed.rest)}</div>
    <div class="mlin"><span>Sprint de 30 s no fim</span>${seg("sprint",SPR,ed.sprint)}</div>
    <div class="mlin"><span>Aquecimento e volta à calma</span><button type="button" class="switch" role="switch" aria-checked="${ed.warm}" id="mWarm" aria-label="Aquecimento e volta à calma"></button></div>
    <p class="mtot">Total: cerca de <b>${min} min</b></p>
  </section>
  <section class="mbloco"><h4>Monte uma sequência</h4>
    <div class="mseq" aria-live="polite">${ed.seq.length?ed.seq.map(p=>`<span class="${p.g?(TRAS.has(p.g)?"pt":"pf"):"pa"}">${esc(p.g?sw(NOME[p.g])+(p.corpo?" no corpo":""):p.a)}</span>`).join(""):`<em>Toque nos golpes e movimentos abaixo, na ordem.</em>`}</div>
    ${av.map(a=>`<div class="mav ${a.n}"><span>${esc(a.txt)}</span>${a.fix?`<button type="button" data-fix="${av.indexOf(a)}">${esc(a.fix)}</button>`:""}</div>`).join("")}
    <p class="mrot">Golpes <label class="mcorpo"><input type="checkbox" id="mCorpo" ${ed.corpo?"checked":""}> próximo no corpo</label></p>
    <div class="mpal">${PEC.golpes.map(([g,n])=>`<button type="button" class="${TRAS.has(g)?"pt":"pf"}" data-g="${g}">${esc(sw(n))}</button>`).join("")}</div>
    <p class="mrot">Defesa</p><div class="mpal">${PEC.defesa.map(a=>`<button type="button" class="pa" data-a="${a}">${a}</button>`).join("")}</div>
    <p class="mrot">Pernas</p><div class="mpal">${PEC.pernas.map(a=>`<button type="button" class="pa" data-a="${a}">${a}</button>`).join("")}</div>
    <div class="rowbtns"><button type="button" class="btn" id="mDesf"${ed.seq.length?"":" disabled"}>Desfazer</button><button type="button" class="btn" id="mLimpa"${ed.seq.length?"":" disabled"}>Limpar</button><button type="button" class="btn primary" id="mAdd"${ed.seq.some(p=>p.g)?"":" disabled"}>Adicionar</button></div>
  </section>
  <section class="mbloco"><h4>Suas sequências <span>${ed.combos.length}</span></h4>
    ${ed.combos.length?`<ol class="mlist">${ed.combos.map((c,i)=>`<li><span>${esc(sw(nomes(c)))}</span><button type="button" data-rm="${i}" aria-label="Tirar esta sequência">×</button></li>`).join("")}</ol>`:`<p class="note">Nenhuma ainda. Monte acima ou comece com as do seu nível.</p>`}
    <div class="rowbtns"><button type="button" class="btn" id="mNivel">Trazer 6 do meu nível</button>${ed.combos.length?`<button type="button" class="btn" id="mZera">Tirar todas</button>`:""}</div>
  </section>
  <div class="rowbtns mfim"><button type="button" class="btn" id="mCanc">Cancelar</button><button type="button" class="btn primary" id="mSalva">Salvar treino</button></div>`;
  host.querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>{ed.rounds=Math.min(12,Math.max(1,ed.rounds+ +b.dataset.st));pintaMeu()});
  host.querySelectorAll(".mseg").forEach(s=>s.querySelectorAll("button").forEach(b=>b.onclick=()=>{ed[s.dataset.campo]=+b.dataset.v;pintaMeu()}));
  $("mWarm").onclick=()=>{ed.warm=ed.cool=!ed.warm;pintaMeu()};
  $("mCorpo").onchange=e=>{ed.corpo=e.target.checked};
  host.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{ed.seq.push({g:b.dataset.g,corpo:ed.corpo});ed.corpo=false;pintaMeu()});
  host.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{ed.seq.push({a:b.dataset.a});pintaMeu()});
  host.querySelectorAll("[data-fix]").forEach(b=>b.onclick=()=>{av[+b.dataset.fix].fn(ed.seq);pintaMeu()});
  $("mDesf").onclick=()=>{ed.seq.pop();pintaMeu()};$("mLimpa").onclick=()=>{ed.seq=[];pintaMeu()};
  $("mAdd").onclick=()=>{ed.combos.push(serial(ed.seq));ed.seq=[];pintaMeu();toast("Sequência adicionada")};
  host.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>{ed.combos.splice(+b.dataset.rm,1);pintaMeu()});
  $("mNivel").onclick=()=>{const pool=[...new Set(DAY(LV(),nextN()).steps.find(s=>s.k==="round")?.calls||[])].filter(c=>!ed.combos.includes(c));for(let i=0;i<6&&pool.length;i++)ed.combos.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);pintaMeu()};
  const z=$("mZera");if(z)z.onclick=()=>{ed.combos=[];pintaMeu()};
  $("mCanc").onclick=fechaMeu;
  $("mSalva").onclick=()=>{const {seq,corpo,...r}=ed;store.meu=r;save();fechaMeu();renderHoje();toast("Treino salvo")};
}
/* monta o treino personalizado no mesmo formato dos dias do plano */
function diaMeu(){const c=meu(),lv=LV(),every={basico:12,intermediario:8,avancado:5}[lv];
  const calls=c.combos.length?c.combos:[...new Set(DAY(lv,nextN()).steps.find(s=>s.k==="round")?.calls||["1-2"])];
  const steps=[...(c.warm?warmSteps(300):[])];
  for(let r=0;r<c.rounds;r++){steps.push({k:"round",tag:`Round ${r+1} de ${c.rounds}`,title:"Suas sequências",sub:"Técnica limpa, guarda sempre alta",dur:c.work,calls,every});if(r<c.rounds-1)steps.push({k:"rest",tag:"Descanso",title:"Respira e solta os braços",sub:"",dur:c.rest})}
  if(c.sprint){steps.push({k:"rest",tag:"Descanso",title:"Prepara o sprint",sub:"",dur:c.rest});
    for(let j=0;j<c.sprint;j++){steps.push({k:"sprint",tag:`Sprint ${j+1} de ${c.sprint}`,title:"Golpes rápidos",sub:SPRINT[lv].sub,dur:30,calls:SPRINT[lv].calls,every:SPRINT[lv].every});if(j<c.sprint-1)steps.push({k:"rest",tag:"Descanso",title:"Respira fundo",sub:"",dur:30})}}
  if(c.cool)steps.push(...coolSteps(180));
  return{custom:true,lv,n:0,name:"Meu treino",desc:"",week:{name:"Personalizado"},steps,every}}
function meuCard(){const c=store.meu;
  return `<section class="card meu"><h3>Meu treino</h3>
  ${c?`<p class="note">${c.rounds} rounds de ${fmt(c.work)} · descanso ${fmt(c.rest)}${c.sprint?` · ${c.sprint} sprint${c.sprint>1?"s":""} de 30 s`:""} · ${c.combos.length?c.combos.length+" sequências suas":"sequências do seu nível"}</p>`:`<p class="note">Rounds, descanso, sprint e as suas próprias sequências. O app avisa quando um golpe não encaixa e sugere a correção.</p>`}
  <div class="rowbtns"><button type="button" class="btn" id="hMeuEd">${c?"Editar meu treino":"Personalize aqui o seu treino"}</button>${c?`<button type="button" class="btn primary" id="hMeuGo">${ICO.play} Começar</button>`:""}</div></section>`}

// ---------- cronômetro ----------
let P=null,lock=null,pFig=null;
async function wake(){try{lock=await navigator.wakeLock.request("screen")}catch(e){lock=null}}
function start(d){
  const steps=[{k:"prep",tag:"Prepare-se",title:d.name,sub:"Fica na guarda",dur:5},...d.steps];
  P={d,steps,idx:0,left:steps[0].dur,running:true,last:performance.now(),nextCall:0,lastCall:"",said10:false,saidFin:false,lastPip:null};
  $("player").hidden=false;document.body.style.overflow="hidden";heroTok++;
  $("pFig").innerHTML="";pFig=new Fig($("pFig"),{ghost:true,largo:true,label:"Demonstração do movimento"});
  wake();enter();loop();avisaArena();
}
function figFor(s){
  if(s.k==="cond")return ANIM[COND_AK[s.title]]||ANIM.base;
  if(s.k==="warm")return ANIM[WARM_AK[s.title]]||ANIM.base;
  if(s.k==="round"||s.k==="prep")return ANIM.base;
  if(s.k==="sprint")return comboAnim("Rajada!");
  return ANIM.respira;
}
function enter(){
  const s=P.steps[P.idx];P.left=s.dur;P.said10=false;P.saidFin=false;P.nextCall=s.calls?s.dur-4:0;$("pCall").textContent="";
  $("player").className="player"+(["round","rest","cond","sprint"].includes(s.k)?" k-"+s.k:"");
  $("pTag").textContent=s.tag;$("pTitle").textContent=sw(nomes(s.title));$("pSub").textContent=s.sub||"";
  const n=P.steps[P.idx+1];$("pNext").textContent=n?`A seguir: ${nomes(n.title)} (${fmt(n.dur)})`:"Último bloco";
  $("pDay").textContent=P.d.custom?"Meu treino":`Dia ${P.d.n} · ${P.d.name}`;
  if(pFig){pFig.opt.saco=s.k==="round"||s.k==="sprint";pFig.play(figFor(s),{force:true})}
  const ant=P.steps[P.idx-1];if(ant&&(ant.k==="round"||ant.k==="sprint"))gongo(3);
  if(s.k==="round"){setTimeout(()=>gongo(1),ant&&(ant.k==="round"||ant.k==="sprint")?1300:0);speak(s.title)}else if(s.k==="sprint"){gongo(1);speak("Sprint! Golpes rápidos, no máximo")}else if(s.k==="cond"){pip();speak(s.title)}else if(s.k==="rest"&&P.idx>0&&!(ant&&(ant.k==="round"||ant.k==="sprint"))){tone(660,.4)}
  paint();
}
function paint(){
  const s=P.steps[P.idx];$("pTime").textContent=fmt(P.left);
  const all=P.steps.reduce((a,x)=>a+x.dur,0),past=P.steps.slice(0,P.idx).reduce((a,x)=>a+x.dur,0)+(s.dur-P.left);
  $("pBar").style.width=(past/all*100)+"%";$("pLeft").textContent=`Falta ${fmt(all-past)}`;
  $("bPlay").textContent=P.ended?"Fechar":P.running?"Pausar":"Continuar";
}
function call(t){t=sw(t);const c=$("pCall");c.textContent=sw(nomes(t));c.classList.remove("flash");void c.offsetWidth;c.classList.add("flash");speak(t);
  if(pFig)pFig.play(comboAnim(t),{loop:false,force:true,onend:()=>{if(P&&["round","sprint"].includes(P.steps[P.idx].k))pFig.play(P.steps[P.idx].k==="sprint"?comboAnim("Rajada!"):ANIM.base,{force:true})}})}
function loop(){
  if(!P)return;const now=performance.now(),dt=(now-P.last)/1000;P.last=now;
  if(P.running&&!P.ended){
    const s=P.steps[P.idx];P.left-=dt;
    if(s.calls&&P.left<=P.nextCall&&P.left>3){
      if(s.finish&&P.left<=s.finish){if(!P.saidFin){P.saidFin=true;call("Ritmo máximo!")}}
      else{let t;do{t=s.calls[Math.floor(Math.random()*s.calls.length)]}while(t===P.lastCall&&s.calls.length>1);P.lastCall=t;call(t)}
      P.nextCall=P.left-s.every-tempoExtra(P.lastCall);
    }
    if(!P.said10&&P.left<=10&&(s.k==="round"||s.k==="sprint")){P.said10=true;claque()}
    if(P.left<=3.05&&P.left>0&&s.k!=="round"&&s.k!=="sprint"&&Math.ceil(P.left)!==P.lastPip){P.lastPip=Math.ceil(P.left);pip()}
    if(P.left<=0){if(P.idx<P.steps.length-1){P.idx++;enter()}else{finish();return}}
  }
  paint();requestAnimationFrame(loop);
}
function finish(){gongo(3);speak("Treino concluído. Bom trabalho!");if(P.d.custom)(store.hist=store.hist||[]).push({date:today(),min:Math.round(total(P.d)/60),name:"Meu treino"});else store.prog[P.d.lv][P.d.n]={date:today(),min:Math.round(total(P.d)/60)};save();
  $("pTag").textContent="Treino concluído";$("pTitle").textContent="Bom trabalho, campeão";$("pSub").textContent=P.d.custom?"Treino marcado no calendário.":"Dia "+P.d.n+" marcado como feito. Amanhã tem o próximo.";$("pTime").textContent="0:00";$("pCall").textContent="";$("pNext").textContent="";$("pBar").style.width="100%";
  P.running=false;P.ended=true;$("player").className="player";if(pFig)pFig.play(ANIM.pular,{force:true});paint();selHoje=null;selPlan=nextN();renderAll()}
function exit(){P=null;setTimeout(avisaArena,0);$("player").hidden=true;document.body.style.overflow="";if(pFig){pFig.stop();pFig=null}try{speechSynthesis.cancel()}catch(e){}try{lock&&lock.release()}catch(e){}renderHoje()}
$("bPlay").onclick=()=>{if(!P)return;if(P.ended){exit();return}P.running=!P.running;P.last=performance.now();if(pFig)pFig.setPaused(!P.running);if(P.running)wake();paint()};
$("bNext").onclick=()=>{if(!P||P.ended)return;if(P.idx<P.steps.length-1){P.idx++;enter()}else finish()};
$("bPrev").onclick=()=>{if(!P||P.ended)return;if(P.steps[P.idx].dur-P.left>3||P.idx===0){enter()}else{P.idx--;enter()}};
$("bExit").onclick=exit;
document.addEventListener("visibilitychange",()=>{if(P&&P.running&&document.visibilityState==="visible")wake()});

curTab=TABS.includes(location.hash.slice(1))?location.hash.slice(1):"hoje";
/* o cenário da academia: no fundo das abas e, escurecido, atrás do cronômetro */
$("fundoAc").innerHTML=cenaRua();$("pFundo").innerHTML=cenaRua().replace('class="atores"','class="vazio"');
renderAll();
window.RF={LEVELS,FOCI,GUIDE,DAY,ANIM,TECH,comboAnim};

/* ---------- instalar o app ---------- */
  if("serviceWorker" in navigator&&location.protocol.startsWith("http")){window.addEventListener("load",()=>{/* versão nova publicada: recarrega uma vez, sozinha */const tinha=!!navigator.serviceWorker.controller;let rec=false;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(tinha&&!rec){rec=true;location.reload()}});navigator.serviceWorker.register("../sw.js",{scope:"../"}).then(r=>r.update()).catch(()=>{})})}
  let dp=null;
  const sync=()=>{const b=document.getElementById("bInstall");if(b)b.hidden=!dp};
  window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();dp=e;sync()});
  window.addEventListener("appinstalled",()=>{dp=null;sync()});
  document.addEventListener("click",async e=>{if(e.target&&e.target.id==="bInstall"&&dp){dp.prompt();try{await dp.userChoice}catch(_){}dp=null;sync()}});
  const t=document.getElementById("cfgBody");if(t)new MutationObserver(sync).observe(t,{childList:true});
