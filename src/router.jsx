import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Loading from "./components/GLOBAL/loading/index";

const Wpp = lazy(() => import("./pages/wpp/index"));
const ClientForm = lazy(() => import("./pages/clientForm/index"));
const QuizForm = lazy(() => import("./pages/quizForm/index"));
const Aplicacao = lazy(() => import("./pages/aplicacao/index"));
const Gargalo = lazy(() => import("./pages/gargalo/index"));
const Obrigado = lazy(() => import("./pages/obrigado/index"));
const Lp = lazy(() => import("./pages/Lp/index"));
const Habitat = lazy(() => import("./pages/habitat/index"));
const Proposta = lazy(() => import("./pages/proposta/index"));
const Protocolo = lazy(() => import("./pages/protocolo/index"));
const ProtocoloDemo = lazy(() => import("./pages/protocolo/demo"));
const Privacidade = lazy(() => import("./pages/privacidade/index"));
const Termos = lazy(() => import("./pages/termos/index"));
const ExclusaoDeDados = lazy(() => import("./pages/exclusao-de-dados/index"));

/* Home v2: a mesma casa na fundação de marca nova, no ar em paralelo com
   a de `/` para as duas poderem ser lidas lado a lado antes da troca. */
const HomeV2 = lazy(() => import("./pages/home-v2/index"));

/* Home v6 ("O Caminho Desenhado"): a mesma página que está no ar em `/` e `/nova`
   como HTML estático, agora dentro do SPA. A home antiga (`pages/home`) fica no
   código, desligada da rota. */
const HomeV6 = lazy(() => import("./pages/inicio-v6/index"));

export function Router() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/wpp" element={<Wpp />} />
        <Route path="/clienteForm" element={<ClientForm />} />
        <Route path="/quizForm-fisio" element={<QuizForm />} />
        <Route path="/aplicacao" element={<Aplicacao />} />
        <Route path="/gargalo" element={<Gargalo />} />
        <Route path="/obrigado" element={<Obrigado />} />
        <Route path="/LandingPage" element={<Lp />} />
        <Route path="/habitat" element={<Habitat />} />
        <Route path="/proposta/:cliente" element={<Proposta />} />
        <Route path="/protocolo/:nicho/demo" element={<ProtocoloDemo />} />
        <Route path="/protocolo/:nicho" element={<Protocolo />} />
        <Route path="/privacidade" element={<Privacidade />} />
        <Route path="/termos" element={<Termos />} />
        <Route path="/exclusao-de-dados" element={<ExclusaoDeDados />} />
        <Route path="/v2" element={<HomeV2 />} />
        <Route path="/nova" element={<HomeV6 />} />
        <Route path="/" element={<HomeV6 />} />
      </Routes>
    </Suspense>
  );
}
