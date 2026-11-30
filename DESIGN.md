---
name: Toka
description: A assessoria do caminho do paciente até você. Papel claro, navy fino, um caminho desenhado.
colors:
  papel: "#FAF9F6"
  branco: "#FFFFFF"
  tinta: "#121A30"
  tinta-hover: "#22304F"
  corpo: "#2B3245"
  fraca: "#646978"
  cinza-ui: "#F1F0EC"
  linha: "rgba(18, 26, 48, 0.18)"
  fio: "rgba(18, 26, 48, 0.4)"
typography:
  display:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "clamp(2.375rem, 1.15rem + 3.4vw, 4.5rem)"
    fontWeight: 300
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.25rem + 2.5vw, 3.6rem)"
    fontWeight: 300
    lineHeight: 1.07
    letterSpacing: "-0.035em"
  poster:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 1rem + 7.4vw, 9.25rem)"
    fontWeight: 300
    lineHeight: 0.96
    letterSpacing: "-0.055em"
  statement:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1rem + 5.3vw, 6.6rem)"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.05em"
  numeral-giant:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "clamp(6rem, 2rem + 11.5vw, 13.5rem)"
    fontWeight: 300
    lineHeight: 0.86
    letterSpacing: "-0.06em"
    fontFeature: "tnum"
  numeral:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "tnum"
  title:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 400
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1rem + 0.42vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  button:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
  label:
    fontFamily: "Host Grotesk, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    letterSpacing: "0.01em"
rounded:
  none: "0px"
  tela: "14px"
  tela-interna: "8px"
  pilula: "999px"
spacing:
  gutter: "24px"
  topo: "64px"
  container: "1280px"
  bloco: "clamp(72px, 8.5vw, 136px)"
  grade: "clamp(40px, 6vw, 96px)"
components:
  button-primary:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "16px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.tinta-hover}"
    textColor: "{colors.papel}"
  button-topo:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
    height: "44px"
  nav-link:
    textColor: "{colors.corpo}"
    typography: "{typography.label}"
  nav-link-hover:
    textColor: "{colors.tinta}"
  tela:
    backgroundColor: "{colors.branco}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.tela}"
    padding: "16px"
  rotulo:
    textColor: "{colors.fraca}"
    typography: "{typography.label}"
---

# Design System: Toka

## Overview

**Creative North Star: "O Caminho Desenhado"**

Este arquivo é o recorte do site para quem desenha tela. A fonte única da identidade da Toka é `Projects/TOKA COMPANY/ ID. VISUAL /DESIGN SYSTEM/design-system.md`, no workspace do Tiago, fora deste repo. Em conflito, vale aquele arquivo. Ele também guarda as regras de vídeo, carrossel e logo, que não estão aqui.

A página é o caminho do paciente até o médico. Um fio navy de 1 px desce pela margem esquerda, numa linha só do topo da página ao símbolo da Toka, e acende um nó em cada seção e em cada trecho: encontrado, entendido, escolhido. Toda tela nova responde a uma pergunta: por onde o caminho passa aqui? A marca é sóbria, requintada e clara. O requinte vem da contenção: papel quase branco, navy fino em Host Grotesk 300, foto real do mundo do médico e nada sobrando. A rolagem conduz: o conteúdo entra em sequência, as cenas seguram enquanto o texto é lido, e com "menos movimento" ligado a página fica parada.

A marca não é "cara de IA" (creme + serifa + dourado + fio fino + esfera), não é misteriosa (foto escura, preto e branco carregado) e não é catálogo de agência.

**Escopo:** este é o sistema da home v6, no ar em `/` desde 10/nov/2026. Ela agora mora neste repo, em `src/components/inicio-v6/` (porte fiel do HTML de `Workspace/ana/site-home-v6/producao/`, no ar até a troca de produção); as rotas `/` e `/nova` do SPA renderizam esse componente. As rotas do SPA (`/gargalo`, `/aplicacao`, `/habitat`, `/proposta`, `/protocolo` e as outras) ainda usam o sistema de agosto de `src/estilo/ds.js` (creme `#EFEDE6`, dourado `#E0B65A`, EB Garamond, Nunito Sans, Poppins). **Esse sistema é legado:** trabalho novo em qualquer rota já nasce no v6.

