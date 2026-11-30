# Lucas Santos — Landing page

Página institucional de um psicólogo clínico com orientação psicanalítica, em
Natal/RN, com atendimento presencial, online e para brasileiros no exterior.
O contato é feito direto pelo WhatsApp. O site usa só HTML, CSS e JavaScript
puros, sem bibliotecas e sem build. Para ver, basta abrir o `index.html` no
navegador.

```
index.html    estrutura e conteúdo
style.css     todo o design (variáveis, layout, animações, responsivo)
landing.js    palavras ocultas + luz do cursor, navbar, menu, FAQ,
              entradas no scroll, faixa de motivos, carrossel,
              WhatsApp flutuante
assets/img/   retrato em 800 e 1200 px (WebP + JPG de fallback)
assets/og-image.jpg   miniatura de compartilhamento (WhatsApp etc.)
favicon.ico, favicon-48.png, apple-touch-icon.png   ícones
robots.txt, sitemap.xml   para buscadores
_config.yml   impede o GitHub Pages de publicar os .md como páginas
```

Publicado no GitHub Pages em **https://psicologo-lucas.com** (ver `CNAME`).

---

## Direção — "vir à luz"

O site inteiro é uma travessia que **começa na noite** (o não-dito, aquilo
que ainda não tem nome) e **termina na luz, no contato**. A metáfora reproduz
o movimento da própria análise, que parte do escuro e chega à palavra.

Os rótulos das seções acompanham esse percurso: **O Encontro** (sobre),
**O Desvelar** (psicanálise) e **O Despertar** (contato).

## Cores

Os verdes continuam sendo a base, agora em tons mais acinzentados e
terrosos, com areia como cor quente de destaque. As variáveis ficam no topo
do [style.css](style.css):

| Papel | Variável | Hex | Onde |
|---|---|---|---|
| Noite | `--night` | `#0F1713` | fundo do herói e base da página |
| Meia-noite | `--midnight` | `#1A2B24` | transição da noite, palavras ocultas |
| Floresta | `--forest` | `#2E5E4E` | verde principal; texto e botões sobre a luz |
| Sálvia | `--sage` | `#82927E` | meio do amanhecer |
| Oliva | `--olive` | `#B9C2B2` | primeira luz |
| Alabastro | `--alabaster` | `#FAF3E0` | luz quente (fim de "Por onde começar", FAQ) |
| Creme | `--cream` | `#FDFBF7` | luz plena (FAQ, contato) |
| Areia | `--sand` | `#D4A373` | CTA do herói, WhatsApp flutuante, brilho do retrato e da luz do cursor |

## Tipografia

- **Cormorant Garamond** (títulos): serifa clássica, usada principalmente em
  pesos leves (300) e em itálico nas perguntas de transição.
- **Plus Jakarta Sans** (corpo): sem serifa, limpa e legível em textos
  longos.

## Elemento-assinatura — as palavras ocultas

Atrás do título do herói há palavras como *inconsciente*, *desejo*,
*silêncio* e *angústia*, quase invisíveis no escuro. A lista fica em
`HIDDEN_WORDS` no [landing.js](landing.js). Cada palavra existe em duas
camadas:

- **Base**: cor `#1A2B24`, praticamente fundida ao fundo.
- **Revelação**: branco, escondida por uma `mask` radial. A máscara segue o
  cursor, então a luz **acende** as palavras por onde passa. Um brilho de
  areia bem sutil acompanha a máscara.

As palavras flutuam devagar o tempo todo, cada uma com amplitude e duração
próprias. Quando o cursor chega perto, elas se afastam um pouco, como se
evitassem ser ditas. As duas camadas recebem os mesmos valores, para que a
cópia acesa fique sempre exatamente sobre a apagada.

## O amanhecer

O fundo clareia seção a seção. Cada degradê termina na mesma cor em que o
próximo começa, então não aparece nenhuma emenda:

```
Herói            noite        #0F1713 → #1A2B24
Pergunta 1       noite        #0F1713 → #1A2B24
Sobre            #1A2B24 → #2E5E4E
Psicanálise      #2E5E4E → #5A7560 → #82927E
Por onde começar #82927E → #B9C2B2 → #FAF3E0   ← o dia nasce aqui
Dúvidas          #FAF3E0 → #FDFBF7
Pergunta 2       #FDFBF7
Contato          #FDFBF7
```

