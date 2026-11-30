# Lucas Santos · v2 — "vir à luz"

Segunda versão da landing page. Mantém o conceito, a paleta, as fontes e
todos os dados da v1 (contatos, temas, FAQ, CRP, mensagens prontas do
WhatsApp), com bem menos texto e uma camada grande de movimento e
micro-interações. Usa só HTML, CSS e JavaScript puros, sem bibliotecas e sem
build, pronto para o GitHub Pages.

```
v2/index.html   estrutura, conteúdo, SEO e dados estruturados
v2/style.css    tokens, layout, animações, hover, responsivo
v2/main.js      tudo o que depende de tempo, cursor ou rolagem
v2/README.md    este arquivo (excluído do Pages pelo _config.yml)
v2/grain.svg    textura de grão
v2/paginas/     as 5 páginas de tema, versão v2 (uma pasta por tema)
```

As imagens e os ícones vêm da raiz (`../assets/img/…`, `../favicon.ico`),
então não há nada duplicado. Publicado, o v2 fica em
**https://psicologo-lucas.com/v2/**.

---

## 1. Conceito

A v1 já tinha a ideia certa: o site **começa na noite** (o não-dito) e
**termina na luz** (o contato), como o movimento da própria análise. A v2
leva a metáfora para a interação. **A luz é a interface**: em quase todas as
seções, quem visita é que acende alguma coisa.

| Momento | O que a luz faz |
|---|---|
| Abertura | Uma fresta de luz corta o escuro e a tela se abre como um olho |
| Herói | O cursor (ou o dedo) é uma lanterna que revela as palavras ocultas |
| Pergunta 1 | As palavras acendem uma a uma conforme a rolagem; "repetindo" ecoa |
| O Encontro | O retrato começa em sombra e "vem à luz" com a rolagem; o cursor é uma lâmpada |
| O Desvelar | A citação de Freud acende palavra por palavra; os cards têm uma luz que segue o cursor |
| Por onde começar | O dia nasce no fundo; cada tema se ilumina ao passar o cursor |
| Pergunta 2 | As palavras saem do desfoque, como algo finalmente dito em voz alta |
| O Despertar | **O sol nasce no horizonte, e o sol é o botão do WhatsApp** |

Um **relógio** na navegação acompanha o percurso: a página começa às
**00:00** e termina às **07:00**. Ao lado, um ícone de lua vai enchendo até
virar sol, e o nome do capítulo muda (Noite → Encontro → Desvelar → Aurora →
Amanhecer → Manhã → Despertar). É um detalhe pequeno, mas resume o site
inteiro numa linha.

### Menos texto

O pedido foi não cansar. Os textos longos da v1 viraram frases curtas, mas
sem mudar o sentido nem inventar nada:

- **Sobre**: de 3 parágrafos para 1 frase e uma afirmação em destaque
  ("Não trabalho com conselhos nem fórmulas. *Trabalho com a sua palavra.*").
- **Psicanálise**: a citação de Freud virou o elemento principal, em tamanho
  grande; o método ficou em 1 frase.
- **Modalidades e temas**: cada descrição tem uma linha.
- **FAQ**: as respostas continuam **iguais à v1 e ao JSON-LD**, porque o
  Google exige que os dados estruturados correspondam ao que está visível.
  Ficam escondidas no acordeão, então não pesam na leitura.

---

## 2. Direção de arte

### Paleta (igual à v1)

| Papel | Variável | Hex |
|---|---|---|
| Noite | `--night` | `#0F1713` |
| Noite 2 | `--night-2` | `#142019` |
| Meia-noite | `--midnight` | `#1A2B24` |
| Floresta | `--forest` | `#2E5E4E` |
| Musgo | `--moss` | `#5A7560` |
| Sálvia | `--sage` | `#82927E` |
| Oliva | `--olive` | `#B9C2B2` |
| Alabastro | `--alabaster` | `#FAF3E0` |
| Creme | `--cream` | `#FDFBF7` |
| Luz | `--sand` | `#D9C584` |
| Luz clara | `--sand-soft` | `#EDE1AE` |
| Luz funda | `--sand-deep` | `#9C8848` |

