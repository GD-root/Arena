/* Movimentos da Academia: o mesmo lutador do Shadowboxing fazendo cada exercício, de lado.
   Cada pose diz onde fica o quadril, a inclinação do tronco e onde estão mãos e pés;
   cotovelos e joelhos saem por cinemática inversa, então os membros nunca esticam ou encolhem. */
import { lutadorSVG } from "../lutador.js";

const COR = { pele: "#d9a074", pele2: "#a8724c", short: "#2b2f38", short2: "#1c1f26", faixa: "#e8392f", luva: "#d9a074", luva2: "#a8724c", capacete: "#2a1a10", bota: "#1c1c22", contorno: "#2a160c" };
const CH = 198;                          // chão
const LEN = { tor: 66, pes: 18, omb: 8, br: 32, ab: 28, cx: 38, cn: 36, pe: 14 };
const rad = (g) => (g * Math.PI) / 180;
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
function ik(a, b, l1, l2, dobra) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - .01) || .01;
  const base = Math.atan2(dy, dx), c = Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)));
  const ang = base + dobra * Math.acos(c);
  return [a[0] + l1 * Math.cos(ang), a[1] + l1 * Math.sin(ang)];
}
/* pose: p quadril, t tronco (graus a partir da vertical, + inclina para a frente), m mão, m2 mão de trás,
   a tornozelo, a2 tornozelo de trás, ec/ec2 lado do cotovelo, jo/jo2 lado do joelho, pe ângulo do pé */
function monta(o) {
  const t = rad(o.t || 0), dir = [Math.sin(t), -Math.cos(t)];
  const n = add(o.p, [dir[0] * LEN.tor, dir[1] * LEN.tor]);
  const tc = rad((o.t || 0) + (o.cab || 0)), h = add(n, [Math.sin(tc) * LEN.pes, -Math.cos(tc) * LEN.pes]);
  const s = add(n, [-dir[0] * LEN.omb, -dir[1] * LEN.omb]), s2 = add(s, [-4, -1]);
  const m = o.m, m2 = o.m2 || add(m, [-5, -1]);
  const e = ik(s, m, LEN.br, LEN.ab, o.ec ?? 1), e2 = ik(s2, m2, LEN.br, LEN.ab, o.ec2 ?? o.ec ?? 1);
  const a = o.a, a2 = o.a2 || add(a, [-8, 0]);
  const pL = add(o.p, [3, 0]), pR = add(o.p, [-3, 0]);
  const k = ik(pL, a, LEN.cx, LEN.cn, o.jo ?? -1), k2 = ik(pR, a2, LEN.cx, LEN.cn, o.jo2 ?? o.jo ?? -1);
  const fa = rad(o.pe || 0), fa2 = rad(o.pe2 ?? o.pe ?? 0);
  return { f: [-dir[1], dir[0]], h, n, ls: s, rs: s2, le: e, re: e2, lh: m, rh: m2, p: o.p, lp: pL, rp: pR, lk: k, rk: k2, la: a, ra: a2,
    lt: add(a, [LEN.pe * Math.cos(fa), LEN.pe * Math.sin(fa)]), rt: add(a2, [LEN.pe * Math.cos(fa2), LEN.pe * Math.sin(fa2)]) };
}
const mistura = (a, b, k) => { const o = {}; for (const c of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[c] ?? b[c], y = b[c] ?? a[c]; o[c] = Array.isArray(x) ? [x[0] + (y[0] - x[0]) * k, x[1] + (y[1] - x[1]) * k] : typeof x === "number" ? x + (y - x) * k : x; } return o; };
const suave = (t) => (1 - Math.cos(Math.PI * t)) / 2;

/* ---------- equipamentos ---------- */
const F = (v) => v.toFixed(1);
const chao = `<path d="M-20 ${CH + 1}H240" stroke="#3a3e46" stroke-width="2"/>`;
const anilha = (c, r = 15) => `<circle cx="${F(c[0])}" cy="${F(c[1])}" r="${r}" fill="#1c1d22" stroke="#4a4f58" stroke-width="3"/><circle cx="${F(c[0])}" cy="${F(c[1])}" r="3" fill="#c8ccd4"/>`;
const halter = (c) => `<rect x="${F(c[0] - 7)}" y="${F(c[1] - 4.5)}" width="14" height="9" rx="2.5" fill="#1c1d22" stroke="#4a4f58" stroke-width="1.5"/>`;
const bola = (c) => `<circle cx="${F(c[0] + 4)}" cy="${F(c[1] - 2)}" r="9" fill="#7a4a24" stroke="#2a160c" stroke-width="1.5"/>`;
const mochila = (c) => `<rect x="${F(c[0] - 8)}" y="${F(c[1] - 2)}" width="16" height="20" rx="4" fill="#2f5a8a" stroke="#14283e" stroke-width="1.5"/>`;
const cabo = (de, c) => `<line x1="${de[0]}" y1="${de[1]}" x2="${F(c[0])}" y2="${F(c[1])}" stroke="#c8ccd4" stroke-width="1.4"/>`;
const torre = (x) => `<path d="M${x} 0V${CH}" stroke="#454a54" stroke-width="6"/><circle cx="${x}" cy="6" r="5" fill="#6b7180"/><circle cx="${x}" cy="${CH - 30}" r="5" fill="#6b7180"/>`;
const banco = (x1, x2, y) => `<rect x="${x1}" y="${y}" width="${x2 - x1}" height="9" rx="3" fill="#2b2f38" stroke="#14161c" stroke-width="1.5"/><path d="M${x1 + 8} ${y + 9}V${CH}M${x2 - 8} ${y + 9}V${CH}" stroke="#454a54" stroke-width="4"/>`;
const bancoInc = (x, y) => `<path d="M${x} ${y}L${x - 46} ${y - 48}" stroke="#2b2f38" stroke-width="11" stroke-linecap="round"/>` + banco(x - 4, x + 40, y);
const barraFixa = (y = 8) => `<path d="M30 ${y}H190" stroke="#c8ccd4" stroke-width="4"/><path d="M30 ${y}V${CH}M190 ${y}V${CH}" stroke="#454a54" stroke-width="5"/>`;
const paralelas = (y) => `<path d="M118 ${y}H170" stroke="#c8ccd4" stroke-width="5"/><path d="M124 ${y}V${CH}M164 ${y}V${CH}" stroke="#454a54" stroke-width="4"/>`;
const caixa = `<rect x="150" y="${CH - 40}" width="52" height="40" rx="3" fill="#4a3a22" stroke="#e2b04c" stroke-width="1.5"/>`;
const cadeira = (x) => `<rect x="${x}" y="${CH - 46}" width="40" height="7" rx="2" fill="#6b4a2a"/><path d="M${x + 4} ${CH - 39}V${CH}M${x + 36} ${CH - 39}V${CH}M${x + 36} ${CH - 46}V${CH - 96}" stroke="#6b4a2a" stroke-width="4"/>`;
const parede = `<rect x="168" y="-10" width="60" height="${CH + 10}" fill="#3a352f"/><path d="M168 -10V${CH}" stroke="#2a2622" stroke-width="2"/>`;

/* ---------- poses ---------- */
const EM_PE = { p: [98, 122], t: 0, m: [102, 182], a: [100, 196], jo: -1 };
const pe = (o) => ({ ...EM_PE, ...o });
const DEITADO = { p: [128, 150], t: -90, a: [158, 196], jo: -1 };

