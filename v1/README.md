> **Versão arquivada.** Esta é a primeira versão do site, substituída em
> 30/11/2026 pela versão atual (na raiz do repositório). Ela continua
> acessível em https://psicologo-lucas.com/v1/, mas **fora do Google**: todo
> HTML daqui tem `noindex, nofollow, noarchive`, sem `canonical` nem dados
> estruturados, e só os arquivos que não são páginas ficam bloqueados no
> `robots.txt`. Os caminhos citados abaixo (`index.html`, `assets/`…) são
> relativos a esta pasta `v1/`; as imagens e os ícones continuam na raiz
> (`../assets/`). As referências abaixo a SEO, sitemap e JSON-LD descrevem
> como era quando esta versão estava no ar.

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

## Páginas de temas (`/paginas`)

Uma página por tema de atendimento, para aparecer em buscas mais
específicas do que "psicólogo em Natal", que é muito concorrida:

| Tema | Endereço | Busca que a página mira |
|---|---|---|
| Viver fora do Brasil | `/paginas/psicologo-brasileiro-no-exterior/` | psicólogo brasileiro online no exterior |
| LGBTQIAPN+ | `/paginas/psicologo-lgbt-natal/` | psicólogo LGBT em Natal / online |
| Relacionamentos | `/paginas/psicologo-relacionamentos-natal/` | psicólogo para relacionamentos em Natal |
| Depressão e autoestima | `/paginas/psicologo-depressao-natal/` | psicólogo para depressão em Natal |
| Luto e perdas | `/paginas/psicologo-luto-natal/` | psicólogo para luto em Natal |

```
paginas/paginas.css           estilo compartilhado pelas 5 páginas
paginas/grain.svg             textura de grão (arquivo próprio: o filtro usa
                              uma referência interna que não funciona embutida
                              no CSS)
paginas/<tema>/index.html     uma pasta por tema (o endereço termina em /)
```

- **Visual**: o conceito da home em pequeno, em três tempos de luz:
  1. **Herói (noite → verde claro), num elemento só.** Duas camadas de
     fundo: a noite, de cima até o verde floresta, e embaixo uma faixa de
     altura fixa (`--dawn`, menor no celular) que vai do floresta ao verde
     claro `--mist` (`#DCE4D6`), com ~15 paradas. A faixa é medida a partir
     de baixo, então nunca fica texto sobre ela. Como é tudo um elemento
     só, não há emenda.
  2. **1ª seção em verde claro liso**, abrindo com uma pergunta curta em
     itálico, uma por tema.
  3. **2ª seção com um degradê longo** do verde claro ao creme. Da 3ª em
     diante, tudo creme, separado por linhas finas.

  Um grão de filme fixo esconde qualquer banda. No desktop, os títulos ficam
  à esquerda e o texto à direita. A chamada final fica sobre um brilho
  dourado, sem bloco escuro. O destaque usa o dourado da v2
  (`--light: #D9C584`), não a areia laranja. O WhatsApp flutuante fica fixo
  no canto inferior direito, com a mensagem do tema.
- **Estrutura igual em todas**: herói, pergunta, texto, "o que costuma
  trazer alguém", como a análise trabalha com o tema, "Como funciona",
  perguntas, chamada final e outros temas. Cada uma tem título e descrição próprios (até ~60 e ~155
  caracteres), H1 com o termo de busca e o botão do WhatsApp com a mesma
  mensagem pronta do card da home.
- **O texto de cada página é diferente**, de propósito. Páginas quase iguais
  trocando só o nome do tema o Google trata como conteúdo duplicado.
- **SEO**:
  - título (até ~60 caracteres) e descrição (até ~155) únicos;
  - `canonical` igual ao `og:url`, Open Graph com `og:image:type` e
    Twitter Card;
  - um único H1 com o termo de busca e títulos de seção específicos ("Perguntas
    sobre terapia para o luto.", e não "Perguntas frequentes.");
  - entrada no `sitemap.xml`.
- **Autoria visível**: em "Como funciona o atendimento" há um cartão com
  foto, nome, CRP e link para "Sobre". Saúde mental é um tema "YMYL", em que
  o Google pesa quem está por trás do conteúdo. O avatar é um recorte leve
  (`assets/img/lucas-santos-avatar-240.{webp,jpg}`, ~5 KB).
- **Dados estruturados (JSON-LD) completos em cada página**: `WebPage`
  (com `mainEntity`, `primaryImageOfPage` e `dateModified`), `Service` (o
  tema, com `areaServed` e `provider`), `Person` e `BreadcrumbList`. Os
  `@id` são os mesmos da home, então o Google entende que é a mesma pessoa e
  o mesmo site. A home, por sua vez, lista os 5 serviços em
  `hasOfferCatalog`, cada um com a URL da sua página.
- **FAQ sem `FAQPage`**: desde 2023 o Google só mostra o FAQ expandido para
  sites governamentais e de saúde muito conhecidos, então nas páginas de tema
  isso só daria trabalho de manutenção.
- **Links internos**: cada card da home tem "Saiba mais", o rodapé da home
  lista os 5 temas e cada página aponta para as outras 4 e para a home.
- **Sem JS**: as perguntas usam `<details>`, que abre e fecha nativamente.
- **Cuidados de ética profissional**: os textos não prometem resultado e
  não usam "especialista" (título regulado pelo CFP). A página de depressão
  destaca o CVV, e a do exterior orienta a procurar a emergência local.

**Para criar um tema novo**: copie uma pasta, troque o texto, o `<title>`, a
`description`, o `canonical`, o `og:url`, os `@id`/URLs do JSON-LD e a
mensagem do WhatsApp. Depois acrescente o link no card e no rodapé da home,
em "Outros temas" das outras páginas, no `hasOfferCatalog` do JSON-LD da home
e no `sitemap.xml`.

**Depois de publicar**: valide uma página em
https://search.google.com/test/rich-results e https://validator.schema.org/,
e peça a indexação das 5 URLs no Search Console (Inspeção de URL → Solicitar
indexação).

### Rótulos com termos de busca na home

Os rótulos das seções (O Encontro, O Desvelar…) agora ficam **dentro do
`<h2>`** e levam o termo de busca, por exemplo "O Encontro · Psicólogo
clínico em Natal". O visual não mudou, mas os títulos da página passaram a
dizer ao Google do que cada seção trata.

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
