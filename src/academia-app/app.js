/* Academia do Arena: treinos de academia e de calistenia em três níveis, com o player de séries e descansos. */
import { BASE, VOLTA_CALMA } from "./treinos.js";
import { ILUS, CREDITO, PARECIDO } from "./ilus.js";
import { FAM, PROPRIO, familia, desenho, enquadra, VIEW } from "./movimentos.js";
import { grupoDe } from "./alternativas.js";

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const NIV = [["iniciante", "Iniciante"], ["intermediario", "Intermediário"], ["avancado", "Avançado"]];
const MODOS = [["convencional", "Academia"], ["calistenia", "Calistenia"]];
const ISO = new Set(["prancha", "parede", "lsit", "pendura", "pescoco", "parada"]);
const SO1 = new Set(["Pendurar na barra"]);
const CORES = [["Limão", "#c8ff2e"], ["Ciano", "#22e3ff"], ["Laranja", "#ff7a1a"], ["Rosa", "#ff3d8b"], ["Lilás", "#a66bff"], ["Vermelho", "#ff3b30"], ["Azul", "#3d7bff"], ["Dourado", "#ffc533"], ["Menta", "#3dffb0"], ["Branco", "#f2f2f2"]];
const LUPA = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>`;

/* ---------- dados salvos ---------- */
const CHAVE = "arena-academia";
const st = Object.assign({ modo: "convencional", nivel: "iniciante", cor: "#c8ff2e", forma: "padrao", hist: [], meu: {}, hoje: null }, ler());
function ler() { try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { return {}; } }
function salva() { try { localStorage.setItem(CHAVE, JSON.stringify({ modo: st.modo, nivel: st.nivel, cor: st.cor, forma: st.forma, hist: st.hist, meu: st.meu, hoje: st.hoje })); } catch (e) {} }
let aba = "hoje", dia = null, abertoAnel = null, mesCal = null, termo = "";

/* ---------- utilidades ---------- */
const chaveMeu = () => st.modo + "|" + st.nivel;
const plano = () => BASE[st.modo].niveis[st.nivel];
const diasDe = () => st.meu[chaveMeu()] || plano().dias;
const nSeries = (sr) => parseInt(sr) || 3;
const segs = (t) => { const m = String(t).match(/(\d+)\s*(min|s)/); return m ? (m[2] === "min" ? +m[1] * 60 : +m[1]) : 60; };
const hojeISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const minutos = (exs) => Math.round(10 + 15 + exs.reduce((a, it) => a + nSeries(it[1]) * (45 + segs(it[2])), 0) / 60);
/* "0107:2" = uma imagem só (a de número 2); sem ilustração, o desenho a traço do app */
const fig = (n, i) => { const il = ILUS[n]; if (!il) return `<svg viewBox="${VIEW}" aria-hidden="true">${desenho(familia(n))[i - 1]}</svg>`;
  const [id, so] = il.split(":"); return `<img src="ilus/${id}-${so || i}.png" alt="" loading="lazy">`; };
/* exercícios mostrados numa imagem só: segurar uma posição */
const imagemUnica = (n) => SO1.has(n) || (ILUS[n] || "").includes(":") || (!ILUS[n] && ISO.has(familia(n)));
const ajusta = (raiz) => $$("svg", raiz).forEach((s) => s.closest(".min,.fig") && enquadra(s));
/* o treino sugerido é o seguinte ao último feito neste modo e nível */
function sugerido() {
  const ds = diasDe(), ult = [...st.hist].reverse().find((h) => h.modo === st.modo && h.nivel === st.nivel);
  if (!ult) return 0;
  const i = ds.findIndex((d) => d.id === ult.dia);
  return ult.data === hojeISO() ? Math.max(0, i) : (i + 1) % ds.length;
}
function aplicaVisual() {
  const r = document.documentElement.style, n = parseInt(st.cor.slice(1), 16);
  r.setProperty("--ac", st.cor); r.setProperty("--ac-tx", (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) > 140 ? "#050505" : "#ffffff");
  document.body.classList.remove("padrao", "pilula", "reto"); document.body.classList.add(st.forma);
  $('meta[name=theme-color]').content = "#050505";
}
function avisaArena() { try { parent.postMessage({ academia: { aba, player: !$("#play").hidden } }, "*"); } catch (e) {} }

/* ---------- trocas de hoje: aparelho ocupado, faz outro do mesmo músculo ---------- */
const chaveDia = (D) => chaveMeu() + "|" + D.id;
function trocasDe(D) { const h = st.hoje; return h && h.data === hojeISO() && h.k === chaveDia(D) ? h.t : {}; }
/* a lista do dia já com as trocas: mantém séries e descanso do original */
function exsDoDia(D) {
  const t = trocasDe(D);
  return D.ex.map((it, i) => { if (!t[i]) return it; const g = grupoDe(it[0], st.modo); return [t[i], it[1], it[2], g ? g.musc : it[3], it[0]]; });
}
function trocaHoje(D, i, nome) {
  if (!st.hoje || st.hoje.data !== hojeISO() || st.hoje.k !== chaveDia(D)) st.hoje = { data: hojeISO(), k: chaveDia(D), t: {} };
  if (nome === D.ex[i][0]) delete st.hoje.t[i]; else st.hoje.t[i] = nome;
  salva();
}
function trocaSempre(D, i, nome) {
  const ds = JSON.parse(JSON.stringify(diasDe())), k = ds.findIndex((d) => d.id === D.id), g = grupoDe(nome, st.modo);
  ds[k].ex[i] = [nome, ds[k].ex[i][1], ds[k].ex[i][2], g ? g.musc : ds[k].ex[i][3]];
  st.meu[chaveMeu()] = ds; if (st.hoje && st.hoje.k === chaveDia(D)) delete st.hoje.t[i]; salva();
}

/* ---------- telas ---------- */
function topo(comVoltar) {
  return `<div class="topo">${comVoltar ? `<button class="voltar" data-a="arena">← Arena</button>` : "<span></span>"}<button class="pincel" data-a="visual" aria-label="Personalizar cores e botões"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.9 1.2-1.8-.5-1.1.2-2.2 1.4-2.2H17a4 4 0 0 0 4-4c0-5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7.5" r="1.2"/><circle cx="15" cy="8" r="1.2"/></svg></button></div>
  <div class="marca"><h1>Acade<b>mia</b></h1><button class="info" data-a="info" aria-label="Como funciona">!</button></div>`;
}
const seletores = () => {
  const ni = NIV.findIndex((x) => x[0] === st.nivel);
  return `<div class="modo" role="group" aria-label="Modalidade">${MODOS.map(([k, n]) => `<button data-a="modo" data-k="${k}" aria-pressed="${k === st.modo}">${n}</button>`).join("")}</div>
  <div class="niv" role="group" aria-label="Nível">${NIV.map(([k, n], i) => `<button data-a="niv" data-k="${k}" aria-pressed="${k === st.nivel}" class="${i < ni ? "ant" : ""}">${n}</button>`).join("")}</div>`;
};
const itemHoje = (it, i) => `<li><span class="min">${fig(it[0], 2)}</span><div><b>${esc(it[0])}</b><em>${esc(it[1])}</em> <small>· descanso ${esc(it[2])}</small>${it[4] ? `<span class="trocado">trocado hoje · era ${esc(it[4])} <button data-a="desfaz" data-i="${i}">desfazer</button></span>` : ""}<button class="opc" data-a="opcoes" data-i="${i}">⇄ Outras opções</button></div><button class="lupa" data-a="ver" data-ex="${esc(it[0])}" data-sr="${esc(it[1])}" data-de="${esc(it[2])}" data-mu="${esc(it[3])}" aria-label="Ver o movimento de ${esc(it[0])}">${LUPA}</button></li>`;
const item = (it) => `<li><span class="min">${fig(it[0], 2)}</span><div><b>${esc(it[0])}</b><em>${esc(it[1])}</em> <small>· descanso ${esc(it[2])}</small></div><button class="lupa" data-a="ver" data-ex="${esc(it[0])}" data-sr="${esc(it[1])}" data-de="${esc(it[2])}" data-mu="${esc(it[3])}" aria-label="Ver o movimento de ${esc(it[0])}">${LUPA}</button></li>`;

function telaHoje() {
  const ds = diasDe(); if (dia == null || dia >= ds.length) dia = sugerido();
  const D = ds[dia], exs = exsDoDia(D), nS = exs.reduce((a, it) => a + nSeries(it[1]), 0), min = minutos(exs);
  const feitoHoje = st.hist.some((h) => h.data === hojeISO() && h.modo === st.modo && h.nivel === st.nivel && h.dia === D.id);
  const anel = (txt, p) => `<i style="background:radial-gradient(var(--p1) 60%,transparent 61%),conic-gradient(var(--ac) 0 ${p}%,#262626 0)">${txt}</i>`;
  const ab = (k) => `aria-expanded="${abertoAnel === k}"`;
  let det = "";
  if (abertoAnel === "series") det = `<b>Séries do treino ${esc(D.id)}</b><ul>${exs.map((it) => `<li><span>${esc(it[0])}</span><span>${esc(it[1])}</span></li>`).join("")}</ul>`;
  else if (abertoAnel === "min") { const tr = Math.round(exs.reduce((a, it) => a + nSeries(it[1]) * (45 + segs(it[2])), 0) / 60);
    det = `<b>Como o tempo se divide</b><ul><li><span>Aquecimento</span><span>~5 min</span></li><li><span>Exercícios e descansos</span><span>~${tr} min</span></li><li><span>Cardio</span><span>~15 min</span></li><li><span>Volta à calma</span><span>~5 min</span></li></ul>`; }
  else if (abertoAnel === "cardio") det = `<b>Cardio de hoje</b><p>${esc(D.cardio || plano().resumo.cardio)}</p>`;
  return topo(true) + seletores() + `
  <section class="card" aria-label="Treino de hoje"><small>${feitoHoje ? "Feito hoje ✓ · " : "Hoje · "}treino ${esc(D.id)}</small><h3>${esc(D.nome)}</h3>
    <div class="aneis"><button data-a="anel" data-k="series" ${ab("series")}>${anel(nS, 100)}séries<em>toque para ver</em></button><button data-a="anel" data-k="min" ${ab("min")}>${anel("~" + min, 72)}minutos<em>toque para ver</em></button><button data-a="anel" data-k="cardio" ${ab("cardio")}>${anel("✓", 45)}cardio<em>toque para ver</em></button></div>
    ${det ? `<div class="det">${det}</div>` : ""}</section>
  <div class="dias" role="group" aria-label="Treino do dia">${ds.map((d, i) => `<button data-a="dia" data-i="${i}" aria-pressed="${i === dia}" class="${st.hist.some((h) => h.data === hojeISO() && h.modo === st.modo && h.nivel === st.nivel && h.dia === d.id) ? "feito" : ""}">${esc(d.id)}</button>`).join("")}</div>
  ${st.meu[chaveMeu()] ? `<p class="aviso">Este é o <b>seu treino personalizado</b>. Para voltar ao original, vá em Plano.</p>` : ""}
  <div class="extra"><b>Aquecimento</b><span>${esc(plano().aquecimento)}</span></div>
  <ul class="lista">${exs.map(itemHoje).join("")}</ul>
  <div class="extra"><b>Volta à calma</b><span>${esc(VOLTA_CALMA)}</span></div>
  <p class="sub" style="margin-top:14px">Toque no ▶ embaixo para começar.</p>`;
}

function telaPlano() {
  const N = plano(), R = N.resumo, ds = diasDe(), nd = ds.length;
  const treina = nd >= 6 ? [0, 1, 2, 3, 4, 5] : nd === 5 ? [0, 1, 2, 3, 4] : nd === 4 ? [0, 1, 3, 4] : [0, 2, 4];
  return topo(false) + `<h2 class="tit">Plano</h2><p class="sub">${esc(BASE[st.modo].sub)}</p>` + seletores() + `
  <div class="semana" style="margin-top:16px" aria-label="Semana de exemplo">${["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => `<span class="${treina.includes(i) ? "t" : ""}"><i>${treina.includes(i) ? esc(ds[treina.indexOf(i)].id) : "·"}</i>${d}</span>`).join("")}</div>
  <div class="res">${[["Frequência", R.freq], ["Divisão", R.divisao], ["Séries", R.series], ["Descanso", R.descanso], ["Cardio", R.cardio], ["Como evoluir", R.progressao]].map(([a, b]) => `<div><small>${a}</small>${esc(b)}</div>`).join("")}</div>
  ${ds.map((d, i) => `<article class="pdia"><header><span class="l">${esc(d.id)}</span><div><h3>${esc(d.nome)}${st.meu[chaveMeu()] ? `<span class="meu">seu</span>` : ""}</h3><small>${d.ex.length} exercícios · ~${minutos(d.ex)} min</small></div></header>
    <ol>${d.ex.map((it) => `<li>${esc(it[0])} · <span>${esc(it[1])}</span></li>`).join("")}</ol>
    <button class="bt" data-a="editar" data-i="${i}">Personalizar este treino</button></article>`).join("")}
  ${st.meu[chaveMeu()] ? `<div style="padding:0 14px 10px"><button class="bt" style="width:100%;padding:12px;border-radius:14px;background:#2a1a1a;color:#ff8a7a;font-weight:800" data-a="restaura">Voltar ao treino original</button></div>` : ""}`;
}

function catalogo() {
  const m = new Map();
  for (const [k, nome] of MODOS) for (const nv of Object.values(BASE[k].niveis)) for (const d of nv.dias) for (const it of d.ex)
    if (!/^(circuito|par:|bi-set|\d+ rounds)/i.test(it[0]) && !m.has(it[0])) m.set(it[0], { it, modo: nome, grupo: it[3].split(/,| e /)[0].trim() });
  return [...m.values()];
}
function telaExercicios() {
  const t = termo.toLowerCase(), todos = catalogo().filter((x) => !t || (x.it[0] + " " + x.it[3]).toLowerCase().includes(t));
  const grupos = {}; for (const x of todos) (grupos[x.grupo] ||= []).push(x);
  return topo(false) + `<h2 class="tit">Exercícios</h2><p class="sub">Todos os movimentos da Academia e da Calistenia. Toque na lupa para ver como se faz.</p>
  <div class="busca"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg><input id="busca" type="search" placeholder="Buscar: supino, costas, prancha…" value="${esc(termo)}" aria-label="Buscar exercício"></div>
  <div id="resBusca">${listaCatalogo(grupos)}</div>`;
}
function listaCatalogo(grupos) {
  const ks = Object.keys(grupos).sort((a, b) => a.localeCompare(b, "pt"));
  if (!ks.length) return `<p class="vazio">Nenhum exercício com esse nome.</p>`;
  return ks.map((g) => `<p class="grupo">${esc(g)} · ${grupos[g].length}</p><ul class="lista">${grupos[g].map((x) => item(x.it)).join("")}</ul>`).join("");
}

function telaEvolucao() {
  const agora = new Date(); mesCal ||= [agora.getFullYear(), agora.getMonth()];
  const [ano, mes] = mesCal, ini = new Date(ano, mes, 1), dias = new Date(ano, mes + 1, 0).getDate(), pula = (ini.getDay() + 6) % 7;
  const pref = `${ano}-${String(mes + 1).padStart(2, "0")}`, doMes = st.hist.filter((h) => h.data.startsWith(pref));
  const feitos = new Set(doMes.map((h) => h.data));
  /* semanas seguidas com pelo menos um treino */
  const semana = (iso) => { const d = new Date(iso + "T12:00"); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.toISOString().slice(0, 10); };
  const sems = new Set(st.hist.map((h) => semana(h.data))); let seq = 0; const c = new Date(); c.setDate(c.getDate() - ((c.getDay() + 6) % 7));
  if (!sems.has(c.toISOString().slice(0, 10))) c.setDate(c.getDate() - 7);
  while (sems.has(c.toISOString().slice(0, 10))) { seq++; c.setDate(c.getDate() - 7); }
  const nm = ini.toLocaleDateString("pt-BR", { month: "long" }), nomeMes = nm[0].toUpperCase() + nm.slice(1) + " de " + ano;
  return topo(false) + `<h2 class="tit">Evolução</h2><p class="sub">Cada treino concluído no ▶ fica marcado aqui.</p>
  <div class="nums"><div><b>${doMes.length}</b><small>treinos no mês</small></div><div><b>${doMes.reduce((a, h) => a + h.series, 0)}</b><small>séries no mês</small></div><div><b>${seq}</b><small>semanas seguidas</small></div></div>
  ${pesoHTML()}
  <section class="cal" aria-label="Calendário"><header><button data-a="mes" data-d="-1" aria-label="Mês anterior">‹</button><b>${esc(nomeMes)}</b><button data-a="mes" data-d="1" aria-label="Próximo mês">›</button></header>
    <div class="g">${["S", "T", "Q", "Q", "S", "S", "D"].map((d) => `<small>${d}</small>`).join("")}${"<span></span>".repeat(pula)}${Array.from({ length: dias }, (_, i) => { const iso = `${pref}-${String(i + 1).padStart(2, "0")}`; return `<span class="${feitos.has(iso) ? "f" : ""} ${iso === hojeISO() ? "h" : ""}">${i + 1}</span>`; }).join("")}</div></section>
  ${st.hist.length ? `<p class="grupo">Últimos treinos</p><ul class="hist">${[...st.hist].reverse().slice(0, 12).map((h) => `<li><span><b>Treino ${esc(h.dia)}</b> · ${esc(h.nome)}<br><small>${MODOS.find((m) => m[0] === h.modo)?.[1] || ""} · ${NIV.find((n) => n[0] === h.nivel)?.[1] || ""}</small></span><small>${new Date(h.data + "T12:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })}<br>${h.series} séries</small></li>`).join("")}</ul>` : `<p class="vazio">Nenhum treino ainda. O primeiro começa no ▶.</p>`}`;
}

/* ---------- peso: o mesmo registro do Shadowboxing ---------- */
const lePeso = () => { try { return JSON.parse(localStorage.getItem("arena-peso")) || []; } catch (e) { return []; } };
const kgF = (v) => (Math.round(v * 10) / 10).toLocaleString("pt-BR");
const dm = (iso) => iso.split("-").reverse().slice(0, 2).join("/");
function pesoHTML() {
  const P = lePeso(), ini = P[0], ult = P[P.length - 1], dif = ini ? ult.kg - ini.kg : 0;
  let graf = "";
  if (P.length > 1) { const ks = P.map((p) => p.kg), mn = Math.min(...ks), r = Math.max(...ks) - mn || 1;
    graf = `<svg viewBox="-4 0 308 70" class="pgraf" aria-hidden="true"><polyline points="${P.map((p, i) => `${(i / (P.length - 1) * 300).toFixed(1)},${(64 - (p.kg - mn) / r * 58).toFixed(1)}`).join(" ")}" fill="none" stroke="var(--ac)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`; }
  return `<section class="peso" aria-label="Peso"><h3>Peso</h3>${ini ? `<div class="pnums"><span><small>Início</small><b>${kgF(ini.kg)}</b><i>kg · ${dm(ini.data)}</i></span><span><small>Agora</small><b>${kgF(ult.kg)}</b><i>kg · ${dm(ult.data)}</i></span><span><small>Diferença</small><b>${dif > 0 ? "+" : ""}${kgF(dif)}</b><i>kg · ${P.length} registros</i></span></div>${graf}` : `<p class="sub" style="margin:0 0 10px">Registre seu peso para acompanhar a evolução. Vale para a Academia e para o Shadowboxing.</p>`}
    <form class="pform" id="pForm"><input id="pKg" type="number" inputmode="decimal" step="0.1" min="25" max="300" placeholder="Seu peso hoje (kg)" aria-label="Peso em quilos"><button type="submit">Registrar</button></form><p class="pmsg" id="pMsg" role="status"></p></section>`;
}
function pinta() {
  const app = $("#app");
  app.innerHTML = aba === "hoje" ? telaHoje() : aba === "plano" ? telaPlano() : aba === "exercicios" ? telaExercicios() : telaEvolucao();
  ajusta(app);
  $$("#nav [data-aba]").forEach((b) => b.dataset.aba === aba ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  const pf = $("#pForm"); if (pf) pf.onsubmit = (e) => { e.preventDefault(); const v = parseFloat(String($("#pKg").value).replace(",", "."));
    if (!(v >= 25 && v <= 300)) { $("#pMsg").textContent = "Digite um peso entre 25 e 300 kg."; return; }
    const P = lePeso().filter((p) => p.data !== hojeISO()); P.push({ data: hojeISO(), kg: v }); P.sort((a, b) => a.data < b.data ? -1 : 1);
    try { localStorage.setItem("arena-peso", JSON.stringify(P)); } catch (er) {} pinta(); };
  const bu = $("#busca"); if (bu) bu.oninput = () => { termo = bu.value; const t = termo.toLowerCase(); const g = {}; for (const x of catalogo().filter((x) => !t || (x.it[0] + " " + x.it[3]).toLowerCase().includes(t))) (g[x.grupo] ||= []).push(x); $("#resBusca").innerHTML = listaCatalogo(g); ajusta($("#resBusca")); };
  avisaArena();
}

/* ---------- janelas ---------- */
function janela(html, onclick) {
  const j = $("#janela");
  j.innerHTML = `<div class="veu" role="dialog" aria-modal="true"><div class="fol">${html}<button class="fecha" data-j="fecha">Fechar</button></div></div>`;
  ajusta(j); document.body.style.overflow = "hidden";
  const veu = $(".veu", j);
  veu.onclick = (e) => { if (e.target === veu || e.target.closest("[data-j=fecha]")) return fechaJanela(); onclick && onclick(e); };
  $(".fecha", j).focus();
}
function fechaJanela() { $("#janela").innerHTML = ""; document.body.style.overflow = ""; }

function verMovimento(b, volta) {
  const nome = b.dataset.ex, fam = familia(nome), info = PROPRIO[nome] || FAM[fam], il = ILUS[nome], parado = imagemUnica(nome);
  janela(`<h4>${esc(nome)}</h4><small>${esc(b.dataset.mu)} · ${esc(b.dataset.sr)} · descanso ${esc(b.dataset.de)}</small>
    <div class="pares ${parado ? "so" : ""}"><figure><div class="fig">${fig(nome, 1)}</div><figcaption>${parado ? "Segure assim" : "Início"}</figcaption></figure>${parado ? "" : `<span aria-hidden="true">→</span><figure><div class="fig">${fig(nome, 2)}</div><figcaption>Fim</figcaption></figure>`}</div>
    ${PARECIDO[nome] ? `<p class="parecido"><b>Imagem de um movimento parecido.</b> ${esc(PARECIDO[nome])}</p>` : ""}
    <p class="cred">${il ? CREDITO : "Desenho feito para o app"}</p>
    <ol class="passos">${info.passos.map((p) => `<li>${esc(p)}</li>`).join("")}</ol><div class="cuid"><b>Cuidado:</b> ${esc(info.cuidado)}</div>${volta ? `<button class="fecha" data-j="volta" style="background:#222;color:var(--tx);margin-right:6px">← Outras opções</button>` : ""}`, volta ? (e) => { if (e.target.closest("[data-j=volta]")) volta(); } : null);
  $$("#janela .fig svg").forEach(enquadra);
}
function info() {
  const R = plano().resumo;
  janela(`<h4>Como funciona</h4><p><b>${esc(BASE[st.modo].nome === "Convencional" ? "Academia" : BASE[st.modo].nome)} · ${NIV.find((n) => n[0] === st.nivel)[1]}</b></p>
    <p>${esc(R.freq)}. ${esc(R.series)}, descanso de ${esc(R.descanso)}.</p>
    <p>Os treinos se revezam (${diasDe().map((d) => d.id).join(", ")}): o app já sugere o próximo. Toque na lupa de qualquer exercício para ver o movimento, do início ao fim, e o passo a passo.</p>
    <p>No ▶ o app conduz o treino: você faz a série, toca em "Fiz a série" e ele conta o descanso.</p>
    <p><b>Como evoluir:</b> ${esc(R.progressao)}</p>
    <p style="color:var(--mu);font-size:13px">Sentiu dor (e não cansaço), pare o exercício. Na dúvida, procure um profissional de educação física.</p>`);
}
function visual() {
  const html = () => `<h4>Seu visual</h4><p class="rot">Cor de destaque</p>
    <div class="cores">${CORES.map(([n, c]) => `<button data-cor="${c}" aria-pressed="${c === st.cor}" aria-label="${n}" title="${n}" style="background:${c}"></button>`).join("")}<label title="Qualquer cor" aria-label="Escolher qualquer cor"><input type="color" id="corLivre" value="${st.cor}"></label></div>
    <p style="color:var(--mu);font-size:13px">${esc(CORES.find((c) => c[1] === st.cor)?.[0] || st.cor.toUpperCase())}</p>
    <p class="rot">Botões</p><div class="formas">${[["padrao", "Padrão"], ["pilula", "Redondos"], ["reto", "Retos"]].map(([k, n]) => `<button data-forma="${k}" aria-pressed="${k === st.forma}">${n}</button>`).join("")}</div>`;
  const liga = () => { const i = $("#corLivre"); if (i) i.oninput = () => { st.cor = i.value; salva(); aplicaVisual(); }; i && (i.onchange = () => redesenha()); };
  const redesenha = () => { $("#janela .fol").innerHTML = html() + `<button class="fecha" data-j="fecha">Fechar</button>`; liga(); };
  janela(html(), (e) => {
    const c = e.target.closest("[data-cor]"), f = e.target.closest("[data-forma]");
    if (c) { st.cor = c.dataset.cor; salva(); aplicaVisual(); redesenha(); }
    if (f) { st.forma = f.dataset.forma; salva(); aplicaVisual(); redesenha(); }
  });
  liga();
}

/* ---------- grupo muscular principal de cada exercício (o primeiro músculo citado) ---------- */
const CATS = [["pernas", /coxa|glúteo|posterior|perna|quadríceps|panturrilha|adutor/], ["costas", /costas|dorsal|trapézio/], ["bíceps", /bíceps/], ["peito", /peito|peitoral/],
  ["ombros", /ombro|deltoide/], ["tríceps", /tríceps/], ["antebraço", /antebraço|punho|pegada/], ["core", /abdômen|core|oblíquo|lombar|corpo todo/]];
function categoria(musc) {
  const t = String(musc).toLowerCase(); let melhor = null, pos = 1e9;
  for (const [c, re] of CATS) { const m = t.match(re); if (m && m.index < pos) { pos = m.index; melhor = c; } }
  return melhor || "core";
}
const LIVRES = new Set(["core", "antebraço"]);  // abdômen e antebraço cabem em qualquer dia
/* o foco de cada dia sai dos exercícios do plano original */
const focoDe = (d) => new Set(d.ex.map((it) => categoria(it[3])));
function foraDoFoco(it, foco) { const c = categoria(it[3]); return !LIVRES.has(c) && !foco.has(c) ? c : null; }

/* ---------- outras opções para um exercício ---------- */
function opcoes(i, noPlayer) {
  const ds = diasDe(), D = ds[dia], atual = exsDoDia(D)[i], orig = D.ex[i], g = grupoDe(orig[0], st.modo);
  const noDia = new Set(exsDoDia(D).map((it) => it[0]));
  const lista = g ? g.ops.filter((o) => o[0] !== atual[0] && (!noDia.has(o[0]) || o[0] === orig[0])) : [];
  if (atual[0] !== orig[0] && !lista.some((o) => o[0] === orig[0])) lista.unshift([orig[0], "o do plano"]);
  const card = ([n, eq]) => `<li><span class="min">${fig(n, 2)}</span><div><b>${esc(n)}</b><small class="eq">${esc(n === orig[0] ? "o original do plano" : eq)}</small>
    <div class="usa"><button data-o="hoje" data-n="${esc(n)}">Usar hoje</button>${noPlayer ? "" : `<button data-o="sempre" data-n="${esc(n)}">Sempre</button>`}</div></div>
    <button class="lupa" data-o="ver" data-n="${esc(n)}" aria-label="Ver o movimento de ${esc(n)}">${LUPA}</button></li>`;
  janela(`<h4>Outras opções</h4><small>${esc(atual[0])}${g ? ` · ${esc(g.musc.toLowerCase())}` : ""}</small>
    <p class="sub" style="margin:8px 0 0">Aparelho ocupado ou sem o equipamento? Estes trabalham o mesmo músculo. As séries e o descanso continuam os mesmos.</p>
    ${lista.length ? `<ul class="lista alt">${lista.map(card).join("")}</ul>` : `<p class="vazio">Ainda não há outras opções para este exercício.</p>`}
    ${noPlayer ? "" : `<p class="cred" style="margin-top:8px">"Usar hoje" vale só para o treino de hoje. "Sempre" troca no seu plano.</p>`}`, (e) => {
    const b = e.target.closest("[data-o]"); if (!b) return; const n = b.dataset.n;
    if (b.dataset.o === "ver") { const g2 = grupoDe(n, st.modo); return verMovimento({ dataset: { ex: n, mu: g2 ? g2.musc : orig[3], sr: orig[1], de: orig[2] } }, () => opcoes(i, noPlayer)); }
    if (b.dataset.o === "hoje") trocaHoje(D, i, n); else trocaSempre(D, i, n);
    fechaJanela(); if (noPlayer) noPlayer(n); else pinta();
  });
}

/* ---------- personalizar um treino ---------- */
function editar(i) {
  const ds = JSON.parse(JSON.stringify(diasDe())), D = ds[i];
  const cat = catalogo(), base = plano().dias, foco = focoDe(base[i] || D);
  /* em que outro treino aquele músculo é o foco */
  const casa = (c) => base.map((d, k) => [d, k]).filter(([d, k]) => k !== i && focoDe(d).has(c));
  const conselho = () => {
    const n = D.ex.length, s = D.ex.reduce((a, it) => a + nSeries(it[1]), 0);
    if (n < 3) return [`Poucos exercícios: com ${n}, o treino fica curto. O ideal é de 4 a 8.`, true];
    if (n > 9) return [`São ${n} exercícios: o treino passa de ~${minutos(D.ex)} min. Pense em tirar algum.`, true];
    if (s > 26) return [`${s} séries é muito volume para um dia só. Diminua as séries de algum exercício.`, true];
    const nomes = D.ex.map((it) => it[0]); if (new Set(nomes).size < nomes.length) return ["Tem exercício repetido.", true];
    for (const [k, it] of D.ex.entries()) { const c = foraDoFoco(it, foco); if (!c) continue; const outros = casa(c);
      return [`Atenção: "${it[0]}" trabalha ${c}, e o treino ${D.id} é de ${D.nome.toLowerCase()}. ${outros.length ? `${c[0].toUpperCase() + c.slice(1)} é o foco do treino ${outros.map(([d]) => d.id).join(" e ")}: ` : ""}treinar o mesmo músculo em dias seguidos atrapalha a recuperação e o resultado.`, true, outros.length ? { k, para: outros[0][1], id: outros[0][0].id } : null, k]; }
    return [`${n} exercícios, ${s} séries, ~${minutos(D.ex)} min. Encaixa bem.`, false];
  };
  const html = () => { const [m, al, mv, kf] = conselho();
    return `<div class="ed"><h4>Treino ${esc(D.id)}</h4><small style="color:var(--mu)">${esc(D.nome)}</small>
    <ul>${D.ex.map((it, k) => `<li class="${foraDoFoco(it, foco) ? "fora" : ""}"><b>${esc(it[0])}${foraDoFoco(it, foco) ? `<small class="tag">${esc(categoria(it[3]))} · fora do foco</small>` : ""}</b><input data-k="${k}" value="${esc(it[1])}" aria-label="Séries de ${esc(it[0])}"><span class="acoes"><button data-e="sobe" data-k="${k}" aria-label="Subir">↑</button><button data-e="tira" data-k="${k}" aria-label="Tirar">×</button></span></li>`).join("")}</ul>
    <p class="msg ${al ? "al" : ""}">${esc(m)}</p>${kf != null ? `<div class="fixes">${mv ? `<button class="bt p" data-e="move" data-k="${mv.k}" data-para="${mv.para}">Mover para o treino ${esc(mv.id)}</button>` : ""}<button class="bt" data-e="tira" data-k="${kf}">Tirar do treino ${esc(D.id)}</button></div>` : ""}
    <button class="bt" data-e="add">+ Adicionar exercício</button><button class="bt p" data-e="salva">Salvar meu treino</button></div>`; };
  const redesenha = () => { $("#janela .fol").innerHTML = html() + `<button class="fecha" data-j="fecha">Fechar</button>`; ligaInputs(); };
  const ligaInputs = () => $$("#janela .ed input").forEach((inp) => inp.oninput = () => { D.ex[+inp.dataset.k][1] = inp.value; const [m, al] = conselho(); const p = $("#janela .msg"); p.textContent = m; p.classList.toggle("al", al); });
  janela(html(), (e) => {
    const b = e.target.closest("[data-e]"); if (!b) return; const k = +b.dataset.k;
    if (b.dataset.e === "sobe" && k > 0) { [D.ex[k - 1], D.ex[k]] = [D.ex[k], D.ex[k - 1]]; redesenha(); }
    else if (b.dataset.e === "tira") { D.ex.splice(k, 1); redesenha(); }
    else if (b.dataset.e === "add") {
      $("#janela .fol").innerHTML = `<h4>Adicionar ao treino ${esc(D.id)}</h4><p style="color:var(--mu);font-size:13px;margin:4px 0 0">Foco: ${esc(D.nome.toLowerCase())}. Os marcados em laranja são de outro grupo muscular.</p><div class="busca" style="margin:12px 0 0"><input id="bAdd" type="search" placeholder="Buscar exercício" aria-label="Buscar exercício"></div><div class="esc" id="escAdd"></div><button class="bt" data-e="volta" style="display:block;width:100%;margin-top:10px;padding:12px;border-radius:14px;background:#222;font-weight:800">Voltar</button>`;
      /* primeiro os que combinam com o foco do dia; os outros vêm marcados */
      const lista = (t) => cat.filter((x) => !t || (x.it[0] + " " + x.it[3]).toLowerCase().includes(t)).sort((a, b) => !!foraDoFoco(a.it, foco) - !!foraDoFoco(b.it, foco))
        .map((x) => { const f = foraDoFoco(x.it, foco); return `<button data-e="pega" data-n="${esc(x.it[0])}" class="${f ? "fora" : ""}"><span>${esc(x.it[0])}</span><small>${f ? `${esc(f)} · outro foco` : esc(x.grupo)}</small></button>`; }).join("");
      $("#escAdd").innerHTML = lista(""); $("#bAdd").oninput = (ev) => $("#escAdd").innerHTML = lista(ev.target.value.toLowerCase());
    }
    else if (b.dataset.e === "move") { const [it] = D.ex.splice(k, 1); ds[+b.dataset.para].ex.push(it); redesenha(); }
    else if (b.dataset.e === "pega") { const x = cat.find((c) => c.it[0] === b.dataset.n); D.ex.push([...x.it]); redesenha(); }
    else if (b.dataset.e === "volta") redesenha();
    else if (b.dataset.e === "salva") { st.meu[chaveMeu()] = ds; salva(); fechaJanela(); pinta(); }
  });
  ligaInputs();
}

/* ---------- player: série, descanso, próxima ---------- */
let ctx = null;
function bipe(n = 2) {
  try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); const t0 = ctx.currentTime;
    for (let i = 0; i < n; i++) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = i === n - 1 ? 1175 : 880; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.0001, t0 + i * .22); g.gain.exponentialRampToValueAtTime(.35, t0 + i * .22 + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + i * .22 + .18); o.start(t0 + i * .22); o.stop(t0 + i * .22 + .2); }
  } catch (e) {}
  try { navigator.vibrate && navigator.vibrate([120, 80, 120]); } catch (e) {}
}
let trava = null;
async function acordado(on) { try { if (on && "wakeLock" in navigator) trava = await navigator.wakeLock.request("screen"); else if (trava) { trava.release(); trava = null; } } catch (e) {} }

function iniciar() {
  const ds = diasDe(); if (dia == null) dia = sugerido(); const D = ds[dia], exs = exsDoDia(D), pl = $("#play");
  ctx ||= (() => { try { return new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } })();
  let e = 0, s = 1, fase = "serie", resta = 0, tic = null, alt = null, quadro = 1, feitas = 0;
  const total = exs.reduce((a, it) => a + nSeries(it[1]), 0);
  const fecha = () => { clearInterval(tic); clearInterval(alt); pl.hidden = true; acordado(false); document.body.style.overflow = ""; pinta(); };
  const topoP = () => `<div class="pt"><span>Treino ${esc(D.id)} · ${Math.min(e + 1, exs.length)} de ${exs.length}</span><button data-p="x" aria-label="Sair do treino">×</button></div><div class="barra"><i style="width:${(feitas / total) * 100}%"></i></div>`;
  const desenha = () => {
    clearInterval(tic); clearInterval(alt);
    if (e >= exs.length) {
      st.hist.push({ data: hojeISO(), modo: st.modo, nivel: st.nivel, dia: D.id, nome: D.nome, series: feitas }); salva(); bipe(3); acordado(false);
      pl.innerHTML = `<div class="pt"><span>Treino ${esc(D.id)}</span><button data-p="x" aria-label="Fechar">×</button></div><div style="margin:auto 0"><div class="rel" style="background:conic-gradient(var(--ac) 0 100%,#1d1d1d 0)"><span>✓</span></div><h4>Treino concluído!</h4><p class="dica">${feitas} séries feitas. Agora o cardio: ${esc(D.cardio || plano().resumo.cardio)}</p><p class="dica">Depois, a volta à calma: ${esc(VOLTA_CALMA)}</p></div><button class="grande" data-p="x">Fechar</button>`;
      return;
    }
    const it = exs[e], nS = nSeries(it[1]), reps = it[1].replace(/^\d+\s*×\s*/, "");
    if (fase === "serie") {
      pl.innerHTML = topoP() + `<div class="fig">${fig(it[0], quadro)}</div><span class="fase">Agora</span><h4>${esc(it[0])}</h4><div class="serie">Série ${s} de ${nS} · ${esc(reps)}</div>${PARECIDO[it[0]] ? `<p class="dica">${esc(PARECIDO[it[0]])}</p>` : ""}<p class="dica">Descanso depois: ${esc(it[2])}</p><button class="grande" data-p="feita">Fiz a série ✓</button><button class="seg" data-p="troca">⇄ Aparelho ocupado? Trocar</button><button class="seg" data-p="pula" style="margin-top:0">Pular exercício</button>`;
      ajusta(pl);
      if (!imagemUnica(it[0]))
        alt = setInterval(() => { quadro = quadro === 1 ? 2 : 1; const f = $(".fig", pl); if (f) { f.innerHTML = fig(it[0], quadro); ajusta(pl); } }, 1300);
    } else {
      const tot = segs(it[2]), prox = s <= nS ? it : exs[e + 1];
      pl.innerHTML = topoP() + `<span class="fase">Descanso</span><div class="rel"><span></span></div>` + (prox ? `<div class="prox"><span class="min">${fig(prox[0], 1)}</span><div><small>${prox === it ? `Série ${s} de ${nS}` : "Próximo exercício"}</small><b style="display:block">${esc(prox[0])}</b></div></div>` : "") + `<button class="grande" data-p="pronto">Pular descanso</button><button class="seg" data-p="mais">+15 s</button>`;
      ajusta(pl);
      const marca = () => { $(".rel", pl).style.background = `conic-gradient(var(--ac) 0 ${Math.min(100, (resta / tot) * 100)}%,#1d1d1d 0)`; $(".rel span", pl).textContent = resta; };
      marca();
      tic = setInterval(() => { resta--; if (resta === 3) bipe(1); if (resta <= 0) { bipe(2); proximo(); } else marca(); }, 1000);
    }
  };
  const proximo = () => { fase = "serie"; quadro = 1; if (s > nSeries(exs[e][1])) { e++; s = 1; } desenha(); };
  pl.onclick = (ev) => {
    const b = ev.target.closest("[data-p]"); if (!b) return; const a = b.dataset.p;
    if (a === "x") { if (e < exs.length && feitas > 0 && !confirmaSair()) return; fecha(); }
    else if (a === "feita") { feitas++; s++; if (s > nSeries(exs[e][1]) && e === exs.length - 1) { e++; desenha(); } else { fase = "desc"; resta = segs(exs[e][2]); desenha(); } }
    else if (a === "pronto") proximo();
    else if (a === "mais") resta += 15;
    else if (a === "troca") { clearInterval(alt); const k = e; opcoes(k, (n) => { const g = grupoDe(n, st.modo); exs[k] = [n, exs[k][1], exs[k][2], g ? g.musc : exs[k][3]]; quadro = 1; desenha(); }); }
    else if (a === "pula") { e++; s = 1; fase = "serie"; quadro = 1; desenha(); }
  };
  let avisou = false;
  const confirmaSair = () => { if (avisou) return true; avisou = true; const b = $(".pt button", pl); b.textContent = "Sair?"; b.style.width = "auto"; b.style.padding = "0 14px"; b.style.borderRadius = "99px"; b.style.fontSize = "14px"; b.style.background = "#3a1a1a"; setTimeout(() => { avisou = false; if (b.isConnected) { b.textContent = "×"; b.removeAttribute("style"); } }, 2500); return false; };
  pl.hidden = false; document.body.style.overflow = "hidden"; acordado(true); desenha(); avisaArena();
}

/* ---------- cliques ---------- */
document.addEventListener("click", (ev) => {
  if (ev.target.closest("#janela,#play")) return;
  const n = ev.target.closest("#nav [data-aba]"); if (n) { aba = n.dataset.aba; abertoAnel = null; pinta(); scrollTo(0, 0); return; }
  if (ev.target.closest("#inic")) return iniciar();
  const b = ev.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a;
  if (a === "arena") { try { parent.postMessage({ academia: { voltar: true } }, "*"); } catch (e) {} }
  else if (a === "modo") { st.modo = b.dataset.k; dia = null; abertoAnel = null; salva(); pinta(); }
  else if (a === "niv") { st.nivel = b.dataset.k; dia = null; abertoAnel = null; salva(); pinta(); }
  else if (a === "dia") { dia = +b.dataset.i; abertoAnel = null; pinta(); }
  else if (a === "anel") { abertoAnel = abertoAnel === b.dataset.k ? null : b.dataset.k; pinta(); }
  else if (a === "ver") verMovimento(b);
  else if (a === "opcoes") opcoes(+b.dataset.i);
  else if (a === "desfaz") { const D = diasDe()[dia]; trocaHoje(D, +b.dataset.i, D.ex[+b.dataset.i][0]); pinta(); }
  else if (a === "info") info();
  else if (a === "visual") visual();
  else if (a === "editar") editar(+b.dataset.i);
  else if (a === "restaura") { delete st.meu[chaveMeu()]; dia = null; salva(); pinta(); }
  else if (a === "mes") { const [y, m] = mesCal; const d = new Date(y, m + +b.dataset.d, 1); mesCal = [d.getFullYear(), d.getMonth()]; pinta(); }
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("#janela").innerHTML) fechaJanela(); });
aplicaVisual(); pinta();
