import { memo } from "react";

/* Marcação da home v6, igual ao HTML estático de produção (mesmo texto, mesmas
   classes). Sem estado: o movimento (movimento.js) mexe só em classes e estilos
   inline por fora do React, então esta árvore nunca re-renderiza.
   Com "menos movimento" ligado (`reduz`), os vídeos nascem sem autoplay e sem
   preload: ficam no pôster. A troca da preferência com a página aberta é do
   movimento.js. */
function Marcacao({ aplicar, cliqueAplicar, reduz }) {
  return (
    <>
    <header className="topo" id="topo">
      <div className="in"><div className="col">
        <a className="marca" href="#" data-ir="topo" aria-label="Toka, início"><img src="/inicio/img/logo-tinta.png" alt="Toka" width="74" height="24" /></a>
        <div className="meio">
          <nav aria-label="Seções"><a href="#caminho" data-ir="caminho">O caminho</a><a href="#como" data-ir="como">Como trabalhamos</a><a href="#diagnostico" data-ir="diagnostico">Diagnóstico</a></nav>
          <ol className="progresso" aria-hidden="true"><li><span></span>Encontrado</li><li><span></span>Entendido</li><li><span></span>Escolhido</li></ol>
        </div>
        <a className="botao" href={aplicar} onClick={cliqueAplicar}><span className="longo">Aplique para um diagnóstico</span><span className="curto">Aplicar</span></a>
      </div></div>
    </header>

    <main>
      {/* 1 · Abertura */}
      <section className="abre">
        <div className="media"><video src="/inicio/m/abertura.mp4" poster="/inicio/m/abertura.jpg" autoPlay={!reduz} muted loop playsInline preload={reduz ? "none" : "auto"} width="1280" height="720" aria-label="Vídeo de abertura: uma cirurgia em andamento"></video></div>
        <div className="texto"><div className="in"><div className="col pilha">
          <h1>A Toka é a assessoria do caminho do paciente até você.</h1>
          <p className="lead">Você já tem um contador para os impostos e um advogado para os contratos. A gente cuida de como o paciente te encontra e de como a sua clínica atende e fecha.</p>
          <div className="acoes">
            <a className="botao" href={aplicar} onClick={cliqueAplicar}>Aplique para um diagnóstico <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 9h13M10 4l5 5-5 5"/></svg></a>
            <a className="ligacao" href="#caminho" data-ir="caminho">Ver o caminho</a>
          </div>
        </div></div></div>
      </section>

      {/* 2 · O Brasil hoje */}
      <section className="bloco rail tela" id="brasil"><div className="in"><i className="no" aria-hidden="true" /><div className="col">
        <div className="pilha"><p className="rotulo">O Brasil hoje</p><h2>O paciente de hoje pesquisa na internet e conversa pelo WhatsApp.</h2></div>
        <div className="numeros">
          <div className="num"><strong data-conta="52">52%</strong><p>dos brasileiros que usam internet pesquisaram sobre saúde nos últimos 3 meses.</p></div>
          <div className="num"><strong data-conta="79">79%</strong><p>dos usuários de WhatsApp falam com empresas por ali.</p></div>
        </div>
        <p className="fontes">Fontes: Cetic.br, TIC Domicílios 2025, indicador C6 · Mobile Time e Opinion Box, Mensageria no Brasil, mar/2024.</p>
      </div></div></section>

      {/* 3 · Por que o caminho importa */}
      <section className="bloco rail intro tela" id="caminho"><div className="in"><i className="no" aria-hidden="true" /><div className="col pilha">
        <p className="rotulo">Por que o caminho importa</p>
        <h2>O paciente marca com quem ele consegue encontrar e entender.</h2>
        <p className="lead">Ele não tem como avaliar a técnica. Por isso o caminho até você precisa estar impecável, e ele tem três trechos.</p>
      </div></div></section>

      {/* 4 · Os três trechos */}
      <section className="a-palco rail-cena" aria-label="Os três trechos do caminho">
        <div className="in"><div className="col">
          <div className="a-fio"><i className="a-ponto" style={{ top: '22%' }}></i><i className="a-ponto" style={{ top: '50%' }}></i><i className="a-ponto" style={{ top: '78%' }}></i></div>
          <div className="a-fio-ativo"></div>

          {/* Trecho 1 */}
          <article className="a-t" data-i="0" id="encontrado">
            <div className="grade">
              <div className="a-tx">
                <div className="marco"><svg className="icone" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="17" cy="17" r="10"/><line x1="24.5" y1="24.5" x2="34" y2="34"/></svg><p className="rotulo">O caminho · trecho 1 de 3</p></div>
                <h2>Ser encontrado</h2>
                <p className="lead">Quem procura chega até você. Aparecer é só o primeiro trecho.</p>
                <ul className="lista"><li>Google Meu Negócio</li><li>SEO para a IA citar você</li><li>Gestão de tráfego pago</li><li>Tráfego com influenciadores</li><li>Funil de captação</li><li>Distribuição de conteúdo</li><li>Programa de indicação</li><li>Parcerias</li></ul>
              </div>
              <div className="a-md">
                <figure className="foto"><img src="/inicio/m/encontrado.webp" width="1600" height="1066" alt="Mão segurando o celular contra uma parede clara" /></figure>
                <p className="aviso">Telas de exemplo, com dados fictícios</p>
                <p className="telas-rot" aria-hidden="true">Ferramentas deste trecho <span>→</span></p>
                <div className="telas">
                <div className="ui s-p" aria-hidden="true">
                  <p className="ui-rot"><b>Busca local</b><span>Google Meu Negócio</span></p>
                  <div className="ui-campo"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><circle cx="17" cy="17" r="10"/><line x1="24.5" y1="24.5" x2="34" y2="34"/></svg><span className="ui-digita">blefaroplastia em São Paulo</span><i className="ui-cursor"></i></div>
                  <div className="ui-res"><div className="ui-mapa"></div><p className="ui-nome">Clínica Exemplo</p><p className="ui-sub">Cirurgia plástica</p><p className="ui-nota">4,9 · 312 avaliações · Aberto agora</p><div className="ui-bts"><span>Rota</span><span>Ligar</span><span>Site</span></div></div>
                </div>
                <div className="ui s-s" aria-hidden="true">
                  <p className="ui-rot"><b>Assistente de IA</b><span>SEO para a IA</span></p>
                  <p className="ui-perg">Quem faz blefaroplastia em São Paulo?</p>
                  <p className="ui-resp">Uma opção é a Clínica Exemplo, com o Dr. André Lacerda, em cirurgia plástica. O site explica o procedimento e a recuperação.</p>
                  <span className="ui-fonte">clinicaexemplo.com.br</span>
                </div>
                <div className="ui s-t" aria-hidden="true">
                  <p className="ui-rot"><b>Anúncio</b><span>Tráfego pago</span></p>
                  <div className="ui-cab"><span className="ui-av">C</span><div><p className="ui-nome" style={{ fontSize: '.8125rem' }}>Clínica Exemplo</p><p className="ui-sub">Patrocinado</p></div></div>
                  <div className="ui-quad" style={{ aspectRatio: '16/10' }}><img src="/inicio/ui/anuncio.webp" alt="" width="480" height="480" /></div>
                  <p style={{ marginTop: '8px' }}>Blefaroplastia: veja para quem a cirurgia é indicada e como é a consulta.</p>
                  <span className="ui-cta">Agendar consulta</span>
                </div>
                </div>
              </div>
            </div>
          </article>

          {/* Trecho 2 */}
          <article className="a-t" data-i="1" id="entendido">
            <div className="grade">
              <div className="a-tx">
                <div className="marco"><svg className="icone" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 9h26a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H18l-7 6v-6H7a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3z"/></svg><p className="rotulo">O caminho · trecho 2 de 3</p></div>
                <h2>Ser entendido</h2>
                <p className="lead">Quem chega entende o que você faz e por que vale.</p>
                <ul className="lista"><li>Branding e posicionamento</li><li>Identidade visual e design</li><li>Site e páginas de venda</li><li>Textos que vendem (copy)</li><li>Social media</li><li>Criação de conteúdo</li><li>Filmagem e edição de vídeo</li><li>Imprensa</li></ul>
              </div>
              <div className="a-md">
                <figure className="foto"><img src="/inicio/m/entendido.webp" width="1600" height="1066" alt="Pessoa de costas usando o notebook numa sala clara" /></figure>
                <p className="aviso">Telas de exemplo, com dados fictícios</p>
                <p className="telas-rot" aria-hidden="true">Ferramentas deste trecho <span>→</span></p>
                <div className="telas">
                <div className="ui s-p" aria-hidden="true">
                  <p className="ui-rot"><b>Vídeo</b><span>Criação de conteúdo</span></p>
                  <div className="ui-larga"><img src="/inicio/m/entendido-ui.webp" alt="" width="640" height="360" /><span className="ui-play"><svg width="14" height="14" viewBox="0 0 16 16"><path d="M5 3l8 5-8 5z" fill="#121A30"/></svg></span><span className="ui-dur">2:14</span></div>
                  <p className="ui-titulo">Blefaroplastia: o que muda e como é a recuperação</p>
                  <p className="ui-sub">Dr. André Lacerda explica para quem a cirurgia é indicada.</p>
                  <div className="ui-linhas"><i></i><i></i><i></i></div>
                </div>
                <div className="ui s-s" aria-hidden="true">
                  <p className="ui-rot"><b>Perfil</b><span>Social media</span></p>
                  <div className="ui-cab"><span className="ui-av">C</span><div><p className="ui-nome" style={{ fontSize: '.8125rem' }}>Clínica Exemplo</p><p className="ui-sub">Cirurgia plástica de pálpebras · Dr. André Lacerda · São Paulo</p></div></div>
                  <p className="ui-nums"><span><b>86</b> publicações</span><span><b>24</b> vídeos</span><span><b>6</b> destaques</span></p>
                  <div className="ui-grade"><img src="/inicio/ui/p0.webp" alt="" width="160" height="160" /><img src="/inicio/ui/p1.webp" alt="" width="160" height="160" /><img src="/inicio/ui/p2.webp" alt="" width="160" height="160" /></div>
                  <span className="ui-cta" style={{ background: 'var(--cinza-ui)', color: 'var(--tinta)' }}>Mensagem</span>
                </div>
                <div className="ui s-t" aria-hidden="true">
                  <p className="ui-rot"><b>Página de venda</b><span>Site</span></p>
                  <p className="ui-barra"><i></i><i></i><i></i>clinicaexemplo.com.br/blefaroplastia</p>
                  <div className="ui-larga"><img src="/inicio/ui/pagina.webp" alt="" width="600" height="336" /></div>
                  <p className="ui-titulo">Blefaroplastia com o Dr. André Lacerda</p>
                  <p className="ui-sub">Entenda a cirurgia, a recuperação e como é a primeira consulta.</p>
                  <span className="ui-cta">Agendar consulta</span>
                </div>
                </div>
              </div>
            </div>
          </article>

          {/* Trecho 3 */}
          <article className="a-t" data-i="2" id="escolhido">
            <div className="grade">
              <div className="a-tx">
                <div className="marco"><svg className="icone" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="6" y="9" width="28" height="25" rx="3"/><line x1="6" y1="16" x2="34" y2="16"/><line x1="13" y1="5" x2="13" y2="12"/><line x1="27" y1="5" x2="27" y2="12"/><polyline points="14,25 18,29 26,21"/></svg><p className="rotulo">O caminho · trecho 3 de 3</p></div>
                <h2>Ser escolhido</h2>
                <p className="lead">Quem escreve recebe resposta, marca, comparece e fecha.</p>
                <ul className="lista"><li>Atendimento e automação com IA</li><li>Processo comercial e metas</li><li>Script e treinamento para secretária</li><li>Treinamento comercial</li><li>Criação e organização do CRM de pacientes</li><li>Gestão da clínica</li><li>Inteligência comercial</li><li>Painéis de dados até a cirurgia</li><li>Otimização de campanha</li></ul>
              </div>
              <div className="a-md">
                <figure className="foto"><video src="/inicio/m/escolhido.mp4" poster="/inicio/m/escolhido.jpg" autoPlay={!reduz} muted loop playsInline preload={reduz ? "none" : "metadata"} width="1280" height="720" aria-label="Mãos digitando uma mensagem no celular"></video></figure>
                <p className="aviso">Telas de exemplo, com dados fictícios</p>
                <p className="telas-rot" aria-hidden="true">Ferramentas deste trecho <span>→</span></p>
                <div className="telas">
                <div className="ui s-p" aria-hidden="true">
                  <p className="ui-rot"><b>Conversa</b><span>Atendimento com IA</span></p>
                  <div className="ui-cab" style={{ paddingBottom: '10px', borderBottom: '1px solid rgba(18,26,48,.08)', marginBottom: '4px' }}><span className="ui-av">C</span><div><p className="ui-nome" style={{ fontSize: '.8125rem' }}>Clínica Exemplo</p><p className="ui-sub">Camila, recepção</p></div></div>
                  <p className="bolha ela">Oi! Vi o vídeo sobre a cirurgia e queria marcar uma consulta.</p>
                  <p className="bolha nos">Oi! Que bom que o vídeo ajudou. Aqui é a Camila, da Clínica Exemplo. Tenho terça às 9h ou quarta às 14h. Qual fica melhor?</p>
                  <p className="bolha ela">Terça às 9h está ótimo.</p>
                  <p className="ui-selo"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="9" width="28" height="25" rx="3"/><polyline points="14,23 18,27 26,19"/></svg>Consulta confirmada · terça, 9h</p>
                  <span className="ui-ia">Atendimento com IA · Camila assumiu às 10h12</span>
                </div>
                <div className="ui s-s" aria-hidden="true">
                  <p className="ui-rot"><b>CRM de pacientes</b><span>Hoje</span></p>
                  <div className="ui-crm">
                    <div><p>Novo contato</p><span>Renata · Blefaroplastia</span><span>Jorge · Blefaroplastia</span></div>
                    <div><p>Em conversa</p><span>Patrícia · Blefaroplastia</span></div>
                    <div><p>Agendado</p><span>Helena · terça, 9h</span><span>Roberto · quarta, 14h</span></div>
                    <div><p>Compareceu</p><span>Sandra · Blefaroplastia</span></div>
                  </div>
                </div>
                <div className="ui s-t ui-painel" aria-hidden="true">
                  <p className="ui-rot"><b>Do contato à agenda</b><span>Painel</span></p>
                  <img src="/inicio/ui/painel-funil.webp" alt="" width="900" height="255" />
                </div>
                <div className="ui s-q ui-painel" aria-hidden="true">
                  <p className="ui-rot"><b>Custo por cirurgia</b><span>Painel</span></p>
                  <img src="/inicio/ui/painel-vendas.webp" alt="" width="900" height="95" />
                </div>
                </div>
              </div>
            </div>
          </article>
        </div></div>
      </section>

      {/* Fecho dos trechos */}
      <section className="bloco rail fecho tela" aria-label="Os três trechos juntos"><div className="in"><i className="no" aria-hidden="true" /><div className="col">
        <h2 className="grande">Se um trecho falha, os outros não salvam.</h2>
        <ol className="mapa" aria-hidden="true"><i className="mapa-linha"></i><li><span></span>Encontrado</li><li><span></span>Entendido</li><li><span></span>Escolhido</li></ol>
      </div></div></section>

      {/* 5 · Como trabalhamos */}
      <figure className="sangria como-foto"><img src="/inicio/m/como-2400.webp" srcSet="/inicio/m/como-1200.webp 1200w, /inicio/m/como-2400.webp 2400w" sizes="100vw" width="2400" height="1600" alt="Equipe trabalhando numa mesa clara, com notebook e caderno" loading="lazy" /></figure>
      <section className="bloco rail" id="como"><div className="in"><i className="no" aria-hidden="true" /><div className="col">
        <div className="pilha"><p className="rotulo">Como trabalhamos</p><h2 className="grande">Não é curso nem mentoria. A Toka faz.</h2></div>
        <div className="duas">
          <p className="lead">Você não vira marqueteiro nem corre atrás de fornecedor. A consulta é com você, e o caminho até ela é com a gente.</p>
          <p className="lead">Nosso time executa, e você aprova o que vai ao ar.</p>
        </div>
      </div></div></section>

      {/* 6 · Acesso e promessa */}
      <section className="bloco rail acesso" id="acesso"><div className="in"><i className="no" aria-hidden="true" /><div className="col"><div className="grade">
        <figure className="quadro"><img src="/inicio/img/quadro-esteto-900.webp" srcSet="/inicio/img/quadro-esteto-600.webp 600w, /inicio/img/quadro-esteto-900.webp 900w" sizes="360px" width="900" height="1125" alt="Estetoscópio sobre um fundo claro" loading="lazy" /></figure>
        <div className="pilha">
          <p className="rotulo">Quem entra</p>
          <h2>Poucos médicos podem trabalhar com a Toka.</h2>
          <p className="lead">Trabalhamos com poucos, para o impacto ser grande em cada um.</p>
          <div className="promessa"><p className="rotulo">A nossa promessa</p><p>Que o paciente chegue ao bom médico, não a quem só sabe aparecer.</p></div>
        </div>
      </div></div></div></section>

      {/* 7 · Diagnóstico */}
      <section className="bloco rail" id="diagnostico"><div className="in"><i className="no" aria-hidden="true" /><div className="col">
        <div className="pilha"><p className="rotulo">Como começa</p><h2>Comece pelo diagnóstico.</h2><p className="lead">Nenhum passo exige que você decida hoje se vai trabalhar com a gente.</p></div>
        <ol className="passos"><i className="passos-linha" aria-hidden="true"></i>
          <li><span className="n">1</span><h3>Aplique</h3><p>Você responde a algumas perguntas sobre a sua clínica, num formato de conversa. Leva poucos minutos.</p></li>
          <li><span className="n">2</span><h3>Converse com a gente</h3><p>Se fizer sentido para os dois, marcamos quarenta minutos. Sem custo.</p></li>
          <li><span className="n">3</span><h3>Receba o que encontramos</h3><p>A gente aponta onde o paciente está se perdendo, mesmo que você não siga com a gente.</p></li>
        </ol>
      </div></div></section>

      {/* 8 · Convite */}
      <figure className="sangria convite-foto"><video src="/inicio/m/convite.mp4" poster="/inicio/m/convite.jpg" autoPlay={!reduz} muted loop playsInline preload={reduz ? "none" : "metadata"} width="1600" height="900" aria-label="Consultório claro, paciente de costas conversando com a médica"></video></figure>
      <section className="bloco rail convite" id="convite"><div className="in"><i className="no" aria-hidden="true" /><div className="col pilha">
        <p className="rotulo">Próximo passo</p>
        <h2 className="grande">Quer um caminho impecável do paciente até você?</h2>
        <p className="lead">A aplicação é uma conversa de alguns minutos. Se houver encaixe, a gente segue com você pelo WhatsApp.</p>
        <div className="acoes"><a className="botao" href={aplicar} onClick={cliqueAplicar}>Aplique para um diagnóstico <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 9h13M10 4l5 5-5 5"/></svg></a></div>
        <img className="fim" src="/inicio/img/simbolo-navy.png" alt="Símbolo da Toka, fim do caminho" width="44" height="43" />
      </div></div></section>
      {/* O fio do caminho: uma linha só pela página inteira; o trecho aceso acompanha a leitura. */}
      <i className="fio" aria-hidden="true"><b className="fio-on" /></i>
    </main>

    <footer className="rodape"><div className="in"><div className="col">
      <div>
        <div><a className="marca" href="#" data-ir="topo" aria-label="Toka, início"><img src="/inicio/img/logo-tinta.png" alt="Toka" width="74" height="24" /></a><p className="assina">Toka · Assessoria do caminho do paciente</p></div>
        <ul>
          <li><span>WhatsApp</span><a href="https://api.whatsapp.com/send/?phone=5511996865057&text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Toka%20e%20quero%20diagnosticar%20a%20minha%20opera%C3%A7%C3%A3o." target="_blank" rel="noopener">+55 11 99686-5057</a></li>
          <li><span>E-mail</span><span className="valor">mkt@tokacompany.com.br</span></li>
          <li><span>Instagram</span><a href="https://www.instagram.com/toka.med/" target="_blank" rel="noopener">@toka.med</a></li>
          <li><span>Privacidade</span><a href="/privacidade">Política de privacidade</a></li>
          <li><span>Termos</span><a href="/termos">Termos de uso</a></li>
        </ul>
      </div>
      <p className="legal">© 2026 Toka Company</p>
    </div></div></footer>
    </>
  );
}

export default memo(Marcacao);
