/**
 * Entrega de lead do site no Órbita (crm.tokacompany.com.br), 04/dez/2026.
 * Substitui o Kommo antigo (backup em api/_backup-kommo-04dez/, volta em /opt/toka-site/volta-kommo-04dez.sh).
 *
 * Caminho: API pública v1 do Órbita com chave própria do site (escopos read+write), no FUNIL DE VENDAS,
 * coluna "Novo lead" (entrada). Aprovado fica ali; reprovado vai para "Inválido" (era a coluna de inválido do Kommo).
 * Não agenda a boas-vindas da Ana: ela só nasce do formulário da Meta (job ana.leadgen). Este caminho NÃO manda mensagem a ninguém.
 *
 * A chave vem de ORBITA_KEY ou de api/_orbita-chave.json ({"chave":"orb_..."}); os ids de funil, coluna, tags e campos, de api/_orbita-ids.json
 * (gerado por scripts/orbita-bootstrap.mjs).
 */
import { readFileSync } from "node:fs";

const ler = (nome) => JSON.parse(readFileSync(new URL(nome, import.meta.url), "utf8"));
const IDS = ler("./_orbita-ids.json");
const BASE = process.env.ORBITA_BASE || "https://crm.tokacompany.com.br/api/v1";
const chave = () => process.env.ORBITA_KEY || ler("./_orbita-chave.json").chave;

export const ETAPA_ENTRADA = IDS.etapas["Novo lead"];
export const ETAPA_INVALIDO = IDS.etapas["Inválido"];
const FUNIL = IDS.funil;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const ehUuid = (v) => typeof v === "string" && UUID.test(v);

export class ErroOrbita extends Error {
  constructor(status, corpo, caminho) {
    super(`Órbita ${status} em ${caminho}: ${JSON.stringify(corpo)}`);
    this.status = status;
    this.codigo = corpo?.erro?.codigo;
  }
}

const orbita = async (caminho, { metodo = "GET", corpo } = {}, tentativa = 0) => {
  let r;
  try {
    r = await fetch(`${BASE}${caminho}`, {
      method: metodo,
      headers: { Authorization: `Bearer ${chave()}`, "Content-Type": "application/json" },
      body: corpo ? JSON.stringify(corpo) : undefined,
      signal: AbortSignal.timeout(8000),
    });
  } catch (e) {
    if (tentativa < 1) return orbita(caminho, { metodo, corpo }, tentativa + 1);
    throw e;
  }
  if (r.status >= 500 && tentativa < 1) return orbita(caminho, { metodo, corpo }, tentativa + 1);
  const json = await r.json().catch(() => null);
  if (!r.ok) throw new ErroOrbita(r.status, json, caminho);
  return json;
};

const tagIds = (...nomes) => nomes.map((n) => IDS.tags[n]).filter(Boolean);
const txt = (v) => (v === null || v === undefined || v === "" ? null : String(v));