Duas frases em itálico funcionam como respiros entre os blocos: *"O que você
anda repetindo sem saber por quê?"* ainda na noite e *"O que você já sabe,
mas ainda não disse em voz alta?"* já na luz.

A navbar aparece depois de 60 px de rolagem com fundo de vidro escuro. A
partir de 1,5 altura de tela, ela passa para o vidro claro com texto verde.
Essa lógica fica em `navbarScroll` no [landing.js](landing.js).

## Movimento e hover

- **Entrada do herói**: rótulo, título, subtítulo, botões e nota sobem em
  sequência, com desfoque se dissipando (`fade-in-up`).
- **Formas flutuantes**: manchas desfocadas que respiram ao fundo do herói,
  do "Sobre", da "Psicanálise" e do contato.
- **Entradas no scroll** (`IntersectionObserver`). Todas usam a mesma curva
  de desaceleração (`--ease-out`) e saem de um leve desfoque:
  - `.reveal`: o bloco sobe e entra em foco. `data-delay` (1–5) atrasa a
    entrada.
  - `.reveal--left` / `.reveal--right`: entra pela lateral. No "Sobre", o
    texto vem da esquerda e o retrato da direita.
  - `.reveal-group`: os filhos entram um a um (cards de atendimento, cards de
    temas, números do "Sobre", perguntas do FAQ). Essa entrada usa
    `animation`, e não `transition`, para não atrasar o hover dos cards.
  - `.reveal-words`: as duas frases de transição aparecem palavra por
    palavra.
- **Motivos em faixa**: em "Por que procurar psicanálise?", os motivos correm
  da direita para a esquerda em loop contínuo, ocupando a largura da tela,
  com as bordas esmaecendo. O JS repete os motivos até cobrir a tela e
  duplica o conjunto, então o loop não tem emenda em nenhuma largura. A
  velocidade (`SPEED`, em px/s) fica em `reasonsMarquee` no
  [landing.js](landing.js). Em telas com mouse, a faixa pausa com o cursor em
  cima.
- **Carrossel "Por onde começar" (só no mobile, abaixo de 768 px)**: os cards
  rolam na horizontal com encaixe (`scroll-snap`). O trilho vai até a borda
  da tela, mas o primeiro card fica alinhado ao conteúdo, e o card seguinte
  aparece cortado na borda, mostrando que dá para rolar. Funciona com toque,
  setas na tela, setas do teclado (com o trilho em foco) e arrastando com o
  mouse. Uma barra mostra a posição. A partir de 768 px, os cards viram uma
  grade de 2 colunas (3 a partir de 1024 px) e as setas somem.
- **Menu mobile**: abre como um círculo de luz que nasce do botão do menu e
  toma a tela (`clip-path`). Em seguida, o nome, o botão de fechar e os links
  entram em sequência. Fecha com o X, com `Esc` ou ao tocar num link, e trava
  a rolagem da página enquanto está aberto.
- **Hover**: os botões preenchem do centro para fora, os cards de "Por onde
  começar" sobem levemente e ganham sombra, os motivos ganham tom de areia e
  a seta do "Voltar ao topo" gira.
- **FAQ**: acordeão de um item aberto por vez. A resposta abre com transição
  de altura e sai do desfoque.

## WhatsApp

- No herói, o CTA principal "Quero conversar".
- Em **Por onde começar**, cada tema tem um botão com uma mensagem já escrita
  sobre aquele assunto.
- Um botão flutuante aparece depois do herói e some quando o contato está na
  tela, onde fica o botão grande. Em telas com mouse, ele mostra o rótulo ao
  passar o cursor.

## Responsivo e acessibilidade

- Coluna única no celular. A partir de 640 px, os cards de atendimento
  passam para 2 colunas. "Por onde começar" é carrossel abaixo de 768 px e
  grade a partir daí (2 colunas, 3 a partir de 1024 px).
