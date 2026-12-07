/* =========================================================
   Site Raislane & Marcelo (versão desktop, index2.html)
   Edite só este bloco para trocar dados e links.
   ========================================================= */
var CONFIG = {
  noivos: "Raislane e Marcelo",
  data: "2027-11-14T10:00:00-03:00",      // data e hora da cerimônia
  duracaoHoras: 3,                         // duração usada no lembrete da agenda
  whatsapp: "558698218742",               // WhatsApp da noiva: 55 + DDD + número
  local: "Grillé Eventos",
  endereco: "Grillé Eventos, R. Juiz João Almeida, 2083, Horto, Teresina - PI",
  listaPresentes: "https://noivos.casar.com/raislane-e-marcelo#/one-page/_start",                     // coloque o link da lista de presentes
  volume: 0.45
};

// fotos da galeria, na ordem em que aparecem
var FOTOS = [
  "foto-1.jpg", "foto-2.jpg", "foto-3.jpg", "foto-4.jpg", "foto-5.jpg", "foto-6.jpg",
  "foto-7.jpg", "foto-8.jpg", "foto-9.jpg", "foto-10.jpg", "foto-11.jpg", "foto-12.jpg",
  "foto-13.jpg", "foto-14.jpg", "foto-15.jpg", "foto-16.jpg", "foto-17.jpg", "foto-18.jpeg"
];

