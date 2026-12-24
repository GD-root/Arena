/* Base de treinos da Academia do Arena.
   Cada exercício: [nome, séries×repetições, descanso, músculos]. "cada" = cada lado. "máx" = até perto da falha, com técnica. */
export const BASE = {
  convencional: {
    nome: "Convencional", local: "Academia", sub: "Musculação por grupo muscular, com máquinas, barras e halteres.",
    niveis: {
      iniciante: {
        resumo: { freq: "3 dias por semana (seg, qua, sex)", divisao: "A, B e C: costas e bíceps · peito, ombros e tríceps · pernas e core", series: "2 a 3 séries de 10 a 15 repetições", descanso: "60 a 90 s", cardio: "15 min leve no fim de cada treino", progressao: "Quando fizer todas as séries no topo das repetições com técnica limpa, aumente a carga na próxima vez." },
        aquecimento: "5 min de bicicleta leve + rotação de ombros e quadril + 1 série leve do primeiro exercício",
        dias: [
          { id: "A", nome: "Costas e bíceps", ex: [
            ["Puxada na frente (pulley)", "3×10–12", "90 s", "Costas e bíceps"],
            ["Remada baixa no cabo", "3×12", "90 s", "Meio das costas"],
            ["Remada unilateral com halter", "2×12 cada", "60 s", "Costas"],
            ["Rosca direta com halteres", "3×12", "60 s", "Bíceps"],
            ["Rosca martelo", "2×12", "60 s", "Bíceps e antebraço"],
            ["Rosca de punho com barra", "2×15", "45 s", "Antebraços"],
            ["Prancha", "3×20–30 s", "45 s", "Abdômen e lombar"]],
            cardio: "15 min de bicicleta, em ritmo de conversa" },
          { id: "B", nome: "Peito, ombros e tríceps", ex: [
            ["Supino reto com halteres", "3×10–12", "90 s", "Peito, ombros e tríceps"],
            ["Supino inclinado na máquina", "3×10–12", "90 s", "Peito superior"],
            ["Crucifixo na máquina (voador)", "2×12", "60 s", "Peito"],
            ["Desenvolvimento com halteres sentado", "3×12", "60 s", "Ombros"],
            ["Elevação lateral", "2×15", "45 s", "Ombros"],
            ["Tríceps na polia", "3×12", "60 s", "Tríceps"],
            ["Abdominal no solo", "2×15", "45 s", "Abdômen"]],
            cardio: "15 min de esteira inclinada, leve" },
          { id: "C", nome: "Pernas e core", ex: [
            ["Leg press", "3×12", "90 s", "Coxas e glúteos"],
            ["Agachamento goblet com halter", "3×12", "90 s", "Coxas, glúteos e core"],
            ["Cadeira extensora", "2×12", "60 s", "Quadríceps"],
            ["Cadeira flexora", "2×12", "60 s", "Posterior da coxa"],
            ["Stiff com halteres", "2×12", "60 s", "Posterior da coxa e glúteos"],
            ["Panturrilha em pé na máquina", "3×15", "45 s", "Panturrilhas"],
            ["Prancha lateral", "2×20 s cada", "45 s", "Oblíquos"]],
            cardio: "15 min de elíptico, leve" }]
      },
      intermediario: {
        resumo: { freq: "4 dias por semana (seg, ter, qui, sex)", divisao: "Superior e inferior: um dia de força e um de volume para cada", series: "3 a 4 séries de 6 a 12 repetições", descanso: "60 s a 2 min (3 min nos básicos pesados)", cardio: "2 dias de intervalado + 2 dias de 20 min leve", progressao: "Nos básicos, suba a carga quando completar todas as séries; nos acessórios, suba primeiro as repetições." },
        aquecimento: "5 min de remo ergométrico ou bicicleta + mobilidade + 2 séries de aproximação no primeiro exercício",
        dias: [
          { id: "A", nome: "Superior · força", ex: [
            ["Supino reto com barra", "4×6–8", "2 min", "Peito, ombros e tríceps"],
            ["Remada curvada com barra", "4×6–8", "2 min", "Costas"],
            ["Desenvolvimento militar com barra", "3×8", "90 s", "Ombros"],
            ["Barra fixa", "3×máx", "90 s", "Costas e bíceps"],
            ["Rosca direta com barra", "3×10", "60 s", "Bíceps"],
            ["Tríceps testa", "3×10", "60 s", "Tríceps"],
            ["Rosca de punho com barra", "2×15", "45 s", "Antebraços"]],
            cardio: "Intervalado na bicicleta: 10 × (30 s forte + 60 s leve)" },
          { id: "B", nome: "Inferior · força", ex: [
            ["Agachamento livre", "4×6–8", "3 min", "Coxas, glúteos e core"],
            ["Stiff com barra", "3×8", "2 min", "Posterior da coxa e glúteos"],
            ["Afundo búlgaro com halteres", "3×10 cada", "90 s", "Coxas e glúteos"],
            ["Cadeira extensora", "3×12", "60 s", "Quadríceps"],
            ["Panturrilha em pé", "4×12", "45 s", "Panturrilhas"],
            ["Abdominal na polia ajoelhado", "3×12", "60 s", "Abdômen"]],
            cardio: "20 min de esteira inclinada, leve" },
          { id: "C", nome: "Superior · volume", ex: [
            ["Supino inclinado com halteres", "4×10–12", "90 s", "Peito superior"],
            ["Puxada na frente", "4×10–12", "90 s", "Costas"],
            ["Crucifixo no cross-over", "3×12–15", "60 s", "Peito"],
            ["Remada unilateral com halter", "3×10–12 cada", "60 s", "Costas"],
            ["Elevação lateral", "4×12–15", "45 s", "Ombros"],
            ["Rosca martelo", "3×12", "60 s", "Bíceps e antebraço"],
            ["Tríceps na corda", "3×12–15", "60 s", "Tríceps"],
            ["Caminhada do fazendeiro", "3×30 m", "60 s", "Pegada, trapézio e core"]],
            cardio: "Intervalado no remo: 8 × (40 s forte + 80 s leve)" },
          { id: "D", nome: "Inferior · volume", ex: [
            ["Levantamento terra", "3×5", "3 min", "Posterior, glúteos e costas"],
            ["Leg press", "4×10–12", "90 s", "Coxas e glúteos"],
            ["Mesa flexora", "3×10–12", "60 s", "Posterior da coxa"],
            ["Elevação pélvica (hip thrust)", "3×10–12", "90 s", "Glúteos"],
            ["Panturrilha sentado", "4×15", "45 s", "Panturrilhas"],
            ["Elevação de pernas na barra", "3×10", "60 s", "Abdômen"]],
            cardio: "20 min de bicicleta, leve" }]
      },
      avancado: {
        resumo: { freq: "6 dias por semana, domingo de descanso", divisao: "Empurrar, Puxar e Pernas (PPL), duas vezes na semana: uma de força, outra de volume", series: "4 a 5 séries de 4 a 15 repetições, conforme o exercício", descanso: "45 s nos isoladores, até 3 min nos básicos", cardio: "2 HIIT + 2 dias de 25 min leve por semana", progressao: "Ciclos de 4 semanas: 3 subindo carga, 1 mais leve (deload) para recuperar." },
        aquecimento: "5 min de remo + mobilidade + séries de aproximação até a carga de trabalho",
        dias: [
          { id: "A", nome: "Empurrar · força", ex: [
            ["Supino reto com barra", "5×5", "3 min", "Peito, ombros e tríceps"],
            ["Desenvolvimento militar", "4×6–8", "2 min", "Ombros"],
            ["Supino inclinado com halteres", "3×8–10", "90 s", "Peito superior"],
            ["Paralelas com peso", "3×8–10", "90 s", "Peito e tríceps"],
            ["Elevação lateral (drop set na última)", "4×12–15", "45 s", "Ombros"],
            ["Tríceps testa", "3×10", "60 s", "Tríceps"]],
            cardio: "HIIT na bicicleta: 8 × (20 s máximo + 40 s leve)" },
          { id: "B", nome: "Puxar · força", ex: [
            ["Levantamento terra", "4×4–5", "3 min", "Posterior, glúteos e costas"],
            ["Barra fixa com peso", "4×6–8", "2 min", "Costas e bíceps"],
            ["Remada curvada com barra", "4×8", "90 s", "Costas"],
            ["Face pull no cabo", "3×15", "45 s", "Ombros posteriores"],
            ["Rosca direta com barra", "4×8–10", "60 s", "Bíceps"],
            ["Bi-set: rosca de punho + extensão de punho", "3×15", "45 s", "Antebraços"]],
            cardio: "25 min de esteira inclinada, leve" },
          { id: "C", nome: "Pernas · força", ex: [
            ["Agachamento livre", "5×5", "3 min", "Coxas, glúteos e core"],
            ["Stiff com barra", "4×8", "2 min", "Posterior da coxa"],
            ["Leg press (drop set na última)", "3×12", "90 s", "Coxas"],
            ["Cadeira flexora", "3×12", "60 s", "Posterior da coxa"],
            ["Panturrilha em pé", "5×10–12", "45 s", "Panturrilhas"],
            ["Roda abdominal", "4×10", "60 s", "Abdômen"]],
            cardio: "Sem cardio (dia de pernas pesado)" },
          { id: "D", nome: "Empurrar · volume", ex: [
            ["Supino inclinado com barra", "4×8–10", "2 min", "Peito superior"],
            ["Desenvolvimento com halteres", "4×10", "90 s", "Ombros"],
            ["Crucifixo inclinado", "3×12–15", "60 s", "Peito"],
            ["Elevação lateral no cabo", "4×15", "45 s", "Ombros"],
            ["Bi-set: tríceps na corda + mergulho no banco", "3×12", "60 s", "Tríceps"],
            ["Flexão de braço", "2×máx", "60 s", "Peito e tríceps"]],
            cardio: "HIIT no remo: 6 × (30 s máximo + 60 s leve)" },
          { id: "E", nome: "Puxar · volume", ex: [
            ["Puxada aberta", "4×10–12", "90 s", "Costas"],
            ["Remada unilateral com halter", "4×10 cada", "60 s", "Costas"],
            ["Remada cavalinho (T-bar)", "3×10", "90 s", "Costas"],
            ["Crucifixo inverso", "3×15", "45 s", "Ombros posteriores"],
            ["Rosca martelo", "3×12", "60 s", "Bíceps e antebraço"],
            ["Rosca concentrada", "3×12", "45 s", "Bíceps"],
            ["Caminhada do fazendeiro pesada", "4×30 m", "60 s", "Pegada e core"]],
            cardio: "25 min de bicicleta, leve" },
          { id: "F", nome: "Pernas · volume", ex: [
            ["Agachamento frontal", "4×6–8", "2 min", "Quadríceps e core"],
            ["Afundo búlgaro com halteres", "3×10 cada", "90 s", "Coxas e glúteos"],
            ["Elevação pélvica (hip thrust)", "4×8–10", "90 s", "Glúteos"],
            ["Cadeira extensora (drop set na última)", "3×15", "60 s", "Quadríceps"],
            ["Mesa flexora", "3×12", "60 s", "Posterior da coxa"],
            ["Panturrilha sentado", "4×15", "45 s", "Panturrilhas"],
            ["Elevação de pernas na barra", "3×12", "60 s", "Abdômen"]],
            cardio: "Sem cardio" }]
      }
    }
  },
  calistenia: {
    nome: "Calistenia", local: "Em casa", sub: "O peso do corpo, uma mochila, cadeiras e uma barra de porta. Mesmos dias e músculos da academia.",
    niveis: {
      iniciante: {
        resumo: { freq: "3 dias por semana", divisao: "A, B e C: costas e bíceps · peito, ombros e tríceps · pernas e core", series: "2 a 3 séries de 8 a 15 repetições", descanso: "60 a 90 s", cardio: "12 a 15 min em blocos no fim", progressao: "Ganhe repetições; depois passe para a versão mais difícil do exercício (ex.: flexão inclinada → flexão de joelhos → flexão)." },
        aquecimento: "3 min de polichinelo e corrida no lugar + rotação de ombros e quadril",
        dias: [
          { id: "A", nome: "Costas e bíceps", ex: [
            ["Remada australiana na mesa", "3×8–10", "90 s", "Costas e bíceps"],
            ["Remada com mochila", "3×12", "60 s", "Costas"],
            ["Remada unilateral com galão", "2×12 cada", "60 s", "Costas"],
            ["Rosca com mochila", "3×12", "45 s", "Bíceps"],
            ["Rosca martelo com garrafas", "2×12", "45 s", "Bíceps e antebraço"],
            ["Prancha", "3×20–30 s", "45 s", "Abdômen e lombar"]],
            cardio: "4 blocos de 3 min: 1 min polichinelo, 1 min corrida no lugar, 1 min sombra" },
          { id: "B", nome: "Peito, ombros e tríceps", ex: [
            ["Flexão inclinada (mãos no sofá)", "3×10", "60 s", "Peito, ombros e tríceps"],
            ["Flexão de joelhos", "3×8–12", "60 s", "Peito e tríceps"],
            ["Desenvolvimento com mochila", "3×12", "60 s", "Ombros"],
            ["Elevação lateral com garrafas", "2×15", "45 s", "Ombros"],
            ["Mergulho na cadeira (joelhos dobrados)", "2×10", "60 s", "Tríceps"],
            ["Abdominal no solo", "2×15", "45 s", "Abdômen"]],
            cardio: "12 min de subir e descer escada ou caminhada rápida" },
          { id: "C", nome: "Pernas e core", ex: [
            ["Agachamento sem peso", "3×15", "60 s", "Coxas e glúteos"],
            ["Afundo alternado", "3×10 cada", "60 s", "Coxas e glúteos"],
            ["Ponte de glúteo", "3×15", "60 s", "Glúteos e posterior"],
            ["Bom-dia com mochila", "2×15", "60 s", "Posterior e lombar"],
            ["Panturrilha no degrau da escada", "3×20", "45 s", "Panturrilhas"],
            ["Prancha lateral", "2×20 s cada", "45 s", "Oblíquos"]],
            cardio: "4 blocos de 3 min: polichinelo, agachamento leve e sombra" }]
      },
      intermediario: {
        resumo: { freq: "4 dias por semana", divisao: "Superior e inferior, duas vezes", series: "3 a 4 séries de 6 a 15 repetições", descanso: "60 a 90 s", cardio: "2 dias de intervalado com corda ou burpee", progressao: "Mochila mais pesada, mais repetições ou a variação mais difícil." },
        aquecimento: "5 min de corda (ou corda imaginária) + mobilidade de ombros e quadril",
        dias: [
          { id: "A", nome: "Superior A", ex: [
            ["Flexão de braço", "4×12–15", "60 s", "Peito, ombros e tríceps"],
            ["Barra na porta (ou só a descida, devagar)", "4×5–8", "90 s", "Costas e bíceps"],
            ["Flexão pike (quadril alto)", "3×8–10", "60 s", "Ombros"],
            ["Remada australiana com pés elevados", "3×10", "60 s", "Costas"],
            ["Mergulho entre cadeiras", "3×10–12", "60 s", "Tríceps e peito"],
            ["Rosca com mochila", "3×12", "45 s", "Bíceps"],
            ["Pendurar na barra", "3×30 s", "60 s", "Pegada e antebraços"]],
            cardio: "Intervalado: 10 × (30 s corda + 30 s descanso)" },
          { id: "B", nome: "Inferior A", ex: [
            ["Agachamento búlgaro (pé de trás na cadeira)", "4×10 cada", "90 s", "Coxas e glúteos"],
            ["Ponte de glúteo unilateral", "3×12 cada", "60 s", "Glúteos"],
            ["Agachamento com salto", "3×10", "60 s", "Explosão de pernas"],
            ["Afundo reverso", "3×12 cada", "60 s", "Coxas e glúteos"],
            ["Panturrilha unilateral no degrau", "4×15 cada", "45 s", "Panturrilhas"],
            ["Hollow hold (canoa)", "3×20 s", "45 s", "Abdômen"]],
            cardio: "15 min de caminhada rápida" },
          { id: "C", nome: "Superior B", ex: [
            ["Flexão diamante", "3×10", "60 s", "Tríceps e peito"],
            ["Flexão declinada (pés na cadeira)", "3×10", "60 s", "Peito superior e ombros"],
            ["Remada australiana com pegada invertida", "3×10", "60 s", "Costas e bíceps"],
            ["Flexão pike com pés na cadeira", "3×8", "90 s", "Ombros"],
            ["Flexão arqueiro inclinada", "3×6 cada", "60 s", "Peito"],
            ["Prancha com toque no ombro", "3×20", "45 s", "Core"]],
            cardio: "Intervalado: 8 × (20 s burpee + 40 s descanso)" },
          { id: "D", nome: "Inferior B", ex: [
            ["Pistol assistido (segurando no batente)", "3×6 cada", "90 s", "Coxas e equilíbrio"],
            ["Ponte unilateral com pausa", "3×10 cada", "60 s", "Posterior da coxa e glúteos"],
            ["Subida na cadeira (step-up)", "3×12 cada", "60 s", "Coxas e glúteos"],
            ["Cadeira na parede (isometria)", "3×40 s", "60 s", "Quadríceps"],
            ["Panturrilha no degrau", "4×20", "45 s", "Panturrilhas"],
            ["Elevação de pernas deitado", "3×12", "45 s", "Abdômen"]],
            cardio: "15 min de escada ou bicicleta" }]
      },
      avancado: {
        resumo: { freq: "5 dias por semana", divisao: "Empurrar, Puxar, Pernas, Habilidades e Pernas + core", series: "4 a 5 séries de 3 a 15 repetições", descanso: "60 s a 2 min", cardio: "HIIT de corda e burpee 2 vezes", progressao: "Habilidades novas (parada de mão e pistol) e mochila pesada." },
        aquecimento: "5 min de corda + mobilidade de punho, ombro e quadril + 2 séries leves",
        dias: [
          { id: "A", nome: "Empurrar", ex: [
            ["Flexão arqueiro", "4×6–8 cada", "90 s", "Peito e tríceps"],
            ["Flexão pike com pés elevados", "4×8", "90 s", "Ombros"],
            ["Mergulho entre cadeiras com mochila", "4×10", "90 s", "Tríceps e peito"],
            ["Flexão explosiva", "3×6", "90 s", "Potência de empurrar"],
            ["Flexão pseudo-planche", "3×8", "60 s", "Ombros e core"]],
            cardio: "HIIT: 10 × (20 s burpee + 40 s descanso)" },
          { id: "B", nome: "Puxar", ex: [
            ["Barra fixa", "5×máx", "2 min", "Costas e bíceps"],
            ["Barra com pegada fechada (chin-up)", "4×8", "90 s", "Bíceps e costas"],
            ["Remada australiana unilateral", "3×6 cada", "60 s", "Costas"],
            ["Rosca com mochila pesada", "3×12", "45 s", "Bíceps"],
            ["Pendurar na barra", "3×45 s", "60 s", "Pegada e antebraços"]],
            cardio: "20 min de caminhada rápida" },
          { id: "C", nome: "Pernas", ex: [
            ["Pistol squat", "4×5 cada", "2 min", "Coxas e equilíbrio"],
            ["Shrimp squat", "3×6 cada", "90 s", "Coxas e glúteos"],
            ["Stiff unilateral com galão", "4×8 cada", "90 s", "Posterior da coxa"],
            ["Agachamento com salto", "4×8", "60 s", "Explosão"],
            ["Panturrilha unilateral com mochila", "4×15 cada", "45 s", "Panturrilhas"]],
            cardio: "Sem cardio" },
          { id: "D", nome: "Habilidades", ex: [
            ["Parada de mão na parede", "5×30 s", "90 s", "Ombros e equilíbrio"],
            ["Barra explosiva (peito na barra)", "4×5", "2 min", "Potência de puxar"],
            ["Flexão hindu", "3×12", "60 s", "Ombros e peito"],
            ["L-sit entre cadeiras", "4×15 s", "60 s", "Core e tríceps"]],
            cardio: "HIIT: 8 × (30 s corda rápida + 30 s descanso)" },
          { id: "E", nome: "Pernas + core", ex: [
            ["Agachamento búlgaro com mochila", "4×10 cada", "90 s", "Coxas e glúteos"],
            ["Ponte unilateral com pausa", "3×10 cada", "60 s", "Glúteos"],
            ["Dragon flag, só a descida", "3×5", "90 s", "Abdômen"],
            ["Hollow rock (canoa balançando)", "3×20", "45 s", "Abdômen"],
            ["Prancha", "3×60 s", "45 s", "Core"]],
            cardio: "15 min de escada" }]
      }
    }
  }

};
export const VOLTA_CALMA = "5 min: respiração, alongamento de peito, costas, quadril e posterior da coxa";

