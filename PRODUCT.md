# Product

<!-- impeccable:product-schema 1 -->

> Registro de produto do site da Toka (tokacompany.com.br). Escrito no `/impeccable init` de 30/nov/2026, a partir das respostas do Tiago e dos documentos de marca da Toka. Só fato confirmado; o que está em aberto vem marcado.

## Platform

web

## Users

**Público principal:** médico cirurgião, dono ou sócio de clínica, que opera e atende particular. **Oftalmologia à frente:** clínica oftalmológica que vende catarata, cirurgia refrativa e blefaroplastia. Extensão natural: oftalmologista que opera sozinho, plástica ocular e plástica facial. A porta não fecha para outras especialidades cirúrgicas, porque o anúncio no ar é amplo (médico + dono de clínica).

**Situação em que chega ao site:** vem de anúncio, de abordagem no Instagram, da bio da @toka.med, de ligação ou de indicação. Já investe em marketing e vive o problema que o nicho descreve assim: "chega muita gente curiosa, mas poucos pacientes particulares agendam consulta".

**O trabalho dele no site:** entender se a Toka resolve o gargalo da clínica dele e **aplicar para um diagnóstico**.

**Outras superfícies que já existem** (não são o público principal): proposta comercial por cliente (`/proposta/:cliente`), protocolo por nicho com demonstração (`/protocolo/:nicho`, `/protocolo/:nicho/demo`), formulários de cliente e de fisioterapia (`/clienteForm`, `/quizForm-fisio`), páginas legais (`/privacidade`, `/termos`).

## Product Purpose

A Toka é uma assessoria de marketing, vendas e operação para médicos especialistas que vendem cirurgia e procedimentos no particular. A categoria é **a assessoria do caminho do paciente até você**. O site existe para que o médico certo entenda esse caminho e se candidate.

**Sucesso:** a aplicação para o diagnóstico, pelo botão único "Aplique para um diagnóstico", que leva ao `/gargalo`. Depois disso vem a primeira reunião (diagnóstico) com o Tiago, fora do site.

## Positioning

- **O caminho tem três trechos: ser encontrado, ser entendido, ser escolhido.** Se um trecho falha, o paciente fica perdido. A palavra da marca é CAMINHO, sempre colada aos três trechos.
- **A tese:** quanto mais os bons médicos se escondem, mais os piores aparecem. O propósito: que o paciente chegue ao bom médico, não a quem só sabe aparecer.
- **O mecanismo que um vizinho não copia com verdade:** o mercado vende marketing e entrega relatório (alcance, lead, seguidor). A Toka responde pelo meio do caminho, entre o anúncio e a secretária, e o serviço termina **na cadeira, não no clique**: o custo de cada paciente e de cada cirurgia, com a origem resolvida.
- **Juntar serviços não é diferencial.** Vários concorrentes já vendem a lista completa. O que diferencia é a mesma empresa responder pelos três trechos e medir até a cirurgia.
- **A provocação mira o mecanismo do mercado** (a vitrine, o atalho, "ser pago em relatório"), nunca um concorrente que dê para identificar.

## Operating Context

- **Antes do site:** anúncio no Meta (formulário e WhatsApp), social selling no Instagram, bio da @toka.med, ligação, indicação.
- **No site:** a home apresenta o caminho e os três trechos, e cada trecho leva o que a Toka faz nele. Tudo converge para o `/gargalo`.
- **Depois do site:** a aplicação entra no CRM da Toka. A primeira reunião (diagnóstico) é com o Tiago, e a segunda reunião usa um deck montado a partir desse diagnóstico.
- **O que a Toka faz, por trecho** (quando a página precisa dizer, o item fica pendurado no trecho dele, nunca em lista solta):
  - Ser encontrado: Google Meu Negócio, presença nas respostas de IA, tráfego pago, tráfego com influenciadores, distribuição de conteúdo, indicação, parcerias.
  - Ser entendido: branding, identidade visual, site e páginas de venda, textos que vendem, social media, conteúdo, vídeo, imprensa.
  - Ser escolhido: atendimento e automação com IA, processo comercial e metas, script e treinamento da secretária, CRM de pacientes, gestão da clínica, painéis de dados até a cirurgia.

