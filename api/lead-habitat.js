/**
 * Recebe o lead da página /habitat e entrega no ÓRBITA (Funil de vendas, coluna "Novo lead", etiquetas site + lp-habitat).
 * (Até 04/dez/2026 entregava no Kommo; o código antigo está em api/_backup-kommo-04dez/.)
 *
 * Quatro campos e um envio só (sem parcial/completo). Especialidade e cidade viram campos do card
 * (Especialidade, Cidade (site)) e entram também na nota da linha do tempo.
 * Este caminho NÃO manda mensagem a ninguém: a boas-vindas da Ana só nasce do formulário da Meta.
 */
import { ETAPA_ENTRADA, anota, criarCard, notaDe, orbita } from "./_orbita.js";

/** Espelho opcional: se existir, recebe uma cópia crua do payload. */
const WEBHOOK_ESPELHO = process.env.TOKA_WEBHOOK_ESPELHO || "";

const espelhar = async (payload) => {
  if (!WEBHOOK_ESPELHO) return;
  try {
    await fetch(WEBHOOK_ESPELHO, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  } catch (erro) {
    console.error("[toka/habitat] espelho falhou:", erro.message);
  }
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ erro: "método não permitido" });
    return;
  }

  const p = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const responder = (extra = {}) => {
    if (!res.headersSent) res.status(200).json({ ok: true, ...extra });
  };

  try {
    const r = await criarCard(
      { ...p, telefone: p.telefone || p.whatsapp },
      { nomeForm: "habitat", origem: "site · habitat", tagOrigem: "lp-habitat", etapa: ETAPA_ENTRADA }
    );
    await anota(
      r.id,
      [r.criado ? "" : "Contato já tinha card aberto: nada foi movido.", notaDe(p, "habitat", { parcial: false, aprovado: true }).replace(/\nResultado:.*/, ""), "Origem: página /habitat", ...r.perdidos]
        .filter(Boolean)
        .join("\n")
    );
    await orbita(`/leads/${r.id}/abertura-site`, { metodo: "POST" }).catch((e) => console.error("[toka/habitat] abertura-site falhou:", e.message, "lead:", r.id));
    responder({ kommo_lead_id: r.id, orbita_lead_id: r.id });
  } catch (erro) {
    console.error("[toka/habitat] falha ao gravar no Órbita:", erro.message, "payload:", JSON.stringify(p));
    responder({ orbita: "falhou" });
  }

  await espelhar(p);
}
