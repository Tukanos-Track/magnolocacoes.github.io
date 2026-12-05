/* Magno Locações — interações da página */
(function () {
  "use strict";

  var WHATSAPP = "5562993849316";

  /* Ano no rodapé */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  /* Menu mobile */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  /* Montador de pedido pelo WhatsApp */
  var form = document.getElementById("order-form");
  var preview = document.getElementById("message-preview");
  var send = document.getElementById("send-wa");

  function formatDate(value) {
    if (!value) return "";
    var p = value.split("-");
    return p[2] + "/" + p[1] + "/" + p[0];
  }

  function buildMessage() {
    var data = new FormData(form);
    var nome = (data.get("nome") || "").toString().trim();
    var plano = data.get("plano") || "Mensal";
    var cidade = data.get("cidade") || "Goiânia";
    var uso = data.get("uso") || "entregas por aplicativo";
    var quando = formatDate(data.get("data"));
    var cnh = document.getElementById("f-cnh").checked;

    var linhas = [];
    linhas.push("Olá, Magno Locações! " + (nome ? "Meu nome é " + nome + ". " : "") + "Vim pelo site.");
    linhas.push("Quero alugar uma CG 160 no plano " + plano.toLowerCase() + ", em " + cidade + ", para " + uso + ".");
    if (quando) linhas.push("Preciso da moto a partir de " + quando + ".");
    linhas.push(cnh ? "Tenho CNH categoria A." : "Ainda não tenho CNH categoria A.");
    linhas.push("Qual o valor e o que preciso enviar?");
    return linhas.join("\n");
  }

  function update(animate) {
    if (!form || !preview || !send) return;
    var msg = buildMessage();
    preview.textContent = msg;
    send.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
    if (animate) {
      preview.classList.remove("is-updated");
      void preview.offsetWidth;
      preview.classList.add("is-updated");
    }
  }

  if (form) {
    var dateInput = document.getElementById("f-data");
    if (dateInput) {
      var hoje = new Date();
      var iso = new Date(hoje.getTime() - hoje.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      dateInput.min = iso;
    }
    form.addEventListener("input", function () { update(true); });
    form.addEventListener("change", function () { update(true); });
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    update(false);
  }

  /* Links "Pedir valor" da tabela de planos preenchem o plano no formulário */
  document.querySelectorAll(".link-wa[data-plano]").forEach(function (link) {
    link.addEventListener("click", function () {
      var radio = form && form.querySelector('input[name="plano"][value="' + link.dataset.plano + '"]');
      if (radio) { radio.checked = true; update(true); }
    });
  });

  /* Mapa ilustrativo */
  var BAIRROS = [
    { nome: "Centro", cidade: "gyn", x: 300, y: 145 },
    { nome: "Campinas", cidade: "gyn", x: 215, y: 135 },
    { nome: "Setor Oeste", cidade: "gyn", x: 255, y: 185 },
    { nome: "Setor Universitário", cidade: "gyn", x: 350, y: 160 },
    { nome: "Setor Bueno", cidade: "gyn", x: 225, y: 235 },
    { nome: "Setor Marista", cidade: "gyn", x: 295, y: 225 },
    { nome: "Jardim Goiás", cidade: "gyn", x: 375, y: 230 },
    { nome: "Jardim América", cidade: "gyn", x: 165, y: 270 },
    { nome: "Parque Amazônia", cidade: "gyn", x: 245, y: 290 },
    { nome: "Novo Mundo", cidade: "gyn", x: 440, y: 120 },
    { nome: "Vila Brasília", cidade: "apa", x: 365, y: 370 },
    { nome: "Garavelo", cidade: "apa", x: 175, y: 395 },
    { nome: "Cidade Livre", cidade: "apa", x: 320, y: 420 },
    { nome: "Jardim Tiradentes", cidade: "apa", x: 255, y: 455 },
    { nome: "Buriti Sereno", cidade: "apa", x: 410, y: 440 },
    { nome: "Centro de Aparecida", cidade: "apa", x: 330, y: 478 }
  ];

  var pinsGroup = document.getElementById("map-pins");
  var SVG_NS = "http://www.w3.org/2000/svg";

  function select(index) {
    document.querySelectorAll(".map-pin").forEach(function (pin, i) {
      pin.classList.toggle("is-active", i === index);
    });
    document.querySelectorAll(".area-list button").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(Number(btn.dataset.index) === index));
    });
  }

  if (pinsGroup) {
    BAIRROS.forEach(function (b, i) {
      var g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("class", "map-pin");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", b.nome);

      var c = document.createElementNS(SVG_NS, "circle");
      c.setAttribute("cx", b.x);
      c.setAttribute("cy", b.y);
      c.setAttribute("r", "7");

      var t = document.createElementNS(SVG_NS, "text");
      t.setAttribute("x", b.x);
      t.setAttribute("y", b.y - 15);
      t.setAttribute("text-anchor", "middle");
      t.textContent = b.nome;

      g.appendChild(c);
      g.appendChild(t);
      g.addEventListener("click", function () { select(i); });
      g.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(i); }
      });
      pinsGroup.appendChild(g);

      var list = document.querySelector('.area-list[data-city="' + b.cidade + '"]');
      if (list) {
        var li = document.createElement("li");
        var btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = b.nome;
        btn.dataset.index = i;
        btn.setAttribute("aria-pressed", "false");
        btn.addEventListener("click", function () { select(i); });
        li.appendChild(btn);
        list.appendChild(li);
      }
    });
  }
})();