## Capabilities and Constraints

- **Stack atual:** React + Vite, styled-components, GSAP + ScrollTrigger + Lenis, react-router. O design system em código mora em `src/estilo/ds.js` (escopo `.toka`; os componentes leem a tinta da faixa, `--tinta`, `--fundo`, `--acento`, `--linha`, e não uma cor fixa).
- **Hospedagem:** VPS da Toka, atrás do Caddy (a Vercel está pausada). A home v6 está portada para `src/components/inicio-v6/` (rotas `/` e `/nova` do SPA). Até a troca de produção, o ar ainda serve o HTML estático de `Workspace/ana/site-home-v6/producao/`; o resto do site é o SPA deste repo.
- **Repo público** (`Tigas29/agencia-toka`): nada de segredo no código. Variável `VITE_` vai para o bundle do navegador.
- **Voz:** a Toka fala como empresa ("nós da Toka", "a gente"). O Tiago só aparece quando o fato é dele.
- **Palavras que nunca entram:** pacientes em massa, agenda lotada, hack, viralizar, seguidores ou curtidas como medida de resultado, fórmula mágica, rápido e fácil, receita pronta, barato, acessível, "garantido" como promessa. Também nunca: travessão, abreviação, "ponta a ponta", "fazemos tudo", sigla ou método com nome inventado, ostentação.
- **Texto:** todo texto novo passa pelo CopyOS (Téo) antes de ir ao ar. A copy da home v6 foi aprovada linha a linha (`Workspace/ana/site-home-v6/copy.md`).
- ⏳ **Em aberto:** razão social e CNPJ no rodapé.

## Brand Commitments

- **Nome:** Toka (se fala "Tóka", com ó aberto). Instagram da empresa: @toka.med.
- **Design system oficial:** `Projects/TOKA COMPANY/ ID. VISUAL /DESIGN SYSTEM/design-system.md` (no workspace do Tiago, fora deste repo), com a seção de motion. Implementação em código: `src/estilo/ds.js`. Consultar antes de qualquer trabalho visual.
- **Layout de referência:** o v6 (o do carrossel "Conheça a Toka"), aprovado e no ar na home desde 10/nov/2026.
- **Imagem:** só foto real (cadastro do banco de imagens da Toka). Foto gerada por IA não entra.
- **Tom:** direto, educativo, provocativo, com base em resultado real. Nunca genérico: se um concorrente assinaria a frase, ela sai.
- **O Tiago nunca é apresentado como "programador".**

## Evidence on Hand

Liberadas pelo Tiago em 30/nov/2026:

- **Números da Toka:** 5 anos num nicho só, mais de R$ 10 milhões administrados, mais de R$ 50 milhões gerados.
- **Cases anteriores:** Instituto Kós (marca de cursos para médicos criada do zero, R$ 3 milhões no primeiro lançamento) e Doutor Bom Custo (cirurgias no particular, acima de R$ 1 milhão/mês no primeiro trimestre). Usar em momento estratégico da página, não como identidade central.
- **Clientes atuais com nome:** liberado, mas **cada cliente precisa autorizar antes** de aparecer no site. A lista e as autorizações ficam fora deste repo.
- **Prints reais** de painel, CRM e conversa do robô, sempre com dado de paciente borrado.

Não inventar: depoimento, cliente, número, resultado, prêmio ou imprensa que não estejam nesta lista. Prova entra com a evidência junto (print, painel ou número com origem).

## Product Principles

1. **Uma página, uma ação.** Tudo converge para a aplicação ao diagnóstico; nenhum caminho paralelo disputa com ela.
2. **Mostrar o mecanismo, não a lista.** Cada coisa que a Toka faz aparece pendurada no trecho do caminho que ela resolve.
3. **Prova com evidência.** Número com origem, print real, cliente autorizado. Elogio a si mesma não conta como prova.
4. **Falar com o topo.** Cirurgião, alto valor, oftalmologia à frente, sem fechar a porta para outras especialidades cirúrgicas.
5. **Provocar o mecanismo do mercado, nunca uma pessoa.** A tensão vem da vitrine e do atalho, não de um concorrente com nome.