A cor de destaque é a **luz** (`--sand`). O primeiro rascunho do v2 usava a
areia da v1 (`#D4A373`), mas ela puxava para o laranja e destoava dos
verdes. Ela foi trocada por um **dourado pálido puxado para o oliva**
da mesma família da sálvia, que lembra luz de vela ou de lua em vez de
cobre. Um primeiro ajuste (`#CBBE91`) ficou apagado demais; o tom final
(`#D9C584`) mantém o matiz, mas é mais saturado e mais claro, para ter
contraste sobre a noite (cerca de 11:1 contra `#0F1713`). A borda do sol
(`--sand-deep`) é mais escura, para ele não sumir sobre o creme. Os tons citados como "areia" abaixo são essa cor. Para
ajustar, mude `--sand`, `--sand-soft`, `--sand-deep` e `--sand-rgb` (o mesmo
tom em R, G, B, usado nas transparências) no topo do `style.css`, e a cor
das partículas em `drawDust()` no `main.js`.

Ela é a cor da luz: o ponto que pulsa no herói, o brilho das palavras
reveladas, o itálico dos títulos no escuro, o sol. No claro, o itálico dos
títulos passa para **floresta**, para manter o contraste.

### O amanhecer seção a seção

Cada degradê termina na cor em que o próximo começa, então não há emenda:

```
Herói              #0F1713
Pergunta 1         #0F1713 → #142019
O Encontro         #142019 → #1A2B24 → #2E5E4E
O Desvelar         #2E5E4E → #3D6655 → #5A7560
Motivos            #5A7560 → #82927E
Por onde começar   #82927E → #B9C2B2 → #FAF3E0   ← o dia nasce aqui
Dúvidas            #FAF3E0 → #FDFBF7
Pergunta 2         #FDFBF7
O Despertar        #FDFBF7 + brilho de areia que cresce com o sol
```

Cada seção declara `data-theme="dark"` ou `"light"`. Isso troca as variáveis
de tinta (`--ink`, `--ink-soft`, `--line`, `--accent`) e é lido pelo JS para
trocar o tema da navegação, do cursor e da cor da barra do navegador
(`theme-color`).

### Tipografia

- **Cormorant Garamond 300** em tamanho de cartaz (o título do herói chega a
  ~134 px) e **itálico** como voz interior: a segunda metade de cada título,
  as perguntas, as palavras ocultas.
- **Plus Jakarta Sans** para corpo, rótulos e números. Os rótulos são
  pequenos, em caixa alta e espaçados, com um índice em itálico (`01 ——`).

### Forma

- **Arco** no retrato (topo semicircular): uma janela, uma porta, o lugar por
  onde a luz entra. Uma moldura de areia deslocada acompanha o arco.
- **Círculos** para tudo que é ação (botão do herói, setas dos temas, ícones
  do FAQ, sol): a forma do sol se repete nos controles.
- **Grão de filme** fixo sobre a página (SVG `feTurbulence` em
  `v2/grain.svg`, opacidade 7%; precisa ser arquivo próprio porque o filtro
  usa uma referência interna `#n`, que embutida no CSS vira uma requisição
  quebrada), que tira a cara de "digital liso" e dá textura à noite.

---

## 3. Seções e efeitos

### Abertura — o olho que se abre
Só CSS, não depende do JS. Uma linha de luz (areia → creme) se estende no
centro, e duas "pálpebras" cor de noite se afastam para cima e para baixo. Em
~2 s a camada some (`visibility: hidden`) e o título do herói começa a subir.

### 00 · Noite (herói)
- **Palavras ocultas** (`HIDDEN_WORDS` no `main.js`): cada palavra existe em
  duas camadas. A de baixo é quase da cor do fundo. A de cima é creme com
  brilho de areia, recortada por uma `mask-image` radial que segue a
  lanterna. As palavras **flutuam** (CSS) e **se afastam da luz** (JS), como
  se evitassem ser ditas.
- **Lanterna**: com mouse, segue o cursor com suavização. **No celular**, ela
  vaga sozinha pelo escuro numa curva lenta (Lissajous). Tocar e arrastar
  puxa a luz para o dedo, e ela volta a vagar 2,6 s depois. Assim o efeito
  principal também existe no toque, o que na v1 não acontecia.
- **Poeira de luz**: `<canvas>` com 46 a 90 partículas subindo devagar. Perto
  da lanterna elas brilham mais e crescem. O canvas só é desenhado enquanto o
  herói está na tela.
- **Título**: cada palavra sobe de dentro de uma máscara, com leve rotação e
  atraso em cascata.
- **CTA**: botão magnético. O preenchimento creme nasce do ponto exato por
  onde o cursor entrou, e o texto rola para cima.

### Pergunta 1 — "O que você anda *repetindo*…"
As palavras vão de 14% a 100% de opacidade conforme a rolagem. A palavra
**repetindo** tem dois contornos fantasmas (`::before`/`::after`) que
deslizam em loop: a repetição vista na própria tipografia.

