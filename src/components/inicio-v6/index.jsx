import { useEffect, useLayoutEffect, useRef } from "react";
import "./inicio-v6.css";
import Marcacao from "./Marcacao";
import { montaMovimento } from "./movimento";
import { track } from "./track";

const PAPEL = "#FAF9F6";
// Mesmo título do index.html e da página no ar; /privacidade e /termos trocam o título e não devolvem.
const TITULO = "Toka · A assessoria do caminho do paciente até você";
let ultimaVisualizacao = 0;

/**
 * Home v6 da Toka ("O Caminho Desenhado"), portada do HTML estático que está
 * no ar em `/` e `/nova`. Porte fiel: mesmo texto, mesma marcação, mesmo
 * movimento. Única mudança visual: logo do topo em 24 px (mínimo do design system).
 * Estilo escopado em `.iv6`; movimento em `movimento.js`.
 */
export default function InicioV6() {
  const raiz = useRef(null);
  // Esta render não lê `window`: ela roda também no pré-render (scripts/prerender.mjs) e tem de sair
  // igual no servidor e no cliente. As UTMs no /gargalo e o "menos movimento" entram no useLayoutEffect.
  const aplicar = "/gargalo";
  const reduz = false;
  const cliqueAplicar = () => track("home_aplicar", { content_name: "home-diagnostico" }, false);

  useLayoutEffect(() => {
    // O fundo do documento acompanha o papel enquanto a home está montada.
    document.title = TITULO;
    const html = document.documentElement.style;
    const body = document.body.style;
    const antes = [html.backgroundColor, body.backgroundColor];
    html.backgroundColor = PAPEL;
    body.backgroundColor = PAPEL;
    // As UTMs seguem para o /gargalo, como no HTML de produção (mexe só no href, sem re-render).
    const busca = window.location.search;
    if (busca) raiz.current.querySelectorAll('a[href="/gargalo"]').forEach((a) => a.setAttribute("href", "/gargalo" + busca));
    const limpa = montaMovimento(raiz.current);
    return () => {
      limpa();
      document.documentElement.classList.remove("iv6-cedo"); // posta no <head> do index.html
      html.backgroundColor = antes[0];
      body.backgroundColor = antes[1];
    };
  }, []);

  useEffect(() => {
    // StrictMode monta duas vezes em dev; o ViewContent sai uma só.
    const agora = Date.now();
    if (agora - ultimaVisualizacao < 1000) return;
    ultimaVisualizacao = agora;
    track("ViewContent", { content_name: "home-institucional" }, true);
  }, []);

  return (
    <div className="iv6" ref={raiz}>
      <Marcacao aplicar={aplicar} cliqueAplicar={cliqueAplicar} reduz={reduz} />
    </div>
  );
}
