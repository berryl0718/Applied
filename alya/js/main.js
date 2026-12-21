(function () {
  "use strict";

  var SHOP = window.ALYA_SHOP || { products: [], socials: {} };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var LABELS = { sticker: "Sticker", tote: "Tote bag", tshirt: "T-shirt", plush: "Plushie" };

  /* ---------- toast ---------- */
  var toastEl = document.getElementById("toast");
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2800);
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  /* Shopee link: open the shop, or say it's opening soon */
  function wireShopee(a, url) {
    if (url) {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        toast("Our Shopee shop is opening soon 💗");
      });
    }
  }

  /* ---------- product mockups ---------- */
  function mockup(p) {
    var wrap = el("div", "mock mock-" + p.type);
    var img = el("img");
    img.src = p.image;
    img.alt = "";
    img.loading = "lazy";

    if (p.type === "tshirt") {
      wrap.innerHTML =
        '<svg viewBox="0 0 200 200" aria-hidden="true"><path class="tee" d="M70 22 C80 34 120 34 130 22 L168 40 L190 78 L160 92 L152 80 L152 184 L48 184 L48 80 L40 92 L10 78 L32 40 Z"/>' +
        '<path class="tee-collar" d="M78 25 C88 40 112 40 122 25"/></svg>';
    } else if (p.type === "tote") {
      wrap.appendChild(el("span", "handle"));
    }
    var print = el("div", "print");
    print.appendChild(img);
    wrap.appendChild(print);
    return wrap;
  }

  function card(p) {
    var c = el("article", "product");
    c.dataset.type = p.type;
    if (p.status === "soon") c.classList.add("is-soon");

    var visual = el("div", "product-visual");
    visual.appendChild(mockup(p));
    if (p.badge) visual.appendChild(el("span", "badge", p.badge));
    if (p.status === "soon") visual.appendChild(el("span", "ribbon", "coming soon"));
    c.appendChild(visual);

    var body = el("div", "product-body");
    body.appendChild(el("p", "product-type", LABELS[p.type] || p.type));
    body.appendChild(el("h3", "product-name", p.name));
    body.appendChild(el("p", "product-desc", p.description));

    var foot = el("div", "product-foot");
    if (p.price) foot.appendChild(el("span", "price", p.price));
    if (p.status === "soon") {
      var notify = el("button", "btn btn-small btn-ghost", "Notify me");
      notify.addEventListener("click", function () {
        toast("Follow us on Shopee to hear first when " + p.name + " arrives ✨");
      });
      foot.appendChild(notify);
    } else {
      var buy = el("a", "btn btn-small", "Buy on Shopee");
      buy.setAttribute("aria-label", "Buy " + p.name + " on Shopee");
      wireShopee(buy, p.link || SHOP.shopeeUrl);
      foot.appendChild(buy);
    }
    body.appendChild(foot);
    c.appendChild(body);
    return c;
  }

  var grid = document.getElementById("products");
  SHOP.products.forEach(function (p) { grid.appendChild(card(p)); });

  /* ---------- filters ---------- */
  var filters = document.querySelectorAll(".filter");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.dataset.filter;
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      grid.querySelectorAll(".product").forEach(function (c) {
        c.hidden = !(f === "all" || c.dataset.type === f);
      });
    });
  });

  /* ---------- shop + social links ---------- */
  document.querySelectorAll(".js-shopee").forEach(function (a) { wireShopee(a, SHOP.shopeeUrl); });
  document.querySelectorAll(".js-social").forEach(function (a) {
    var url = SHOP.socials && SHOP.socials[a.dataset.social];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
    else a.remove();
  });

  /* ---------- mobile nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- lightbox ---------- */
  var box = document.getElementById("lightbox");
  var boxImg = document.getElementById("lightbox-img");
  var boxCap = document.getElementById("lightbox-caption");
  document.querySelectorAll(".zoom").forEach(function (b) {
    b.addEventListener("click", function () {
      boxImg.src = b.dataset.full;
      boxImg.alt = b.querySelector("img").alt;
      boxCap.textContent = b.dataset.caption;
      if (box.showModal) box.showModal(); else box.setAttribute("open", "");
    });
  });
  document.getElementById("lightbox-close").addEventListener("click", function () { box.close(); });
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });

  /* ---------- breathing ---------- */
  var circle = document.getElementById("breath-circle");
  var label = document.getElementById("breath-label");
  var breathBtn = document.getElementById("breath-btn");
  var phases = [
    { text: "Breathe in…", cls: "in", ms: 4000 },
    { text: "Hold gently…", cls: "hold", ms: 3000 },
    { text: "Breathe out…", cls: "out", ms: 5000 }
  ];
  var breathTimer = null, phase = 0, rounds = 0;
  function step() {
    if (phase === 0 && rounds === 4) { stopBreath("All done. Well done, you 💗"); return; }
    var p = phases[phase];
    label.textContent = p.text;
    circle.className = "breath-circle " + p.cls;
    breathTimer = setTimeout(function () {
      phase = (phase + 1) % phases.length;
      if (phase === 0) rounds++;
      step();
    }, p.ms);
  }
  function stopBreath(msg) {
    clearTimeout(breathTimer);
    breathTimer = null;
    circle.className = "breath-circle";
    label.textContent = msg;
    breathBtn.textContent = "Start breathing";
  }
  breathBtn.addEventListener("click", function () {
    if (breathTimer) { stopBreath("Paused. Come back anytime."); return; }
    phase = 0; rounds = 0;
    breathBtn.textContent = "Stop";
    step();
  });

  /* ---------- soft notes ---------- */
  var notes = [
    "You're doing better than you think. 💗",
    "Rest is productive too. 🌙",
    "Drink some water, you deserve it. 🧋",
    "Small steps still take you places. 🐾",
    "It's okay to have a slow day. ☁️",
    "You are allowed to take up space. 🌸",
    "Be as gentle with yourself as you are with others. 🎀",
    "Tomorrow is a fresh page. 📖",
    "Your feelings are valid. ⭐",
    "Breathe. You've got this. 🍃"
  ];
  var noteEl = document.getElementById("soft-note");
  var lastNote = 0;
  document.getElementById("note-btn").addEventListener("click", function () {
    var i;
    do { i = Math.floor(Math.random() * notes.length); } while (i === lastNote);
    lastNote = i;
    noteEl.classList.remove("pop");
    void noteEl.offsetWidth;
    noteEl.textContent = notes[i];
    noteEl.classList.add("pop");
  });

  /* ---------- floating hearts & sparkles ---------- */
  if (!reduceMotion) {
    var floaties = document.querySelector(".floaties");
    var shapes = ["♡", "✿", "✦", "♡", "⋆", "❀"];
    for (var k = 0; k < 14; k++) {
      var s = el("span", null, shapes[k % shapes.length]);
      s.style.left = Math.random() * 100 + "%";
      s.style.fontSize = 12 + Math.random() * 18 + "px";
      s.style.animationDuration = 16 + Math.random() * 18 + "s";
      s.style.animationDelay = -Math.random() * 30 + "s";
      floaties.appendChild(s);
    }
  }

  /* ---------- gentle reveal on scroll ---------- */
  var reveal = document.querySelectorAll(".section");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("seen"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveal.forEach(function (s) { s.classList.add("will-reveal"); io.observe(s); });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
