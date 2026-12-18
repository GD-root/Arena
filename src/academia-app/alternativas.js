/* Outras opções para cada exercício: mesmo músculo, outro aparelho.
   Serve para quando o aparelho está ocupado ou quando a pessoa não tem aquele equipamento.
   Cada grupo lista [nome do exercício, equipamento]. Academia e casa têm listas separadas. */
export const GRUPOS_ACADEMIA = [
  { id: "puxadaV", nome: "puxada de cima para baixo", musc: "Costas e bíceps", ops: [
    ["Puxada na frente (pulley)", "Polia"], ["Puxada com pegada neutra", "Polia"], ["Puxada aberta", "Polia"], ["Puxada na frente", "Polia"],
    ["Barra fixa", "Barra fixa"], ["Barra fixa assistida (máquina ou elástico)", "Máquina"], ["Puxada unilateral no cabo", "Polia"], ["Pulldown com braço reto", "Polia"], ["Barra fixa com peso", "Barra fixa"], ["Puxada articulada (máquina)", "Máquina articulada"], ["Puxada com remada (pulley com banco)", "Máquina"]] },
  { id: "remada", nome: "remada", musc: "Costas", ops: [
    ["Remada baixa no cabo", "Polia"], ["Remada unilateral com halter", "Halter e banco"], ["Remada curvada com barra", "Barra"], ["Remada curvada com halteres", "Halteres"],
    ["Remada cavalinho (T-bar)", "Barra T"], ["Remada na máquina (articulada)", "Máquina"], ["Remada no cabo unilateral", "Polia"], ["Remada apoiada no banco inclinado", "Halteres e banco"], ["Remada articulada (Hammer)", "Máquina articulada"], ["Remada com apoio no peito (máquina)", "Máquina"], ["Remada unilateral articulada (Hammer)", "Máquina articulada"]] },
  { id: "rosca", nome: "rosca", musc: "Bíceps", ops: [
    ["Rosca direta com barra", "Barra"], ["Rosca direta com halteres", "Halteres"], ["Rosca alternada", "Halteres"], ["Rosca martelo", "Halteres"],
    ["Rosca no cabo", "Polia"], ["Rosca scott", "Banco scott"], ["Rosca concentrada", "Halter"], ["Rosca na máquina", "Máquina"], ["Rosca no banco scott na máquina", "Máquina"]] },
  { id: "punho", nome: "antebraço e pegada", musc: "Antebraços", ops: [
    ["Rosca de punho com barra", "Barra"], ["Rosca de punho com halteres", "Halteres"], ["Rosca inversa (pegada por cima)", "Barra"], ["Rosca de punho no cabo", "Polia"],
    ["Caminhada do fazendeiro", "Halteres"], ["Pendurar na barra", "Barra fixa"], ["Bi-set: rosca de punho + extensão de punho", "Barra"], ["Caminhada do fazendeiro pesada", "Halteres"]] },
  { id: "supino", nome: "supino reto", musc: "Peito, ombros e tríceps", ops: [
    ["Supino reto com barra", "Barra e banco"], ["Supino reto com halteres", "Halteres e banco"], ["Supino na máquina (chest press)", "Máquina"], ["Supino reto no Smith", "Smith"],
    ["Flexão de braço", "Sem aparelho"], ["Supino declinado", "Barra e banco"], ["Paralelas com peso", "Paralelas"], ["Supino articulado (Hammer)", "Máquina articulada"], ["Supino vertical na máquina", "Máquina"], ["Mergulho assistido no graviton", "Graviton"]] },
  { id: "supinoInc", nome: "supino inclinado", musc: "Peito superior", ops: [
    ["Supino inclinado com barra", "Barra e banco"], ["Supino inclinado com halteres", "Halteres e banco"], ["Supino inclinado na máquina", "Máquina"], ["Supino inclinado no Smith", "Smith"],
    ["Crossover de baixo para cima", "Polia"], ["Flexão declinada (pés no banco)", "Banco"], ["Supino inclinado articulado (Hammer)", "Máquina articulada"]] },
  { id: "crucifixo", nome: "abrir e fechar os braços", musc: "Peito", ops: [
    ["Crucifixo na máquina (voador)", "Máquina"], ["Crucifixo com halteres", "Halteres e banco"], ["Crucifixo no cross-over", "Polia"], ["Crucifixo inclinado", "Halteres e banco"],
    ["Crossover de baixo para cima", "Polia"], ["Crucifixo no cabo deitado", "Polia e banco"], ["Voador (peck deck) com pegada nos cotovelos", "Máquina"]] },
  { id: "desenv", nome: "desenvolvimento", musc: "Ombros", ops: [
    ["Desenvolvimento com halteres sentado", "Halteres e banco"], ["Desenvolvimento na máquina", "Máquina"], ["Desenvolvimento militar com barra", "Barra"], ["Desenvolvimento no Smith", "Smith"],
    ["Desenvolvimento Arnold", "Halteres"], ["Desenvolvimento militar", "Barra"], ["Desenvolvimento com halteres", "Halteres"], ["Desenvolvimento articulado (Hammer)", "Máquina articulada"]] },
  { id: "elevLat", nome: "elevação lateral", musc: "Ombros (lateral)", ops: [
    ["Elevação lateral", "Halteres"], ["Elevação lateral no cabo", "Polia"], ["Elevação lateral na máquina", "Máquina"], ["Elevação lateral inclinado no banco", "Halteres e banco"],
    ["Elevação lateral (drop set na última)", "Halteres"]] },
  { id: "posterior", nome: "ombro de trás", musc: "Ombros posteriores", ops: [
    ["Face pull no cabo", "Polia"], ["Crucifixo inverso", "Halteres"], ["Crucifixo inverso na máquina (voador invertido)", "Máquina"], ["Crucifixo inverso no cabo", "Polia"],
    ["Elevação posterior deitado no banco inclinado", "Halteres e banco"]] },
  { id: "triceps", nome: "tríceps", musc: "Tríceps", ops: [
    ["Tríceps na polia", "Polia"], ["Tríceps na corda", "Polia"], ["Tríceps testa", "Barra e banco"], ["Tríceps francês com halter", "Halter"], ["Tríceps coice", "Halter"],
    ["Mergulho no banco", "Banco"], ["Tríceps na máquina", "Máquina"], ["Supino fechado", "Barra e banco"], ["Bi-set: tríceps na corda + mergulho no banco", "Polia e banco"], ["Mergulho na máquina (sentado)", "Máquina"], ["Mergulho assistido no graviton", "Graviton"]] },
  { id: "agacha", nome: "agachamento", musc: "Coxas e glúteos", ops: [
    ["Agachamento livre", "Barra e rack"], ["Leg press", "Máquina"], ["Agachamento no Smith", "Smith"], ["Agachamento hack", "Máquina"], ["Agachamento goblet com halter", "Halter"],
    ["Agachamento frontal", "Barra e rack"], ["Leg press (drop set na última)", "Máquina"], ["Afundo búlgaro com halteres", "Halteres e banco"], ["Agachamento no pêndulo (máquina)", "Máquina"], ["Agachamento na máquina (V-squat)", "Máquina"], ["Leg press horizontal (sentado)", "Máquina"], ["Cadeira adutora", "Máquina"], ["Agachamento sumô com halter", "Halter"]] },
  { id: "extensora", nome: "frente da coxa", musc: "Quadríceps", ops: [
    ["Cadeira extensora", "Máquina"], ["Cadeira extensora (drop set na última)", "Máquina"], ["Leg press com pés baixos", "Máquina"], ["Agachamento goblet com halter", "Halter"], ["Afundo alternado com halteres", "Halteres"], ["Cadeira flexo-extensora (lado da extensão)", "Máquina"]] },
  { id: "flexora", nome: "posterior da coxa", musc: "Posterior da coxa", ops: [
    ["Cadeira flexora", "Máquina"], ["Mesa flexora", "Máquina"], ["Flexora em pé unilateral", "Máquina"], ["Stiff com halteres", "Halteres"], ["Nordic curl", "Sem aparelho"], ["Cadeira flexo-extensora (lado da flexão)", "Máquina"]] },
  { id: "stiff", nome: "dobradiça do quadril", musc: "Posterior da coxa e glúteos", ops: [
    ["Stiff com barra", "Barra"], ["Stiff com halteres", "Halteres"], ["Levantamento terra", "Barra"], ["Bom-dia com barra", "Barra"], ["Levantamento terra romeno no Smith", "Smith"], ["Mesa flexora", "Máquina"]] },
  { id: "unilateral", nome: "perna de cada vez", musc: "Coxas e glúteos", ops: [
    ["Afundo búlgaro com halteres", "Halteres e banco"], ["Afundo alternado com halteres", "Halteres"], ["Afundo reverso", "Sem aparelho"], ["Subida no banco (step-up)", "Banco"], ["Leg press unilateral", "Máquina"]] },
  { id: "gluteo", nome: "glúteo", musc: "Glúteos", ops: [
    ["Elevação pélvica (hip thrust)", "Barra e banco"], ["Elevação pélvica na máquina", "Máquina"], ["Ponte de glúteo com halter", "Halter"], ["Elevação pélvica unilateral", "Banco"], ["Glúteo no cabo (coice)", "Polia"], ["Glúteo na máquina (coice)", "Máquina"], ["Cadeira abdutora", "Máquina"], ["Glúteo em pé na máquina (multi-hip)", "Máquina"], ["Abdução em pé na máquina (multi-hip)", "Máquina"]] },
  { id: "panturrilha", nome: "panturrilha", musc: "Panturrilhas", ops: [
    ["Panturrilha em pé na máquina", "Máquina"], ["Panturrilha sentado", "Máquina"], ["Panturrilha no leg press", "Máquina"], ["Panturrilha em pé", "Halteres ou Smith"], ["Panturrilha unilateral no degrau", "Degrau"], ["Panturrilha no Smith", "Smith"]] },
  { id: "core", nome: "abdômen", musc: "Abdômen e core", ops: [
    ["Abdominal no solo", "Colchonete"], ["Abdominal na polia ajoelhado", "Polia"], ["Abdominal na máquina", "Máquina"], ["Prancha", "Sem aparelho"], ["Roda abdominal", "Roda"],
    ["Elevação de pernas na barra", "Barra fixa"], ["Elevação de pernas deitado", "Colchonete"]] },
  { id: "obliquo", nome: "lateral do abdômen", musc: "Oblíquos", ops: [
    ["Prancha lateral", "Sem aparelho"], ["Rotação no cabo (lenhador)", "Polia"], ["Abdominal oblíquo no solo", "Colchonete"], ["Caminhada do fazendeiro com um halter só", "Halter"]] },
];

