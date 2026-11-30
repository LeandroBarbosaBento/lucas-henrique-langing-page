# SEO: o que já foi feito e o que fazer a seguir

Guia para o site **psicologo-lucas.com** aparecer bem no Google, sobretudo em
buscas como "psicólogo em Natal" e "psicólogo brasileiro online no exterior".

Situação em 30/11/2026: quase tudo que se resolve no código já está feito.
Daqui em diante, o que mais pesa está **fora do site** (seção 3).

---

## 1. O que já está feito no site

- **Título, descrição e H1** com "psicólogo" e "Natal", dentro dos limites
  que o Google mostra (cerca de 60 e 155 caracteres).
- **Rótulos das seções da home com termos de busca**, dentro dos títulos
  (`<h2>`): "Psicólogo clínico em Natal", "Psicanálise presencial e
  online"…
- **Dados estruturados (JSON-LD)**: o psicólogo (`Person`), o consultório
  (`ProfessionalService`), o site, o FAQ e os 5 serviços (`hasOfferCatalog`),
  cada um com o link da sua página.
- **Prévia de compartilhamento** (Open Graph e Twitter Card), `canonical`,
  `sitemap.xml` e `robots.txt`.
- **5 páginas de tema** em `/paginas`: relacionamentos, depressão e
  autoestima, brasileiros no exterior, luto e perdas, LGBTQIAPN+. Cada uma
  tem título, descrição e texto próprios, autoria visível (foto, nome e CRP)
  e dados estruturados do serviço. Ligadas entre si e à home.
- **Desempenho**: cerca de 215 KB na home e 140 KB nas páginas de tema. As
  fontes são servidas pelo próprio site e chegam antes do primeiro desenho
  da página: **salto de layout zero** (um dos critérios de experiência que o
  Google mede) e conteúdo principal na tela bem cedo.
- **A versão anterior do site (`/v1/`) fica fora do Google**: `noindex` em
  todos os HTML, sem `canonical` nem dados estruturados, fora do sitemap e
  sem links a partir do site oficial (detalhes no `README.md`). Os endereços
  antigos da prévia (`/v2/...`) levam às páginas oficiais.

---

## 2. O que ainda dá para fazer no site (ganho pequeno)

1. **Perguntas novas no FAQ**, do jeito que as pessoas pesquisam. Exemplos:
   - "Qual a diferença entre psicólogo e psicanalista?"
   - "Psicanálise é para mim?"

   Cada pergunta nova precisa entrar também no `FAQPage` do JSON-LD da home,
   com o mesmo texto.

---

## 3. O que mais pesa: fora do site

### 3.1 Perfil da Empresa no Google (Google Maps): prioridade nº 1

É o que aparece no mapa, acima dos resultados comuns, em buscas como
"psicólogo em Natal".

- Cadastre como **empresa de área de atendimento** (Natal), com o
  **endereço oculto**, já que o atendimento acontece em salas diferentes.
- Categoria principal: **Psicólogo**.
- Preencha o link do site, o horário de atendimento, a descrição e o
  atendimento online.
- Coloque **fotos** (dele e do ambiente) e faça **posts de vez em quando**.
  Perfis ativos aparecem mais.

### 3.2 Google Search Console

- Verifique o domínio e envie o `sitemap.xml`.
- Em **Inspeção de URL → Solicitar indexação**, peça a indexação da home e
  das 5 páginas de tema.
- Acompanhe o relatório de **Desempenho**: ele mostra as buscas pelas quais
  o site já aparece. É a melhor fonte de ideias para novas perguntas do FAQ.
- Faça o mesmo no **Bing Webmaster Tools**, que importa tudo do Search
  Console em dois cliques.
- Para validar os dados estruturados:
  https://search.google.com/test/rich-results e https://validator.schema.org/

### 3.3 Links de outros sites apontando para o seu

O domínio é novo e ainda não tem autoridade. Cada link de um site confiável
conta:

- **bio do Instagram** apontando direto para `psicologo-lucas.com` (e não
  para um agregador de links);
- **cadastro e-Psi do CFP**, se ainda não estiver ativo;
- **perfis em diretórios de psicólogos** (Doctoralia e similares), todos
  com o link do site;
- **colegas, clínicas parceiras, a universidade onde se formou**,
  entrevistas a jornais e portais locais.

### 3.4 Os mesmos dados em todo lugar

Nome, cidade, telefone e site escritos **exatamente igual** no Perfil da
Empresa, nos diretórios, no Instagram e no site. O Google cruza essas
informações para confiar nelas.

### 3.5 Avaliações no Google

Ajudam muito no Maps. Mas o **Código de Ética do psicólogo tem regras sobre
publicidade e depoimentos de pacientes**: confirme com o **CRP-17** o que é
permitido antes de pedir avaliações.

---

## 4. Quanto tempo leva

- Um domínio novo costuma levar de **3 a 6 meses** para aparecer de forma
  estável.
- **Buscas de nicho** ("psicólogo brasileiro online no exterior", "psicólogo
  LGBT Natal") tendem a responder antes que "psicólogo Natal", que é muito
  concorrida.
- O **Perfil da Empresa** costuma dar resultado mais rápido que o próprio
  site.

---

## 5. O que evitar

Tudo isso pode derrubar o site em vez de ajudar:

- comprar links ou pacotes de "SEO garantido";
- avaliações falsas;
- repetir palavras-chave à força no texto;
- criar páginas quase iguais por bairro ou por cidade.

---

## 6. Ordem sugerida

1. Perfil da Empresa no Google.
2. Search Console (sitemap e indexação das 6 páginas) e Bing Webmaster
   Tools.
3. Link do site na bio do Instagram; e-Psi; diretórios.
4. Conferir com o CRP-17 o que é permitido sobre avaliações.
5. No site: perguntas novas no FAQ.
6. De tempos em tempos: olhar o relatório de Desempenho do Search Console e
   manter o Perfil da Empresa atualizado (fotos, horários, posts).

---

## 7. Sugestão (opcional): conteúdo novo no site

O site foi pensado para ser **fixo**, e tudo acima funciona assim. Fica só
o registro de uma possibilidade para o futuro, se um dia fizer sentido.

- **O que é:** publicar no site, de vez em quando, textos que o Lucas já
  escreve no Instagram (sobre escuta, amor, erro, tempo).
- **Por que ajuda:** cada texto é uma página a mais que o Google pode
  mostrar em buscas diferentes, e mostra que o site está vivo.
- **Condição:** só vale se o texto for dele. Artigo genérico feito só para
  o Google não ranqueia e pode prejudicar.
- **Sem mexer no site:** os posts do Perfil da Empresa no Google (item 3.1)
  cumprem parte desse papel, mantendo a presença ativa no Google sem
  nenhuma mudança no site.
