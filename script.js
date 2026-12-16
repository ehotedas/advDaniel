/* script.js — monta o site a partir de conteudo.js e liga os efeitos. */
(function () {
  "use strict";
  const C = CONTEUDO;
  const NS = "http://www.w3.org/2000/svg";
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ok = (v) => typeof v === "string" && v.trim() && !/\[PREENCHER/i.test(v);
  const $ = (s) => document.querySelector(s);
  const obter = (c) => c.split(".").reduce((o, k) => (o == null ? o : o[k]), C);

  // Cria elemento: el("p", {classe:"x", texto:"..."}, [filhos])
  function el(tag, p = {}, filhos = []) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(p)) {
      if (k === "texto") n.textContent = v;
      else if (k === "classe") n.className = v;
      else n.setAttribute(k, v);
    }
    [].concat(filhos).forEach((f) => n.append(f));
    return n;
  }
  function icone(id, classe) {
    const s = document.createElementNS(NS, "svg"), u = document.createElementNS(NS, "use");
    s.setAttribute("class", classe); s.setAttribute("aria-hidden", "true");
    u.setAttribute("href", "#" + id); s.append(u); return s;
  }
  const marcar = (n, v) => { if (!ok(v)) n.classList.add("pendente"); return n; };

  // Link do WhatsApp (sem número, leva à seção de contato)
  const numero = (C.contato.whatsappNumero || "").replace(/\D/g, "");
  const zap = (msg) => numero ? "https://wa.me/" + numero + "?text=" + encodeURIComponent(msg || C.contato.mensagemWhatsapp) : "#contato";

  // Textos simples e links
  document.querySelectorAll("[data-texto]").forEach((n) => {
    const v = obter(n.dataset.texto); if (typeof v === "string") n.textContent = v;
  });
  document.querySelectorAll("[data-whats]").forEach((n) => {
    n.href = zap(n.dataset.whats);
    if (numero) { n.target = "_blank"; n.rel = "noopener noreferrer"; }
  });
  document.title = C.site.titulo;
  const desc = $('meta[name="description"]'); if (desc) desc.content = C.site.descricao;
  const foto = $(".retrato img"); if (foto) foto.alt = C.advogado.fotoAlt;
  $("#ano").textContent = "© " + new Date().getFullYear();

  // Áreas de atuação
  C.areas.lista.forEach((a) => {
    const msg = "Olá, gostaria de informações sobre " + a.titulo + ".";
    const link = el("a", { classe: "cartao__link", href: zap(msg), texto: C.areas.link });
    if (numero) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
    $("#lista-areas").append(el("article", { classe: "cartao revelar" }, [
      icone(a.icone, "cartao__icone"), el("h3", { texto: a.titulo }), el("p", { texto: a.resumo }),
      el("ul", {}, a.temas.map((t) => el("li", { texto: t }))), link]));
  });

  // Números em destaque (bloco de demonstração; ver "resultados.exibir" em conteudo.js)
  if (C.resultados && C.resultados.exibir) {
    $("#resultados").hidden = false;
    const fmt = (n, v) => (n.dataset.pre || "") + Math.round(v).toLocaleString("pt-BR") + (n.dataset.suf || "");
    C.resultados.itens.forEach((n) => {
      const num = el("strong", { classe: "numero" });
      num.dataset.alvo = n.valor; num.dataset.pre = n.prefixo || ""; num.dataset.suf = n.sufixo || "";
      num.textContent = fmt(num, n.valor);
      $("#lista-numeros").append(el("li", { classe: "revelar" }, [num, el("span", { texto: n.rotulo })]));
    });
    // Contagem animada: os números sobem de 0 até o valor sempre que a seção entra na tela
    // e voltam a 0 quando ela sai. Duração em milissegundos: mude 1800 para mais rápido ou mais lento.
    const numeros = Array.from(document.querySelectorAll(".numero"));
    if ("IntersectionObserver" in window) {
      const dur = reduz ? 700 : 1800, quadros = new Map();
      const parar = () => quadros.forEach((id) => cancelAnimationFrame(id));
      const zerar = () => { parar(); numeros.forEach((n) => { n.textContent = fmt(n, 0); }); };
      const contar = () => {
        parar();
        numeros.forEach((n, i) => {  // cada número começa 150 ms depois do anterior
          const alvo = +n.dataset.alvo, t0 = performance.now() + i * 150;
          (function passo(t) {
            const p = Math.min(1, Math.max(0, (t - t0) / dur));
            n.textContent = fmt(n, alvo * (1 - Math.pow(1 - p, 3)));
            if (p < 1) quadros.set(n, requestAnimationFrame(passo));
          })(performance.now());
        });
      };
      zerar();
      new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? contar() : zerar())), { threshold: 0.55 }).observe($("#resultados"));
    }
  }

  // Etapas
  C.atendimento.etapas.forEach((e, i) => $("#lista-etapas").append(el("li", { classe: "etapa revelar" }, [
    el("span", { classe: "etapa__n", texto: String(i + 1), "aria-hidden": "true" }), el("h3", { texto: e.titulo }), el("p", { texto: e.texto })])));

  // Perguntas frequentes (details/summary: acessível por teclado; "name" deixa só uma aberta)
  C.faq.itens.forEach((f) => $("#lista-faq").append(el("details", { classe: "revelar", name: "faq" }, [
    el("summary", { texto: f.p }), el("p", { texto: f.r })])));

  // Contato
  const c = C.contato, lc = $("#lista-contato");
  const linha = (rot, val, href) => {
    const dd = el("dd"); const v = href && ok(val) ? el("a", { href, texto: val }) : el("span", { texto: val });
    if (v.tagName === "A" && /^https?:/.test(href)) { v.target = "_blank"; v.rel = "noopener noreferrer"; }
    dd.append(marcar(v, val)); lc.append(el("dt", { texto: rot }), dd);
  };
  linha("WhatsApp", c.whatsappExibicao, numero ? zap() : "");
  linha("E-mail", c.email, "mailto:" + c.email);
  const fim = c.endereco + ", " + c.cidade;  // o endereço abre no Google Maps
  linha("Endereço", fim, "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(fim));
  linha("Horário de atendimento", c.horario);

  // Política de privacidade (caixa de diálogo)
  C.privacidade.secoes.forEach((s) => $("#priv-corpo").append(el("h3", { texto: s.t }), el("p", { texto: s.x })));
  const dlg = $("#priv");
  $("#abrir-priv").addEventListener("click", () => (dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", "")));
  $("#fechar-priv").addEventListener("click", () => (dlg.close ? dlg.close() : dlg.removeAttribute("open")));

  // Menu fixo: muda ao rolar e abre/fecha no celular
  const topo = $("#topo"), btn = $(".menu-btn"), menu = $("#menu");
  const rolar = () => topo.classList.toggle("rolado", scrollY > 24);
  addEventListener("scroll", rolar, { passive: true }); rolar();
  const abrir = (v) => { btn.setAttribute("aria-expanded", v); menu.classList.toggle("aberto", v); topo.classList.toggle("aberto", v); };
  btn.addEventListener("click", () => abrir(btn.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) abrir(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") abrir(false); });

  // Surgimento suave na rolagem (desligado com prefers-reduced-motion)
  const itens = document.querySelectorAll(".revelar");
  itens.forEach((n, i) => { if (n.parentElement.matches("#lista-areas,#lista-etapas,#lista-faq")) n.style.setProperty("--atraso", (Array.prototype.indexOf.call(n.parentElement.children, n) * 0.1) + "s"); });
  if (reduz || !("IntersectionObserver" in window)) itens.forEach((n) => n.classList.add("visivel"));
  else {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); } }), { threshold: 0.12 });
    itens.forEach((n) => io.observe(n));
  }

  // Brilho dourado que acompanha o cursor nos cartões
  if (!reduz) document.querySelectorAll(".cartao").forEach((k) => k.addEventListener("pointermove", (e) => {
    const r = k.getBoundingClientRect();
    k.style.setProperty("--mx", e.clientX - r.left + "px"); k.style.setProperty("--my", e.clientY - r.top + "px");
  }));

  // Rolagem por seção: um giro da roda do mouse leva à seção seguinte ou anterior.
  // Seção mais alta que a tela rola normalmente até chegar na borda. Só no desktop.
  const secoes = Array.from(document.querySelectorAll(".hero,.secao,.rodape")).filter((s) => !s.hidden);
  let trava = false;

  // Descida suave entre seções: rolagem animada com início e fim desacelerados.
  // Duração em milissegundos: mude 1100 para deixar mais rápido ou mais lento.
  const suave = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  function ir(alvo) {
    trava = true;
    const ini = scrollY, dist = alvo.offsetTop - ini, dur = reduz ? 500 : 1100, t0 = performance.now();
    (function passo(agora) {
      const t = Math.min(1, (agora - t0) / dur);
      scrollTo({ top: ini + dist * suave(t), behavior: "instant" });
      if (t < 1) requestAnimationFrame(passo); else trava = false;
    })(t0);
  }
  // Links do menu e botões internos usam a mesma transição no desktop
  document.addEventListener("click", (e) => {
    const l = e.target.closest('a[href^="#"]'); if (!l || innerWidth < 896) return;
    const alvo = secoes.find((s) => "#" + s.id === l.getAttribute("href")); if (!alvo) return;
    e.preventDefault(); if (!trava) ir(alvo);
  });
  addEventListener("wheel", (e) => {
    if (innerWidth < 896 || e.ctrlKey || dlg.open) return;
    if (trava) { e.preventDefault(); return; }
    const y = scrollY, h = innerHeight, dir = e.deltaY > 0 ? 1 : -1;
    let i = 0; secoes.forEach((s, k) => { if (s.offsetTop <= y + h / 2) i = k; });
    const s = secoes[i], topo = s.offsetTop, fim = topo + s.offsetHeight, cabe = s.offsetHeight <= h + 120; // tolera seção até 120px mais alta que a tela
    let alvo;
    if (dir > 0) { if (!cabe && y + h < fim - 120) return; alvo = secoes[i + 1]; }
    else { if (!cabe && y > topo + 2) return; alvo = y > topo + 2 ? s : secoes[i - 1]; }
    if (!alvo) return;
    e.preventDefault(); ir(alvo);
  }, { passive: false });
})();
