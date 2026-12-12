// Theme toggle, active nav link, footer year, scroll progress and parallax background symbols.
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Active nav link
  var page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach(function (a) {
    if (a.getAttribute("href") === page) a.setAttribute("aria-current", "page");
  });

  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Theme toggle (choice is remembered)
  var btn = document.getElementById("theme-toggle");
  function isDark() {
    var t = root.getAttribute("data-theme");
    return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function label() { var d = isDark(); btn.dataset.mode = d ? "dark" : "light"; btn.setAttribute("aria-label", d ? "Switch to light theme" : "Switch to dark theme"); }
  if (btn) {
    label();
    btn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      label();
    });
  }

  // Background: physics / math / code symbols that drift at different speeds while scrolling
  var bg = document.createElement("div");
  bg.className = "bg"; bg.setAttribute("aria-hidden", "true");
  var syms = ["\u222B", "\u03C0", "\u03A3", "\u03BB", "E=mc\u00B2", "{ }", "</>", "\u221A", "\u0394", "F=ma", "\u221E", "01", "\u03C9", "x\u00B2"];
  var items = syms.map(function (s, i) {
    var el = document.createElement("span");
    el.textContent = s;
    el.style.left = ((i * 37 + 8) % 92) + "%";
    el.style.top = ((i * 53 + 5) % 95) + "%";
    el.style.fontSize = (28 + (i % 4) * 18) + "px";
    el.dataset.speed = (0.08 + (i % 5) * 0.07).toFixed(2);
    bg.appendChild(el);
    return el;
  });
  document.body.insertBefore(bg, document.body.firstChild);

  // Scroll progress bar
  var bar = document.createElement("div");
  bar.className = "progress";
  var header = document.querySelector("header");
  if (header) header.appendChild(bar);

  var ticking = false;
  function update() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? window.scrollY / max : 0;
    bar.style.transform = "scaleX(" + p + ")";
    if (!reduce) items.forEach(function (el) {
      var s = parseFloat(el.dataset.speed);
      el.style.transform = "translateY(" + (-window.scrollY * s) + "px) rotate(" + (window.scrollY * s * 0.05) + "deg)";
    });
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();

// Timeline animation: fill the line and reveal items as they scroll into view.
(function () {
  var lists = document.querySelectorAll(".timeline");
  if (!lists.length) return;
  document.documentElement.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function run() {
    var mark = window.innerHeight * 0.7;
    lists.forEach(function (tl) {
      var r = tl.getBoundingClientRect();
      var fill = Math.min(1, Math.max(0, (mark - r.top) / r.height));
      tl.style.setProperty("--fill", (reduce ? 1 : fill) * 100 + "%");
      tl.querySelectorAll("li").forEach(function (li) {
        if (reduce || li.getBoundingClientRect().top < mark) li.classList.add("in");
      });
    });
  }
  window.addEventListener("scroll", run, { passive: true });
  window.addEventListener("resize", run);
  run();
})();