/** Rótulo legível da chave de resposta ("faturamento_mensal_label" → "Faturamento mensal"). */
const rotulo = (k) => {
  const s = k.replace(/_label$/, "").replace(/_/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
};

/** Campos personalizados do card (só os que existem na conta; ver orbita-bootstrap.mjs). */
export const camposDe = (p, nomeForm) => {
  const c = {
    site_formulario: nomeForm,
    site_lead_id: txt(p.lead_id),
    especialidade: txt(p.especialidade_label || p.especialidade),
    site_cidade: txt(p.cidade),
    site_score: txt(p.score),
    site_temperatura: txt(p.score_rotulo),
    site_urgencia: txt(p.urgencia_label),
    site_prioridade_sdr: txt(p.sdr_priority),
    site_motivo_reprovacao: txt(p.motivo_reprovacao),
    site_faturamento_mensal: txt(p.faturamento_mensal_label),
    site_investimento_marketing: txt(p.investimento_marketing_label),
    site_origem_paciente: txt(p.origem_paciente_label),
    site_procedimento_principal: txt(p.procedimento_principal_label),
    site_registro_profissional: txt(p.registro_profissional_label),
    site_volume_blefaro_mes: txt(p.volume_blefaro_mes_label),
    site_estrutura_atendimento: txt(p.estrutura_atendimento_label),
    site_vende_protocolo_completo: txt(p.vende_protocolo_completo_label),
    site_site_atual: txt(p.site_atual),
    site_desafio_principal: txt(p.desafio_principal),
    site_gclid: txt(p.gclid),
    site_fbclid: txt(p.fbclid),
  };
  if (p.qualificado === true) c.site_qualificado = "sim";
  if (p.qualificado === false) c.site_qualificado = "não";
  return Object.fromEntries(Object.entries(c).filter(([, v]) => v !== null));
};

/** Nota da linha do tempo: tudo que o formulário coletou, em texto corrido, para ler sem abrir campo. */
export const notaDe = (p, nomeForm, { parcial, aprovado }) => {
  const l = [`Formulário do site: ${nomeForm}${parcial ? " (parcial: parou antes de enviar)" : ""}`];
  if (!parcial && p.qualificado !== undefined && p.qualificado !== null) {
    l.push(`Resultado: ${aprovado ? "qualificado" : "reprovado" + (p.motivo_reprovacao ? ` (${p.motivo_reprovacao})` : "")}`);
  }
  if (p.score !== undefined && p.score !== null) l.push(`Score: ${p.score}${p.score_rotulo ? ` · ${p.score_rotulo}` : ""}${p.sdr_priority ? ` · prioridade SDR ${p.sdr_priority}` : ""}`);
  const resp = Object.entries(p).filter(([k, v]) => k.endsWith("_label") && v).map(([k, v]) => `${rotulo(k)}: ${v}`);
  for (const [k, nome] of [["cidade", "Cidade"], ["site_atual", "Site atual"], ["desafio_principal", "Desafio principal"], ["whatsapp", "WhatsApp informado"]]) {
    if (p[k] && !resp.some((r) => r.startsWith(nome))) resp.push(`${nome}: ${p[k]}`);
  }
  if (resp.length) l.push("Respostas:", ...resp);
  return l.join("\n").slice(0, 3900);
};

const anota = (id, texto) =>
  orbita(`/leads/${id}/notas`, { metodo: "POST", corpo: { texto } }).catch((e) => console.error("[toka/orbita] nota falhou:", e.message));

/** Cria o card (ou devolve o aberto que o contato já tinha no funil). Se telefone/@ vierem inválidos, entra sem eles e o dado cru vai na nota. */
export async function criarCard(p, { nomeForm, origem, tagOrigem, etapa, extraTags = [] }) {
  const base = {
    nome: txt(p.nome) || "Sem nome",
    funil: FUNIL,
    etapa,
    origem,
    formulario: txt(p.origem),
    utm_source: txt(p.utm_source), utm_medium: txt(p.utm_medium), utm_campaign: txt(p.utm_campaign), utm_content: txt(p.utm_content), utm_term: txt(p.utm_term),
    campos: camposDe(p, nomeForm),
    tags: tagIds("site", tagOrigem, ...extraTags, ...(p.teste === true ? ["teste"] : [])),
  };
  const contato = { telefone: txt(p.telefone), instagram: txt(p.instagram), email: txt(p.email) };
  const perdidos = [];
  for (let i = 0; i < 4; i++) {
    try {
      const r = await orbita("/leads?upsert=1", { metodo: "POST", corpo: { ...base, ...contato } });
      return { id: r.id, criado: r.criado !== false, perdidos };
    } catch (e) {
      if (e.status !== 422 && e.status !== 409) throw e;
      const cod = e.codigo;
      if (cod === "telefone_invalido" && contato.telefone) { perdidos.push(`Telefone informado: ${contato.telefone}`); contato.telefone = null; }
      else if ((cod === "instagram_invalido" || cod === "contatos_duplicados") && contato.instagram) { perdidos.push(`Instagram informado: ${contato.instagram}`); contato.instagram = null; }
      else if (cod === "validacao" && contato.email) { perdidos.push(`E-mail informado: ${contato.email}`); contato.email = null; }
      else throw e;
    }
  }
  throw new Error("criarCard: contato recusado depois de 4 tentativas");
}

/** Atualiza o card do envio parcial com o envio completo. Só mexe no contato e na coluna se o card é do site e ainda está onde o formulário o deixou. */
export async function completarCard(id, p, { nomeForm, origem, tagOrigem, aprovado }) {
  const ficha = await orbita(`/leads/${id}`);
  const lead = ficha.lead;
  const doSite = String(lead.origem || "").startsWith("site ·");
  const atuais = (ficha.tags || []).map((t) => t.id);
  const sai = new Set(tagIds("incompleto", aprovado ? "reprovado" : "qualificado"));
  const tags = [...new Set([...atuais.filter((t) => !sai.has(t)), ...tagIds("site", tagOrigem, aprovado ? "qualificado" : "reprovado", ...(p.teste === true ? ["teste"] : []))])];
  const naEntrada = lead.etapa_kind === "entrada";
  const corpo = {
    // card de outro caminho (já existia): não sobrescreve campo que já tem valor
    campos: Object.fromEntries(Object.entries(camposDe(p, nomeForm)).filter(([k]) => doSite || lead.custom?.[k] === undefined || lead.custom?.[k] === null || lead.custom?.[k] === "")),
    tags,
    utm_source: lead.utm_source || txt(p.utm_source), utm_medium: lead.utm_medium || txt(p.utm_medium), utm_campaign: lead.utm_campaign || txt(p.utm_campaign),
    utm_content: lead.utm_content || txt(p.utm_content), utm_term: lead.utm_term || txt(p.utm_term),
    ...(doSite && naEntrada && !aprovado && p.motivo_reprovacao ? { motivo_perda: String(p.motivo_reprovacao).slice(0, 200) } : {}),
  };
  // Contato: SÓ preenche o que está vazio. Nunca troca nome nem sobrescreve telefone, @ ou e-mail que o contato já tinha
  // (o mesmo telefone pode ser de uma pessoa que já está no CRM por outro caminho).
  const contato = {};
  if (doSite) {
    for (const [k, campo] of [["telefone", "phone"], ["instagram", "instagram"], ["email", "email"]]) {
      if (!lead[campo] && txt(p[k])) contato[k] = txt(p[k]);
    }
  }
  const perdidos = [];
  for (let i = 0; i < 4; i++) {
    try {
      await orbita(`/leads/${id}`, { metodo: "PATCH", corpo: { ...corpo, ...contato } });
      break;
    } catch (e) {
      if (e.status !== 422 && e.status !== 409) throw e;
      if (e.codigo === "telefone_invalido" && contato.telefone) { perdidos.push(`Telefone informado: ${contato.telefone}`); delete contato.telefone; }
      else if (["instagram_invalido", "contato_duplicado"].includes(e.codigo) && contato.instagram) { perdidos.push(`Instagram informado: ${contato.instagram}`); delete contato.instagram; }
      else if (e.codigo === "contato_duplicado" && contato.telefone) { perdidos.push(`Telefone informado: ${contato.telefone}`); delete contato.telefone; }
      else if (e.codigo === "validacao" && contato.email) { perdidos.push(`E-mail informado: ${contato.email}`); delete contato.email; }
      else throw e;
    }
  }
  if (doSite && naEntrada && !aprovado) await orbita("/leads/mover", { metodo: "POST", corpo: { ids: [id], etapa: ETAPA_INVALIDO } });
  return { id, perdidos, doSite, naEntrada };
}

export { anota, orbita };