/* cada família: quadros [pose, duração relativa], equipamento atrás e na mão, e o passo a passo */
export const FAM = {
  agacha: { q: [pe({ m: [128, 80] }), { p: [80, 158], t: 38, m: [132, 112], a: [100, 196], jo: -1 }], mao: null,
    passos: ["Pés na largura dos ombros, pontas levemente para fora, peito aberto.", "Desça levando o quadril para trás e para baixo, como quem senta, joelhos na direção dos pés.", "Suba empurrando o chão com o pé inteiro, sem tirar o calcanhar."], cuidado: "O joelho não entra para dentro e a lombar não arredonda no fundo." },
  goblet: { q: [pe({ m: [116, 90], ec: -1 }), { p: [80, 158], t: 30, m: [118, 124], a: [100, 196], ec: -1 }], mao: halter,
    passos: ["Segure o halter na frente do peito, cotovelos apontando para baixo.", "Desça entre as pernas com o tronco o mais reto possível.", "Suba empurrando o chão, sem deixar o halter afastar do peito."], cuidado: "Peito aberto: o peso não pode puxar o tronco para a frente." },
  costas: { q: [pe({ m: [86, 66], ec: 1 }), { p: [80, 158], t: 38, m: [112, 104], a: [100, 196], ec: 1 }], mao: (c) => anilha(c, 16),
    passos: ["Barra apoiada no alto das costas, mãos firmes um pouco além dos ombros.", "Desça até a coxa ficar paralela ao chão, joelhos acompanhando os pés.", "Suba empurrando o chão, mantendo o peito aberto."], cuidado: "Nunca deixe a lombar arredondar; reduza a carga se isso acontecer." },
  salto: { q: [pe({ m: [126, 78] }), { p: [80, 158], t: 34, m: [60, 150], a: [100, 196] }, { p: [98, 92], t: 0, m: [112, 22], a: [100, 168], pe: 30 }, pe({ m: [126, 78] })], seq: [0, 1, 2, 1, 0], mao: null,
    passos: ["Desça rápido num meio agachamento, levando os braços para trás.", "Exploda para cima jogando os braços, estendendo quadril, joelho e tornozelo.", "Aterrisse macio na ponta dos pés, já dobrando os joelhos para absorver."], cuidado: "Aterrisse com os joelhos dobrados e alinhados com os pés, nunca travados." },
  caixa: { q: [pe({ p: [70, 122], a: [72, 196], m: [96, 78] }), { p: [56, 158], t: 34, m: [36, 150], a: [72, 196] }, { p: [110, 90], t: 10, m: [126, 20], a: [150, 150], pe: 20 }, { p: [160, 130], t: 30, m: [196, 110], a: [176, 158], jo: -1 }], seq: [0, 1, 2, 3, 0], mao: null, fundo: caixa,
    passos: ["De frente para a caixa, a um passo dela, desça num meio agachamento.", "Salte jogando os braços e puxe os joelhos para cima.", "Aterrisse em cima da caixa agachado e macio; desça da caixa andando, não pulando."], cuidado: "Comece com uma caixa baixa; o objetivo é a explosão, não a altura." },
  legpress: { q: [{ p: [70, 150], t: -60, m: [70, 164], a: [168, 70], jo: -1, pe: -45 }, { p: [70, 150], t: -60, m: [70, 164], a: [118, 102], jo: -1, pe: -45 }], mao: null,
    fundo: `<path d="M40 170L10 120" stroke="#2b2f38" stroke-width="12" stroke-linecap="round"/><rect x="40" y="160" width="50" height="10" rx="3" fill="#2b2f38"/><path d="M100 196L210 40" stroke="#3a3e46" stroke-width="4"/>`,
    extra: (q) => `<rect x="${F(q.la[0] + 4)}" y="${F(q.la[1] - 26)}" width="10" height="44" rx="2" fill="#454a54" transform="rotate(35 ${F(q.la[0] + 9)} ${F(q.la[1] - 4)})"/>`,
    passos: ["Costas inteiras no encosto e pés no meio da plataforma, na largura dos ombros.", "Destrave e desça a plataforma dobrando os joelhos até perto de 90°.", "Empurre de volta sem travar os joelhos no fim."], cuidado: "O quadril não pode sair do banco na descida." },
  extensora: { q: [{ p: [92, 150], t: -8, m: [100, 156], a: [120, 194], jo: -1 }, { p: [92, 150], t: -8, m: [100, 156], a: [160, 150], jo: -1 }], mao: null,
    fundo: `<path d="M86 152L76 88" stroke="#2b2f38" stroke-width="12" stroke-linecap="round"/><rect x="72" y="150" width="54" height="10" rx="3" fill="#2b2f38"/><path d="M84 160V198" stroke="#454a54" stroke-width="5"/>`,
    extra: (q) => `<circle cx="${F(q.la[0] + 2)}" cy="${F(q.la[1] - 6)}" r="6" fill="#2b2f38"/>`,
    passos: ["Sentado com as costas no encosto, o rolo apoiado logo acima do tornozelo.", "Estique as pernas até quase travar, contraindo a coxa.", "Desça devagar, controlando o peso."], cuidado: "Não dê tranco: o movimento é só do joelho." },
  flexora: { q: [{ p: [92, 160], t: -90, m: [20, 168], a: [168, 166], jo: 1, pe: 90 }, { p: [92, 160], t: -90, m: [20, 168], a: [118, 108], jo: 1, pe: 90 }], mao: null,
    fundo: banco(10, 150, 168), extra: (q) => `<circle cx="${F(q.la[0])}" cy="${F(q.la[1] - 8)}" r="6" fill="#2b2f38"/>`,
    passos: ["Deitado de bruços, o rolo logo acima dos calcanhares e o quadril colado no banco.", "Dobre os joelhos trazendo o rolo em direção ao glúteo.", "Volte devagar até quase esticar."], cuidado: "Não levante o quadril para ajudar." },
  panturrilha: { q: [pe({ m: [100, 130] }), pe({ p: [98, 110], a: [100, 184], pe: 40, m: [100, 118] })], mao: null,
    passos: ["Em pé, a ponta dos pés num degrau e o calcanhar para fora.", "Suba na ponta dos pés o mais alto que conseguir e segure 1 segundo.", "Desça devagar até alongar a panturrilha."], cuidado: "Sem quicar: o movimento é lento nas duas direções." },
  afundo: { q: [pe({ a: [122, 196], a2: [70, 196], m: [100, 170] }), { p: [92, 158], t: 4, m: [94, 196 - 10], a: [124, 196], a2: [58, 196], pe2: 30, jo2: -1, m2: [88, 186] }], mao: halter,
    passos: ["Em pé, dê um passo largo, com o tronco reto.", "Desça até o joelho de trás quase encostar no chão.", "Empurre com a perna da frente e volte."], cuidado: "O joelho da frente acompanha a ponta do pé e não passa muito dela." },
  bulgaro: { q: [{ p: [98, 124], t: 4, m: [100, 184], a: [120, 196], a2: [40, 152], pe2: 70, jo2: 1 }, { p: [92, 154], t: 12, m: [96, 196 - 8], a: [124, 196], a2: [40, 152], pe2: 70, jo2: 1 }], mao: halter, fundo: banco(8, 56, 150),
    passos: ["Peito do pé de trás apoiado no banco ou na cadeira, o da frente bem à frente.", "Desça reto até a coxa da frente ficar paralela ao chão.", "Suba empurrando com o calcanhar da frente."], cuidado: "Se o joelho da frente passar muito do pé, afaste mais o pé da frente." },
  stepup: { q: [pe({ p: [90, 122], a: [140, 158], a2: [92, 196], jo: -1, m: [92, 180] }), pe({ p: [140, 90], a: [142, 158], a2: [128, 140], pe2: 40, m: [142, 150] })], mao: null, fundo: cadeira(120),
    passos: ["Um pé inteiro em cima da cadeira ou do degrau.", "Suba empurrando só com a perna de cima, sem pegar impulso na de baixo.", "Desça devagar e troque de perna na série seguinte."], cuidado: "Cadeira firme, encostada na parede." },
  terra: { q: [pe({ m: [104, 176] }), { p: [72, 136], t: 70, m: [126, 184], a: [100, 196], jo: -1 }], mao: (c) => anilha(c, 17),
    passos: ["Barra encostada na canela, pés na largura do quadril, costas retas.", "Suba empurrando o chão, com a barra rente às pernas.", "Termine em pé contraindo o glúteo, sem jogar o tronco para trás."], cuidado: "A coluna fica neutra do começo ao fim; a barra nunca se afasta do corpo." },
  stiff: { q: [pe({ m: [104, 176] }), { p: [80, 124], t: 78, m: [140, 176], a: [100, 196], jo: -1 }], mao: halter,
    passos: ["Em pé, peso na frente das coxas, joelhos levemente dobrados.", "Leve o quadril para trás e desça o peso rente às pernas, costas retas.", "Volte contraindo o glúteo até ficar em pé."], cuidado: "Pare a descida quando sentir o posterior esticar ou a lombar querer arredondar." },
  bomdia: { q: [pe({ m: [96, 62], ec: 1 }), { p: [80, 124], t: 80, m: [140, 106], a: [100, 196], ec: 1 }], mao: mochila,
    passos: ["Mochila nas costas, mãos atrás da cabeça, joelhos levemente dobrados.", "Incline o tronco à frente levando o quadril para trás, costas retas.", "Volte contraindo o glúteo."], cuidado: "Costas sempre retas; desça só até onde mantiver a coluna neutra." },
  ponte: { q: [{ p: [102, 186], t: -92, m: [70, 192], a: [140, 196], jo: -1 }, { p: [104, 156], t: -70, m: [70, 192], a: [140, 196], jo: -1 }], mao: null,
    passos: ["Deitado de costas, joelhos dobrados e pés firmes no chão.", "Suba o quadril apertando o glúteo até alinhar joelho, quadril e ombro.", "Segure 1 segundo no alto e desça devagar."], cuidado: "Não arqueie a lombar: quem sobe o quadril é o glúteo." },
  hipthrust: { q: [{ p: [100, 186], t: -80, m: [104, 178], a: [146, 196], jo: -1 }, { p: [104, 152], t: -96, m: [108, 146], a: [146, 196], jo: -1 }], mao: (c) => anilha(c, 13), fundo: banco(0, 52, 150),
    passos: ["Parte alta das costas apoiada no banco, barra sobre o quadril.", "Empurre o quadril para cima até o tronco ficar reto, como uma mesa.", "Desça controlando, sem encostar o quadril no chão."], cuidado: "Queixo para dentro e costelas para baixo, sem arquear a lombar." },
  nordic: { q: [{ p: [100, 150], t: 0, m: [110, 108], a: [64, 194], pe: 180, jo: -1 }, { p: [100, 150], t: 66, m: [170, 180], a: [64, 194], pe: 180, jo: -1 }], mao: null,
    fundo: `<rect x="40" y="186" width="80" height="12" rx="3" fill="#2b2f38"/><rect x="30" y="178" width="22" height="12" rx="3" fill="#454a54"/>`,
    passos: ["De joelhos, com os calcanhares presos (sofá, alguém segurando ou aparelho).", "Desça o corpo reto para a frente bem devagar, segurando com o posterior.", "Quando não aguentar mais, apoie as mãos e volte com ajuda."], cuidado: "Corpo reto do joelho à cabeça: não dobre o quadril para fugir do esforço." },
  pistol: { q: [pe({ a: [100, 196], a2: [120, 178], m: [126, 96], pe2: 10 }), { p: [86, 170], t: 30, m: [140, 128], a: [100, 196], a2: [150, 168], jo: -1, jo2: -1, pe2: 0 }], mao: null,
    passos: ["Em pé numa perna só, a outra esticada à frente, braços para a frente.", "Desça devagar até o fundo, mantendo o calcanhar no chão.", "Suba empurrando com a perna de apoio; segure no batente se precisar."], cuidado: "Comece segurando no batente da porta até ter força e equilíbrio." },
  parede: { q: [{ p: [116, 160], t: -4, m: [124, 162], a: [76, 196], jo: 1, pe: 180 }, { p: [116, 158], t: -4, m: [124, 160], a: [76, 196], jo: 1, pe: 180 }], mao: null, fundo: parede,
    passos: ["Costas na parede, desça até as coxas ficarem paralelas ao chão.", "Joelhos a 90°, acima dos tornozelos.", "Segure a posição respirando normalmente."], cuidado: "Peso nos calcanhares, sem empurrar os joelhos para a frente." },
  supino: { q: [{ ...DEITADO, m: [72, 92], ec: -1 }, { ...DEITADO, m: [72, 132], ec: 1 }], mao: (c) => anilha(c, 16), fundo: banco(40, 150, 158),
    passos: ["Deitado no banco, pés firmes no chão e escápulas juntas.", "Desça o peso controlando até perto do meio do peito.", "Empurre para cima soltando o ar, sem tirar o quadril do banco."], cuidado: "Não deixe a barra quicar no peito nem os cotovelos abrirem a 90°." },
  supinoInc: { q: [{ p: [128, 160], t: -50, m: [96, 70], a: [160, 196], ec: -1 }, { p: [128, 160], t: -50, m: [92, 112], a: [160, 196], ec: 1 }], mao: halter, fundo: bancoInc(130, 162),
    passos: ["Banco inclinado entre 30° e 45°, costas apoiadas e pés no chão.", "Desça o peso até a altura do peito, cotovelos levemente para baixo.", "Empurre para cima e um pouco para dentro."], cuidado: "Inclinação demais vira exercício de ombro; fique entre 30° e 45°." },
  crucifixo: { q: [{ ...DEITADO, m: [72, 96], ec: -1 }, { ...DEITADO, m: [64, 150], ec: -1 }], mao: halter, fundo: banco(40, 150, 158),
    passos: ["Braços abertos com os cotovelos levemente dobrados, como quem abraça uma árvore.", "Abra até sentir o peito alongar, sem passar da linha do ombro.", "Feche apertando o peito, mantendo o mesmo ângulo do cotovelo."], cuidado: "O cotovelo não estica nem dobra durante o movimento." },
  flexao: { q: [{ p: [92, 156], t: 75, m: [160, 196], a: [26, 196], jo: 1, pe: -70 }, { p: [92, 176], t: 84, m: [160, 196], a: [26, 196], jo: 1, ec: 1, pe: -70 }], mao: null,
    passos: ["Mãos um pouco mais abertas que os ombros, corpo reto da cabeça ao calcanhar.", "Desça o peito até perto do chão, cotovelos a uns 45° do corpo.", "Empurre o chão e volte, sem deixar o quadril cair."], cuidado: "Quadril caído ou empinado tira o trabalho do peito e força a lombar." },
  flexaoInc: { q: [{ p: [80, 140], t: 58, m: [150, 150], a: [26, 196], jo: 1, pe: -60 }, { p: [86, 152], t: 66, m: [150, 150], a: [26, 196], jo: 1, pe: -60 }], mao: null, fundo: `<rect x="138" y="150" width="70" height="48" rx="8" fill="#4a3a52"/>`,
    passos: ["Mãos apoiadas no sofá ou na mesa, corpo reto e inclinado.", "Desça o peito até encostar perto da borda.", "Empurre e volte; quanto mais baixo o apoio, mais difícil."], cuidado: "Apoio firme que não deslize." },
  flexaoJoe: { q: [{ p: [92, 168], t: 70, m: [158, 196], a: [40, 196], jo: 1, pe: -20 }, { p: [96, 180], t: 82, m: [158, 196], a: [40, 196], jo: 1, ec: 1, pe: -20 }], mao: null,
    passos: ["Joelhos no chão, mãos um pouco além dos ombros, corpo reto do joelho à cabeça.", "Desça o peito até perto do chão.", "Empurre de volta sem dobrar o quadril."], cuidado: "O quadril acompanha o tronco, sem ficar para trás." },
  pike: { q: [{ p: [112, 104], t: 140, m: [150, 196], a: [70, 196], jo: 1, pe: 0 }, { p: [112, 112], t: 160, m: [150, 196], a: [70, 196], jo: 1, ec: 1, pe: 0 }], mao: null,
    passos: ["Quadril bem alto, corpo em forma de V invertido, mãos no chão.", "Dobre os cotovelos levando a cabeça em direção ao chão, à frente das mãos.", "Empurre de volta até esticar os braços."], cuidado: "Quanto mais vertical o tronco, mais difícil; vá aumentando aos poucos." },
  paralelas: { q: [{ p: [140, 128], t: 4, m: [146, 108], a: [128, 186], jo: 1, pe: 60 }, { p: [138, 150], t: 18, m: [146, 108], a: [124, 196], jo: 1, pe: 60, ec: -1 }], mao: null, fundo: paralelas(108),
    passos: ["Braços estendidos nas barras, corpo levemente inclinado à frente.", "Desça dobrando os cotovelos até os ombros ficarem na altura deles.", "Suba empurrando, sem balançar as pernas."], cuidado: "Desça só até onde o ombro aguenta sem dor." },
  mergulho: { q: [{ p: [96, 150], t: 2, m: [80, 152], a: [150, 196], jo: -1, ec: 1 }, { p: [94, 172], t: 6, m: [80, 152], a: [150, 196], jo: -1, ec: 1 }], mao: null, fundo: cadeira(40),
    passos: ["Mãos na beira da cadeira atrás de você, pernas à frente.", "Desça dobrando os cotovelos para trás, perto do corpo.", "Empurre de volta até esticar os braços."], cuidado: "Cadeira encostada na parede e ombros longe das orelhas." },
  desenv: { q: [pe({ m: [110, 62], ec: 1 }), pe({ m: [106, 4], ec: 1 })], mao: halter,
    passos: ["Peso na altura dos ombros, cotovelos à frente do corpo.", "Empurre para cima até quase esticar os braços.", "Desça controlando até a altura das orelhas."], cuidado: "Não arqueie a lombar para empurrar: contraia abdômen e glúteo." },
  elevLat: { q: [pe({ m: [104, 176] }), pe({ m: [150, 70] })], mao: halter,
    passos: ["Em pé, pesos ao lado do corpo, cotovelos levemente dobrados.", "Eleve os braços para os lados até a altura dos ombros.", "Desça devagar, sem deixar o peso cair."], cuidado: "Sem balançar o tronco: se precisar, o peso está alto demais." },
  puxada: { q: [{ p: [98, 150], t: -10, m: [110, 22], a: [134, 196], jo: -1, ec: -1 }, { p: [98, 150], t: -16, m: [98, 96], a: [134, 196], jo: -1, ec: -1 }], mao: null,
    fundo: `<rect x="76" y="150" width="46" height="10" rx="3" fill="#2b2f38"/><path d="M98 160V198" stroke="#454a54" stroke-width="5"/>` + torre(150),
    extra: (q) => cabo([150, 6], q.lh) + `<path d="M${F(q.lh[0] - 34)} ${F(q.lh[1])}H${F(q.lh[0] + 30)}" stroke="#c8ccd4" stroke-width="3"/>`,
    passos: ["Sentado, coxas presas, mãos na barra na largura dos ombros ou um pouco mais.", "Puxe a barra até a parte alta do peito, levando os cotovelos para baixo.", "Volte devagar até esticar os braços."], cuidado: "Não jogue o tronco para trás para puxar." },
  barra: { q: [{ p: [104, 92], t: 4, m: [108, 8], a: [100, 164], jo: 1, pe: 60 }, { p: [104, 62], t: 4, m: [108, 8], a: [100, 134], jo: 1, pe: 60, ec: -1 }], mao: null, fundo: barraFixa(8),
    passos: ["Pendurado, mãos um pouco mais abertas que os ombros.", "Puxe levando o peito em direção à barra até o queixo passar dela.", "Desça controlando até esticar os braços."], cuidado: "Evite o balanço: suba com as costas, não com as pernas." },
  pendura: { q: [{ p: [104, 92], t: 2, m: [106, 8], a: [100, 166], jo: 1, pe: 70 }, { p: [104, 93], t: 3, m: [106, 8], a: [101, 167], jo: 1, pe: 70 }], mao: null, fundo: barraFixa(8),
    passos: ["Segure a barra com as mãos na largura dos ombros.", "Fique pendurado com os ombros ativos, sem relaxar até as orelhas.", "Respire normalmente até o fim do tempo."], cuidado: "Se doer o ombro, diminua o tempo." },
  remada: { q: [{ p: [80, 124], t: 72, m: [134, 176], a: [100, 196], jo: -1 }, { p: [80, 124], t: 72, m: [116, 150], a: [100, 196], jo: -1, ec: -1 }], mao: (c) => anilha(c, 15),
    passos: ["Tronco inclinado à frente, costas retas e joelhos levemente dobrados.", "Puxe o peso em direção ao umbigo, levando os cotovelos para trás.", "Desça devagar, sem arredondar as costas."], cuidado: "Costas arredondadas são o erro que mais machuca." },
  remadaUni: { q: [{ p: [70, 130], t: 80, m: [130, 178], a: [84, 196], jo: -1 }, { p: [70, 130], t: 80, m: [110, 148], a: [84, 196], jo: -1, ec: -1 }], mao: halter, fundo: banco(120, 200, 150),
    passos: ["Uma mão e um joelho apoiados no banco, costas retas e paralelas ao chão.", "Puxe o halter em direção ao quadril, cotovelo rente ao corpo.", "Desça até esticar o braço, sem girar o tronco."], cuidado: "O tronco fica parado: só o braço se mexe." },
  remadaBaixa: { q: [{ p: [80, 178], t: 8, m: [150, 150], a: [150, 186], jo: -1, pe: -80 }, { p: [80, 178], t: -6, m: [116, 140], a: [150, 186], jo: -1, ec: -1, pe: -80 }], mao: null, fundo: torre(200) + `<rect x="50" y="178" width="60" height="10" rx="3" fill="#2b2f38"/>`,
    extra: (q) => cabo([200, CH - 30], q.lh),
    passos: ["Sentado, pés na plataforma, joelhos levemente dobrados, tronco reto.", "Puxe o pegador até a barriga, juntando as escápulas.", "Volte esticando os braços sem curvar as costas."], cuidado: "O tronco pode inclinar pouco; quem puxa são as costas." },
  australiana: { q: [{ p: [92, 168], t: -76, m: [36, 120], a: [158, 192], jo: -1, pe: -60 }, { p: [96, 148], t: -84, m: [36, 120], a: [158, 192], jo: -1, ec: 1, pe: -60 }], mao: null,
    fundo: `<rect x="0" y="112" width="70" height="10" rx="2" fill="#6b4a2a"/><path d="M6 122V198M64 122V198" stroke="#6b4a2a" stroke-width="5"/>`,
    passos: ["Deitado debaixo de uma mesa firme, segure a borda com os braços esticados.", "Puxe o peito até a mesa, com o corpo reto como uma prancha.", "Desça devagar até esticar os braços."], cuidado: "Teste antes se a mesa aguenta o seu peso." },
  facepull: { q: [pe({ m: [150, 60], ec: -1 }), pe({ m: [118, 46], ec: 1 })], mao: null, fundo: torre(196), extra: (q) => cabo([196, 50], q.lh),
    passos: ["Corda na altura do rosto, pegue com as mãos viradas para dentro.", "Puxe em direção ao rosto abrindo os cotovelos para os lados.", "Volte devagar até esticar os braços."], cuidado: "Cotovelos altos, na linha dos ombros." },
  rosca: { q: [pe({ m: [106, 176] }), pe({ m: [118, 106], ec: 1 })], mao: halter,
    passos: ["Em pé, cotovelos parados ao lado do corpo.", "Suba o peso dobrando só os cotovelos.", "Desça devagar até esticar os braços."], cuidado: "Balançar o tronco é sinal de peso alto demais." },
  punho: { q: [{ p: [92, 150], t: 22, m: [140, 168], a: [128, 196], jo: -1 }, { p: [92, 150], t: 22, m: [142, 160], a: [128, 196], jo: -1 }], mao: (c) => anilha(c, 11), fundo: banco(60, 120, 152),
    passos: ["Sentado, antebraços apoiados nas coxas, punhos para fora do joelho.", "Dobre só o punho para cima, segurando a barra.", "Desça devagar até alongar o antebraço."], cuidado: "Só o punho se mexe; peso leve e muitas repetições." },
  triceps: { q: [pe({ p: [96, 122], t: 10, m: [128, 98], ec: 1 }), pe({ p: [96, 122], t: 10, m: [118, 156], ec: 1 })], mao: null, fundo: torre(170), extra: (q) => cabo([170, 6], q.lh),
    passos: ["Cotovelos colados ao lado do corpo, tronco levemente inclinado.", "Estique os braços até o fim: só o antebraço se mexe.", "Volte devagar até os antebraços ficarem paralelos ao chão."], cuidado: "Se os cotovelos andam, o peso está alto demais." },
  frances: { q: [pe({ m: [90, 54], ec: 1 }), pe({ m: [108, 0], ec: 1 })], mao: halter,
    passos: ["Segure o peso acima da cabeça com os cotovelos apontando para cima.", "Desça o peso atrás da cabeça dobrando só os cotovelos.", "Estique os braços de volta, sem abrir os cotovelos."], cuidado: "Cotovelos abertos tiram o trabalho do tríceps." },
  testa: { q: [{ ...DEITADO, m: [66, 92], ec: -1 }, { ...DEITADO, m: [40, 128], ec: -1 }], mao: (c) => anilha(c, 12), fundo: banco(40, 150, 158),
    passos: ["Deitado no banco, barra acima do peito com os braços esticados.", "Dobre só os cotovelos levando a barra em direção à testa.", "Estique os braços de volta."], cuidado: "Os cotovelos apontam para o teto o tempo todo." },
  prancha: { q: [{ p: [92, 172], t: 84, m: [178, 196], a: [26, 196], jo: 1, pe: -70, ec: 1 }, { p: [92, 171], t: 84, m: [178, 196], a: [26, 196], jo: 1, pe: -70, ec: 1 }], mao: null,
    passos: ["Antebraços no chão, cotovelos abaixo dos ombros.", "Corpo reto da cabeça ao calcanhar, abdômen e glúteo contraídos.", "Segure respirando normalmente."], cuidado: "Quadril nem caído nem empinado." },
  toqueOmbro: { q: [{ p: [92, 156], t: 75, m: [160, 196], a: [26, 196], jo: 1, pe: -70 }, { p: [92, 156], t: 75, m: [150, 140], m2: [160, 196], ec: 1, a: [26, 196], jo: 1, pe: -70 }], mao: null,
    passos: ["Posição de flexão, pés um pouco abertos para dar base.", "Tire uma mão e toque o ombro oposto sem girar o quadril.", "Volte a mão e troque de lado."], cuidado: "Quadril parado: só o braço se mexe." },
  crunch: { q: [{ p: [104, 186], t: -92, m: [44, 184], a: [146, 196], jo: -1 }, { p: [104, 186], t: -58, m: [80, 150], a: [146, 196], jo: -1 }], mao: null,
    passos: ["Deitado de costas, joelhos dobrados e mãos ao lado da cabeça.", "Suba o tronco enrolando a coluna, tirando as escápulas do chão.", "Desça devagar, sem puxar o pescoço."], cuidado: "Quem sobe é o abdômen, não as mãos puxando a cabeça." },
  roda: { q: [{ p: [80, 170], t: 30, m: [110, 192], a: [56, 196], jo: 1, pe: -90 }, { p: [80, 176], t: 72, m: [150, 192], a: [56, 196], jo: 1, pe: -90 }], mao: (c) => `<circle cx="${F(c[0])}" cy="${F(c[1] - 2)}" r="9" fill="none" stroke="#c8ccd4" stroke-width="3"/>`,
    passos: ["De joelhos, mãos na roda logo abaixo dos ombros.", "Role para a frente estendendo o corpo até onde aguentar com o abdômen firme.", "Volte puxando com o abdômen."], cuidado: "Se a lombar afundar, você foi longe demais." },
  elevPernas: { q: [{ p: [104, 92], t: 2, m: [106, 8], a: [102, 166], jo: -1, pe: 70 }, { p: [104, 92], t: 2, m: [106, 8], a: [170, 92], jo: -1, pe: -10 }], mao: null, fundo: barraFixa(8),
    passos: ["Pendurado na barra, corpo parado.", "Suba as pernas esticadas (ou os joelhos) até a altura do quadril.", "Desça devagar, sem balançar."], cuidado: "Sem impulso: se balançar, pare e recomece." },
  elevPernasChao: { q: [{ p: [100, 188], t: -92, m: [60, 196], a: [168, 192], jo: -1, pe: -70 }, { p: [100, 188], t: -92, m: [60, 196], a: [112, 124], jo: -1, pe: -40 }], mao: null,
    passos: ["Deitado de costas, mãos ao lado do corpo, lombar colada no chão.", "Suba as pernas esticadas até apontarem para o teto.", "Desça devagar sem encostar os pés no chão."], cuidado: "A lombar não pode descolar do chão." },
  canoa: { q: [{ p: [104, 186], t: -76, m: [20, 150], a: [168, 176], jo: -1, pe: -70 }, { p: [104, 186], t: -72, m: [22, 146], a: [168, 172], jo: -1, pe: -70 }], mao: null,
    passos: ["Deitado de costas, lombar colada no chão.", "Tire ombros e pernas do chão, braços esticados para trás, corpo em forma de canoa.", "Segure a posição (ou balance, no hollow rock)."], cuidado: "A lombar fica colada no chão o tempo todo." },
  giro: { q: [{ p: [104, 186], t: -40, m: [130, 150], a: [150, 176], jo: -1, pe: -30 }, { p: [104, 186], t: -40, m: [90, 168], a: [150, 176], jo: -1, pe: -30 }], mao: bola,
    passos: ["Sentado, pés fora do chão, tronco inclinado para trás.", "Gire o tronco levando as mãos de um lado ao outro do quadril.", "Mantenha o peito aberto durante o giro."], cuidado: "Quem gira é o tronco inteiro, não só os braços." },
  fazendeiro: { q: [pe({ m: [104, 178], a: [112, 196], a2: [82, 196] }), pe({ m: [106, 178], a: [90, 196], a2: [118, 190], pe2: 20 })], mao: halter,
    passos: ["Um peso pesado em cada mão, braços estendidos.", "Caminhe com passos curtos, ombros para trás e tronco reto.", "Pare, apoie no chão e descanse."], cuidado: "Não incline o corpo para os lados." },
  corda: { q: [pe({ m: [118, 156], m2: [86, 156] }), pe({ p: [98, 112], a: [100, 186], pe: 30, m: [118, 146], m2: [86, 146] })], mao: null,
    extra: (q) => `<path d="M${F(q.lh[0])} ${F(q.lh[1])}Q102 ${F(q.la[1] + 16)} ${F(q.rh[0])} ${F(q.rh[1])}" stroke="#e2b04c" stroke-width="1.6" fill="none"/>`,
    passos: ["Cotovelos perto do corpo: a corda gira pelo punho.", "Saltos baixos, na ponta dos pés.", "Mantenha o ritmo respirando solto."], cuidado: "Saltos altos cansam à toa e cansam a panturrilha." },
  lateral: { q: [{ p: [78, 140], t: 16, m: [110, 110], a: [82, 196], jo: -1 }, { p: [118, 140], t: 16, m: [150, 110], a: [122, 196], jo: -1 }], mao: null,
    passos: ["Base baixa de luta, joelhos dobrados, guarda alta.", "Desloque para o lado sem cruzar os pés e sem subir o quadril.", "Volte para o outro lado no mesmo ritmo."], cuidado: "Os pés nunca se cruzam: base sempre aberta." },
  arremesso: { q: [pe({ p: [92, 124], t: -6, m: [74, 140], a: [104, 196] }), pe({ p: [102, 124], t: 14, m: [160, 92], a: [104, 196] })], mao: bola,
    passos: ["De lado para a parede, bola na altura do quadril de trás.", "Gire o quadril e o tronco juntos, como num cruzado.", "Solte a bola com força na parede e pegue de volta."], cuidado: "O giro começa no pé de trás, não no braço." },
  arremessoPeito: { q: [pe({ m: [118, 88], ec: 1 }), pe({ p: [102, 124], t: 10, m: [170, 80], ec: 1 })], mao: bola, fundo: parede,
    passos: ["De frente para a parede, bola no peito, base firme.", "Empurre a bola com força, esticando os braços e dando um passo.", "Pegue de volta e repita sem pausa."], cuidado: "A força sai das pernas para os braços." },
  parada: { q: [{ p: [146, 70], t: 180, m: [146, 196], a: [160, -2], jo: 1, pe: -90 }, { p: [146, 74], t: 180, m: [146, 196], a: [160, 2], jo: 1, pe: -90 }], mao: null, fundo: parede,
    passos: ["Mãos no chão a um palmo da parede, chute as pernas até apoiar os pés na parede.", "Braços esticados, corpo reto e abdômen firme.", "Segure respirando; para descer, uma perna de cada vez."], cuidado: "Só faça se o ombro estiver sem dor; comece com tempos curtos." },
  lsit: { q: [{ p: [104, 150], t: 0, m: [100, 156], a: [160, 150], jo: -1, pe: -90 }, { p: [104, 148], t: 0, m: [100, 156], a: [160, 148], jo: -1, pe: -90 }], mao: null, fundo: cadeira(60).replace(/x="60"/, 'x="64"'),
    passos: ["Mãos firmes em duas cadeiras ao lado do quadril.", "Empurre o chão com os braços e tire o corpo do assento.", "Estique as pernas à frente e segure."], cuidado: "Comece com os joelhos dobrados até ter força." },
  pescoco: { q: [pe({ m: [110, 34], ec: 1 }), pe({ m: [110, 35], ec: 1, cab: 4 })], mao: null,
    passos: ["Mão apoiada na testa (depois atrás da cabeça e nos lados).", "Empurre a cabeça contra a mão sem deixar mexer.", "Segure o tempo e troque o lado."], cuidado: "Força moderada e sem dor; nada de trancos." },
  polichinelo: { q: [pe({ m: [104, 176] }), pe({ m: [110, 0], a: [112, 196], a2: [86, 196] })], mao: null,
    passos: ["Em pé, braços ao lado do corpo.", "Salte abrindo pernas e braços ao mesmo tempo.", "Salte de volta fechando."], cuidado: "Aterrisse leve, na ponta dos pés." },
  burpee: { q: [pe({ m: [110, 10] }), { p: [80, 158], t: 40, m: [140, 196], a: [100, 196] }, { p: [92, 160], t: 75, m: [160, 196], a: [26, 196], jo: 1, pe: -70 }], seq: [0, 1, 2, 1, 0], mao: null,
    passos: ["Agache e apoie as mãos no chão.", "Jogue os pés para trás até a prancha (no sprawl, quadril no chão).", "Volte os pés, levante e salte com os braços para cima."], cuidado: "Mantenha a lombar firme na prancha." },
  sombra: { q: [pe({ p: [96, 124], t: 6, m: [124, 70], m2: [112, 80], ec: 1, ec2: 1, a: [112, 196], a2: [80, 196] }), pe({ p: [100, 124], t: 10, m: [164, 64], m2: [112, 80], ec: 1, ec2: 1, a: [112, 196], a2: [80, 196] })], mao: null,
    passos: ["Base de luta, guarda alta e queixo para dentro.", "Solte os golpes rápidos e volte sempre para a guarda.", "Mexa as pernas o tempo todo."], cuidado: "Cansado, não baixe a guarda." },
  bike: { q: [{ p: [96, 120], t: 30, m: [140, 108], a: [120, 176], jo: -1 }, { p: [96, 120], t: 30, m: [140, 108], a: [96, 196], jo: -1 }], mao: null,
    fundo: `<circle cx="108" cy="178" r="20" fill="none" stroke="#454a54" stroke-width="5"/><path d="M96 124L108 178L140 112M86 196H130" stroke="#454a54" stroke-width="5"/>`,
    passos: ["Banco na altura do quadril, joelho quase esticado embaixo.", "Nos tiros, pedale no máximo com carga; no descanso, leve.", "Respire e mantenha o tronco firme."], cuidado: "Nos tiros, a carga precisa segurar a perna: sem carga a perna dispara." },
};