- Abaixo de 768 px, os links da navbar dão lugar a um menu de tela cheia, com
  `aria-expanded` no botão e foco levado para dentro e de volta.
- Com `prefers-reduced-motion`, tudo fica estático e visível: sem entradas,
  sem formas flutuantes, sem deriva das palavras e sem a animação do menu. Os
  motivos voltam a ser uma lista centralizada que quebra linha, e o carrossel
  rola sem animação.
- A luz das palavras depende do cursor. No toque, as palavras continuam
  presentes, mas ficam praticamente invisíveis.
- Para quem está em crise, o FAQ indica o CVV (188) e o SAMU (192).

## SEO e compartilhamento

- **Título e descrição**: começam pelo que as pessoas buscam ("Psicólogo em
  Natal e online") e cabem no limite exibido pelo Google (cerca de 60 e 155
  caracteres).
- **`<h1>`**: inclui o rótulo "Psicólogo clínico · Natal, RN" junto da frase
  do herói, para que a profissão e a cidade façam parte do título principal.
  O visual não muda.
- **Miniatura no WhatsApp**: tags Open Graph (`og:*`) e Twitter Card
  apontando para `assets/og-image.jpg` (1200×630, cerca de 60 KB, abaixo do
  limite de cerca de 300 KB do WhatsApp). As URLs são absolutas, em https,
  como o WhatsApp exige.
- **Dados estruturados** (JSON-LD no `<head>`): `Person` (Lucas, CRP, áreas,
  Instagram), `ProfessionalService` (atendimento em Natal, online e no
  exterior), `WebSite` e `FAQPage` com as 7 perguntas da página.
- **Outros**: `canonical`, `robots`, `theme-color`, favicon (incluindo o de
  48 px que o Google mostra nos resultados), ícone para iPhone,
  `robots.txt`, `sitemap.xml` com a foto e um `<main>` envolvendo o
  conteúdo.

**Depois de publicar:**
1. Teste a prévia em https://developers.facebook.com/tools/debug/. O
   WhatsApp usa os mesmos dados, e "Scrape Again" força a atualização.
2. O WhatsApp guarda a prévia de um link em cache. Se ela aparecer antiga,
   teste com `https://psicologo-lucas.com/?v=2`.
3. Cadastre o site no [Google Search Console](https://search.google.com/search-console)
   e envie o `sitemap.xml`. Os dados estruturados podem ser validados em
   https://search.google.com/test/rich-results.
4. O que mais pesa para busca local ("psicólogo em Natal") é um **Perfil
   da Empresa no Google** (Google Maps) apontando para este site.

---

## Onde trocar os dados

Não existe mais objeto central de configuração, então tudo fica direto no
[index.html](index.html):

- **WhatsApp**: o número `5584920013718` aparece em 9 links `wa.me` (herói,
  6 temas, contato e botão flutuante), cada um com seu próprio `?text=`. Para
  trocar o número, faça uma busca e substituição no arquivo. Atualize também
  o `telephone` no JSON-LD do `<head>` (formato `+55-84-...`).
- **E-mail, Instagram, CRP, cidade**: no bloco `CONTACT` e no rodapé, e
  também no JSON-LD do `<head>`.
- **FAQ**: se mudar uma pergunta ou resposta na página, mude igual no
  `FAQPage` do JSON-LD. O Google exige que os dados estruturados
  correspondam ao que está visível na página.
- **Domínio**: se mudar o `CNAME`, troque `psicologo-lucas.com` no `<head>`
  (canonical, `og:*`, `twitter:*`, JSON-LD), no `robots.txt` e no
  `sitemap.xml`.
- **Miniatura de compartilhamento**: substitua `assets/og-image.jpg` por
  outra imagem de 1200×630, de preferência com menos de 300 KB.
- **Foto**: `assets/img/lucas-santos-{800,1200}.{webp,jpg}`. Mantenha os
  quatro arquivos, com proporção próxima de 4:5. O enquadramento é ajustado
  em `.about-portrait` (`object-position`).
- **Palavras ocultas**: `HIDDEN_WORDS` no [landing.js](landing.js), com texto,
  posição (`x`, `y` em %) e tamanho.
