  // Each site that uses these labs sets window.LAB_CFG before the script: its name (tab title), its storage prefix,
  // where the other labs live, and whether to show its own call to action. Nothing typed leaves the browser.
  var CFG = window.LAB_CFG || {}, BRAND = CFG.brand || "Lab", STORE = CFG.store || "lab", LINKS = CFG.links || {};
  function href(k, d) { return LINKS[k] || d; }
  var root = document.documentElement, $ = function (id) { return document.getElementById(id); };
  var PARTS = ["goal", "context", "example", "research", "ask"];  // the five colours, by position
  var C = {
    en: { lab_p: "Prompts", lab_t: "Tokens", lab_s: "Stack", home: BRAND, skills: "Top 10 skills for Claude", source: "Source code (MIT)",
          copied: "Copied", none: "Write something first", back: "Back", next: "Next", score: "{n} right", t_prompts: "Prompt lab", t_tokens: "Token lab", t_stack: "Stack picker" },
    ar: { lab_p: "الطلبات", lab_t: "التوكنز", lab_s: "الأدوات", home: BRAND, skills: "أفضل 10 مهارات لـ Claude", source: "الكود المصدري (MIT)",
          copied: "تم النسخ", none: "اكتب شيئًا أولًا", back: "رجوع", next: "التالي", score: "{n} صح", t_prompts: "مختبر الطلبات", t_tokens: "مختبر التوكنز", t_stack: "اختيار الأدوات" }
  };
  function L() { return root.lang === "ar" ? "ar" : "en"; }
  function t(k, v) {
    var X = CFG.t || {}, s = T[L()][k]; if (s == null && X[L()]) s = X[L()][k]; if (s == null) s = C[L()][k]; if (s == null) s = T.en[k] != null ? T.en[k] : (C.en[k] || "");
    if (v) for (var x in v) s = s.split("{" + x + "}").join(v[x]);
    return s;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function toast(m) { var e = $("toast"); e.textContent = m; e.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove("on"); }, 1400); }
  function say(m) { $("live").textContent = m; }
  function cssc(i) { return 'style="--c:var(--p-' + PARTS[i] + ')"'; }
  function copy(s) { if (!s.trim()) return toast(t("none")); (navigator.clipboard ? navigator.clipboard.writeText(s) : Promise.reject()).then(function () { toast(t("copied")); }, function () { toast(t("copied")); }); }
  var ARR = ' <span class="arr" aria-hidden="true">→</span>';
  function burst(el) {
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (var i = 0; i < 18; i++) {
      var d = document.createElement("i"), a = Math.random() * Math.PI * 2, r = 40 + Math.random() * 70;
      d.className = "boom";
      d.style.cssText = "--c:var(--p-" + PARTS[i % 5] + ");--x0:" + (20 + Math.random() * 60) + "%;--y0:50%;--dx:" + Math.cos(a) * r + "px;--dy:" + Math.sin(a) * r + "px;--r:" + (Math.random() * 360) + "deg";
      el.appendChild(d);
    }
    setTimeout(function () { [].forEach.call(el.querySelectorAll(".boom"), function (x) { x.remove(); }); }, 900);
  }
  function chrome(lab) {
    document.title = t(lab) + " · " + BRAND;
    [].forEach.call(document.querySelectorAll("[data-t]"), function (e) { e.textContent = t(e.dataset.t); });
    if ($("lang")) $("lang").textContent = L() === "ar" ? "EN" : "ع";
    if ($("labs")) $("labs").setAttribute("aria-label", t("t_prompts") + " / " + t("t_tokens") + (LINKS.stack ? " / " + t("t_stack") : ""));
  }
  function boot(paint) {
    if ($("lang")) $("lang").onclick = function () { var l = L() === "ar" ? "en" : "ar"; root.lang = l; root.dir = l === "ar" ? "rtl" : "ltr"; try { localStorage.setItem(STORE + "-lang", l); } catch (e) {} paint(); };
    if ($("theme")) $("theme").onclick = function () { var m = root.getAttribute("data-theme") === "light" ? "dark" : "light"; root.setAttribute("data-theme", m); try { localStorage.setItem(STORE + "-mode", m); } catch (e) {} };
    paint();
  }
