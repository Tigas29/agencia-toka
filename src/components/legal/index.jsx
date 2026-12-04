import { useEffect, useLayoutEffect } from "react";
import "../inicio-v6/inicio-v6.css";
import "./legal.css";
import Rodape from "../inicio-v6/Rodape";
import textos from "./textos.json";
import { PAGINAS_LEGAIS } from "./meta";

/**
 * Páginas legais: /privacidade, /termos, /exclusao-de-dados.
 * O texto é do Téo (03/dez/2026): `fonte/*.md` → `scripts/politicas.mjs` → `textos.json`. Para mudar uma
 * palavra, mude o .md e rode o script; nada de texto escrito aqui. PT primeiro e, logo abaixo, a versão em
 * inglês (#english, lang="en"). Mesmo mundo da home v6 (papel, navy, Host Grotesk 300, o fio), em modo leitura.
 */

const LINKS = [
  ["privacidade", "Privacidade"],
  ["termos", "Termos"],
  ["exclusao-de-dados", "Exclusão de dados"],
];
const PAPEL = "#FAF9F6";

function Inline({ itens }) {
  return itens.map((it, i) => {
    if (typeof it === "string") return it;
    if (it.br) return <br key={i} />;
    if (it.b) return <strong key={i}>{it.b}</strong>;
    if (it.ph) return <mark key={i} className="ph">[{it.ph}]</mark>;
    const externo = /^https?:/.test(it.href);
    return (
      <a key={i} href={it.href} {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {it.a}
      </a>
    );
  });
}

function Bloco({ b }) {
  if (b.t === "p") return <p><Inline itens={b.itens} /></p>;
  if (b.t === "sub") return <h4>{b.texto}</h4>;
  if (b.t === "lista")
    return <ul>{b.itens.map((it, i) => <li key={i}><Inline itens={it} /></li>)}</ul>;
  return (
    <div className="tabela" role="region" tabIndex={0} aria-label="Tabela">
      <table>
        <thead><tr>{b.cab.map((c, i) => <th key={i} scope="col"><Inline itens={c} /></th>)}</tr></thead>
        <tbody>{b.linhas.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Inline itens={c} /></td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function Documento({ d, en, tipo }) {
  const pre = en ? "en-" : "";
  const T = en ? "h2" : "h1";
  const S = en ? "h3" : "h2";
  const indice = d.secoes.map((s) => (
    <li key={s.id}><a href={`#${pre}${s.id}`}>{s.titulo}</a></li>
  ));
  const rotuloIndice = en ? "On this page" : "Nesta página";
  return (
    <article className="doc" lang={en ? "en" : "pt-BR"} id={en ? "english" : "portugues"} data-tipo={tipo}>
      <div className="cab">
        <T>{d.titulo}</T>
        <p className="rotulo">{d.vigencia}</p>
        <a className="ligacao" href={en ? "#portugues" : "#english"} hrefLang={en ? "pt-BR" : "en"}>
          {en ? "Versão em português" : "English version"}
        </a>
      </div>
      <div className="grade">
        <nav className="indice" aria-label={rotuloIndice}>
          <p className="rotulo">{rotuloIndice}</p>
          <ol>{indice}</ol>
        </nav>
        <div className="texto">
          <details className="indice-m">
            <summary>{rotuloIndice}</summary>
            <ol>{indice}</ol>
          </details>
          {d.intro.map((b, i) => <div key={i} className="lead"><Bloco b={b} /></div>)}
          {d.secoes.map((s) => (
            <section key={s.id} id={pre + s.id} className={s.id === "resumo" || s.id === "summary" ? "resumo" : undefined}>
              <S>{s.titulo}</S>
              {s.blocos.map((b, i) => <Bloco key={i} b={b} />)}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function PaginaLegal({ tipo }) {
  const dados = textos[tipo];
  const meta = PAGINAS_LEGAIS[tipo];

  useLayoutEffect(() => {
    // O fundo do documento acompanha o papel enquanto a página está montada (como na home v6).
    document.title = meta.titulo;
    const html = document.documentElement.style;
    const body = document.body.style;
    const antes = [html.backgroundColor, body.backgroundColor];
    html.backgroundColor = PAPEL;
    body.backgroundColor = PAPEL;
    return () => {
      document.documentElement.classList.remove("iv6-cedo");
      html.backgroundColor = antes[0];
      body.backgroundColor = antes[1];
    };
  }, [meta.titulo]);

  // Índice: marca a seção que está na leitura. Só estado (cor e traço), sem movimento.
  useEffect(() => {
    const secoes = [...document.querySelectorAll(".lg .doc section[id]")];
    if (!("IntersectionObserver" in window) || !secoes.length) return;
    const links = new Map();
    document.querySelectorAll(".lg .indice a").forEach((a) => links.set(a.getAttribute("href").slice(1), a));
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          links.forEach((a, id) => (id === e.target.id ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current")));
        });
      },
      { rootMargin: "-80px 0px -70% 0px" }
    );
    secoes.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [tipo]);

  return (
    <div className="iv6 lg">
      <header className="topo" id="topo">
        <div className="in"><div className="col">
          <a className="marca" href="/" aria-label="Toka, início"><img src="/inicio/img/logo-tinta.png" alt="Toka" width="74" height="24" /></a>
          <div className="meio">
            <nav aria-label="Páginas legais">
              {LINKS.map(([k, nome]) => (
                <a key={k} href={PAGINAS_LEGAIS[k].rota} {...(k === tipo ? { "aria-current": "page" } : {})}>{nome}</a>
              ))}
            </nav>
          </div>
          <a className="botao" href="/"><span className="longo">Voltar ao site</span><span className="curto">Site</span></a>
        </div></div>
      </header>

      <main>
        <div className="in"><div className="col">
          <Documento d={dados.pt} en={false} tipo={tipo} />
          <Documento d={dados.en} en tipo={tipo} />
        </div></div>
        <i className="fio" aria-hidden="true" />
      </main>

      <Rodape />
    </div>
  );
}
