import { consentido } from "../cookies/consentimento";
/**
 * Captura e envio do lead.
 *
 * Regra que não pode quebrar: se o webhook não estiver configurado, o
 * formulário NÃO trava. Registra no console e segue o fluxo. Lead
 * nenhum fica preso por falta de variável de ambiente.
 */

/**
 * Endpoint próprio, no mesmo domínio: a função em api/lead.js entrega
 * no Kommo. O token do CRM fica lá, nunca aqui.
 */
const ENDPOINT = "/api/lead";

/** Destino dos reprovados. Enquanto a live não existir, cai na home. */
export const URL_LIVE = import.meta.env.VITE_TOKA_URL_LIVE || "/";

const WHATSAPP = "5511996865057";

export const linkWhatsApp = (nome) => {
  const texto = `Olá! Sou ${
    nome || "médico"
  } e acabei de preencher a aplicação de blefaroplastia no site da Toka.`;
  return `https://api.whatsapp.com/send/?phone=${WHATSAPP}&text=${encodeURIComponent(
    texto
  )}&type=phone_number&app_absent=0`;
};

// ── Campos ocultos ───────────────────────────────────────────────────

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
];

const UTM_STORAGE = "toka-aplicacao-utm";

/**
 * Lê os parâmetros da URL na primeira visita e persiste em sessão, para
 * sobreviver a recarga e navegação interna.
 */
export function capturarUtm() {
  const vazio = Object.fromEntries(UTM_KEYS.map((k) => [k, null]));

  try {
    const query = new URLSearchParams(window.location.search);
    const daUrl = {};
    UTM_KEYS.forEach((k) => {
      const v = query.get(k);
      if (v) daUrl[k] = v;
    });

    const salvo = JSON.parse(sessionStorage.getItem(UTM_STORAGE) || "{}");
    const merged = { ...vazio, ...salvo, ...daUrl };
    sessionStorage.setItem(UTM_STORAGE, JSON.stringify(merged));
    return merged;
  } catch {
    return vazio;
  }
}

export const gerarLeadId = () =>
  `toka-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

// ── Telefone ─────────────────────────────────────────────────────────

/** O campo é texto livre: a Meta casa telefone por dígitos, sem máscara. */
export const somenteDigitos = (v) => (v || "").replace(/\D/g, "");

// ── Envio ────────────────────────────────────────────────────────────

/**
 * Id do card no Kommo, devolvido pelo envio parcial e reenviado no
 * final, para o mesmo card ser atualizado em vez de duplicado.
 */
let kommoLeadId = null;

export const getKommoLeadId = () => kommoLeadId;
export const setKommoLeadId = (id) => {
  if (id) kommoLeadId = id;
};

/**
 * `keepalive` é o que faz o disparo sobreviver ao fechamento da aba,
 * sem abrir mão de ler a resposta. É por isso que aqui não há
 * `sendBeacon`: ele entregaria igual, mas devolveria só um booleano, e
 * o envio parcial precisa do id do card que a resposta traz.
 */
export async function enviarLead(payload) {
  const corpo = JSON.stringify({ ...payload, kommo_lead_id: kommoLeadId });

  try {
    const resposta = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: corpo,
      keepalive: true,
    });
    const dados = await resposta.json().catch(() => null);
    setKommoLeadId(dados?.kommo_lead_id);
    return true;
  } catch (erro) {
    console.error("[toka/aplicacao] falha ao enviar lead:", erro);
    return false;
  }
}

// ── Tracking ─────────────────────────────────────────────────────────

/**
 * Camada de tracking. O Pixel entra pelo GTM, nunca no bundle: instalar
 * nos dois lugares contaria tudo em dobro.
 *
 * `eventId` é o que faz a Meta reconhecer o evento do navegador e o do
 * nosso servidor como a MESMA conversão. Sem ele, cada lead vale dois e
 * o algoritmo otimiza em cima de número inflado.
 *
 * `userData` viaja em texto puro no dataLayer e NÃO vai assim para a
 * Meta: o hash SHA-256 é aplicado no servidor. Só nome, e-mail,
 * telefone e cidade entram aqui.
 */
export function track(evento, dados = {}, userData = null) {
  try {
    const eventId =
      window.crypto?.randomUUID?.() ??
      `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

    if (typeof window.fbq === "function")
      window.fbq("track", evento, dados, { eventID: eventId });

    if (consentido() && Array.isArray(window.dataLayer))
      window.dataLayer.push({
        event: `toka_${evento}`,
        ...dados,
        event_id: eventId,
        ...(userData ? { toka_user: userData } : {}),
      });

    return eventId;
  } catch {
    /* tracking nunca derruba o formulário */
    return null;
  }
}

// ── Autosave ─────────────────────────────────────────────────────────

const PROGRESSO = "toka-aplicacao-progresso-v1";

/* A chave é parâmetro porque a /gargalo guarda o próprio progresso com
   as mesmas funções: dois formulários no mesmo domínio não podem
   retomar um o rascunho do outro. */
export function salvarProgresso(estado, chave = PROGRESSO) {
  try {
    localStorage.setItem(chave, JSON.stringify(estado));
  } catch {
    /* modo privado do Safari, por exemplo */
  }
}

export function carregarProgresso(chave = PROGRESSO) {
  try {
    return JSON.parse(localStorage.getItem(chave) || "null");
  } catch {
    return null;
  }
}

export function limparProgresso(chave = PROGRESSO) {
  try {
    localStorage.removeItem(chave);
  } catch {
    /* idem */
  }
}
