import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./reset.css";
import { Router } from "./router";
import AvisoCookies from "./components/cookies/AvisoCookies";
import { iniciarConsentimento } from "./components/cookies/consentimento";

// Quem já aceitou carrega o GTM direto; quem não escolheu (ou recusou) não carrega nada.
iniciarConsentimento();

const el = document.getElementById("root");
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <Router />
      <AvisoCookies />
    </BrowserRouter>
  </React.StrictMode>
);

// Páginas legais pré-renderizadas (dist/<rota>/index.html): o chunk da página entra antes de hidratar.
const LEGAIS = {
  "/privacidade": () => import("./pages/privacidade/index"),
  "/termos": () => import("./pages/termos/index"),
  "/exclusao-de-dados": () => import("./pages/exclusao-de-dados/index"),
};

if (el.getAttribute("data-pre") === "legal") {
  const carrega = LEGAIS[location.pathname.replace(/\/+$/, "")];
  (carrega ? carrega() : Promise.reject())
    .then(() => ReactDOM.hydrateRoot(el, app))
    .catch(() => ReactDOM.createRoot(el).render(app));
} else if (el.hasAttribute("data-pre")) {
  // `/` e `/nova` chegam com o HTML da home pré-renderizado (dist/inicio.html).
  // Hidrata em cima dele, sem apagar nada: os vídeos e o primeiro quadro seguem onde estão.
  // O chunk da home entra antes, para o lazy do router resolver sem cair no spinner.
  import("./pages/inicio-v6/index")
    .then(() => ReactDOM.hydrateRoot(el, app))
    .catch(() => ReactDOM.createRoot(el).render(app));
} else {
  ReactDOM.createRoot(el).render(app);
}
