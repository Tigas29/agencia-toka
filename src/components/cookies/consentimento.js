/* Consentimento de cookies da Toka (04/dez/2026).
   Nada de medição ou marketing carrega antes de "Aceitar": o GTM (que traz o pixel da Meta e o webhook
   de CAPI) e o Clarity entram por aqui. Escolha em localStorage com versão e data, validade de 12 meses.
   Seguro para SSR: nada toca `window` na importação. */

export const CHAVE = "toka-cookies";
export const VERSAO = 1;
const VALIDADE_MS = 365 * 24 * 60 * 60 * 1000;
const GTM_ID = "GTM-KBB2B4QK";
export const EVT_MUDOU = "toka:cookies";
export const EVT_ABRIR = "toka:cookies:abrir";

let memoria = null; // quando o localStorage está bloqueado, a escolha vale só para esta sessão
let gtmCarregado = false;

export function lerEscolha() {
  try {
    const bruto = typeof localStorage !== "undefined" ? localStorage.getItem(CHAVE) : null;
    const o = bruto ? JSON.parse(bruto) : memoria;
    if (!o || o.v !== VERSAO || (o.escolha !== "aceitar" && o.escolha !== "recusar")) return null;
    const t = Date.parse(o.em);
    if (!t || Date.now() - t > VALIDADE_MS) return null;
    return o;
  } catch {
    return memoria;
  }
}

export const consentido = () => lerEscolha()?.escolha === "aceitar";

export function carregarGtm() {
  if (gtmCarregado || typeof document === "undefined") return;
  gtmCarregado = true;
  const w = window;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
  document.head.appendChild(s);
}

/** Roda `fn` já, se houver consentimento, ou assim que o visitante aceitar. */
export function aoConsentir(fn) {
  if (consentido()) return fn();
  const h = () => {
    if (consentido()) {
      window.removeEventListener(EVT_MUDOU, h);
      fn();
    }
  };
  window.addEventListener(EVT_MUDOU, h);
}

function apagarCookiesDeMedicao() {
  const nomes = /^(_fbp|_fbc|_ga|_ga_.*|_gid|_gat.*|_gcl_.*|_clck|_clsk|CLID|ANONCHK|MR|SM|SRM_B)$/;
  const partes = location.hostname.split(".");
  const dominios = [location.hostname];
  for (let i = 1; i < partes.length - 1; i++) dominios.push("." + partes.slice(i).join("."));
  document.cookie.split(";").forEach((c) => {
    const n = c.split("=")[0].trim();
    if (!nomes.test(n)) return;
    dominios.forEach((d) => {
      document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${d}`;
    });
    document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  });
}

export function gravarEscolha(escolha) {
  const antes = consentido();
  const o = { v: VERSAO, escolha, em: new Date().toISOString() };
  memoria = o;
  try { localStorage.setItem(CHAVE, JSON.stringify(o)); } catch { /* sessão apenas */ }
  if (escolha === "aceitar") carregarGtm();
  else {
    if (Array.isArray(window.dataLayer)) window.dataLayer.length = 0; // nada pendente para quem recusou
    if (antes || gtmCarregado) {
      // Já havia script de medição rodando nesta página: limpa e recarrega para ele parar de vez.
      apagarCookiesDeMedicao();
      window.dispatchEvent(new CustomEvent(EVT_MUDOU, { detail: o }));
      location.reload();
      return o;
    }
  }
  window.dispatchEvent(new CustomEvent(EVT_MUDOU, { detail: o }));
  return o;
}

export function abrirPreferencias() {
  window.dispatchEvent(new CustomEvent(EVT_ABRIR));
}

/** Chamada uma vez na entrada (main.jsx): quem já aceitou carrega o GTM direto. */
export function iniciarConsentimento() {
  if (consentido()) carregarGtm();
}
