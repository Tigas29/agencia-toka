/* Pré-render da home v6: gera dist/inicio.html (index.html + o HTML da home dentro do #root).
   Roda depois do `vite build`. O index.html continua VAZIO de propósito: é o fallback de todas as
   rotas do SPA (/gargalo, /privacidade...). Quem serve `/` e `/nova` com o inicio.html é o Caddy. */
import { build } from "vite";
import react from "@vitejs/plugin-react-swc";
import { readFileSync, writeFileSync, rmSync, mkdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";

const DIST = "dist";
const URL_BASE = "https://tokacompany.com.br";
const LEGAIS = {
  privacidade: { pagina: "src/pages/privacidade/index.jsx", titulo: "Política de Privacidade | Toka", descricao: "O que a Toka recebe do site, do WhatsApp e das redes sociais, para que usa, com quem divide, por quanto tempo guarda e como pedir que seja apagado." },
  termos: { pagina: "src/pages/termos/index.jsx", titulo: "Termos de Uso | Toka", descricao: "Regras de uso do site da Toka, do atendimento por WhatsApp, do hub de redes sociais e da ferramenta da API do Google Ads." },
  "exclusao-de-dados": { pagina: "src/pages/exclusao-de-dados/index.jsx", titulo: "Exclusão de dados | Toka", descricao: "Como pedir que a Toka apague os seus dados, os prazos, e como tirar o acesso da Toka à sua conta no Facebook, Instagram, Threads, Google, YouTube, LinkedIn ou TikTok." },
};
const SSR = "dist-ssr";
// Bundle de servidor só para este passo (tudo embutido: o react-router sai em CJS no Node puro).
await build({
  configFile: false,
  plugins: [react()],
  logLevel: "error",
  ssr: { noExternal: true },
  build: { ssr: "src/prerender.jsx", outDir: SSR, emptyOutDir: true, copyPublicDir: false, rollupOptions: { output: { format: "es", entryFileNames: "prerender.mjs" } } },
});
let corpo;
try {
  const { render } = await import(pathToFileURL(path.resolve(SSR, "prerender.mjs")).href);
  corpo = await render("/");
  // Páginas legais: HTML estático para o robô da Meta, do TikTok e do LinkedIn ler sem JavaScript.
  for (const k of Object.keys(LEGAIS)) LEGAIS[k].corpo = await render(`/${k}`);
} finally {
  rmSync(SSR, { recursive: true, force: true });
}
// O React 19 solta um <link rel="preload" as="image"> por <img> no começo do HTML; são 12 imagens da página
// toda disputando banda com o vídeo da abertura, e o HTML estático de produção não faz isso. Fora.
corpo = corpo.replace(/<link rel="preload" as="image"[^>]*\/>/g, "");
if (!corpo.includes("<h1>A Toka é a assessoria do caminho do paciente até você.</h1>") || corpo.includes("spinner")) {
  throw new Error("pré-render: o HTML da home não saiu (h1 ausente ou spinner no lugar)");
}

const manifest = JSON.parse(readFileSync(`${DIST}/.vite/manifest.json`, "utf8"));
const entrada = manifest["src/pages/inicio-v6/index.jsx"];
if (!entrada) throw new Error("pré-render: chunk da home não está no manifest");
const arquivos = new Set();
const css = new Set();
const visita = (e) => {
  if (!e || arquivos.has(e.file)) return;
  arquivos.add(e.file);
  (e.css || []).forEach((c) => css.add(c));
  (e.imports || []).forEach((k) => visita(manifest[k]));
};
visita(entrada);

const modelo = readFileSync(`${DIST}/index.html`, "utf8");
if (!modelo.includes('<div id="root"></div>')) throw new Error('pré-render: <div id="root"></div> não achado no index.html');

const cabeca =
  `    <link rel="preload" as="video" href="/inicio/m/abertura.mp4" type="video/mp4" />\n` + // o HTML estático de produção já fazia
  [...css].filter((c) => !modelo.includes(c)).map((c) => `    <link rel="stylesheet" crossorigin href="/${c}" />`).join("\n") +
  "\n" +
  [...arquivos].map((f) => `    <link rel="modulepreload" crossorigin href="/${f}" />`).join("\n") +
  "\n";
// "Menos movimento": o HTML já traz autoplay; antes do React hidratar, o vídeo não pode começar a tocar.
const reduz =
  `<script>if(matchMedia("(prefers-reduced-motion: reduce)").matches){document.querySelectorAll("#root video").forEach(function(v){v.removeAttribute("autoplay");v.preload="none";v.pause();v.load()})}</script>`;

const html = modelo
  .replace("</head>", cabeca + "  </head>")
  .replace('<div id="root"></div>', `<div id="root" data-pre>${corpo}</div>\n    ${reduz}`);
writeFileSync(`${DIST}/inicio.html`, html);

// Cada página legal vira dist/<rota>/index.html: o <head> próprio (título, descrição, canonical, og) e o corpo já dentro do #root.
// O Caddy serve `/privacidade` com `try_files {path} {path}/index.html /index.html` (ver ops do deploy).
for (const [rota, L] of Object.entries(LEGAIS)) {
  const corpoL = L.corpo.replace(/<link rel="preload" as="image"[^>]*\/>/g, "");
  if (!corpoL.includes('class="iv6 lg"') || corpoL.includes("spinner")) throw new Error(`pré-render: ${rota} não saiu (página legal ausente ou spinner no lugar)`);
  const ent = manifest[L.pagina];
  if (!ent) throw new Error(`pré-render: chunk de ${rota} não está no manifest`);
  const arqs = new Set(), csss = new Set();
  const v = (e) => { if (!e || arqs.has(e.file)) return; arqs.add(e.file); (e.css || []).forEach((c) => csss.add(c)); (e.imports || []).forEach((k) => v(manifest[k])); };
  v(ent);
  const url = `${URL_BASE}/${rota}`;
  const esc = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const cab =
    [...csss].filter((c) => !modelo.includes(c)).map((c) => `    <link rel="stylesheet" crossorigin href="/${c}" />`).join("\n") + "\n" +
    [...arqs].map((f) => `    <link rel="modulepreload" crossorigin href="/${f}" />`).join("\n") + "\n";
  let h = modelo
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(L.titulo)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(L.descricao)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(L.titulo)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(L.descricao)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(L.titulo)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(L.descricao)}$2`)
    .replace("</head>", cab + "  </head>")
    .replace('<div id="root"></div>', `<div id="root" data-pre="legal">${corpoL}</div>`);
  mkdirSync(`${DIST}/${rota}`, { recursive: true });
  writeFileSync(`${DIST}/${rota}/index.html`, h);
  const marcadores = (corpoL.match(/class="ph"/g) || []).length;
  console.log(`pré-render: dist/${rota}/index.html ${h.length} bytes; css ${[...csss].join(",")}; ${marcadores} marcador(es) [..] a preencher`);
}
rmSync(`${DIST}/.vite`, { recursive: true, force: true });
console.log(`pré-render: dist/inicio.html ${html.length} bytes (home ${corpo.length}); css ${[...css].join(",")}; chunks ${arquivos.size}`);
