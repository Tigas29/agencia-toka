import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./reset.css";
import { Router } from "./router";

const el = document.getElementById("root");
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <Router />
    </BrowserRouter>
  </React.StrictMode>
);

if (el.hasAttribute("data-pre")) {
  // `/` e `/nova` chegam com o HTML da home pré-renderizado (dist/inicio.html).
  // Hidrata em cima dele, sem apagar nada: os vídeos e o primeiro quadro seguem onde estão.
  // O chunk da home entra antes, para o lazy do router resolver sem cair no spinner.
  import("./pages/inicio-v6/index")
    .then(() => ReactDOM.hydrateRoot(el, app))
    .catch(() => ReactDOM.createRoot(el).render(app));
} else {
  ReactDOM.createRoot(el).render(app);
}
