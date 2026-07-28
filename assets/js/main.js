/* ==========================================================
   Ro'zimov Farhod — Portfolio / main.js
   ========================================================== */
(function () {
  "use strict";

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ── 1. Mobil menyu ─────────────────────────────── */
  var burger = $("#burger");
  var links = $("#navLinks");

  function closeMenu() {
    if (!links) return;
    links.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }

  if (burger && links) {
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });

    $$("a", links).forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (e) {
      if (!links.contains(e.target) && !burger.contains(e.target)) closeMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ── 2. Scroll holati: navbar + yuqoriga tugmasi ── */
  var nav = $("#nav");
  var toTop = $("#toTop");

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle("is-stuck", y > 24);
    if (toTop) toTop.classList.toggle("is-show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ── 3. Reveal animatsiyasi + progress barlar ───── */
  var revealables = $$(".reveal");
  var bars = $$(".bar");

  bars.forEach(function (b) {
    b.style.setProperty("--w", (b.dataset.bar || 0) + "%");
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealables.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 0.07 + "s";
      io.observe(el);
    });

    var barIo = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.classList.add("is-fill");
          barIo.unobserve(en.target);
        });
      },
      { threshold: 0.4 }
    );
    bars.forEach(function (b) { barIo.observe(b); });
  } else {
    revealables.forEach(function (el) { el.classList.add("is-in"); });
    bars.forEach(function (b) { b.classList.add("is-fill"); });
  }

  /* ── 4. Marquee: uzluksiz aylanish uchun nusxalash ─ */
  $$("[data-marquee]").forEach(function (track) {
    track.innerHTML += track.innerHTML;
  });

  /* ── 5. Faol menyu bandi ────────────────────────── */
  var sections = $$("section[id]");
  var navAnchors = $$(".nav__links a");

  function setActive() {
    var pos = (window.pageYOffset || document.documentElement.scrollTop) + 140;
    var current = "";
    sections.forEach(function (sec) {
      if (pos >= sec.offsetTop) current = sec.id;
    });
    navAnchors.forEach(function (a) {
      a.classList.toggle("is-active", a.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", setActive, { passive: true });
  setActive();

  /* ── 6. Joriy yil ───────────────────────────────── */
  var year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