export const GRUPOS_CASA = [
  { id: "puxar", nome: "puxar (costas)", musc: "Costas e bíceps", ops: [
    ["Remada australiana na mesa", "Mesa firme"], ["Remada com mochila", "Mochila"], ["Remada unilateral com galão", "Galão de água"], ["Remada australiana com pés elevados", "Mesa e cadeira"],
    ["Barra na porta (ou só a descida, devagar)", "Barra de porta"], ["Barra fixa", "Barra fixa"], ["Remada australiana unilateral", "Mesa firme"], ["Remada australiana com pegada invertida", "Mesa firme"],
    ["Barra com pegada fechada (chin-up)", "Barra fixa"], ["Barra explosiva (peito na barra)", "Barra fixa"]] },
  { id: "roscaCasa", nome: "rosca", musc: "Bíceps", ops: [
    ["Rosca com mochila", "Mochila"], ["Rosca martelo com garrafas", "Garrafas de água"], ["Rosca com galão", "Galão de água"], ["Rosca com mochila pesada", "Mochila"],
    ["Remada australiana com pegada invertida", "Mesa firme"]] },
  { id: "empurrar", nome: "flexão (peito)", musc: "Peito, ombros e tríceps", ops: [
    ["Flexão de braço", "Chão"], ["Flexão de joelhos", "Chão"], ["Flexão inclinada (mãos no sofá)", "Sofá ou cadeira"], ["Flexão declinada (pés na cadeira)", "Cadeira"],
    ["Flexão diamante", "Chão"], ["Flexão arqueiro", "Chão"], ["Flexão arqueiro inclinada", "Sofá ou cadeira"], ["Flexão explosiva", "Chão"], ["Flexão pseudo-planche", "Chão"]] },
  { id: "ombroCasa", nome: "ombros", musc: "Ombros", ops: [
    ["Flexão pike (quadril alto)", "Chão"], ["Desenvolvimento com mochila", "Mochila"], ["Elevação lateral com garrafas", "Garrafas de água"], ["Flexão pike com pés na cadeira", "Cadeira"],
    ["Flexão pike com pés elevados", "Cadeira"], ["Flexão hindu", "Chão"], ["Parada de mão na parede", "Parede"]] },
  { id: "tricepsCasa", nome: "tríceps", musc: "Tríceps", ops: [
    ["Mergulho na cadeira (joelhos dobrados)", "Cadeira"], ["Mergulho entre cadeiras", "Duas cadeiras"], ["Mergulho entre cadeiras com mochila", "Duas cadeiras e mochila"], ["Flexão diamante", "Chão"],
    ["Tríceps francês com garrafa", "Garrafa de água"]] },
  { id: "pernasCasa", nome: "pernas", musc: "Coxas e glúteos", ops: [
    ["Agachamento sem peso", "Nada"], ["Agachamento com mochila", "Mochila"], ["Afundo alternado", "Nada"], ["Afundo reverso", "Nada"], ["Agachamento búlgaro (pé de trás na cadeira)", "Cadeira"],
    ["Agachamento búlgaro com mochila", "Cadeira e mochila"], ["Subida na cadeira (step-up)", "Cadeira firme"], ["Cadeira na parede (isometria)", "Parede"], ["Pistol assistido (segurando no batente)", "Batente"],
    ["Pistol squat", "Nada"], ["Shrimp squat", "Nada"], ["Agachamento com salto", "Nada"]] },
  { id: "posteriorCasa", nome: "posterior e glúteo", musc: "Posterior da coxa e glúteos", ops: [
    ["Ponte de glúteo", "Chão"], ["Ponte de glúteo unilateral", "Chão"], ["Ponte unilateral com pausa", "Chão"], ["Bom-dia com mochila", "Mochila"], ["Nordic curl, só a descida", "Sofá para prender os pés"],
    ["Nordic curl", "Sofá para prender os pés"], ["Stiff unilateral com galão", "Galão de água"]] },
  { id: "pantCasa", nome: "panturrilha", musc: "Panturrilhas", ops: [
    ["Panturrilha no degrau da escada", "Degrau"], ["Panturrilha unilateral no degrau", "Degrau"], ["Panturrilha no degrau", "Degrau"], ["Panturrilha unilateral com mochila", "Degrau e mochila"]] },
  { id: "coreCasa", nome: "abdômen", musc: "Abdômen e core", ops: [
    ["Prancha", "Chão"], ["Abdominal no solo", "Chão"], ["Elevação de pernas deitado", "Chão"], ["Hollow hold (canoa)", "Chão"], ["Prancha com toque no ombro", "Chão"],
    ["Hollow rock (canoa balançando)", "Chão"], ["Prancha lateral", "Chão"], ["Dragon flag, só a descida", "Sofá ou banco"], ["L-sit entre cadeiras", "Duas cadeiras"]] },
  { id: "pegadaCasa", nome: "pegada", musc: "Pegada e antebraços", ops: [
    ["Pendurar na barra", "Barra fixa"], ["Caminhada com galões", "Dois galões de água"], ["Rosca de punho com galão", "Galão de água"]] },
];

/* em que grupo está o exercício (primeiro o modo escolhido, depois o outro) */
export function grupoDe(nome, modo) {
  const listas = modo === "calistenia" ? [GRUPOS_CASA, GRUPOS_ACADEMIA] : [GRUPOS_ACADEMIA, GRUPOS_CASA];
  for (const L of listas) for (const g of L) if (g.ops.some((o) => o[0] === nome)) return g;
  return null;
}
