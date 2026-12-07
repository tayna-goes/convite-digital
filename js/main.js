
var CONFIG = {
  noivos: "Raislane e Marcelo",
  data: "2027-11-14T10:00:00-03:00",
  whatsapp: "558698218742",
  endereco: "Grillé Eventos, R. Juiz João Almeida, 2083, Horto, Teresina - PI",
  siteNoivos: "index2.html",
  listaPresentes: "https://noivos.casar.com/raislane-e-marcelo#/one-page/_start",
  volume: 0.45
};

jQuery(function ($) {
  "use strict";
  var $win = $(window), $body = $("body");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var mapa = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(CONFIG.endereco);
  $("#ic-maps").attr("href", mapa);
  $("#ic-site").attr("href", CONFIG.siteNoivos);
  $("#ic-gifts").attr("href", CONFIG.listaPresentes);

  var audio = $("#bg-music")[0], $music = $("#music"), tocando = false;
  function setMusicUI(on) {
    $music.toggleClass("is-muted", !on).attr({ "aria-pressed": on, "aria-label": on ? "Desligar a música" : "Ligar a música" });
  }
  function ligarMusica() {
    if (!audio) return;
    audio.volume = 0;
    var p = audio.play();
    var ok = function () {
      tocando = true; setMusicUI(true);
      $({ v: 0 }).animate({ v: CONFIG.volume }, {
        duration: reduce ? 0 : 3500,
        step: function (v) { audio.volume = Math.min(1, Math.max(0, v)); }
      });
    };
    if (p && p.then) { p.then(ok, function () { tocando = false; setMusicUI(false); }); } else { ok(); }
  }
  function desligarMusica() {
    if (!audio) return;
    $({ v: audio.volume }).animate({ v: 0 }, {
      duration: 500,
      step: function (v) { audio.volume = Math.max(0, v); },
      complete: function () { audio.pause(); tocando = false; setMusicUI(false); }
    });
  }
  $music.on("click", function () { if (tocando) desligarMusica(); else ligarMusica(); });
  $(document).on("visibilitychange", function () {
    if (!audio || !tocando) return;
    if (document.hidden) audio.pause(); else audio.play().catch(function () {});
  });
  setMusicUI(false);

  var $intro = $("#intro"), opened = false;
  var NS = "http://www.w3.org/2000/svg";
  function svgEl(tag, attrs) {
    var el = document.createElementNS(NS, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  }

  (function () {
    var g = document.querySelector(".intro__laurel");
    if (!g) return;
    var R = 55, folha = "M0 0 C2.8 -3 3 -7.4 0 -11 C-3 -7.4 -2.8 -3 0 0Z";
    var sombra = svgEl("g", { transform: "translate(0.9 0.9)", fill: "#5c4212", "fill-opacity": ".55" });
    var luz = svgEl("g", { fill: "url(#relief)", stroke: "#8a6823", "stroke-width": ".4" });
    [-1, 1].forEach(function (lado) {
      var ini = lado < 0 ? 100 : 80, fim = lado < 0 ? 262 : -82, passos = 11;
      var a0 = ini * Math.PI / 180, a1 = fim * Math.PI / 180;
      var haste = "M" + (100 + R * Math.cos(a0)).toFixed(1) + " " + (100 + R * Math.sin(a0)).toFixed(1) +
        " A" + R + " " + R + " 0 0 " + (lado < 0 ? 1 : 0) + " " + (100 + R * Math.cos(a1)).toFixed(1) + " " + (100 + R * Math.sin(a1)).toFixed(1);
      [sombra, luz].forEach(function (grp) {
        grp.appendChild(svgEl("path", { d: haste, fill: "none", stroke: grp === luz ? "url(#relief)" : "#5c4212", "stroke-width": "1.3" }));
      });
      for (var i = 0; i < passos; i++) {
        var a = (ini + (fim - ini) * (i + 0.5) / passos) * Math.PI / 180;
        var x = 100 + R * Math.cos(a), y = 100 + R * Math.sin(a);
        var dx = lado < 0 ? -Math.sin(a) : Math.sin(a), dy = lado < 0 ? Math.cos(a) : -Math.cos(a);
        var rot = Math.atan2(dx, -dy) * 180 / Math.PI;
        [-38, 38].forEach(function (abre) {
          var t = "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (rot + abre).toFixed(1) + ")";
          sombra.appendChild(svgEl("path", { d: folha, transform: t }));
          luz.appendChild(svgEl("path", { d: folha, transform: t }));
        });
      }
    });
    g.appendChild(sombra); g.appendChild(luz);
  })();


  (function () {
    var g = document.querySelector(".intro__strands");
    if (!g) return;
    for (var i = 0; i <= 26; i++) {
      var f = i / 26, x0 = 19 + f * 22, x1 = 12 + f * 36 + Math.sin(i * 1.7) * 1.2;
      g.appendChild(svgEl("line", {
        x1: x0.toFixed(1), y1: 74, x2: x1.toFixed(1), y2: (160 + Math.sin(i * 2.3) * 5 + Math.sin(f * Math.PI) * 4).toFixed(1),
        "stroke-width": i % 3 ? 1.4 : 1.8
      }));
    }
  })();

  function fumacaCoracoes() {
    if (reduce) return;
    var r = $("#seal")[0].getBoundingClientRect();
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var rnd = function (a, b) { return a + Math.random() * (b - a); };
    var $fx = $('<div class="fx" aria-hidden="true"></div>').appendTo("body");
    var heart = '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.6 4.5c2.1 0 3.9 1.2 5.4 3.2 1.5-2 3.3-3.2 5.4-3.2 3.6 0 5.7 3.8 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg>';
    var cores = ["#e3c57e", "#f3e2b0", "#c99a45", "#e8c3ad", "#fff4dc"];
    var i, w;
    for (i = 0; i < 22; i++) {
      w = rnd(60, 130);
      $('<span class="fx__smoke"></span>').css({
        left: cx + rnd(-15, 15), top: cy + rnd(-10, 10),
        "--w": w + "px", "--dx": rnd(-140, 140) + "px", "--dy": rnd(-340, -60) + "px",
        "--s": rnd(2.2, 4.5).toFixed(2), "--d": rnd(0, 0.45).toFixed(2) + "s", "--t": rnd(1.6, 2.6).toFixed(2) + "s"
      }).appendTo($fx);
    }
    for (i = 0; i < 18; i++) {
      w = rnd(14, 34);
      $('<span class="fx__heart"></span>').html(heart).css({
        left: cx + rnd(-20, 20), top: cy + rnd(-10, 10),
        "--w": w + "px", "--c": cores[i % cores.length],
        "--dx": rnd(-180, 180) + "px", "--dy": rnd(-520, -200) + "px", "--r": rnd(-45, 45) + "deg",
        "--d": rnd(0.1, 0.7).toFixed(2) + "s", "--t": rnd(2, 3.2).toFixed(2) + "s"
      }).appendTo($fx);
    }
    setTimeout(function () { $fx.remove(); }, 4500);
  }

  function abrir() {
    if (opened) return;
    opened = true;
    fumacaCoracoes();
    $intro.addClass("is-opening");
    ligarMusica();
    setTimeout(function () { $body.addClass("is-open").removeClass("is-locked"); }, reduce ? 0 : 1500);
    setTimeout(revelar, reduce ? 0 : 2300);
    setTimeout(function () { $intro.addClass("is-done"); window.scrollTo(0, 0); }, reduce ? 0 : 2800);
  }
  $("#seal").on("click", function () { if (navigator.vibrate) navigator.vibrate(18); abrir(); });

  function revelar() {
    var $els = $("[data-reveal]");
    if (!("IntersectionObserver" in window)) { $els.addClass("is-in"); return; }
    var io = new IntersectionObserver(function (entries) {
      $.each(entries, function (_, e) {
        if (e.isIntersecting) { $(e.target).addClass("is-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    $els.each(function () { io.observe(this); });
  }

  var $bar = $("#progress"), $coverImg = $(".cover__img"), $coverTitle = $(".cover__title"), $cue = $(".cover__cue");
  var ticking = false;
  function onScroll() {
    var y = $win.scrollTop(), h = $win.height();
    var max = $(document).height() - h;
    $bar.css("transform", "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")");
    if (y < h * 1.4 && $body.hasClass("is-open")) {
      var p = Math.min(y / (h * 0.6), 1);
      $coverTitle.css("opacity", 1 - p);
      $cue.css("opacity", 1 - p * 1.4);
      if (!reduce) $coverImg.css("transform", "translate3d(0," + (y * 0.22).toFixed(1) + "px,0) scale(" + (1 + p * 0.06).toFixed(3) + ")");
    }
    ticking = false;
  }
  $win.on("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }).on("resize", onScroll);
  onScroll();

  var $cta = $("#cta"), $rsvp = $("#confirmar"), $fim = $("#fim"), $links = $("#links");
  function inView($el) {
    var r = $el[0].getBoundingClientRect();
    return r.top < $win.height() * 0.85 && r.bottom > $win.height() * 0.15;
  }
  function ctaCheck() {
    var show = $body.hasClass("is-open") && $win.scrollTop() > $win.height() * 0.9 && !inView($rsvp) && !inView($fim) && !inView($links);
    $cta.toggleClass("is-show", show);
  }
  $win.on("scroll resize", ctaCheck);
  $cta.on("click", function () { if (navigator.vibrate) navigator.vibrate(10); });

  $("#wa-fab").attr("href", "https://wa.me/" + CONFIG.whatsapp + "?text=" +
    encodeURIComponent("Olá, Raislane! Vi o convite do casamento e queria falar com você."));

  var pessoas = 1;
  function setPessoas(n) {
    pessoas = Math.min(10, Math.max(1, n));
    $("#qtd").val(pessoas); $("#qtd-out").text(pessoas);
    $("#qtd-minus").prop("disabled", pessoas <= 1); $("#qtd-plus").prop("disabled", pessoas >= 10);
    atualizar();
  }

  (function () {
    if (reduce) return;
    var cv = $("#petals")[0], cx = cv.getContext("2d"), W, H, P = [], t0 = 0, run = true;
    var cols = ["rgba(184,151,90,.38)", "rgba(217,184,166,.42)", "rgba(101,118,70,.24)"];
    function size() { var r = window.devicePixelRatio || 1; W = cv.width = innerWidth * r; H = cv.height = innerHeight * r; }
    size(); $win.on("resize", size);
    for (var i = 0; i < 12; i++) P.push({ x: Math.random() * 2000, y: Math.random() * 2000, r: 5 + Math.random() * 6, v: 0.35 + Math.random() * 0.6, s: Math.random() * 6, w: 0.008 + Math.random() * 0.012, a: Math.random() * 6, c: cols[i % 3] });
    $(document).on("visibilitychange", function () { run = !document.hidden; if (run) loop(); });
    function loop() {
      if (!run) return;
      var r = window.devicePixelRatio || 1;
      cx.clearRect(0, 0, W, H);
      if ($body.hasClass("is-open")) {
        $.each(P, function (_, p) {
          p.y += p.v * r; p.s += p.w; p.a += 0.01; p.x += Math.sin(p.s) * 0.6 * r;
          if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
          if (p.x > W + 20) p.x = -10; if (p.x < -20) p.x = W;
          cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.beginPath();
          cx.ellipse(0, 0, p.r * r, p.r * r * 0.5, 0, 0, 6.283); cx.fill(); cx.restore();
        });
      }
      requestAnimationFrame(loop);
    }
    loop();
  })();

  var alvo = new Date(CONFIG.data).getTime();
  function pad(n) { return String(n).padStart(2, "0"); }
  function tick() {
    var s = Math.max(0, Math.floor((alvo - Date.now()) / 1000));
    $("#cd-d").text(pad(Math.floor(s / 86400)));
    $("#cd-h").text(pad(Math.floor(s % 86400 / 3600)));
    $("#cd-m").text(pad(Math.floor(s % 3600 / 60)));
    $("#cd-s").text(pad(s % 60));
  }
  tick(); setInterval(tick, 1000);

  var $nome = $("#nome"), $qtd = $("#qtd"), $recado = $("#recado"), $wa = $("#wa"), $msg = $("#msg");
  function texto() {
    var vai = $("#sim").prop("checked");
    var t = "Olá! Aqui é " + ($.trim($nome.val()) || "[meu nome]") + ". ";
    t += vai
      ? "Confirmo minha presença no casamento de " + CONFIG.noivos + " (" + $qtd.val() + ($qtd.val() === "1" ? " pessoa" : " pessoas") + ")."
      : "Infelizmente não poderei ir ao casamento de " + CONFIG.noivos + ", mas desejo toda a felicidade do mundo.";
    if ($.trim($recado.val())) t += " " + $.trim($recado.val());
    return t;
  }
  function atualizar() {
    $("#qtdBox").toggle($("#sim").prop("checked"));
    $wa.attr("href", "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(texto()));
  }
  $("#qtd-minus").on("click", function () { setPessoas(pessoas - 1); });
  $("#qtd-plus").on("click", function () { setPessoas(pessoas + 1); });
  setPessoas(1);
  $("#form").on("input change", atualizar).on("submit", function (e) { e.preventDefault(); });
  atualizar();
  $wa.on("click", function (e) {
    if (!$.trim($nome.val())) { e.preventDefault(); $msg.text("Escreva seu nome para enviar a confirmação."); $nome.trigger("focus"); return; }
    $msg.text("Abrindo o WhatsApp com a mensagem pronta.");
  });
  $("#copy").on("click", function () {
    if (!$.trim($nome.val())) { $msg.text("Escreva seu nome para copiar a mensagem."); $nome.trigger("focus"); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto()).then(
        function () { $msg.text("Mensagem copiada. Cole no WhatsApp ou onde preferir."); },
        function () { $msg.text("Não foi possível copiar. Selecione o texto e copie manualmente."); }
      );
    } else { $msg.text("Não foi possível copiar neste navegador."); }
  });

  (function () {
    var track = document.getElementById("gallery");
    if (!track) return;
    var items = [].slice.call(track.querySelectorAll(".gallery__item"));
    var total = items.length, atual = 0, ESPERA = 4000;
    var $dots = $("#gal-dots"), $cur = $("#gal-cur"), $play = $("#gal-play"), timer = $("#gal-timer")[0];
    var tocando = !reduce, visivel = false, pausaUser = false, retomar, prox, raf = false;
    track.parentNode.style.setProperty("--gal-ms", ESPERA + "ms");

    // bolinhas
    items.forEach(function (_, i) {
      $('<button type="button" role="tab"></button>')
        .attr({ "aria-label": "Foto " + (i + 1) + " de " + total, "aria-selected": i === 0 })
        .on("click", function () { interagiu(); ir(i); })
        .appendTo($dots);
    });

    function pad2(n) { return (n < 10 ? "0" : "") + n; }

    function desenhar() {
      raf = false;
      var c = track.scrollLeft + track.clientWidth / 2, melhor = 0, menor = 1e9;
      items.forEach(function (it, i) {
        var meio = it.offsetLeft + it.offsetWidth / 2;
        var d = (meio - c) / it.offsetWidth;
        var dc = Math.max(-2, Math.min(2, d));
        var card = it.firstElementChild;
        card.style.setProperty("--d", dc.toFixed(3));
        card.style.setProperty("--a", Math.min(1, Math.abs(dc)).toFixed(3));
        if (Math.abs(d) < menor) { menor = Math.abs(d); melhor = i; }
      });
      if (melhor !== atual) marcar(melhor);
    }
    function marcar(i) {
      atual = i;
      items.forEach(function (it, k) { it.classList.toggle("is-active", k === i); });
      $dots.children().each(function (k) { this.setAttribute("aria-selected", k === i); });
      $cur.text(pad2(i + 1));
      $("#gal-prev").prop("disabled", i === 0);
      $("#gal-next").prop("disabled", i === total - 1);
    }
    function ir(i, instantaneo) {
      i = (i + total) % total;
      var it = items[i];
      track.scrollTo({ left: it.offsetLeft - (track.clientWidth - it.offsetWidth) / 2, behavior: instantaneo || reduce ? "auto" : "smooth" });
    }
    track.addEventListener("scroll", function () { if (!raf) { raf = true; requestAnimationFrame(desenhar); } }, { passive: true });
    $win.on("resize", function () { ir(atual, true); desenhar(); });

    $("#gal-prev").on("click", function () { interagiu(); ir(atual - 1); });
    $("#gal-next").on("click", function () { interagiu(); ir(atual + 1); });
    $(track).on("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); interagiu(); ir(atual + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); interagiu(); ir(atual - 1); }
    });

    function agendar() {
      clearTimeout(prox);
      timer.classList.remove("is-running");
      if (!tocando || !visivel || pausaUser || $body.hasClass("lb-open")) return;
      void timer.offsetWidth;
      timer.classList.add("is-running");
      prox = setTimeout(function () { ir(atual + 1); agendar(); }, ESPERA);
    }
    function interagiu() {
      pausaUser = true; agendar();
      clearTimeout(retomar);
      retomar = setTimeout(function () { pausaUser = false; agendar(); }, 7000);
    }
    $(track).on("pointerdown touchstart wheel", interagiu);
    $play.on("click", function () {
      tocando = !tocando;
      $play.attr({ "aria-pressed": tocando, "aria-label": tocando ? "Pausar a passagem automática" : "Ligar a passagem automática" });
      pausaUser = false; agendar();
    });
    if (!tocando) $play.attr({ "aria-pressed": false, "aria-label": "Ligar a passagem automática" });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { visivel = en[0].isIntersecting; agendar(); }, { threshold: 0.5 }).observe(track);
    }

    var $lb = $("#lightbox").appendTo("body"), lbImg = $("#lb-img")[0], lbAtual = 0, quemAbriu = null, x0 = null;
    function mostrar(i) {
      lbAtual = (i + total) % total;
      var src = items[lbAtual].querySelector("img");
      lbImg.classList.remove("is-shown");
      setTimeout(function () {
        lbImg.onload = function () { lbImg.classList.add("is-shown"); };
        lbImg.src = src.getAttribute("src"); lbImg.alt = src.alt;
        if (lbImg.complete) lbImg.classList.add("is-shown");
      }, reduce ? 0 : 160);
      $("#lb-count").text(pad2(lbAtual + 1) + " / " + pad2(total));
    }
    function abrirLb(i) {
      quemAbriu = document.activeElement;
      $lb.prop("hidden", false); $body.addClass("lb-open"); agendar();
      mostrar(i);
      requestAnimationFrame(function () { $lb.addClass("is-open"); $("#lb-close").trigger("focus"); });
    }
    function fecharLb() {
      $lb.removeClass("is-open"); $body.removeClass("lb-open");
      setTimeout(function () { $lb.prop("hidden", true); lbImg.classList.remove("is-shown"); }, reduce ? 0 : 350);
      ir(lbAtual, true);
      if (quemAbriu) quemAbriu.focus({ preventScroll: true });
      agendar();
    }
    items.forEach(function (it, i) {
      it.firstElementChild.addEventListener("click", function () {
        if (i !== atual) { interagiu(); ir(i); return; }   // vizinho: primeiro traz para o centro
        abrirLb(i);
      });
    });
    $("#lb-close").on("click", fecharLb);
    $("#lb-prev").on("click", function () { mostrar(lbAtual - 1); });
    $("#lb-next").on("click", function () { mostrar(lbAtual + 1); });
    $lb.on("click", function (e) { if (e.target === this) fecharLb(); });
    $(document).on("keydown", function (e) {
      if ($lb.prop("hidden")) return;
      if (e.key === "Escape") fecharLb();
      if (e.key === "ArrowRight") mostrar(lbAtual + 1);
      if (e.key === "ArrowLeft") mostrar(lbAtual - 1);
      if (e.key === "Tab") {                         // mantém o foco dentro da foto ampliada
        var f = $lb.find("button"), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    $lb.on("touchstart", function (e) { x0 = e.originalEvent.touches[0].clientX; })
      .on("touchend", function (e) {
        if (x0 === null) return;
        var dx = e.originalEvent.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 50) mostrar(lbAtual + (dx < 0 ? 1 : -1));
      });

    marcar(0); desenhar();
  })();
});