(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var body = document.body;
  function $(id) { return document.getElementById(id); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /* ---------- links ---------- */
  var q = encodeURIComponent(CONFIG.endereco);
  $("maps-link").href = "https://www.google.com/maps/search/?api=1&query=" + q;
  $("waze-link").href = "https://waze.com/ul?q=" + q + "&navigate=yes";
  $("map").src = "https://www.google.com/maps?q=" + q + "&z=16&output=embed";
  $("gifts-link").href = CONFIG.listaPresentes;
  $("wa-fab").href = "https://wa.me/" + CONFIG.whatsapp + "?text=" +
    encodeURIComponent("Olá, Raislane! Vi o site do casamento e queria falar com você.");

  /* ---------- salvar na agenda ---------- */
  (function () {
    var ini = new Date(CONFIG.data), fim = new Date(ini.getTime() + CONFIG.duracaoHoras * 3600000);
    function utc(d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
    var titulo = "Casamento de " + CONFIG.noivos;
    var desc = "Cerimônia de casamento de " + CONFIG.noivos + ". Chegue 30 minutos antes.";
    $("cal-google").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(titulo) + "&dates=" + utc(ini) + "/" + utc(fim) +
      "&details=" + encodeURIComponent(desc) + "&location=" + q;
    var ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Raislane e Marcelo//Casamento//PT", "BEGIN:VEVENT",
      "UID:casamento-raislane-marcelo-20271114", "DTSTAMP:" + utc(new Date()),
      "DTSTART:" + utc(ini), "DTEND:" + utc(fim), "SUMMARY:" + titulo,
      "DESCRIPTION:" + desc, "LOCATION:" + CONFIG.endereco.replace(/,/g, "\\,"),
      "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Amanhã é o casamento!", "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    $("cal-ics").href = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
  })();

  /* ---------- menu: fica sólido ao rolar, marca a seção atual, gaveta no celular ---------- */
  var nav = $("nav"), toggle = $("nav-toggle"), links = $("nav-links");
  function fecharMenu() {
    nav.classList.remove("is-menu");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
    body.style.overflow = "";
  }
  toggle.addEventListener("click", function () {
    var abrir = !nav.classList.contains("is-menu");
    nav.classList.toggle("is-menu", abrir);
    toggle.setAttribute("aria-expanded", abrir);
    toggle.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
    body.style.overflow = abrir ? "hidden" : "";
  });
  [].forEach.call(links.querySelectorAll("a"), function (a) { a.addEventListener("click", fecharMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("is-menu")) fecharMenu(); });

  var secoes = [].map.call(links.querySelectorAll("a[href^='#']"), function (a) {
    return { a: a, el: document.querySelector(a.getAttribute("href")) };
  }).filter(function (s) { return s.el; });

  var toTop = $("to-top"), presentesBg = document.querySelector(".sec--photo__bg img"), ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.pageYOffset, h = window.innerHeight;
    nav.classList.toggle("is-solid", y > 40);
    toTop.classList.toggle("is-show", y > h * 1.2);
    var atual = null;
    secoes.forEach(function (s) { if (s.el.getBoundingClientRect().top < h * 0.4) atual = s; });
    secoes.forEach(function (s) { s.a.classList.toggle("is-current", s === atual && !s.a.classList.contains("nav__cta")); });
    // parallax suave da foto da seção de presentes
    if (presentesBg && !reduce) {
      var r = presentesBg.parentNode.getBoundingClientRect();
      if (r.bottom > 0 && r.top < h) presentesBg.style.setProperty("--py", Math.max(-70, Math.min(70, (r.top - h / 2) * -0.12)).toFixed(1) + "px");
    }
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });

  /* ---------- galeria em mosaico ---------- */
  var masonry = $("masonry");
  FOTOS.forEach(function (f, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "masonry__item";
    b.setAttribute("data-reveal", "");
    b.style.setProperty("--d", ((i % 4) * 0.07) + "s");
    b.setAttribute("aria-label", "Ampliar foto " + (i + 1) + " de " + FOTOS.length);
    b.innerHTML = '<img src="img/' + f + '" alt="Raislane e Marcelo, foto ' + (i + 1) + '" loading="lazy">';
    b.addEventListener("click", function () { abrirLb(i); });
    masonry.appendChild(b);
  });

  /* ---------- revelar ao rolar ---------- */
  var els = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window) || reduce) {
    [].forEach.call(els, function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    [].forEach.call(els, function (el) { io.observe(el); });
  }

  /* ---------- foto ampliada ---------- */
  var lb = $("lightbox"), lbImg = $("lb-img"), lbAtual = 0, quemAbriu = null, x0 = null;
  function mostrar(i) {
    lbAtual = (i + FOTOS.length) % FOTOS.length;
    lbImg.classList.remove("is-shown");
    setTimeout(function () {
      lbImg.onload = function () { lbImg.classList.add("is-shown"); };
      lbImg.src = "img/" + FOTOS[lbAtual];
      lbImg.alt = "Raislane e Marcelo, foto " + (lbAtual + 1);
      if (lbImg.complete) lbImg.classList.add("is-shown");
    }, reduce ? 0 : 150);
    $("lb-count").textContent = pad(lbAtual + 1) + " / " + pad(FOTOS.length);
  }
  function abrirLb(i) {
    quemAbriu = document.activeElement;
    lb.hidden = false;
    body.classList.add("lb-open");
    mostrar(i);
    requestAnimationFrame(function () { lb.classList.add("is-open"); $("lb-close").focus(); });
  }
  function fecharLb() {
    lb.classList.remove("is-open");
    body.classList.remove("lb-open");
    setTimeout(function () { lb.hidden = true; lbImg.classList.remove("is-shown"); }, reduce ? 0 : 350);
    if (quemAbriu) quemAbriu.focus();
  }
  $("lb-close").addEventListener("click", fecharLb);
  $("lb-prev").addEventListener("click", function () { mostrar(lbAtual - 1); });
  $("lb-next").addEventListener("click", function () { mostrar(lbAtual + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) fecharLb(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") fecharLb();
    if (e.key === "ArrowRight") mostrar(lbAtual + 1);
    if (e.key === "ArrowLeft") mostrar(lbAtual - 1);
    if (e.key === "Tab") {                         // mantém o foco dentro da foto ampliada
      var f = lb.querySelectorAll("button"), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) mostrar(lbAtual + (dx < 0 ? 1 : -1));
  });

  /* ---------- contagem regressiva ---------- */
  var alvo = new Date(CONFIG.data).getTime();
  function tick() {
    var s = Math.max(0, Math.floor((alvo - Date.now()) / 1000));
    $("cd-d").textContent = Math.floor(s / 86400);
    $("cd-h").textContent = pad(Math.floor(s % 86400 / 3600));
    $("cd-m").textContent = pad(Math.floor(s % 3600 / 60));
    $("cd-s").textContent = pad(s % 60);
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- música (só toca quando a pessoa pede) ---------- */
  var audio = $("bg-music"), music = $("music");
  music.addEventListener("click", function () {
    if (audio.paused) {
      audio.volume = CONFIG.volume;
      var p = audio.play();
      music.classList.add("is-on");
      music.setAttribute("aria-pressed", "true");
      music.setAttribute("aria-label", "Desligar a música");
      if (p && p.then) p.then(null, function () { music.classList.remove("is-on"); music.setAttribute("aria-pressed", "false"); });
    } else {
      audio.pause();
      music.classList.remove("is-on");
      music.setAttribute("aria-pressed", "false");
      music.setAttribute("aria-label", "Ligar a música");
    }
  });

  /* ---------- confirmação de presença (WhatsApp) ---------- */
  var nome = $("nome"), recado = $("recado"), wa = $("wa"), msg = $("msg"), pessoas = 1;
  function texto() {
    var vai = $("sim").checked;
    var t = "Olá! Aqui é " + (nome.value.trim() || "[meu nome]") + ". ";
    t += vai
      ? "Confirmo minha presença no casamento de " + CONFIG.noivos + " (" + pessoas + (pessoas === 1 ? " pessoa" : " pessoas") + ")."
      : "Infelizmente não poderei ir ao casamento de " + CONFIG.noivos + ", mas desejo toda a felicidade do mundo.";
    if (recado.value.trim()) t += " " + recado.value.trim();
    return t;
  }
  function atualizar() {
    $("qtdBox").style.display = $("sim").checked ? "" : "none";
    wa.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(texto());
  }
  function setPessoas(n) {
    pessoas = Math.min(10, Math.max(1, n));
    $("qtd-out").textContent = pessoas;
    $("qtd-minus").disabled = pessoas <= 1;
    $("qtd-plus").disabled = pessoas >= 10;
    atualizar();
  }
  $("qtd-minus").addEventListener("click", function () { setPessoas(pessoas - 1); });
  $("qtd-plus").addEventListener("click", function () { setPessoas(pessoas + 1); });
  $("form").addEventListener("input", atualizar);
  $("form").addEventListener("change", atualizar);
  $("form").addEventListener("submit", function (e) { e.preventDefault(); });
  setPessoas(1);
  wa.addEventListener("click", function (e) {
    if (!nome.value.trim()) { e.preventDefault(); msg.textContent = "Escreva seu nome para enviar a confirmação."; nome.focus(); return; }
    msg.textContent = "Abrindo o WhatsApp com a mensagem pronta.";
  });
  $("copy").addEventListener("click", function () {
    if (!nome.value.trim()) { msg.textContent = "Escreva seu nome para copiar a mensagem."; nome.focus(); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto()).then(
        function () { msg.textContent = "Mensagem copiada. Cole no WhatsApp ou onde preferir."; },
        function () { msg.textContent = "Não foi possível copiar. Selecione o texto e copie manualmente."; }
      );
    } else { msg.textContent = "Não foi possível copiar neste navegador."; }
  });
})();
