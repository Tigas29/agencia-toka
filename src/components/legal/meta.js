/* Título, descrição e URL de cada página legal. Lido pelo componente (document.title) e pelo pré-render (<head> do HTML estático). */
export const PAGINAS_LEGAIS = {
  privacidade: {
    rota: "/privacidade",
    titulo: "Política de Privacidade | Toka",
    descricao:
      "O que a Toka recebe do site, do WhatsApp e das redes sociais, para que usa, com quem divide, por quanto tempo guarda e como pedir que seja apagado.",
  },
  termos: {
    rota: "/termos",
    titulo: "Termos de Uso | Toka",
    descricao:
      "Regras de uso do site da Toka, do atendimento por WhatsApp, do hub de redes sociais e da ferramenta da API do Google Ads.",
  },
  "exclusao-de-dados": {
    rota: "/exclusao-de-dados",
    titulo: "Exclusão de dados | Toka",
    descricao:
      "Como pedir que a Toka apague os seus dados, os prazos, e como tirar o acesso da Toka à sua conta no Facebook, Instagram, Threads, Google, YouTube, LinkedIn ou TikTok.",
  },
};
export const URL_BASE = "https://tokacompany.com.br";