/* do nome do exercício para a família do movimento */
const REGRAS = [
  /* variações que aparecem em "outras opções" */
  [/pulldown/, "puxada"], [/crossover/, "crucifixo"], [/elevação posterior/, "facepull"], [/tríceps coice|tríceps na máquina/, "triceps"],
  [/lenhador|rotação no cabo/, "giro"], [/glúteo .*coice|abdutora/, "hipthrust"], [/pêndulo|v-squat/, "agacha"], [/mergulho na máquina|graviton/, "mergulho"], [/adutora|sumô/, "agacha"], [/multi-hip/, "hipthrust"], [/flexo-extensora \(lado da extensão/, "extensora"], [/flexo-extensora \(lado da flexão/, "flexora"], [/puxada com remada/, "puxada"], [/peck deck/, "crucifixo"], [/caminhada com/, "fazendeiro"],
  [/bicicleta/, "bike"], [/tríceps na polia|tríceps na corda/, "triceps"], [/roda abdominal/, "roda"], [/rosca de punho|punho/, "punho"], [/rosca/, "rosca"],
  [/giro russo|landmine rotacional|giro na barra/, "giro"], [/australiana/, "australiana"], [/remada baixa/, "remadaBaixa"], [/remada unilateral|remada (no cabo|na polia) unilateral/, "remadaUni"], [/remada com mochila/, "remadaMochila"], [/remada/, "remada"],
  [/aterrissagem|agachamento com salto|saltitos|salto lateral/, "salto"], [/salto na caixa|par: agachamento/, "caixa"], [/goblet|frontal/, "goblet"],
  [/agachamento livre/, "agacha"], [/agachamento búlgaro|afundo búlgaro/, "bulgaro"], [/pistol|shrimp/, "pistol"], [/agachamento/, "agacha"],
  [/leg press/, "legpress"], [/extensora/, "extensora"], [/flexora/, "flexora"], [/panturrilha/, "panturrilha"],
  [/afundo|passada/, "afundo"], [/step-up|subida na cadeira/, "stepup"], [/stiff|romeno/, "stiff"], [/bom-dia/, "bomdia"], [/levantamento terra/, "terra"],
  [/hip thrust|elevação pélvica/, "hipthrust"], [/ponte/, "ponte"], [/nordic/, "nordic"], [/cadeira na parede/, "parede"],
  [/supino inclinado/, "supinoInc"], [/supino/, "supino"], [/crucifixo inverso|face pull/, "facepull"], [/crucifixo|voador/, "crucifixo"],
  [/inclinada/, "flexaoInc"], [/de joelhos/, "flexaoJoe"], [/pike|hindu/, "pike"], [/toque no ombro/, "toqueOmbro"], [/flexão/, "flexao"],
  [/paralelas/, "paralelas"], [/mergulho/, "mergulho"], [/elevação lateral/, "elevLat"], [/desenvolvimento|landmine\)|empurrada/, "desenv"],
  [/puxada/, "puxada"], [/pendurar/, "pendura"], [/elevação de pernas na barra/, "elevPernas"], [/barra fixa|barra na porta|barra com pegada|barra explosiva/, "barra"],
  [/testa/, "testa"], [/francês|extensão de tríceps/, "frances"],
  [/prancha/, "prancha"], [/abdominal/, "crunch"], [/elevação de pernas/, "elevPernasChao"],
  [/hollow|canoa|dragon/, "canoa"], [/fazendeiro/, "fazendeiro"],
  [/rounds de 3 min: 30 s burpee|burpee|sprawl/, "burpee"], [/corda/, "corda"], [/deslocamento/, "lateral"], [/rotacional/, "arremesso"], [/arremesso/, "arremessoPeito"], [/parada de mão/, "parada"], [/l-sit/, "lsit"],
  [/pescoço/, "pescoco"], [/polichinelo/, "polichinelo"], [/sombra/, "sombra"],
];
/* passo a passo próprio quando o exercício difere da família */
export const PROPRIO = {
  /* máquinas e cabos: cada um com o seu passo a passo */
  "Barra fixa assistida (máquina ou elástico)": { passos: ["No graviton: ajoelhe na plataforma e escolha o peso de ajuda (quanto mais peso, mais fácil). Com elástico: prenda na barra e apoie o pé ou o joelho nele.", "Puxe o corpo até o queixo passar da barra.", "Desça devagar até esticar os braços."], cuidado: "Diminua a ajuda aos poucos, semana a semana." },
  "Mergulho assistido no graviton": { passos: ["Ajoelhe na plataforma do graviton e segure as barras paralelas, braços esticados.", "Desça dobrando os cotovelos até os braços formarem 90 graus.", "Suba empurrando até esticar os braços."], cuidado: "Corpo reto para focar no tríceps; inclinado para a frente pega mais peito." },
  "Puxada com remada (pulley com banco)": { passos: ["É o mesmo aparelho da puxada: sente, prenda as coxas e pegue a barra lá em cima.", "Puxe a barra até a parte de cima do peito.", "Suba devagar. Para a remada, use a polia de baixo do mesmo aparelho."], cuidado: "Não jogue o corpo para trás para puxar." },
  "Remada unilateral articulada (Hammer)": { passos: ["Peito no apoio, um pegador na mão, braço esticado.", "Puxe o cotovelo para trás, perto do corpo.", "Volte devagar e troque de braço."], cuidado: "Não gire o tronco para puxar mais." },
  "Leg press horizontal (sentado)": { passos: ["Sente com as costas no encosto e os pés na plataforma, na largura dos ombros.", "Dobre os joelhos trazendo a plataforma (ou o banco) até perto do peito.", "Empurre de volta sem travar os joelhos."], cuidado: "A lombar não pode descolar do encosto." },
  "Cadeira adutora": { passos: ["Sente com as costas no encosto e as almofadas por dentro dos joelhos.", "Feche as pernas, apertando a parte de dentro da coxa.", "Abra devagar até sentir alongar, sem bater o peso."], cuidado: "É o mesmo aparelho da abdutora: só troca o lado das almofadas." },
  "Agachamento sumô com halter": { passos: ["Pés bem afastados, pontas viradas para fora, halter seguro com as duas mãos entre as pernas.", "Desça com o tronco reto, joelhos indo na direção dos pés.", "Suba apertando o glúteo e a parte de dentro da coxa."], cuidado: "Joelhos sempre abertos, acompanhando as pontas dos pés." },
  "Glúteo em pé na máquina (multi-hip)": { passos: ["De pé na máquina, a almofada atrás do joelho ou do tornozelo da perna que trabalha.", "Leve a perna para trás, esticando o quadril e apertando o glúteo.", "Volte devagar e depois troque de perna."], cuidado: "Segure firme nos pegadores e não arqueie a lombar." },
  "Abdução em pé na máquina (multi-hip)": { passos: ["De pé, de lado para a máquina, almofada por fora da coxa.", "Afaste a perna para o lado sem girar o quadril.", "Volte devagar e troque de perna."], cuidado: "Tronco parado; quem trabalha é a lateral do glúteo." },
  "Cadeira flexo-extensora (lado da extensão)": { passos: ["Sente com a almofada na frente dos tornozelos.", "Estique as pernas até ficarem retas.", "Desça devagar."], cuidado: "No aparelho flexo-extensor, confira se o pino está na posição de extensão." },
  "Cadeira flexo-extensora (lado da flexão)": { passos: ["Ajuste o aparelho para flexão: almofada atrás dos tornozelos.", "Dobre os joelhos levando os calcanhares para trás.", "Volte devagar."], cuidado: "Confira a posição do pino antes de começar." },
  "Supino na máquina (chest press)": { passos: ["Ajuste o banco para os pegadores ficarem na altura do meio do peito.", "Costas e cabeça apoiadas, empurre os pegadores à frente até quase esticar os braços.", "Volte devagar até sentir o peito alongar, sem bater o peso."], cuidado: "Ombros encostados no banco o tempo todo; não deixe os cotovelos subirem acima dos ombros." },
  "Supino articulado (Hammer)": { passos: ["Ajuste o banco para os pegadores ficarem na altura do peito.", "Empurre os dois braços juntos (ou um de cada vez) até quase esticar.", "Volte devagar até os pegadores ficarem perto do peito."], cuidado: "Não tire as costas do encosto para empurrar mais peso." },
  "Supino vertical na máquina": { passos: ["Sente com as costas no encosto e pegue os pegadores na altura do peito.", "Empurre à frente até quase esticar os cotovelos.", "Volte controlando, sem deixar o peso bater."], cuidado: "Punhos retos, alinhados com o antebraço." },
  "Supino inclinado articulado (Hammer)": { passos: ["Ajuste o banco para os pegadores ficarem na parte de cima do peito.", "Empurre para cima e à frente até quase esticar os braços.", "Desça devagar até o peito alongar."], cuidado: "Escápulas juntas e apoiadas no banco durante todo o movimento." },
  "Supino reto no Smith": { passos: ["Deite com a barra alinhada com o meio do peito e destrave girando os punhos.", "Desça a barra até encostar de leve no peito.", "Empurre de volta até quase esticar os braços e trave girando os punhos no fim."], cuidado: "Confira a posição do banco antes: a barra só desce num trilho fixo." },
  "Supino inclinado no Smith": { passos: ["Banco a 30 a 45 graus, barra alinhada com a parte de cima do peito.", "Destrave, desça até perto do peito.", "Empurre de volta e trave girando os punhos no fim."], cuidado: "Banco bem posicionado: a barra não pode descer no pescoço." },
  "Puxada articulada (máquina)": { passos: ["Ajuste o apoio das coxas e pegue os pegadores lá em cima.", "Puxe os cotovelos para baixo e para trás, levando os pegadores até a altura do peito.", "Volte devagar até esticar os braços."], cuidado: "Peito para fora; não balance o tronco para puxar." },
  "Remada na máquina (articulada)": { passos: ["Sente com o peito no apoio e pegue os pegadores com os braços esticados.", "Puxe os cotovelos para trás, juntando as escápulas.", "Volte devagar até esticar os braços."], cuidado: "O peito não sai do apoio; quem puxa são as costas." },
  "Remada articulada (Hammer)": { passos: ["Ajuste o banco para o peito ficar no apoio e os pegadores à frente.", "Puxe um braço de cada vez ou os dois juntos, levando os cotovelos para trás.", "Volte controlando até esticar."], cuidado: "Não gire o tronco para ajudar." },
  "Remada com apoio no peito (máquina)": { passos: ["Peito apoiado, pés firmes, braços esticados nos pegadores.", "Puxe até os cotovelos passarem da linha do corpo.", "Volte devagar."], cuidado: "Ombros longe das orelhas durante a puxada." },
  "Rosca na máquina": { passos: ["Ajuste o banco para o cotovelo ficar alinhado com o eixo da máquina.", "Braços apoiados, suba os pegadores dobrando os cotovelos.", "Desça devagar até quase esticar."], cuidado: "Não tire os cotovelos do apoio." },
  "Rosca no banco scott na máquina": { passos: ["Axilas encaixadas no apoio, braços sobre a almofada.", "Suba os pegadores dobrando os cotovelos.", "Desça devagar até quase esticar, sem soltar o peso."], cuidado: "No fim da descida, vá devagar: é quando o cotovelo mais sofre." },
  "Desenvolvimento na máquina": { passos: ["Ajuste o banco para os pegadores ficarem na altura dos ombros.", "Empurre para cima até quase esticar os braços.", "Desça devagar até os pegadores voltarem perto dos ombros."], cuidado: "Costas no encosto: não arqueie a lombar para empurrar." },
  "Desenvolvimento articulado (Hammer)": { passos: ["Sente com as costas no encosto e pegue os pegadores na altura dos ombros.", "Empurre para cima, um braço de cada vez ou os dois.", "Volte devagar."], cuidado: "Não trave os cotovelos lá em cima." },
  "Desenvolvimento no Smith": { passos: ["Banco com encosto reto embaixo da barra, que passa logo à frente do rosto.", "Destrave e empurre para cima até quase esticar.", "Desça até a altura do queixo."], cuidado: "Barra na frente do rosto, nunca atrás da nuca." },
  "Elevação lateral na máquina": { passos: ["Sente com os braços por dentro das almofadas, cotovelos encostados nelas.", "Abra os braços para os lados até a altura dos ombros.", "Desça devagar."], cuidado: "Ombros baixos: não encolha o pescoço." },
  "Crucifixo inverso na máquina (voador invertido)": { passos: ["No mesmo aparelho do voador, sente virado para o encosto, peito apoiado.", "Pegue os pegadores com os braços à frente e abra os braços para trás.", "Volte devagar até a frente."], cuidado: "Cotovelos levemente dobrados e parados; quem trabalha é o ombro de trás." },
  "Voador (peck deck) com pegada nos cotovelos": { passos: ["Sente com as costas no encosto e apoie os antebraços nas almofadas.", "Feche os braços à frente, apertando o peito.", "Abra devagar até sentir o peito alongar."], cuidado: "Não deixe os braços irem muito para trás na volta." },
  "Tríceps na máquina": { passos: ["Ajuste o banco para o cotovelo ficar alinhado com o eixo da máquina.", "Empurre os pegadores para baixo até esticar os braços.", "Volte devagar até dobrar os cotovelos."], cuidado: "Cotovelos parados no apoio." },
  "Mergulho na máquina (sentado)": { passos: ["Sente, pegue os pegadores ao lado do corpo com os cotovelos dobrados.", "Empurre para baixo até esticar os braços.", "Suba devagar."], cuidado: "Ombros para baixo, longe das orelhas." },
  "Agachamento no Smith": { passos: ["Barra apoiada nos ombros, pés um pouco à frente do corpo.", "Destrave e desça como se fosse sentar, até as coxas ficarem paralelas ao chão.", "Suba empurrando o chão e trave no fim."], cuidado: "Joelhos na direção dos pés, sem fechar para dentro." },
  "Agachamento hack": { passos: ["Costas e ombros apoiados na máquina, pés na plataforma na largura dos ombros.", "Destrave e desça dobrando os joelhos até as coxas ficarem paralelas.", "Suba empurrando a plataforma."], cuidado: "Não tire o quadril do encosto." },
  "Agachamento no pêndulo (máquina)": { passos: ["Ombros nas almofadas, pés no meio da plataforma.", "Desça dobrando os joelhos, deixando a máquina guiar o arco.", "Suba empurrando com o pé inteiro."], cuidado: "Desça só até onde a lombar continua apoiada." },
  "Agachamento na máquina (V-squat)": { passos: ["De frente para a máquina, ombros nas almofadas, pés na plataforma.", "Desça até as coxas ficarem paralelas.", "Suba empurrando com o calcanhar."], cuidado: "Joelhos acompanham a direção dos pés." },
  "Elevação pélvica na máquina": { passos: ["Sente com as costas no apoio e a almofada sobre o quadril.", "Suba o quadril até o corpo ficar reto dos ombros aos joelhos, apertando o glúteo.", "Desça devagar."], cuidado: "Olhe para a frente, queixo baixo, para não arquear a lombar." },
  "Glúteo no cabo (coice)": { passos: ["Tornozeleira presa ao cabo da polia baixa, apoie as mãos na máquina.", "Leve a perna esticada para trás, apertando o glúteo.", "Volte devagar sem encostar o pé no chão."], cuidado: "O tronco fica parado; não arqueie a lombar para subir mais a perna." },
  "Glúteo na máquina (coice)": { passos: ["Apoie o peito e os antebraços na máquina, um pé na plataforma.", "Empurre a plataforma para trás e para cima com o calcanhar.", "Volte devagar."], cuidado: "Quadril reto, sem girar para o lado." },
  "Cadeira abdutora": { passos: ["Sente com as costas no encosto e as almofadas por fora dos joelhos.", "Abra as pernas para os lados o máximo que conseguir com controle.", "Feche devagar, sem bater o peso."], cuidado: "Trabalha a lateral do glúteo: vá devagar na volta." },
  "Abdominal na máquina": { passos: ["Sente, segure os pegadores e encaixe os pés.", "Enrole o tronco para a frente, aproximando as costelas do quadril.", "Volte devagar sem soltar o peso."], cuidado: "Quem puxa é o abdômen, não os braços." },
  "Panturrilha no leg press": { passos: ["Sente no leg press e apoie só a ponta dos pés na borda de baixo da plataforma.", "Empurre esticando os tornozelos, subindo na ponta dos pés.", "Desça devagar até alongar a panturrilha."], cuidado: "Joelhos esticados mas sem travar; não destrave a máquina." },
  "Panturrilha no Smith": { passos: ["Barra nos ombros, ponta dos pés num degrau ou anilha.", "Suba na ponta dos pés o mais alto que conseguir.", "Desça devagar até alongar."], cuidado: "Pause um segundo lá em cima." },
  "Leg press unilateral": { passos: ["No leg press, apoie só um pé no meio da plataforma.", "Desça dobrando o joelho até a coxa chegar perto do peito.", "Empurre de volta sem travar o joelho; depois troque de perna."], cuidado: "Carga bem menor que no leg press com os dois pés." },
  "Leg press com pés baixos": { passos: ["Pés na parte de baixo da plataforma, na largura dos quadris.", "Desça até os joelhos dobrarem bem.", "Empurre de volta sem travar os joelhos."], cuidado: "Assim o trabalho vai mais para a frente da coxa; se o calcanhar sair, suba um pouco os pés." },
  "Flexora em pé unilateral": { passos: ["De pé na máquina, almofada atrás do tornozelo.", "Dobre o joelho levando o calcanhar em direção ao glúteo.", "Desça devagar e depois troque de perna."], cuidado: "Quadril encostado na máquina, sem jogar para trás." },
  "Remada no cabo unilateral": { passos: ["Sentado na polia baixa com um pegador só, braço esticado.", "Puxe o cotovelo para trás, perto do corpo.", "Volte devagar e troque de lado."], cuidado: "Não gire o tronco para puxar." },
  "Puxada unilateral no cabo": { passos: ["Na polia alta com pegador único, braço esticado para cima.", "Puxe o cotovelo para baixo, ao lado do corpo.", "Suba devagar e troque de lado."], cuidado: "Peito aberto, sem inclinar o corpo de lado." },
  "Pulldown com braço reto": { passos: ["De pé na polia alta, barra ou corda com os braços quase esticados.", "Leve os braços para baixo até as coxas, sem dobrar os cotovelos.", "Suba devagar."], cuidado: "Quem puxa são as costas: cotovelos quase parados." },
  "Crossover de baixo para cima": { passos: ["Na polia dupla, pegadores na posição baixa, um passo à frente.", "Leve as mãos de baixo para cima até a altura do peito, juntando à frente.", "Volte devagar."], cuidado: "Cotovelos levemente dobrados o tempo todo." },
  "Crucifixo inverso no cabo": { passos: ["Na polia dupla, cabos cruzados à frente na altura do peito.", "Abra os braços para trás até ficarem em linha com os ombros.", "Volte devagar."], cuidado: "Ombros baixos e cotovelos levemente dobrados." },
  "Elevação lateral no cabo": { passos: ["De lado para a polia baixa, segure o pegador com a mão de fora.", "Leve o braço para o lado até a altura do ombro.", "Desça devagar e troque de lado."], cuidado: "Corpo parado, sem balançar." },
  "Rosca no cabo": { passos: ["De frente para a polia baixa, barra ou corda nas mãos.", "Suba dobrando os cotovelos até perto do ombro.", "Desça devagar."], cuidado: "Cotovelos colados ao corpo." },
  "Rosca scott": { passos: ["Axilas no apoio, braços sobre o banco scott.", "Suba a barra dobrando os cotovelos.", "Desça devagar até quase esticar."], cuidado: "Desça com calma no fim: é onde o cotovelo mais sofre." },
  "Prancha lateral": { passos: ["Deitado de lado, apoiado no antebraço, cotovelo abaixo do ombro.", "Suba o quadril até o corpo ficar reto da cabeça aos pés.", "Segure e troque de lado."], cuidado: "O quadril não pode cair em direção ao chão." },
  "Rosca martelo": { passos: ["Em pé, halteres com as palmas viradas uma para a outra.", "Suba dobrando só os cotovelos, sem girar o punho.", "Desça devagar até esticar os braços."], cuidado: "Cotovelos parados ao lado do corpo." },
  "Rosca concentrada": { passos: ["Sentado, cotovelo apoiado na parte de dentro da coxa.", "Suba o halter em direção ao ombro, sem mexer o cotovelo.", "Desça devagar até esticar o braço."], cuidado: "O tronco fica parado: só o antebraço se mexe." },
  "Supino com halteres, subida explosiva": { passos: ["Deitado no banco, halteres na altura do peito.", "Desça controlando em 2 segundos.", "Suba o mais rápido que conseguir, sem travar os cotovelos no alto."], cuidado: "Carga moderada: o objetivo é velocidade, não peso máximo." },
  "Flexão diamante": { passos: ["Mãos juntas embaixo do peito, polegares e indicadores formando um losango.", "Desça com os cotovelos rentes ao corpo.", "Empurre de volta até esticar os braços."], cuidado: "Se doer o punho, afaste um pouco as mãos." },
  "Flexão arqueiro": { passos: ["Mãos bem abertas, mais largas que a flexão normal.", "Desça para um lado, dobrando um braço enquanto o outro fica esticado.", "Volte ao centro e desça para o outro lado."], cuidado: "Corpo reto como na flexão comum." },
  "Flexão explosiva": { passos: ["Posição de flexão, corpo reto.", "Desça controlando e empurre o chão com força até as mãos saírem do chão.", "Aterrisse com os cotovelos levemente dobrados e emende a próxima."], cuidado: "Aterrissar com os braços travados machuca o cotovelo." },
  "Remada cavalinho (T-bar)": { passos: ["Pés firmes, tronco inclinado à frente com as costas retas.", "Puxe a barra em direção ao peito, cotovelos rentes ao corpo.", "Desça até esticar os braços sem arredondar as costas."], cuidado: "Costas retas o tempo todo." },
};

export function familia(nome) { const n = nome.toLowerCase(); for (const [re, f] of REGRAS) if (re.test(n)) return f; return "agacha"; }

/* desenha um quadro do movimento */
export function quadro(fam, t) {
  const f = FAM[fam], seq = f.seq || [0, 1, 0], per = seq.length > 3 ? 2.6 : 2.2;
  const u = ((((t / per) % 1) + 1) % 1) * (seq.length - 1), i = Math.floor(u), k = suave(u - i);
  const pose = monta(mistura(f.q[seq[i]], f.q[seq[Math.min(i + 1, seq.length - 1)]], k));
  let s = (f.fundo || "") + chao + `<ellipse cx="${F(pose.p[0])}" cy="${CH + 1}" rx="40" ry="4" fill="#000" opacity=".3"/>`;
  s += lutadorSVG(pose, false, COR, false).replace(/r="9.5"/g, 'r="5.5"').replace(/<path d="M[^"]*q4 -3 8 0"[^>]*\/>/g, "");
  if (f.mao) s += f.mao(pose.lh);
  if (f.extra) s += f.extra(pose);
  return s;
}
export const VIEW = "-20 -16 250 222";

/* ---------- desenho a traço (mesmo estilo das ilustrações): figura branca com contorno preto ---------- */
const TINTA = "#111", PAPEL = "#fff";
const seg = (a, b, w, c) => `<line x1="${F(a[0])}" y1="${F(a[1])}" x2="${F(b[0])}" y2="${F(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const norm = (v) => { const d = Math.hypot(v[0], v[1]) || 1; return [v[0] / d, v[1] / d]; };
const lerp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
/* um segmento do corpo com forma de músculo: larguras na origem, na barriga do músculo e na ponta;
   lado = de que lado fica a barriga (+1 frente, -1 trás), como a panturrilha atrás da canela */
function musculo(A, B, wa, wm, wb, km = .38, lado = 0) {
  const d = norm([B[0] - A[0], B[1] - A[1]]), n = [-d[1], d[0]];
  const M = lerp(A, B, km), off = lado * wm * .18;
  const P = (c, w, sgn, ex = 0) => [c[0] + n[0] * (w / 2 * sgn + ex), c[1] + n[1] * (w / 2 * sgn + ex)];
  const a1 = P(A, wa, 1), m1 = P(M, wm, 1, off), b1 = P(B, wb, 1), b2 = P(B, wb, -1), m2 = P(M, wm, -1, off), a2 = P(A, wa, -1);
  const q = (p) => `${F(p[0])} ${F(p[1])}`;
  const capB = [B[0] + d[0] * wb / 2, B[1] + d[1] * wb / 2], capA = [A[0] - d[0] * wa / 2, A[1] - d[1] * wa / 2];
  return `<path d="M${q(a1)} Q${q(m1)} ${q(b1)} Q${q(capB)} ${q(b2)} Q${q(m2)} ${q(a2)} Q${q(capA)} ${q(a1)}Z" fill="${PAPEL}" stroke="${TINTA}" stroke-width="1.9" stroke-linejoin="round"/>`;
}
/* traço interno ao longo de um segmento: de k1 a k2, deslocado "desl" (em larguras) para um lado, com barriga "cur" */
function risco(A, B, k1, k2, desl, cur, w = 1.15) {
  const d = norm([B[0] - A[0], B[1] - A[1]]), n = [-d[1], d[0]];
  const P = (k, o) => { const c = lerp(A, B, k); return [c[0] + n[0] * o, c[1] + n[1] * o]; };
  const a = P(k1, desl), b = P(k2, desl), m = P((k1 + k2) / 2, desl + cur);
  return `<path d="M${F(a[0])} ${F(a[1])} Q${F(m[0])} ${F(m[1])} ${F(b[0])} ${F(b[1])}" fill="none" stroke="${TINTA}" stroke-width="${w}" stroke-linecap="round"/>`;
}
function tinta(p) {
  const f = p.f || [1, 0];
  const mao = (e, h) => { const d = norm([h[0] - e[0], h[1] - e[1]]); const c = [h[0] + d[0] * 2, h[1] + d[1] * 2];
    return `<ellipse cx="${F(c[0])}" cy="${F(c[1])}" rx="5.2" ry="4" transform="rotate(${F(Math.atan2(d[1], d[0]) * 180 / Math.PI)} ${F(c[0])} ${F(c[1])})" fill="${PAPEL}" stroke="${TINTA}" stroke-width="1.9"/>`; };
  const braco = (s, e, h) => {
    const lado = Math.sign((e[0] - s[0]) * (h[1] - s[1]) - (e[1] - s[1]) * (h[0] - s[0])) || 1;
    return musculo(s, e, 13, 13, 8.5, .35) + risco(s, e, .05, .5, -lado * 6.4, lado * 2.6) + risco(s, e, .35, .85, lado * 2.2, lado * 1.4)
      + musculo(e, h, 9.5, 10, 6, .28) + risco(e, h, .12, .62, -lado * 1.5, -lado * 1.2) + mao(e, h); };
  const pe_ = (a, t) => { const d = norm([t[0] - a[0], t[1] - a[1]]), n = [-d[1], d[0]];
    const sola = (k, w) => [a[0] + d[0] * k + n[0] * w, a[1] + d[1] * k + n[1] * w];
    const pts = [sola(-4, -3), sola(-4, 4), sola(16, 4), sola(18, 1), sola(14, -2), sola(4, -4)];
    return `<path d="M${pts.map((v) => F(v[0]) + " " + F(v[1])).join(" L")}Z" fill="${PAPEL}" stroke="${TINTA}" stroke-width="1.9" stroke-linejoin="round"/>`; };
  /* a panturrilha fica atrás da canela: o lado depende de para onde o joelho dobra */
  const perna = (q, k, a, t, calcao) => {
    const ld = Math.sign((k[0] - q[0]) * (a[1] - q[1]) - (k[1] - q[1]) * (a[0] - q[0])) || 1;
    let s = pe_(a, t) + musculo(k, a, 12, 14, 7.5, .3, ld) + risco(k, a, .12, .55, ld * 2.2, -ld * 1.6)
      + musculo(q, k, 19, 18.5, 12, .35, -ld) + risco(q, k, .45, .92, -ld * 3, -ld * 2.4) + risco(q, k, .55, .95, ld * 1.5, -ld * 1.2);
    const jo = lerp(q, k, .99); s += `<circle cx="${F(jo[0])}" cy="${F(jo[1])}" r="2.6" fill="none" stroke="${TINTA}" stroke-width="1"/>`;
    if (calcao) { const c = lerp(q, k, .5); const d = norm([k[0] - q[0], k[1] - q[1]]), n = [-d[1], d[0]];
      s += `<path d="M${F(q[0] + n[0] * 11)} ${F(q[1] + n[1] * 11)} L${F(c[0] + n[0] * 10.5)} ${F(c[1] + n[1] * 10.5)} L${F(c[0] - n[0] * 10.5)} ${F(c[1] - n[1] * 10.5)} L${F(q[0] - n[0] * 11)} ${F(q[1] - n[1] * 11)}Z" fill="#e9e9e9" stroke="${TINTA}" stroke-width="1.9" stroke-linejoin="round"/>`; }
    return s;
  };
  let s = braco(p.rs, p.re, p.rh) + perna(p.rp, p.rk, p.ra, p.rt, true);
  /* tronco de lado: costas quase retas, peito para a frente, cintura mais fina */
  const up = norm([p.n[0] - p.p[0], p.n[1] - p.p[1]]);
  const at = (k, fr, tr) => { const c = lerp(p.p, p.n, k); return [[c[0] + f[0] * fr, c[1] + f[1] * fr], [c[0] - f[0] * tr, c[1] - f[1] * tr]]; };
  const [q0f, q0t] = at(-.04, 11, 12), [w0f, w0t] = at(.3, 9.5, 9), [c0f, c0t] = at(.7, 14, 10.5), [s0f, s0t] = at(.98, 8, 9);
  const q = (v) => `${F(v[0])} ${F(v[1])}`;
  s += `<path d="M${q(q0f)} Q${q(w0f)} ${q(lerp(w0f, c0f, .5))} Q${q(c0f)} ${q(s0f)} Q${q(lerp(p.n, s0f, .4))} ${q(lerp(s0f, s0t, .5))} Q${q(s0t)} ${q(c0t)} Q${q(w0t)} ${q(q0t)}Z" fill="${PAPEL}" stroke="${TINTA}" stroke-width="1.9" stroke-linejoin="round"/>`;
  /* calção, peitoral e abdômen */
  const [k1f, k1t] = at(.24, 10, 9.6);
  s += `<path d="M${q(k1f)} L${q(k1t)} L${q(q0t)} L${q(q0f)}Z" fill="#e9e9e9" stroke="${TINTA}" stroke-width="1.9" stroke-linejoin="round"/>`;
  const pc = lerp(p.p, p.n, .62), ab1 = lerp(p.p, p.n, .32), ab2 = lerp(p.p, p.n, .5);
  s += `<path d="M${q([pc[0] + f[0] * 4, pc[1] + f[1] * 4])} q${F(f[0] * 6 - up[0] * 2)} ${F(f[1] * 6 - up[1] * 2)} ${F(f[0] * 10 + up[0] * 2)} ${F(f[1] * 10 + up[1] * 2)}" fill="none" stroke="${TINTA}" stroke-width="1.3"/>`;
  const dor1 = lerp(p.p, p.n, .4), dor2 = lerp(p.p, p.n, .85);
  s += `<path d="M${q([dor1[0] - f[0] * 7, dor1[1] - f[1] * 7])} Q${q([lerp(dor1, dor2, .5)[0] - f[0] * 4, lerp(dor1, dor2, .5)[1] - f[1] * 4])} ${q([dor2[0] - f[0] * 3, dor2[1] - f[1] * 3])}" fill="none" stroke="${TINTA}" stroke-width="1.1"/>`;
  const ob1 = lerp(p.p, p.n, .28), ob2 = lerp(p.p, p.n, .55);
  s += `<path d="M${q([ob1[0] + f[0] * 7.5, ob1[1] + f[1] * 7.5])} Q${q([lerp(ob1, ob2, .5)[0] + f[0] * 5.5, lerp(ob1, ob2, .5)[1] + f[1] * 5.5])} ${q([ob2[0] + f[0] * 8.5, ob2[1] + f[1] * 8.5])}" fill="none" stroke="${TINTA}" stroke-width="1"/>`;
  for (const c of [ab1, ab2]) s += `<path d="M${q([c[0] + f[0] * 3, c[1] + f[1] * 3])} l${F(f[0] * 5)} ${F(f[1] * 5)}" stroke="${TINTA}" stroke-width="1.1"/>`;
  s += perna(p.lp, p.lk, p.la, p.lt, true);
  /* pescoço e cabeça (oval, com queixo para a frente) */
  s += musculo(p.n, lerp(p.n, p.h, .7), 9, 9, 8, .5);
  const hc = [p.h[0] + f[0] * 1, p.h[1] + f[1] * 1], ang = Math.atan2(up[1], up[0]) * 180 / Math.PI;
  s += `<ellipse cx="${F(hc[0])}" cy="${F(hc[1])}" rx="11" ry="9" transform="rotate(${F(ang)} ${F(hc[0])} ${F(hc[1])})" fill="${PAPEL}" stroke="${TINTA}" stroke-width="1.9"/>`;
  const ore = [p.h[0] - f[0] * 1.5, p.h[1] - f[1] * 1.5];
  s += `<path d="M${q([ore[0] + up[0] * 2, ore[1] + up[1] * 2])} q${F(-f[0] * 2.5)} ${F(-f[1] * 2.5)} 0 0 l${F(-up[0] * 4)} ${F(-up[1] * 4)}" fill="none" stroke="${TINTA}" stroke-width="1.2"/>`;
  s += braco(p.ls, p.le, p.lh);
  return s;
}
/* equipamentos no mesmo traço: tudo que era cor vira contorno preto sobre branco */
const aTinta = (svg) => svg
  .replace(/<(rect|circle|ellipse)\b(?![^>]*stroke=)/g, `<$1 stroke="${TINTA}" stroke-width="1.8"`)
  .replace(/fill="(?!none)[^"]*"/g, `fill="${PAPEL}"`)
  .replace(/stroke="[^"]*"/g, `stroke="${TINTA}"`)
  .replace(/opacity="[^"]*"/g, "");
/* devolve as duas posições do movimento (início e fim) desenhadas a traço */
export function desenho(fam) {
  const f = FAM[fam], i2 = f.desenhoFim ?? 1;
  return [f.desenhoIni ?? 0, i2].map((i) => {
    const pose = monta(f.q[i]);
    let s = aTinta(f.fundo || "") + `<path d="M-200 ${CH + 1}H440" stroke="#000" stroke-width="2"/>` + `<g class="corpo">` + tinta(pose);
    if (f.mao) s += aTinta(f.mao(pose.lh));
    if (f.extra) s += aTinta(f.extra(pose));
    return s + "</g>";
  });
}
FAM.remadaMochila = { ...FAM.remada, mao: mochila };
FAM.salto.desenhoIni = 1; FAM.salto.desenhoFim = 2; FAM.caixa.desenhoIni = 1; FAM.caixa.desenhoFim = 3; FAM.burpee.desenhoFim = 2;
/* recorta o desenho em volta do corpo, quadrado, com o chão aparecendo */
export function enquadra(svg) {
  const g = svg.querySelector("g.corpo"); if (!g) return;
  const b = g.getBBox(); let y2 = Math.max(b.y + b.height, CH + 6);
  const lado = Math.max(b.width, y2 - b.y) + 22, cx = b.x + b.width / 2, cy = (b.y + y2) / 2;
  svg.setAttribute("viewBox", `${F(cx - lado / 2)} ${F(cy - lado / 2)} ${F(lado)} ${F(lado)}`);
}