### 01 · O Encontro
- **Retrato que vem à luz**: duas cópias da foto. A de baixo é escura e
  dessaturada, puxada para o verde. A de cima, colorida, é revelada por uma
  máscara radial cujo raio cresce com a rolagem. Com mouse, o centro da luz
  segue o cursor, como uma lâmpada de leitura.
- **Contador**: o ano anda de 2000 até 2023 quando o bloco aparece.

### 02 · O Desvelar
- A **citação de Freud** em itálico grande acende palavra por palavra.
- **Cards de atendimento**: com o cursor em cima, uma luz de areia segue o
  mouse dentro do card, uma linha se desenha no topo e o ícone se redesenha
  (`stroke-dashoffset`).

### Motivos
Duas faixas em **sentidos opostos**. Elas **aceleram com a velocidade da
rolagem** e desaceleram até quase parar com o cursor em cima. O JS clona os
itens até cobrir a largura e duplica o conjunto, então o loop não tem emenda
em nenhuma tela. Com o cursor, cada motivo vira um selo de areia com um leve
giro elástico.

### 03 · Por onde começar
Lista editorial em vez de cards. Cada linha abre o WhatsApp com a mensagem
pronta do tema (as mesmas da v1). Com o cursor, uma **cortina floresta sobe
de baixo**, o texto vira creme, o título desliza e a seta gira 45° dentro de
um círculo de areia. O cursor personalizado mostra **"Conversar"**. No
celular, a descrição fica sempre visível.

### 04 · Dúvidas
Duas colunas no desktop, com o título fixo (`position: sticky`) enquanto as
perguntas rolam. O acordeão abre com `grid-template-rows: 0fr → 1fr`, que
anima a altura real sem medir nada no JS. A resposta sai do desfoque, e o
`+` gira e vira `−` dentro de um círculo floresta. A nota do CVV (188) e do
SAMU (192) continua no lugar.

### Pergunta 2 — "…em voz alta?"
Mesma mecânica da pergunta 1, mas cada palavra também **sai do desfoque**
(`filter: blur`): o que estava abafado fica nítido.

### 05 · O Despertar
- **O sol é o botão.** Um disco de areia nasce atrás de uma linha de
  horizonte (o contêiner corta tudo abaixo dela) conforme a seção entra na
  tela. Em volta, o texto "Chamar no WhatsApp" gira num `textPath` circular,
  mais rápido com o cursor em cima, e o disco é magnético.
- O fundo da seção ganha um brilho de areia proporcional à altura do sol
  (`--sun`).
- O **"Voltar à noite"** leva de volta ao topo, fechando o ciclo.

### Globais
- **Navegação**: relógio e capítulo no centro. Ela se esconde ao rolar para
  baixo, volta ao rolar para cima e troca de tema conforme a seção.
- **Menu em tela cheia**: abre como um círculo de luz que nasce do botão
  (`clip-path`), e os links entram em cascata. Com o cursor em um link, os
  outros apagam e o link ativo desliza em itálico. Fecha com `Esc`, com o
  botão ou com um link. Enquanto aberto, o resto da página fica `inert` e o
  `Tab` circula só dentro do menu.
- **Cursor personalizado** (só em telas com mouse): um ponto e um anel que o
  segue com atraso. Sobre links, o anel encolhe. Sobre ações com
  `data-cursor`, vira um círculo de areia com um rótulo (WhatsApp,
  Conversar, Enviar, Luz, Menu, Noite). O anel troca de cor no claro.
- **Links** com sublinhado que se apaga para a direita e se redesenha da
  esquerda.
- **WhatsApp flutuante**: aparece depois do herói e some quando o sol entra
  na tela. Tem uma onda de "ping" e, com o cursor em cima, abre o rótulo
  "Quero conversar".

---

## 4. Técnicas

- **Um único laço `requestAnimationFrame`** move lanterna, poeira, palavras,
  cursor, faixas e retrato. O que depende só da rolagem (frases, sol,
  relógio, tema, WhatsApp) roda apenas quando houve `scroll`.
- **`IntersectionObserver`** para as entradas (títulos, blocos curtos,
  contador) e para pausar o herói e as faixas fora da tela.
- **Split de texto sem biblioteca**: `splitWords()` percorre os nós,
  preserva `<em>`, `<br>` e `&nbsp;` (o `&nbsp;` segura pares como
  "escutar&nbsp;isso" contra viúvas) e embrulha cada palavra em `<span>`s
  comuns, que o leitor de tela continua lendo como uma frase só.
- **Máscaras CSS** (`mask-image: radial-gradient(...)`) controladas por
  variáveis (`--lx`, `--ly`, `--lr`, `--r`, `--px`, `--py`) para todos os
  efeitos de "acender".
