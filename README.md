# Arena

Um app de treino com duas portas: **Boxe** (o Shadowboxing) e **Academia** (musculação e calistenia).
Funciona offline, pode ser instalado no celular e guarda o progresso no próprio aparelho.

Publicado em https://gd-root.github.io/round-fantasma/

## As partes

- **Entrada (Arena):** a foto das duas mãos, com a luva e o halter. Tocar em uma abre o app daquele lado.
  A engrenagem abre as configurações: tema (dia, noite ou automático), instalar, apagar o progresso e sobre.
- **Boxe (Shadowboxing):** boxe de sombra diário em três níveis, cada um com 3 módulos de uma semana:
  - cronômetro guiado por voz, com gongo no fim de cada round e os golpes chamados pelo nome (ou pelo número);
  - combinações que crescem de verdade a cada nível: ganchos, uppers, clinch, esquiva batendo, rajadas;
  - "Meu treino": monte as suas sequências; o app avisa quando algo não encaixa e sugere a correção;
  - boneco animado em cada técnica; Evolução com treinos do mês, semanas seguidas, peso e calendário.
- **Academia:** Academia (aparelhos e pesos) e Calistenia (em casa), em três níveis:
  - Iniciante em A, B e C (costas e bíceps; peito, ombros e tríceps; pernas e core), Intermediário e Avançado com divisões maiores;
  - anéis de séries, minutos e cardio; lupa em cada exercício com o desenho do início e do fim e o passo a passo;
  - ▶ conduz o treino: série, descanso contado, próxima série;
  - personalizar cada treino, com aviso quando um exercício foge do foco do dia;
  - Evolução com calendário e peso (o mesmo registro do Boxe); cor e formato dos botões personalizáveis.

## Como está organizado

```
index.html              a entrada do Arena
boxe/index.html         o Shadowboxing
academia/index.html     a Academia
public/                 manifest do Arena, ícones, a foto da entrada e as ilustrações (public/academia/ilus/)
src/
  app.js                Shadowboxing: telas, cronômetro, voz, Meu treino e evolução
  treino.js             monta os treinos por nível, semana e tema do dia
  boneco.js             poses, animações e o motor do boneco
  lutador.js            o desenho do lutador, do instrutor e do saco (usado pelo boxe e pela academia)
  academia.js           o cenário da academia de rua e o ringue animado do fundo do Shadowboxing
  dados/                conteúdo do Shadowboxing em JSON (técnicas, temas, níveis, condicionamento…)
  academia-app/
    app.js              Academia: telas, player de séries, personalização e evolução
    treinos.js          os treinos da Academia e da Calistenia, por nível
    movimentos.js       passo a passo de cada exercício e os desenhos a traço
    ilus.js             qual ilustração vai em cada exercício
tests/                  testes automáticos (rodam a cada envio)
```

As ilustrações dos exercícios em `public/academia/ilus/` são do Everkinetic (everkinetic.com),
licença CC BY-SA 4.0; o crédito aparece no app ao lado de cada uma. Essas imagens (convertidas para tons
de cinza e reduzidas) continuam sob a CC BY-SA 4.0 e não entram na reserva de direitos do LICENSE. Os exercícios sem ilustração
usam desenhos a traço feitos pelo próprio app.

### Acrescentar uma técnica no Shadowboxing

1. Em `src/dados/tecnicas.json`, ponha a técnica na categoria certa, com um `id` novo e o `nivel`
   (`basico`, `intermediario` ou `avancado`).
2. Em `src/boneco.js`, crie a animação com o mesmo `id` em `ANIM`.
3. Para ela aparecer nos treinos, ponha o `id` em `tecnicas` do tema em `src/dados/temas.json`
   e, se quiser, uma chamada que a use. `npm test` avisa se faltar animação ou se algo estiver fora do nível.

## Comandos

```
npm install        uma vez
npm run dev        abre o app para testar
npm test           roda os testes
npm run build      monta a versão final em dist/
```

## Publicação

A cada envio para a `main`, o fluxo `.github/workflows/publicar.yml` roda os testes, monta e publica no GitHub Pages.
**Uma vez só:** *Settings › Pages › Build and deployment › Source* = **GitHub Actions**.

## Instalar no celular

- **Android (Chrome):** *Instalar app* (ou menu ⋮ › *Instalar app*).
- **iPhone (Safari):** *Compartilhar* › *Adicionar à Tela de Início*.

Depois de aberto uma vez, o app funciona sem internet. O progresso de quem já usava o app continua salvo.

## Direitos

© 2026 GD-root. Todos os direitos reservados. Veja o arquivo [LICENSE](LICENSE): o código está visível, mas não é livre para copiar, republicar ou usar comercialmente.
