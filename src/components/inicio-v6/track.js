import { consentido } from "../cookies/consentimento";
/* Rastreio da home v6 (mesmo contrato da home antiga e do HTML de produção):
   ViewContent ao abrir; o clique no botão vira evento próprio de dataLayer. */
function id() {
  return window.crypto && crypto.randomUUID
    ? crypto.randomUUID()
    : Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

export function track(evento, dados, padrao) {
  try {
    const eid = id();
    if (padrao && typeof window.fbq === "function") {
      window.fbq("track", evento, dados, { eventID: eid });
    }
    // Sem escolha ou com recusa não há GTM nem fila: nada de evento esperando para sair depois.
    if (!consentido()) return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "toka_" + evento, event_id: eid, ...dados });
  } catch {
    /* rastreio nunca derruba a página */
  }
}
