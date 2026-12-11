// Pazeto & Guimarães — interações e animações de rolagem
(function () {
  "use strict";

  // E-mail de contato do escritório (trocar quando houver o oficial)
  var EMAIL_CONTATO = "contato@pazetoguimaraes.adv.br";

  // ---------- Header + barra de progresso ----------
  var header = document.getElementById("header");
  var progress = document.getElementById("progress");
  function onScroll() {
    var y = window.scrollY || 0;
    header.classList.toggle("scrolled", y > 24);
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    fillStepsLine();
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Menu mobile ----------
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open");
      menuBtn.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // ---------- Animação de entrada por seção ----------
  // Cada .reveal entra com fade + subida + desfoque quando aparece na tela.
  // data-delay vira --d (atraso em cascata dentro da seção).
  var revealEls = document.querySelectorAll(".reveal");
  revealEls.forEach(function (el) {
    var delay = el.getAttribute("data-delay");
    if (delay) el.style.setProperty("--d", delay + "ms");
  });
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  revealEls.forEach(function (el) { io.observe(el); });

  // ---------- Contadores animados ----------
  var counters = document.querySelectorAll(".count");
  var cio = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        cio.unobserve(el);
        var target = parseInt(el.getAttribute("data-count"), 10) || 0;
        var start = null;
        var dur = 1200;
        function tick(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased);
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach(function (el) { cio.observe(el); });

  // ---------- Áreas: expandir detalhes ----------
  document.querySelectorAll(".area-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".area");
      var open = card.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
      btn.firstChild.textContent = open ? "Fechar detalhes " : "Ver detalhes ";
    });
  });

  // ---------- Linha do "Como funciona" preenche com a rolagem ----------
  var stepsFill = document.getElementById("stepsFill");
  var steps = document.querySelector(".steps");
  function fillStepsLine() {
    if (!steps || !stepsFill) return;
    var rect = steps.getBoundingClientRect();
    var vh = window.innerHeight;
    var seen = Math.min(Math.max((vh * 0.75 - rect.top) / rect.height, 0), 1);
    stepsFill.style.width = seen * 100 + "%";
  }

  // ---------- Formulário de contato ----------
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nome = form.nome.value.trim();
    var telefone = form.telefone.value.trim();
    var assunto = form.assunto.value;
    var mensagem = form.mensagem.value.trim();
    if (!nome || !mensagem) {
      note.textContent = "Preencha seu nome e um resumo do caso para enviar.";
      note.classList.remove("ok");
      return;
    }
    var corpo =
      "Olá, meu nome é " + nome + ".\n" +
      (telefone ? "Telefone/WhatsApp: " + telefone + "\n" : "") +
      "Assunto: " + assunto + "\n\n" +
      mensagem;
    var url =
      "mailto:" + EMAIL_CONTATO +
      "?subject=" + encodeURIComponent("Contato pelo site — " + assunto + " — " + nome) +
      "&body=" + encodeURIComponent(corpo);
    window.location.href = url;
    note.textContent = "Abrimos seu e-mail com a mensagem pronta. É só enviar — e obrigado pelo contato, " + nome.split(" ")[0] + "!";
    note.classList.add("ok");
  });
})();