**Key Characteristics:**
- Uma cor só no site: o navy. O papel domina, e a foto varia de tamanho.
- Letra fina (300) em título; o corpo fica em 400.
- O caminho desenhado: um fio único de 1 px, nós de 9 a 11 px e o trecho já percorrido em 2 px.
- Escala de cartaz: as afirmações e os dois números da página crescem até a escala de capa, e o resto fica em escala de texto.
- Geometria reta na página; a curva fica para as telas de exemplo.
- Foto real com um tratamento só.
- Movimento conduzido pela rolagem; com `prefers-reduced-motion`, nada se move.

## Colors

Papel quase branco e um navy só, em quatro forças: título, corpo, apoio e linha.

### Primary
- **Navy Tinta** (#121A30): título, texto, o fio, os pontos do caminho, o botão e o símbolo. É a única cor da marca no site. Sobre o papel, 16,4:1.
- **Navy Aceso** (#22304F): só o hover do botão.

### Neutral
- **Papel** (#FAF9F6): fundo do site inteiro e do topo fixo.
- **Branco** (#FFFFFF): fundo das telas de exemplo (busca, conversa, CRM) que flutuam sobre o papel.
- **Corpo** (#2B3245): texto corrido, lead e link do topo (12,1:1 sobre o papel).
- **Apoio** (#646978): rótulo de seção, legenda e rodapé (5,2:1 sobre o papel). Nunca abaixo de 16 px sobre foto.
- **Cinza de Interface** (#F1F0EC): atrás de foto e de quadro, e nas bolhas e colunas das telas de exemplo.
- **Linha** (rgba(18, 26, 48, 0.18)): divisor de seção, borda do topo, linha entre passos.
- **Fio** (rgba(18, 26, 48, 0.4)): o fio do caminho, com 1 px. O trecho já percorrido usa o Navy Tinta.

### Named Rules
**The Uma Cor Rule.** O site tem uma cor: o navy. O âmbar `#E9A400` é do vídeo e não entra em página, nem como destaque, nem em botão.

**The Fio Fino Rule.** O fio do caminho tem 1 px e é uma linha só pela página inteira. Só o trecho já percorrido engrossa, para 2 px, e é navy. A leveza vem da espessura.

## Typography

**Display Font:** Host Grotesk (com Helvetica Neue, Arial, system-ui)
**Body Font:** Host Grotesk
**Label/Mono Font:** a mesma; número em algarismo tabular.

**Character:** uma família só, em dois registros. O peso 300 grande e apertado é a voz da marca; o 400 aberto é a explicação.

### Hierarchy
- **Display** (300, clamp(2.375rem → 4.5rem), 1.02, −0.04em): título de abertura e de cena. Caixa de sentença, `text-wrap: balance`.
- **Headline** (300, clamp(2rem → 3.6rem), 1.07, −0.035em): título de seção, até 20ch de largura.
- **Poster** (300, clamp(2.75rem → 9.25rem), 0.96, −0.055em, até 12ch): a frase de cartaz, uma por tela ("Se um trecho falha, os outros não salvam.").
- **Statement** (300, clamp(2.5rem → 6.6rem), 1, −0.05em, até 14ch): a afirmação de seção ("Por que o caminho importa" e "Como trabalhamos").
- **Numeral giant** (300, clamp(6rem → 13.5rem), 0.86, −0.06em, tabular): os dois números do "Brasil hoje".
- **Numeral** (300, 2.75rem, 1, −0.04em, tabular): o número dos passos.
- **Title** (400, 1.3125rem, −0.01em): título de passo e de item.
- **Lead** (400, clamp(1.125rem → 1.375rem), 1.5): o parágrafo que abre a seção, em Corpo, até 34em.
- **Body** (400, 1.0625rem, 1.55): texto corrido.
- **Label** (400, 0.9375rem, +0.01em): rótulo de seção em Apoio, 20 px acima do título.

### Named Rules
**The Letra Fina Rule.** Título é 300. Negrito não faz manchete na Toka.

**The Cartaz Rule.** A escala de capa é de uma frase ou de um número por tela, nunca de um parágrafo. Cartaz tem uma tela inteira e muito papel em volta; o corpo do texto fica em escala de leitura.

**The Uma Família Rule.** Só Host Grotesk. Cormorant (erra o acento), EB Garamond, Poppins, Nunito Sans e Playfair são legado. Archivo, Geist, Instrument e Jost são de clientes.

## Layout

- **Coluna:** até 1280 px, com 24 px de respiro lateral. Topo fixo de 64 px, no papel, com a Linha embaixo.
- **Ritmo vertical:** cada bloco abre e fecha com clamp(72px, 8.5vw, 136px).
- **Texto e mídia:** em telas largas, 5fr para o texto e 6fr para a mídia, com gap de clamp(40px, 6vw, 96px). No celular, uma coluna só.
- **Passos:** três colunas a partir de 800 px, com a linha do topo que se desenha em navy. Abaixo disso, a lista vira pilha separada por Linha.
- **O fio:** uma linha única, do topo do conteúdo ao símbolo da Toka (44 px), na margem esquerda: a 44 px da coluna a partir de 900 px e a 3 px (6 px a partir de 600 px) no celular, onde o conteúdo ganha uma margem de 18 px (28 px a partir de 600 px). Um nó de 11 px por seção; ele enche quando a seção chega a 66% da altura da tela. O trecho percorrido, em 2 px, vai até 62% da altura da tela.
- **Cena presa:** a partir de 900 px de largura e 580 px de altura, os trechos ficam presos à tela enquanto a rolagem avança. No celular não há cena presa.
- **Quebras usadas:** 600, 700, 800, 900 e 1000 px.
- **Foto:** 4/3 no celular e 5/4 a partir de 600 px; dentro da cena, a altura vai até min(62svh, 600px). O tamanho varia de seção para seção, de tela cheia a quadro pequeno.

## Elevation & Depth

A página é plana: as seções se separam por Linha e por respiro, nunca por sombra. A profundidade vem de duas coisas, a foto real e as telas de exemplo (busca, conversa, CRM), que flutuam sobre o papel com sombra longa, suave e puxada para o navy. Na cena, essas telas entram em 3D, com perspectiva de 1100 px.

### Shadow Vocabulary
- **Tela flutuando** (`box-shadow: 0 18px 36px -20px rgba(18, 26, 48, 0.35), 0 1px 4px rgba(18, 26, 48, 0.06)`): tela de exemplo no carrossel horizontal do celular.
- **Tela em cena** (`box-shadow: 0 40px 70px -30px rgba(18, 26, 48, 0.32), 0 2px 6px rgba(18, 26, 48, 0.06)`): tela de exemplo em 3D na cena presa.
- **Cartão no CRM** (`box-shadow: 0 1px 2px rgba(18,26,48,.08)`): o cartão de lead dentro da tela de CRM.

### Named Rules
**The Plano Por Padrão Rule.** Botão, seção, foto e topo não têm sombra. Sombra só em tela de exemplo.

## Shapes

A página é reta: botão de canto vivo (0), divisor de 1 px e foto sem arredondar. O círculo aparece em um lugar só, o ponto do caminho: 9 px no progresso do topo e 11 px no fio da margem, com contorno de 1 px que se preenche quando o trecho acende. Curva de canto só existe dentro das telas de exemplo, porque ali se imita interface real: 14 px na tela, 8 px em mídia e botão internos e pílula (999 px) em campo e etiqueta.

### Named Rules
**The Canto Vivo Rule.** Fora das telas de exemplo, nada arredonda.

## Components

### Buttons
- **Shape:** canto vivo (0).
- **Primary:** fundo Navy Tinta, texto Papel, 16 × 24 px de respiro, altura mínima de 48 px e seta à direita com 14 px de vão. É o único botão da página.
- **Hover / Focus:** o fundo vai para Navy Aceso em 0,2 s. O foco é um contorno navy de 2 px, afastado 4 px.
- **Topo:** a mesma peça menor, 10 × 16 px, com altura mínima de 44 px. No celular, o texto encurta.

### Navigation
- **Topo fixo:** logo à esquerda, links no meio (a partir de 900 px) e botão à direita.
- **Links:** 0.9375rem em Corpo; no hover, Navy Tinta.
- **Progresso do caminho:** quando a página entra nos trechos, os links somem para cima (0,35 s) e no lugar entram os 3 pontos de 9 px (encontrado · entendido · escolhido), que acendem conforme a rolagem.

### O fio do caminho (assinatura)
- Uma linha vertical de 1 px na cor Fio, única, na margem esquerda, em todas as larguras. O trecho já percorrido (2 px, Navy Tinta) acompanha a leitura.
- Cada trecho tem um ponto de 11 px com contorno navy e miolo Papel. O miolo vira navy quando o trecho está ativo (0,4 s).
- Um nó de 11 px abre cada seção; o miolo é Papel e vira navy quando a seção chega (0,4 s).
- Na cena dos trechos, os três pontos ficam sobre o mesmo fio.
- O fio termina no símbolo da Toka, de 44 px, e se desenha de cima para baixo ao abrir a página (2,2 s, ease-out forte). Com `prefers-reduced-motion` ele fica estático, inteiro e sem o trecho percorrido.

### Telas de exemplo
- **Character:** interface de verdade em miniatura, para mostrar o que a Toka faz sem foto de computador.
- **Shape:** fundo Branco, borda de 1 px em rgba(18, 26, 48, 0.1), canto de 14 px, 16 px de respiro, texto de 0.8125rem.
- **Peças internas:** campo de busca em pílula com cursor piscando, bolha de conversa em Cinza de Interface (canto de 12 px, com o de baixo à direita em 4 px), selo de consulta, colunas de CRM e botão interno de canto 8 px.
- **Depth:** ver Elevation & Depth.

### Passos
- Número em Numeral, título em Title e texto em Corpo, até 26em.
- A partir de 800 px, três colunas com uma linha que se desenha em navy por cima da Linha.

### Rodapé
- Linha no topo, 40 px de respiro e grade de 4fr / 7fr a partir de 900 px.
- O rótulo de cada dado em Apoio (0.8125rem) e o valor selecionável com um clique.

### Movimento (site)
- Rolagem suave com Lenis (`lerp 0.13`) e animação com GSAP + ScrollTrigger.
- Entradas em `power2.out`; cenas atreladas à rolagem com `scrub 0.5`.
- Transições de estado entre 0,2 e 0,4 s. Contador de número em 1,4 s.
- Com `prefers-reduced-motion`, a página fica parada, e os vídeos (abertura, trecho 3, convite) não tocam: ficam no pôster.
- A linguagem de motion de vídeo (molas, condutor âmbar, ritmo de 124 BPM) está na seção 8 do design system oficial e não se aplica ao site sem adaptação.

## Do's and Don'ts

### Do:
- **Do** use o Papel (#FAF9F6) como fundo e o Navy Tinta (#121A30) como a única cor.
- **Do** escreva título em Host Grotesk 300, com tracking negativo (−0.035em a −0.04em).
- **Do** use foto real, clara, de dia e do mundo do médico (foco cirúrgico, jaleco, luva, estetoscópio, recepção, a cadeira diante da mesa), com um tratamento só: −34% de saturação, cor aquecida e sombra levantada.
- **Do** varie o tamanho da foto de seção para seção. A harmonia vem do que não muda: a grade, a letra e o fio.
- **Do** ponha texto só na área calma da foto; onde ela não ajuda, véu chapado leve.
- **Do** use ícone de traço fino (1,3 a 1,4 em viewBox 24), navy e sem círculo em volta.
- **Do** mantenha o logo horizontal com pelo menos 24 px de altura e área livre igual à altura das letras TOKA. ✅ Resolvido (30/nov/2026): os logos do topo e do rodapé da home v6 passaram de 22 para 24 px.
- **Do** deixe a página parada com `prefers-reduced-motion`.

### Don't:
- **Don't** use o âmbar #E9A400 no site. Ele é do vídeo.
- **Don't** monte o kit "luxo de IA": papel creme, serifa, dourado, fio fino e esfera escura.
- **Don't** use os tokens legados de `src/estilo/ds.js` (creme #EFEDE6, dourado #E0B65A, EB Garamond, Nunito Sans, Poppins) em trabalho novo.
- **Don't** use cinza frio (#F4F5F7) como fundo.
- **Don't** ponha degradê sobre foto, foto escura ou preto e branco carregado.
- **Don't** use foto gerada por IA, 3D de estúdio por IA ou gravura por IA.
- **Don't** mostre celular com tela em branco, arquitetura genérica, corredor de hospital ou cadeira que não é de consultório.
- **Don't** use ícone colorido, com volume, brilho, emoji ou 3D.
- **Don't** ponha sombra em botão, seção ou foto.
- **Don't** use o PNG do logo #161A22 cru ao lado do navy: recolora para #121A30.
- **Don't** use fade entre cenas soltas, glow, partícula ou texto que passa rápido demais para ler.
