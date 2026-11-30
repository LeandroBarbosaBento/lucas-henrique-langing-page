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
              revelações no scroll, WhatsApp flutuante
assets/img/   retrato em 800 e 1200 px (WebP + JPG de fallback)
```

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
- **Revelação no scroll**: os elementos `.reveal` surgem desfocados e entram
  em foco ao aparecer na tela (`IntersectionObserver`), com atraso escalonado
  por `data-delay`.
- **Hover**: os botões preenchem do centro para fora, os cards de "Por onde
  começar" crescem levemente e ganham sombra, e a seta do "Voltar ao topo"
  gira.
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

- Coluna única no celular. A partir de 640 px, os cards passam para 2
  colunas, e a partir de 1024 px "Por onde começar" usa 3.
- Abaixo de 768 px, os links da navbar dão lugar a um menu de tela cheia.
- Com `prefers-reduced-motion`, a deriva e o empurrão das palavras e as
  transições do WhatsApp flutuante ficam desligados. As outras animações de
  entrada continuam ativas.
- A luz das palavras depende do cursor. No toque, as palavras continuam
  presentes, mas ficam praticamente invisíveis.
- Para quem está em crise, o FAQ indica o CVV (188) e o SAMU (192).

---

## Onde trocar os dados

Não existe mais objeto central de configuração, então tudo fica direto no
[index.html](index.html):

- **WhatsApp**: o número `5584920013718` aparece em 9 links `wa.me` (herói,
  6 temas, contato e botão flutuante), cada um com seu próprio `?text=`. Para
  trocar o número, faça uma busca e substituição no arquivo.
- **E-mail, Instagram, CRP, cidade**: no bloco `CONTACT` e no rodapé.
- **Foto**: `assets/img/lucas-santos-{800,1200}.{webp,jpg}`. Mantenha os
  quatro arquivos, com proporção próxima de 4:5. O enquadramento é ajustado
  em `.about-portrait` (`object-position`).
- **Palavras ocultas**: `HIDDEN_WORDS` no [landing.js](landing.js), com texto,
  posição (`x`, `y` em %) e tamanho.
