/**
 * Recebe o lead de /aplicacao e de /gargalo e entrega no ÓRBITA (Funil de vendas, coluna "Novo lead").
 * (Até 04/dez/2026 entregava no Kommo da Toka; o código antigo está em api/_backup-kommo-04dez/.)
 *
 * Roda no container toka-site-api (toka-social), e não no navegador, porque a chamada ao
 * Órbita carrega a chave. Do lado do cliente ela ficaria legível no código da página.
 *
 * Dois eventos:
 *   lead_partial  → nasce o card (etiqueta `incompleto`), no milestone do Instagram
 *   lead_complete → o MESMO card é atualizado e roteado: qualificado fica em "Novo lead"; reprovado vai para "Inválido"
 *
 * O id do card volta ao navegador em `kommo_lead_id` (nome mantido para o front publicado não mudar; agora é o id do Órbita).
 *
 * Princípio: erro do CRM nunca derruba a tela de quem preencheu. A função responde 200 e registra
 * a falha (com o payload, para recuperar o lead) no log do container.
 */
import { ETAPA_ENTRADA, ETAPA_INVALIDO, anota, completarCard, criarCard, ehUuid, notaDe, orbita } from "./_orbita.js";

/** Espelho opcional: se existir, recebe uma cópia crua do payload. */
const WEBHOOK_ESPELHO = process.env.TOKA_WEBHOOK_ESPELHO || "";

/** Cada formulário tem a própria etiqueta e o próprio nome, para o funil separar de onde o médico veio sem abrir o card. */
const ORIGENS = {
  "form-gargalo": { tag: "aplicacao-gargalo", nome: "gargalo" },
  padrao: { tag: "aplicacao-blefaro", nome: "aplicacao" },
};
const origemDe = (p) => ORIGENS[p.origem] || ORIGENS.padrao;

const espelhar = async (payload) => {
  if (!WEBHOOK_ESPELHO) return;
  try {
    await fetch(WEBHOOK_ESPELHO, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  } catch (erro) {
    console.error("[toka/lead] espelho falhou:", erro.message);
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
    const parcial = p.evento === "lead_partial";
    const aprovado = p.qualificado === true;
    const o = origemDe(p);
    const nomeForm = o.nome;
    const ctx = { nomeForm, origem: `site · ${nomeForm}`, tagOrigem: o.tag };

    let id = ehUuid(p.kommo_lead_id) ? p.kommo_lead_id : null; // id numérico = aba aberta do tempo do Kommo: ignora
    let perdidos = [];

    if (parcial) {
      const r = await criarCard(p, { ...ctx, etapa: ETAPA_ENTRADA, extraTags: ["incompleto"] });
      id = r.id;
      perdidos = r.perdidos;
      await anota(id, [notaDe(p, nomeForm, { parcial: true }), ...perdidos].join("\n"));
    } else {
      const veredito = aprovado ? "qualificado" : "reprovado";
      if (id) {
        // veio do envio parcial: completa o mesmo card
        const r = await completarCard(id, p, { ...ctx, aprovado });
        perdidos = r.perdidos;
      } else {
        const r = await criarCard(p, { ...ctx, etapa: aprovado ? ETAPA_ENTRADA : ETAPA_INVALIDO, extraTags: [veredito] });
        id = r.id;
        perdidos = r.perdidos;
        if (!r.criado) {
          // o contato já tinha card aberto neste funil: só soma as respostas, sem trocar dado do contato nem mover o card
          const c = await completarCard(id, p, { ...ctx, aprovado });
          perdidos = [...perdidos, ...c.perdidos];
        } else if (!aprovado && p.motivo_reprovacao) {
          await orbita(`/leads/${id}`, { metodo: "PATCH", corpo: { motivo_perda: String(p.motivo_reprovacao).slice(0, 200) } });
        }
      }
      await anota(id, [notaDe(p, nomeForm, { parcial: false, aprovado }), ...perdidos].join("\n"));
      // Lead COMPLETO e APROVADO: pede a boas-vindas da Ana (o Órbita agenda 3 min depois e aplica todas as guardas e o interruptor).
      // Parcial e reprovado nunca chegam aqui. Falha daqui não derruba nada: o card já existe.
      if (aprovado) {
        await orbita(`/leads/${id}/abertura-site`, { metodo: "POST" }).catch((e) => console.error("[toka/lead] abertura-site falhou:", e.message, "lead:", id));
      }
    }

    responder({ kommo_lead_id: id, orbita_lead_id: id });
  } catch (erro) {
    // O lead já preencheu tudo. Ele não pode ver erro porque o CRM falhou.
    console.error("[toka/lead] falha ao gravar no Órbita:", erro.message, "payload:", JSON.stringify(p));
    responder({ orbita: "falhou" });
  }

  await espelhar(p);
}
