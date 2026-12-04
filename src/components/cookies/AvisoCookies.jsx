import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./aviso-cookies.css";
import { TEXTO } from "./texto";
import { lerEscolha, gravarEscolha, EVT_ABRIR } from "./consentimento";

/* Aviso de cookies: barra pequena embaixo, sem modal. Só existe no cliente, depois de montar (o HTML
   pré-renderizado não o traz, então a hidratação não muda). Entra e sai em transform + opacity;
   "menos movimento" = só opacidade, sem deslocamento. */
const SAIDA_MS = 200;

export default function AvisoCookies() {
  const [montado, setMontado] = useState(false); // existe no DOM
  const [visivel, setVisivel] = useState(false); // classe de entrada
  const [atual, setAtual] = useState(null);
  const caixa = useRef(null);
  const gatilho = useRef(null);
  const reabriu = useRef(false);

  const abrir = (porLink) => {
    reabriu.current = !!porLink;
    gatilho.current = porLink ? document.activeElement : null;
    setAtual(lerEscolha()?.escolha || null);
    setMontado(true);
  };
  const fechar = () => {
    setVisivel(false);
    document.documentElement.classList.remove("cookies-aberto");
    document.documentElement.style.removeProperty("--cookies-h");
    setTimeout(() => {
      setMontado(false);
      if (reabriu.current && gatilho.current?.isConnected) gatilho.current.focus();
    }, SAIDA_MS);
  };

  useEffect(() => {
    const t = lerEscolha() ? null : setTimeout(() => abrir(false), 900); // não disputa a primeira pintura
    const h = () => abrir(true);
    window.addEventListener(EVT_ABRIR, h);
    return () => { clearTimeout(t); window.removeEventListener(EVT_ABRIR, h); };
  }, []);

  // Entrada: 1 quadro depois de montar, para a transição partir do estado escondido.
  useEffect(() => {
    if (!montado) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => {
      setVisivel(true);
      const el = caixa.current;
      if (el) {
        const medir = () => document.documentElement.style.setProperty("--cookies-h", el.offsetHeight + "px");
        medir();
        document.documentElement.classList.add("cookies-aberto");
        if (reabriu.current) el.focus({ preventScroll: true });
      }
    }));
    return () => cancelAnimationFrame(id);
  }, [montado]);

  useEffect(() => {
    if (!montado || typeof ResizeObserver === "undefined" || !caixa.current) return;
    const ro = new ResizeObserver(() => {
      document.documentElement.style.setProperty("--cookies-h", caixa.current.offsetHeight + "px");
    });
    ro.observe(caixa.current);
    return () => ro.disconnect();
  }, [montado]);

  if (!montado) return null;

  const escolher = (e) => { gravarEscolha(e); fechar(); };
  const teclas = (e) => { if (e.key === "Escape" && atual) fechar(); };

  return createPortal(
    <div
      ref={caixa}
      className={"ck" + (visivel ? " ck-on" : "")}
      role="region"
      aria-label={TEXTO.rotulo}
      tabIndex={-1}
      onKeyDown={teclas}
    >
      <p className="ck-txt">
        {TEXTO.corpo} <a href="/privacidade">{TEXTO.link}</a>
        {atual && <span className="ck-atual"> {TEXTO.atual[atual]}</span>}
      </p>
      <div className="ck-acoes">
        <button type="button" className="ck-btn" onClick={() => escolher("recusar")}>{TEXTO.recusar}</button>
        <button type="button" className="ck-btn" onClick={() => escolher("aceitar")}>{TEXTO.aceitar}</button>
      </div>
    </div>,
    document.body
  );
}
