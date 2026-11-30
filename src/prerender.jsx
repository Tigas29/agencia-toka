import React from "react";
import { StaticRouter } from "react-router";
import { prerenderToNodeStream } from "react-dom/static";
import { Router } from "./router";

/* Usado só por scripts/prerender.mjs (build). Mesma árvore do main.jsx, com o roteador de servidor.
   `prerender` espera o lazy() da home resolver, então o HTML sai com a home e não com o spinner. */
export async function render(url) {
  const { prelude } = await prerenderToNodeStream(
    <React.StrictMode>
      <StaticRouter location={url}>
        <Router />
      </StaticRouter>
    </React.StrictMode>
  );
  const partes = [];
  for await (const p of prelude) partes.push(Buffer.from(p));
  return Buffer.concat(partes).toString("utf8");
}