- **Propriedades de transformação independentes**: o sol usa `translate`
  para nascer e `transform` para o magnetismo, então os dois não brigam.
- **`grid-template-rows`** animável para o acordeão.
- **`clip-path: circle()`** para o menu.
- **SVG `textPath`** com `textLength` para o texto circular do sol fechar a
  volta exata.
- **Abertura em CSS puro**: se o JS falhar, a página continua inteira e
  legível (os estados escondidos só valem com a classe `.js` no `<html>`).
- No celular, a barra do navegador muda a altura da tela ao rolar. O
  `resize` só remede tudo quando a **largura** muda, para não dar solavancos.

---

## 5. Mobile

- Mobile primeiro: coluna única, botão do herói em largura total, alvos de
  toque com no mínimo 44 px, `100svh` no herói e `safe-area-inset` no
  WhatsApp e no rodapé.
- As palavras ocultas encolhem (`--hws: .62`) e a lanterna vaga sozinha,
  então o herói tem vida sem cursor. A dica muda para **"Toque e arraste no
  escuro"**.
- O cursor personalizado, a luz dos cards e o magnetismo só existem com
  `(hover: hover) and (pointer: fine)`. No toque, cada controle responde com
  um `:active` (escala).
- Testado sem rolagem horizontal em 390 e 1440 px.

## 6. Acessibilidade

- Link "Pular para o conteúdo", foco visível em areia, `aria-expanded` no
  menu e no FAQ, `role="region"` nas respostas, `inert` no menu aberto.
- Hierarquia `h1 → h2 → h3` contínua. A foto tem `alt`; a cópia iluminada é
  `aria-hidden`.
- **`prefers-reduced-motion`**: sem abertura, sem grão, sem poeira, sem
  deriva. Títulos, frases e retrato aparecem já revelados, o sol já nasceu e
  as faixas viram uma lista centralizada que quebra linha.
- Contraste: no claro, o texto usa a noite (`#0F1713`), não a floresta. As
  pílulas dos motivos têm fundo próprio, para ler bem sobre a sálvia.

## 7. SEO

- O `<head>` mantém título, descrição, Open Graph, Twitter Card e o JSON-LD
  (`Person` + `FAQPage`) da v1.
- **O v2 não aparece no Google.** Ele tem
  `<meta name="robots" content="noindex, nofollow, noarchive">`, não está no
  `sitemap.xml` e nenhuma página da v1 aponta para ele.
  - **Não** há `canonical`: `noindex` junto com `canonical` para outra
    página é um sinal contraditório para o Google.
  - **Não** bloqueie `/v2/` no `robots.txt`. Parece mais seguro, mas
    impede o Google de abrir a página e ler o `noindex`. Se alguém postar o
    link, a URL pode aparecer nos resultados mesmo sem conteúdo.
  - Se a URL já tiver aparecido no Google, use **Remoções** no Search
    Console para tirá-la mais rápido.

### Nada da v2 no Google

- **Todo HTML da v2** (a home e as 5 páginas de tema) tem
  `<meta name="robots" content="noindex, nofollow, noarchive">`.
- **As páginas de tema da v2 não têm `canonical`, `og:url` nem dados
  estruturados.** O conteúdo é o mesmo das páginas públicas, e elas não
  devem competir com elas.
- **Nada aponta para a v2**: nenhuma página pública tem link para `/v2/`, e
  ela não está no `sitemap.xml`.
- **No `robots.txt`**, só os arquivos que não são páginas ficam bloqueados
  (`/v2/*.svg`, `*.js` e `*.css`; a textura `.svg` poderia aparecer no
  Google Imagens). As páginas HTML **não** podem ser bloqueadas, senão o
  Google não consegue lê-las para ver o `noindex`, e a URL pode aparecer
  mesmo assim se alguém publicar o link.
- O `v2/README.md` fica fora do site pelo `_config.yml`.

### Páginas de tema (`v2/paginas`)

Os mesmos 5 temas de `/paginas` (texto, perguntas e mensagem pronta do
WhatsApp), mas desenhados com a **linguagem da home da v2**, e não como
cópias das páginas públicas:

```
v2/paginas/tema.css          o que é só das páginas de tema (carregado depois de v2/style.css)
v2/paginas/<tema>/index.html uma página por tema
```

Cada página usa `v2/style.css` e `v2/main.js`, os mesmos da home. O script
ignora o que não existe na página (o retrato, por exemplo).

