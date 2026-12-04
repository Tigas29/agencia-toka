import { abrirPreferencias } from "../cookies/consentimento";

/* Rodapé da Toka: o da home v6 e o das páginas legais. `irTopo`: na home a marca rola para o topo; nas outras volta para `/`. */
export default function Rodape({ irTopo = false }) {
  return (
    <footer className="rodape"><div className="in"><div className="col">
      <div>
        <div><a className="marca" {...(irTopo ? { href: "#", "data-ir": "topo" } : { href: "/" })} aria-label="Toka, início"><img src="/inicio/img/logo-tinta.png" alt="Toka" width="74" height="24" /></a><p className="assina">Toka · Assessoria do caminho do paciente</p></div>
        <ul>
          <li><span>WhatsApp</span><a href="https://api.whatsapp.com/send/?phone=5511996865057&text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Toka%20e%20quero%20diagnosticar%20a%20minha%20opera%C3%A7%C3%A3o." target="_blank" rel="noopener">+55 11 99686-5057</a></li>
          <li><span>E-mail</span><span className="valor">mkt@tokacompany.com.br</span></li>
          <li><span>Instagram</span><a href="https://www.instagram.com/toka.med/" target="_blank" rel="noopener">@toka.med</a></li>
          <li><span>Privacidade</span><a href="/privacidade">Política de privacidade</a></li>
          <li><span>Termos</span><a href="/termos">Termos de uso</a></li>
          <li><span>Exclusão de dados</span><a href="/exclusao-de-dados">Como apagar os seus dados</a></li>
          <li><span>Preferências</span><button type="button" className="ck-link" onClick={abrirPreferencias}>Cookies</button></li>
        </ul>
      </div>
      <p className="legal">© 2026 Toka Company</p>
    </div></div></footer>
  );
}