/* Preparo físico de lutador: sai da Academia e vai para o Shadowboxing (a revisar lá). */
export const ATLETICO_BOXE = {
  atletico: {
    nome: "Atlético", local: "Academia ou casa", sub: "Preparo físico de lutador: explosão, potência de soco, base forte e fôlego de round.",
    niveis: {
      iniciante: {
        resumo: { freq: "3 dias por semana", divisao: "Base de salto e força, movimento e core, condicionamento", series: "3 séries, sempre longe da falha", descanso: "60 a 90 s", cardio: "Circuito de condicionamento no dia 3", progressao: "Primeiro aprender a aterrissar e a girar o tronco com controle; depois aumentar altura e velocidade." },
        aquecimento: "5 min de corda + saltitos na base + mobilidade de quadril e tornozelo",
        dias: [
          { id: "1", nome: "Base de salto e força", ex: [
            ["Aterrissagem de salto (cai e trava)", "3×5", "60 s", "Controle e joelhos"],
            ["Agachamento com salto baixo", "3×5", "90 s", "Explosão de pernas"],
            ["Agachamento goblet", "3×10", "90 s", "Coxas e glúteos"],
            ["Remada unilateral", "3×10 cada", "60 s", "Costas"],
            ["Arremesso de medicine ball no peito (na parede)", "3×8", "60 s", "Potência de empurrar"],
            ["Prancha", "3×30 s", "45 s", "Core"]],
            cardio: "3 × 1 min de corda com 1 min de descanso" },
          { id: "2", nome: "Movimento e core", ex: [
            ["Deslocamento lateral na base", "4×20 s", "40 s", "Movimentação de luta"],
            ["Passada caminhando", "3×10 cada", "60 s", "Coxas e equilíbrio"],
            ["Flexão de braço", "3×10", "60 s", "Peito e tríceps"],
            ["Giro russo", "3×20", "45 s", "Rotação do tronco"],
            ["Ponte de glúteo", "3×12", "45 s", "Glúteos"],
            ["Corda", "4×1 min", "1 min", "Fôlego e pés leves"]],
            cardio: "Incluído (corda)" },
          { id: "3", nome: "Condicionamento", ex: [
            ["Circuito: 1 min de corda", "3 voltas", "—", "Fôlego"],
            ["Circuito: 40 s de polichinelo", "3 voltas", "—", "Fôlego"],
            ["Circuito: 1 min de boxe de sombra", "3 voltas", "—", "Técnica cansado"],
            ["Circuito: 15 agachamentos", "3 voltas", "1 min entre voltas", "Pernas"]],
            cardio: "O próprio circuito" }]
      },
      intermediario: {
        resumo: { freq: "3 dias por semana", divisao: "Potência de pernas, potência de soco, força e rounds", series: "3 a 4 séries de 4 a 10 repetições, saltos sempre rápidos", descanso: "60 a 90 s (até 2 min nos saltos)", cardio: "Rounds de condicionamento no dia 3", progressao: "Mais altura nos saltos, bola mais pesada, rounds mais intensos." },
        aquecimento: "5 min de corda + deslocamentos + 2 séries leves de salto",
        dias: [
          { id: "1", nome: "Potência de pernas", pra: "Entrar e sair da distância rápido e tirar força do chão para o soco.", ex: [
            ["Agachamento com salto", "4×5", "90 s", "Explosão de pernas"],
            ["Salto na caixa", "4×4", "90 s", "Saída rápida"],
            ["Levantamento terra romeno", "3×8", "90 s", "Posterior e quadril"],
            ["Afundo búlgaro", "3×8 cada", "90 s", "Base e equilíbrio"],
            ["Deslocamento lateral com elástico", "3×20 s", "40 s", "Movimentação de luta"],
            ["Corda", "3×1 min", "30 s", "Fôlego de round"]],
            cardio: "Incluído" },
          { id: "2", nome: "Potência de soco", pra: "Levar a força do quadril até o punho, com o tronco girando junto.", ex: [
            ["Arremesso rotacional de medicine ball", "4×6 cada", "60 s", "Rotação do tronco"],
            ["Supino com halteres, subida explosiva", "4×5", "90 s", "Potência de empurrar"],
            ["Flexão explosiva", "3×6", "75 s", "Peito e tríceps rápidos"],
            ["Remada unilateral", "3×10 cada", "60 s", "Costas, para recolher o golpe"],
            ["Empurrada na barra apoiada no canto (landmine)", "3×8 cada", "60 s", "Ombro e rotação"],
            ["Prancha com toque no ombro", "3×20", "40 s", "Core firme"]],
            cardio: "3 × 1 min de corda rápida" },
          { id: "3", nome: "Força e rounds", pra: "Base forte para o clinch e fôlego para os rounds finais.", ex: [
            ["Agachamento livre", "4×5", "2 min", "Pernas"],
            ["Barra fixa", "4×máx", "90 s", "Costas e pegada"],
            ["Desenvolvimento com halteres", "3×6", "90 s", "Ombros para a guarda"],
            ["Caminhada do fazendeiro", "3×30 m", "60 s", "Pegada e core"],
            ["5 rounds de 3 min: 30 s burpee, 30 s socos rápidos, 30 s sprawl, 90 s corda", "5 rounds", "1 min", "Condicionamento de luta"]],
            cardio: "Os rounds" }]
      },
      avancado: {
        resumo: { freq: "4 dias por semana", divisao: "Contraste inferior, contraste superior, rounds de luta, força total", series: "Força pesada (3 a 5 repetições) seguida de explosão", descanso: "2 a 3 min entre os pares de contraste", cardio: "8 rounds de luta + HIIT", progressao: "Ciclos de 4 semanas com deload; carga no pesado, velocidade no explosivo." },
        aquecimento: "8 min: corda, saltos leves, mobilidade e séries de aproximação",
        dias: [
          { id: "1", nome: "Contraste inferior", pra: "Força pesada seguida de salto: ensina o corpo a usar a força rápido.", ex: [
            ["Par: agachamento pesado 3 + salto na caixa 3", "4 pares", "3 min", "Força e explosão"],
            ["Levantamento terra romeno", "3×5", "2 min", "Posterior e quadril"],
            ["Salto lateral sobre obstáculo", "3×6", "90 s", "Mudança de direção"],
            ["Nordic curl, só a descida", "3×5", "90 s", "Posterior (proteção)"],
            ["Saltitos rápidos na ponta dos pés", "3×20", "60 s", "Panturrilhas e tornozelos"]],
            cardio: "Sem cardio" },
          { id: "2", nome: "Contraste superior", pra: "Supino pesado seguido de arremesso: soco mais rápido e mais pesado.", ex: [
            ["Par: supino 3 + arremesso de medicine ball no peito 5", "4 pares", "3 min", "Força e potência de soco"],
            ["Arremesso rotacional de medicine ball", "4×6 cada", "90 s", "Rotação"],
            ["Barra fixa com peso", "4×5", "2 min", "Costas"],
            ["Giro na barra apoiada no canto (landmine rotacional)", "3×8 cada", "60 s", "Core rotacional"],
            ["Isometria de pescoço com a mão (frente, trás e lados)", "3×15 s cada", "45 s", "Pescoço"]],
            cardio: "HIIT: 8 × (20 s máximo + 40 s leve) na bicicleta" },
          { id: "3", nome: "Rounds de luta", pra: "Simular a luta: picos de intensidade e recuperação curta.", ex: [
            ["8 rounds de 3 min: 6 × (20 s forte + 10 s leve) na bicicleta, depois 1 min de sombra rápida", "8 rounds", "1 min", "Fôlego de luta"],
            ["Prancha com toque no ombro", "3×30", "45 s", "Core"],
            ["Elevação de pernas na barra", "3×12", "60 s", "Abdômen"]],
            cardio: "Os rounds" },
          { id: "4", nome: "Força total e pegada", pra: "Base para aguentar o clinch e a pressão do adversário.", ex: [
            ["Levantamento terra", "4×4", "3 min", "Corpo inteiro"],
            ["Agachamento frontal", "3×6", "2 min", "Quadríceps e core"],
            ["Remada curvada pesada", "4×6", "2 min", "Costas"],
            ["Caminhada do fazendeiro pesada", "4×40 m", "90 s", "Pegada e core"],
            ["Pendurar na barra", "3×máx", "60 s", "Pegada"],
            ["Roda abdominal", "3×10", "60 s", "Abdômen"]],
            cardio: "20 min leve" }]
      }
    }
  }
};
