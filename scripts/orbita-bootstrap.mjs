// Cria no Órbita (04/dez/2026) o que o formulário do site precisa: tags e campos personalizados. Idempotente.
// Uso: ORBITA_ADMIN_KEY=orb_... node scripts/orbita-bootstrap.mjs   (imprime o JSON de ids; não grava a chave)
const B = "https://crm.tokacompany.com.br/api/v1";
const H = { Authorization: `Bearer ${process.env.ORBITA_ADMIN_KEY}`, "Content-Type": "application/json" };
const api = async (m, p, b) => { const r = await fetch(B + p, { method: m, headers: H, body: b ? JSON.stringify(b) : undefined }); const j = await r.json().catch(() => null); if (!r.ok) throw new Error(`${m} ${p} ${r.status} ${JSON.stringify(j)}`); return j; };

const TAGS = [["site", "#4F8EF7"], ["aplicacao-blefaro", null], ["aplicacao-gargalo", "#4F8EF7"], ["lp-habitat", "#4F8EF7"], ["incompleto", "#9AA0AE"], ["qualificado", null], ["reprovado", null], ["teste", "#9AA0AE"]];
const CAMPOS = [
  ["site_formulario", "Formulário do site"], ["site_lead_id", "ID do lead (site)"], ["site_qualificado", "Qualificado (site)"],
  ["site_score", "Score (site)"], ["site_temperatura", "Temperatura (site)"], ["site_urgencia", "Urgência (site)"], ["site_prioridade_sdr", "Prioridade SDR (site)"],
  ["site_motivo_reprovacao", "Motivo da reprovação (site)"], ["site_faturamento_mensal", "Faturamento mensal (site)"], ["site_investimento_marketing", "Investimento em marketing (site)"],
  ["site_origem_paciente", "Origem do paciente (site)"], ["site_procedimento_principal", "Procedimento principal (site)"], ["site_registro_profissional", "Registro profissional (site)"],
  ["site_volume_blefaro_mes", "Volume de blefaro por mês (site)"], ["site_estrutura_atendimento", "Estrutura de atendimento (site)"], ["site_vende_protocolo_completo", "Vende protocolo completo (site)"],
  ["site_site_atual", "Site atual (site)"], ["site_desafio_principal", "Desafio principal (site)"], ["site_cidade", "Cidade (site)"], ["site_gclid", "gclid (site)"], ["site_fbclid", "fbclid (site)"],
];
const out = { tags: {}, campos: [], funil: null, etapas: {} };
const tags = (await api("GET", "/tags")).dados; for (const [n, cor] of TAGS) { let t = tags.find((x) => (x.name || x.nome) === n); if (!t) t = await api("POST", "/tags", { nome: n, ...(cor ? { cor } : {}) }); out.tags[n] = t.id; }
const campos = (await api("GET", "/campos")).dados; for (const [chave, rotulo] of CAMPOS) { if (!campos.some((c) => c.key === chave)) await api("POST", "/campos", { chave, rotulo, tipo: "texto" }); out.campos.push(chave); }
const f = (await api("GET", "/funis")).dados.find((x) => x.name === "Funil de vendas"); out.funil = f.id; for (const e of f.etapas) out.etapas[e.label] = e.id;
console.log(JSON.stringify(out, null, 1));
