/* Texto das páginas legais: lê os 3 .md em src/components/legal/fonte/ (texto do Téo, 03/dez/2026, sem edição)
   e grava src/components/legal/textos.json, que o componente lê. Rodar depois de mexer num .md:
     node scripts/politicas.mjs
   Subconjunto de markdown aceito: ## título · linha de vigência · parágrafos · ### seção · listas "- " ·
   **negrito** · [texto](url) · tabela com | · <a id="english"></a> separando PT e EN · --- (ignorado).
   Os colchetes em maiúsculas ([RAZÃO SOCIAL], [CNPJ], [ENDEREÇO]) viram {ph}: a página os destaca. */
import { readFileSync, writeFileSync } from "node:fs";

const DIR = "src/components/legal";
const ARQ = { privacidade: "01-privacidade.md", termos: "02-termos.md", "exclusao-de-dados": "03-exclusao-de-dados.md" };

function inline(s) {
  const out = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\[([A-ZÇÃÕÉÊÍÓÚ ]{3,})\]/g;
  let i = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > i) out.push(s.slice(i, m.index));
    if (m[1] !== undefined) out.push({ a: m[1], href: m[2] });
    else if (m[3] !== undefined) out.push({ b: m[3] });
    else out.push({ ph: m[4] });
    i = re.lastIndex;
  }
  if (i < s.length) out.push(s.slice(i));
  return out;
}
const slug = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/^\d+\.\s*/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function blocos(linhas) {
  const out = [];
  let i = 0;
  while (i < linhas.length) {
    const l = linhas[i];
    if (!l.trim() || l.trim() === "---") { i++; continue; }
    if (l.startsWith("|")) {
      const rows = [];
      while (i < linhas.length && linhas[i].startsWith("|")) { rows.push(linhas[i]); i++; }
      const cel = (r) => r.replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim()));
      out.push({ t: "tabela", cab: cel(rows[0]), linhas: rows.slice(2).map(cel) });
      continue;
    }
    if (l.startsWith("- ")) {
      const itens = [];
      while (i < linhas.length && linhas[i].startsWith("- ")) { itens.push(inline(linhas[i].slice(2).trim())); i++; }
      out.push({ t: "lista", itens });
      continue;
    }
    const par = [];
    while (i < linhas.length && linhas[i].trim() && !linhas[i].startsWith("- ") && !linhas[i].startsWith("|") && linhas[i].trim() !== "---") { par.push(linhas[i].trim()); i++; }
    if (par.length === 1 && /^\*\*[^*]+\*\*$/.test(par[0])) { out.push({ t: "sub", texto: par[0].slice(2, -2) }); continue; }
    const itens = [];
    par.forEach((p, k) => { if (k) itens.push({ br: true }); itens.push(...inline(p)); });
    out.push({ t: "p", itens });
  }
  return out;
}

function lingua(linhas) {
  const iTitulo = linhas.findIndex((l) => l.startsWith("## "));
  const titulo = linhas[iTitulo].slice(3).replace(/\s*\(English version\)/, "");
  const resto = linhas.slice(iTitulo + 1);
  const primeira = resto.findIndex((l) => l.trim());
  const vigencia = resto[primeira].trim();
  const corpo = resto.slice(primeira + 1);
  const iSec = corpo.findIndex((l) => l.startsWith("### "));
  const intro = blocos(corpo.slice(0, iSec));
  const secoes = [];
  let atual = null;
  for (const l of corpo.slice(iSec)) {
    if (l.startsWith("### ")) { atual = { titulo: l.slice(4).trim(), id: slug(l.slice(4)), linhas: [] }; secoes.push(atual); }
    else atual.linhas.push(l);
  }
  return { titulo, vigencia, intro, secoes: secoes.map((s) => ({ titulo: s.titulo, id: s.id, blocos: blocos(s.linhas) })) };
}

const saida = {};
for (const [rota, arq] of Object.entries(ARQ)) {
  const txt = readFileSync(`${DIR}/fonte/${arq}`, "utf8").split("\n");
  const iEn = txt.findIndex((l) => l.includes('<a id="english"></a>'));
  const iPt = txt.findIndex((l) => l.startsWith("## "));
  saida[rota] = { pt: lingua(txt.slice(iPt, iEn)), en: lingua(txt.slice(iEn + 1)) };
}
writeFileSync(`${DIR}/textos.json`, JSON.stringify(saida, null, 1) + "\n");
const ph = (JSON.stringify(saida).match(/"ph":/g) || []).length;
console.log(`politicas: 3 páginas, ${Object.values(saida).reduce((n, p) => n + p.pt.secoes.length + p.en.secoes.length, 0)} seções, ${ph} marcadores [..] a preencher`);
