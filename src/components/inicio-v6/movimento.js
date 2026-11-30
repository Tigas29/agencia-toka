import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";

/**
 * Movimento da home v6: porte fiel do script de produção.
 *
 * Abertura que se abre, cena presa dos três trechos, fio do caminho, contadores
 * e fotos em sangria, com rolagem suave (Lenis). Com `prefers-reduced-motion` a
 * página fica parada (só as âncoras e os vídeos).
 *
 * `montaMovimento(raiz)` devolve a limpeza completa: ScrollTrigger, pins,
 * matchMedia, Lenis, ticker, listeners e os textos que o GSAP reescreve.
 * É seguro montar, desmontar e montar de novo (StrictMode, ida e volta de rota).
 */
export function montaMovimento(raiz) {
  const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const q = (sel) => raiz.querySelector(sel);
  const qa = (sel) => Array.from(raiz.querySelectorAll(sel));
  const topo = q("#topo");
  const main = q("main");
  const progresso = qa("#topo .progresso li");
  const limpezas = [];
  let lenis = null;
  let vivo = true;

  const marcaProgresso = (i) =>
    progresso.forEach((li, k) => {
      li.classList.toggle("feito", k < i);
      li.classList.toggle("agora", k === i);
    });
  const noCaminho = (sim) => topo.classList.toggle("no-caminho", !!sim);
  // Vídeos: com "menos movimento" ficam parados no pôster; sem ele, tocam sozinhos.
  // A única chamada de play() da página está aqui, e só roda sem a preferência.
  const mqReduz = window.matchMedia("(prefers-reduced-motion: reduce)");
  const preloadOriginal = new Map(qa("video").map((v) => [v, v.closest(".abre") ? "auto" : "metadata"]));
  const ajustaVideos = () => {
    qa("video").forEach((v) => {
      if (mqReduz.matches) {
        v.removeAttribute("autoplay");
        v.autoplay = false;
        v.pause();
        // preload "none" + load() devolve o elemento ao estado de pôster, sem frame decodificado
        if (v.preload !== "none") { v.preload = "none"; v.load(); }
      } else {
        v.setAttribute("autoplay", "");
        v.preload = preloadOriginal.get(v) || "metadata";
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
      }
    });
  };
  const aoMudarPreferencia = () => ajustaVideos();
  mqReduz.addEventListener("change", aoMudarPreferencia);
  limpezas.push(() => mqReduz.removeEventListener("change", aoMudarPreferencia));

  // O fio do caminho termina no símbolo da Toka: mede de onde ele para (vale também sem movimento).
  const fim = q(".convite .fim");
  const medeFio = () => {
    if (!fim || !main) return;
    const r = fim.getBoundingClientRect();
    const dist = main.getBoundingClientRect().bottom - (r.top + r.height / 2);
    main.style.setProperty("--fio-fim", Math.max(0, Math.round(dist)) + "px");
  };
  medeFio();
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(medeFio);
    ro.observe(main);
    limpezas.push(() => ro.disconnect());
  }
  limpezas.push(() => main && main.style.removeProperty("--fio-fim"));

  // Âncoras: a rolagem suave sabe onde cada seção caiu depois das cenas presas.
  const aoClicar = (e) => {
    const a = e.target.closest("[data-ir]");
    if (!a) return;
    e.preventDefault();
    const id = a.getAttribute("data-ir");
    const y = id === "topo" ? 0 : raiz.querySelector("#" + id).getBoundingClientRect().top + window.scrollY - 64;
    if (lenis) lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: reduz ? "auto" : "smooth" });
  };
  raiz.addEventListener("click", aoClicar);
  limpezas.push(() => raiz.removeEventListener("click", aoClicar));

  const limpa = () => {
    vivo = false;
    while (limpezas.length) limpezas.pop()();
  };

  ajustaVideos();
  if (reduz) return limpa;

  gsap.registerPlugin(ScrollTrigger, CustomEase);
  CustomEase.create("iv6Out", "0.23,1,0.32,1");
  raiz.classList.add("mov");
  limpezas.push(() => raiz.classList.remove("mov"));
  lenis = new Lenis({ lerp: 0.13, wheelMultiplier: 1.1 });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  limpezas.push(() => {
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33); // volta ao padrão do GSAP
    lenis.destroy();
    lenis = null;
  });

  function desenha(svg, tl, pos, dur) {
    svg.querySelectorAll("path,line,circle,rect,polyline").forEach((s) => {
      const L = s.getTotalLength ? s.getTotalLength() : 100;
      gsap.set(s, { strokeDasharray: L, strokeDashoffset: L });
      tl.to(s, { strokeDashoffset: 0, duration: dur, ease: "power1.inOut" }, pos);
    });
  }

  let mm = null;
  const ctx = gsap.context(() => {
    // O fio: desenha ao abrir e o trecho aceso acompanha a leitura; cada seção acende o seu nó.
    const fio = q(".fio");
    const fioOn = q(".fio-on");
    gsap.fromTo(fio, { scaleY: 0 }, { scaleY: 1, duration: 2.2, ease: "iv6Out" });
    let mainTopo = 0, fioAlt = 1;
    const calcFio = () => {
      mainTopo = main.getBoundingClientRect().top + window.scrollY;
      fioAlt = fio.offsetHeight || 1;
    };
    calcFio();
    const setFio = gsap.quickSetter(fioOn, "scaleY");
    const atualizaFio = () => {
      const y = window.scrollY + window.innerHeight * 0.62 - mainTopo;
      setFio(Math.min(1, Math.max(0, y / fioAlt)));
    };
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: atualizaFio, onRefresh: () => { calcFio(); medeFio(); atualizaFio(); } });
    atualizaFio();
    qa(".no").forEach((no) => {
      ScrollTrigger.create({ trigger: no, start: "top 66%", onEnter: () => no.classList.add("aceso"), onLeaveBack: () => no.classList.remove("aceso") });
    });

    // Números que recontam ao aparecer (o valor final já está no HTML).
    qa("[data-conta]").forEach((el) => {
      const fim = +el.getAttribute("data-conta");
      const original = el.textContent;
      const o = { v: 0 };
      limpezas.push(() => { el.textContent = original; });
      gsap.to(o, {
        v: fim, duration: 1.4, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onUpdate: () => { el.textContent = Math.round(o.v) + "%"; },
      });
    });

    mm = gsap.matchMedia();
    mm.add({ desk: "(min-width: 900px)", cel: "(max-width: 899px)" }, (c) => {
      if (c.conditions.desk) {
        // Abertura: a janela do vídeo se abre até a tela inteira, em pouca rolagem.
        const abre = q(".abre");
        gsap.timeline({ scrollTrigger: { trigger: abre, start: "top 64px", end: "+=55%", scrub: 0.5, pin: true } })
          .to(abre.querySelector(".media"), { clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0)
          .fromTo(abre.querySelector("video"), { scale: 1.12 }, { scale: 1, ease: "none" }, 0)
          .to(abre.querySelector(".texto"), { y: -90, autoAlpha: 0, ease: "power1.in", duration: 0.3 }, 0);

        // A cena dos três trechos.
        raiz.classList.add("cena-on");
        const palco = q(".a-palco");
        const ts = gsap.utils.toArray(palco.querySelectorAll(".a-t"));
        const pontos = palco.querySelectorAll(".a-ponto");
        const ativo = palco.querySelector(".a-fio-ativo");
        const tx = ts.map((t) => t.querySelector(".a-tx"));
        const md = ts.map((t) => t.querySelector(".foto"));
        const midia = ts.map((t) => t.querySelector(".foto img, .foto video"));
        const avisos = ts.map((t) => t.querySelector(".aviso"));
        const uis = ts.map((t) => gsap.utils.toArray(t.querySelectorAll(".ui")));
        const ROT = [[-16, 7], [12, 6], [-8, 9], [10, 5]]; // rotateY, rotateX por posição
        const PROF = [-34, -60, -22, -46]; // quanto cada tela sobe durante o trecho (profundidade)
        uis.forEach((lista) => lista.forEach((u, k) => gsap.set(u, { transformPerspective: 1100, rotateY: ROT[k][0], rotateX: ROT[k][1] })));
        gsap.set(tx.slice(1), { autoAlpha: 0, y: 44 });
        gsap.set(md.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set(avisos.slice(1), { autoAlpha: 0 });
        uis.forEach((lista, i) => lista.forEach((u, k) => { if (i > 0 || k > 0) gsap.set(u, { autoAlpha: 0, y: 90, rotateX: -22 }); }));

        const digita = uis[0][0].querySelector(".ui-digita");
        const frase = digita.textContent;
        const d = { n: 0 };
        const bolhas = uis[2][0].querySelectorAll(".bolha, .ui-selo, .ui-ia");
        const SEG = 1.1;
        const TOTAL = SEG * 3;
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: palco, start: "top 64px", end: "+=220%", scrub: 0.6, pin: true,
            onToggle: (s) => noCaminho(s.isActive),
            onUpdate: (s) => {
              const t = s.progress * TOTAL;
              const i = t < SEG ? 0 : t < SEG * 2 ? 1 : 2;
              marcaProgresso(i);
              pontos.forEach((p, k) => p.classList.toggle("aceso", k <= i));
            },
          },
        });

        const entraTelas = (i, base) => {
          uis[i].forEach((u, k) => {
            if (i === 0 && k === 0) return;
            const em = base + (i === 0 ? 0.12 : 0.22) + k * 0.12;
            tl.to(u, { autoAlpha: 1, y: 0, rotateX: ROT[k][1], duration: 0.38 }, em)
              .to(u, { y: PROF[k], rotateY: ROT[k][0] * 0.55, duration: SEG - (em - base), ease: "none" }, em + 0.38);
          });
        };
        const passa = (de, para, base) => {
          tl.to(tx[de], { autoAlpha: 0, y: -44, duration: 0.28 }, base)
            .to(uis[de], { autoAlpha: 0, y: "-=110", rotateX: 24, duration: 0.3, stagger: 0.03, ease: "power2.in" }, base)
            .to(avisos[de], { autoAlpha: 0, duration: 0.2 }, base)
            .to(md[para], { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power3.inOut" }, base)
            .fromTo(midia[para], { scale: 1.16 }, { scale: 1.03, duration: SEG, ease: "none" }, base)
            .to(ativo, { scaleY: para / 2, duration: 0.5, ease: "none" }, base)
            .to(tx[para], { autoAlpha: 1, y: 0, duration: 0.35 }, base + 0.18)
            .from(tx[para].querySelectorAll(".lista li"), { autoAlpha: 0, x: -14, stagger: 0.025, duration: 0.2 }, base + 0.24)
            .to(avisos[para], { autoAlpha: 1, duration: 0.2 }, base + 0.3);
          desenha(tx[para].querySelector(".icone"), tl, base + 0.18, 0.3);
          entraTelas(para, base);
        };
        // trecho 1: a busca se digita e as outras telas chegam
        tl.fromTo(d, { n: 0 }, { n: frase.length, duration: 0.4, ease: "none", onUpdate: () => { digita.textContent = frase.slice(0, Math.round(d.n)); } }, 0)
          .to(uis[0][0], { y: PROF[0], rotateY: ROT[0][0] * 0.55, duration: SEG, ease: "none" }, 0)
          .to(midia[0], { scale: 1.07, duration: SEG, ease: "none" }, 0);
        desenha(tx[0].querySelector(".icone"), tl, 0, 0.3);
        entraTelas(0, 0);
        passa(0, 1, SEG);
        passa(1, 2, SEG * 2);
        tl.from(bolhas, { autoAlpha: 0, y: 10, stagger: 0.09, duration: 0.18 }, SEG * 2 + 0.3);
        tl.to({}, { duration: 0.15 }, TOTAL);

        // Fecho: o texto já está à vista; só a linha se estica ao chegar.
        gsap.fromTo(q(".mapa-linha"), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power2.out", scrollTrigger: { trigger: q(".fecho"), start: "top 80%", once: true } });

        // Fotos em sangria: a moldura abre e a imagem assenta.
        qa(".sangria").forEach((f) => {
          gsap.timeline({ scrollTrigger: { trigger: f, start: "top bottom", end: "top 25%", scrub: 0.5 } })
            .fromTo(f, { clipPath: "inset(0% 7% 0% 7%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0)
            .fromTo(f.querySelector("img, video"), { scale: 1.12 }, { scale: 1, ease: "none" }, 0);
        });
        gsap.fromTo(q(".acesso .quadro img"), { scale: 1.15, yPercent: -4 }, { scale: 1, yPercent: 4, ease: "none", scrollTrigger: { trigger: q(".acesso"), start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(q(".passos-linha"), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "power2.inOut", scrollTrigger: { trigger: q(".passos"), start: "top 80%", once: true } });
        return () => {
          raiz.classList.remove("cena-on");
          digita.textContent = frase;
          noCaminho(false);
          marcaProgresso(-1);
        };
      }
      // Celular: sem cena presa. A foto abre por máscara e a tela de exemplo sobe um pouco.
      qa(".a-t").forEach((t) => {
        gsap.timeline({ scrollTrigger: { trigger: t, start: "top 85%", end: "top 35%", scrub: 0.5 } })
          .fromTo(t.querySelector(".foto"), { clipPath: "inset(0% 0% 16% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" })
          .fromTo(t.querySelector(".telas"), { y: 36 }, { y: 0, ease: "none" }, 0);
        gsap.from(t.querySelectorAll(".lista li"), { x: -12, stagger: 0.03, duration: 0.4, ease: "power2.out", scrollTrigger: { trigger: t.querySelector(".lista"), start: "top 90%", once: true } });
      });
    });
  }, raiz);

  // Fonte e imagens mudam as alturas depois do primeiro quadro: remede os pins.
  const remede = () => { if (vivo) ScrollTrigger.refresh(); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(remede);
  if (document.readyState !== "complete") {
    window.addEventListener("load", remede, { once: true });
    limpezas.push(() => window.removeEventListener("load", remede));
  }
  ScrollTrigger.refresh();

  limpezas.push(() => {
    if (mm) mm.revert();
    ctx.revert();
  });
  // a ordem importa: primeiro desfaz o GSAP, depois derruba o Lenis
  limpezas.reverse();
  return limpa;
}