| Momento | Na página de tema |
|---|---|
| Noite (herói) | Lanterna, poeira de luz e **palavras ocultas do próprio tema** (`data-words` no `#wordsBase`; no luto: saudade, ausência, despedida…). Título entrando palavra por palavra e botão magnético. Sem a abertura do "olho", que fica só na home. |
| Pergunta | A pergunta do tema ("O que ficou quando aquilo acabou?") acende com a rolagem. |
| 01 · Escuta | Título e texto lado a lado. "O que costuma trazer alguém" vira as **duas faixas em sentidos opostos** da home, que aceleram com a rolagem. |
| 02 · Desvelar | Como a análise trabalha. No luto, a citação de Freud acende palavra por palavra. |
| 03 · Aurora | "Como funciona o atendimento": cartão do Lucas (foto quadrada de cantos arredondados) e os **cards com a luz que segue o cursor**. |
| 04 · Amanhecer | O dia nasce no fundo (sálvia → oliva → alabastro → creme). FAQ com o acordeão da home. |
| 05 · Despertar | **O sol nasce e é o botão do WhatsApp.** Embaixo, os outros temas e "Voltar à noite". |

Tem também o relógio da noite com os capítulos próprios da página, o cursor
personalizado, o WhatsApp flutuante e o **menu em tela cheia com os 5
temas**, com o atual em itálico.

Na home da v2, em "Por onde começar", **a linha inteira de cada tema leva à
página do tema**: um link "esticado" (`.topic-link`) cobre a linha, e o
cursor mostra "Ler". **O círculo à direita** (`.topic-go.topic-wa`, acima do
link esticado) tem o ícone do WhatsApp e abre a conversa com a mensagem
pronta do tema. "Ainda não tem nome", que não tem página, abre o WhatsApp
pela linha toda. Os temas também aparecem no **menu em tela cheia**
(`.menu-topics`) e na seção de contato.

**Ao editar o texto de um tema**, mude nas duas versões: em
`paginas/<tema>/` e em `v2/paginas/<tema>/`.

### Para promover o v2 a site principal
1. Mova `index.html`, `style.css`, `main.js` e `grain.svg` do `v2/` para
   a raiz
   (substituindo os da v1, ou guardando a v1 numa pasta `v1/`).
2. Troque os caminhos `../assets/`, `../favicon…` e `../apple-touch-icon.png`
   por `assets/`, `favicon…` e `apple-touch-icon.png`.
3. Troque `noindex, nofollow, noarchive` por
   `index, follow, max-image-preview:large` e volte a pôr
   `<link rel="canonical" href="https://psicologo-lucas.com/">`.
4. Para as páginas de tema, escolha um dos dois caminhos:
   - **ficar com o visual da v2**: troque as páginas de `/paginas/<tema>/`
     pelas de `v2/paginas/<tema>/`. Depois ajuste os caminhos: as páginas
     sobem um nível, então `../../../assets/` e `../../../favicon…` viram
     `../../assets/` e `../../favicon…`, e `../../style.css`, `../tema.css` e
     `../../main.js` passam a apontar para os arquivos da raiz. Por fim, troque o `noindex` por `index, follow` e
     traga de volta `canonical`, `og:url` e o JSON-LD das páginas atuais;
   - **ficar com as páginas simples**: apague `v2/paginas/`.
5. No `robots.txt`, remova as linhas `Disallow: /v2/...`.
6. Se quiser o JSON-LD completo, copie do `index.html` da v1 os blocos
   `ProfessionalService` e `WebSite`.

---

## 8. Onde trocar os dados

- **WhatsApp**: `5584920013718` aparece nos links `wa.me` (herói, 6 temas,
  sol e botão flutuante), cada um com seu `?text=`. Faça uma busca e
  substituição e atualize o `telephone` do JSON-LD.
- **E-mail, Instagram, CRP**: seção `#contato`, rodapé, menu e JSON-LD.
- **FAQ**: se mudar uma resposta, mude igual no `FAQPage` do JSON-LD.
- **Palavras ocultas**: `HIDDEN_WORDS` no `main.js`, com texto, posição
  (`x`, `y` em %) e tamanho (`s`, em rem).
- **Relógio**: em `updateNav()` no `main.js`, `p * 420` são os minutos da
  noite (420 = 7 h). Os nomes dos capítulos vêm do atributo `data-chapter`
  de cada seção.
- **Velocidade das faixas**: `data-speed` (px/s) e `data-dir` (`-1` ou `1`)
  em cada `.marquee`.
- **Cores**: o bloco `:root` no topo do `style.css`.
- **Rótulos do cursor**: o atributo `data-cursor` de cada link ou botão.
