/* The family bar: one thin row at the top of every site in the family, linking them to each other.
   One file, kept in nasurm/lab (bar/bar.js) and copied into each site, so a site never waits on another to load.
   It draws in its own shadow root, so a site's styles can't break it and it can't break the site's.
   Add it with <script src="/bar.js" defer></script>; it follows the page's lang (ar/en) and dark/light theme.
   It sets --family-bar on <html> (32px, 26px on short screens) so a page sized to the window can use calc(100dvh - var(--family-bar, 0px)). */
(function () {
  if (document.getElementById("family-bar")) return;
  var SITES = [
    { host: "nassirmajed.sa", url: "https://nassirmajed.sa/", en: "All projects", ar: "كل المشاريع" },
    { host: "zadia.nassirmajed.sa", url: "https://zadia.nassirmajed.sa/", en: "Zadia", ar: "زاديا" },
    { host: "nextfit.dev", url: "https://nextfit.dev/", en: "Nextfit", ar: "Nextfit" },
    { host: "lab.nassirmajed.sa", url: "https://lab.nassirmajed.sa/", en: "Lab", ar: "المختبر" },
    { host: "tech.nassirmajed.sa", url: "https://tech.nassirmajed.sa/", en: "Tech stack", ar: "التقنيات" }
  ];
  var root = document.documentElement, here = location.hostname.replace(/^www\./, "");
  var host = document.createElement("div");
  host.id = "family-bar";
  host.setAttribute("data-family-bar", "");
  var sh = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
  function dark() {
    var t = root.getAttribute("data-theme");
    if (t) return t !== "light";
    // no theme set: go by how dark the page itself is painted (a site may be dark by default whatever the system says)
    var els = [document.body, root];
    for (var i = 0; i < els.length; i++) {
      var m = els[i] && getComputedStyle(els[i]).backgroundColor.match(/[\d.]+/g);
      if (m && (m.length < 4 || +m[3] > 0.5)) return (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) < 128;
    }
    return matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function draw() {
    var ar = (root.lang || "").slice(0, 2) === "ar", d = dark();
    sh.innerHTML = "<style>" +
      ":host{all:initial;display:block}" +
      "nav{box-sizing:border-box;display:flex;align-items:center;gap:2px;height:var(--family-bar,32px);padding:0 10px;overflow-x:auto;scrollbar-width:none;" +
      "font:600 12px/1 system-ui,-apple-system,'Segoe UI','IBM Plex Sans Arabic',sans-serif;letter-spacing:0;" +
      "background:" + (d ? "#0B0F16" : "#F4F5F7") + ";border-bottom:1px solid " + (d ? "#1E2532" : "#E4E7EC") + "}" +
      "nav::-webkit-scrollbar{display:none}" +
      "a{flex:none;display:inline-flex;align-items:center;height:24px;padding:0 9px;border-radius:7px;text-decoration:none;white-space:nowrap;color:" + (d ? "#9AA3B2" : "#5B6474") + "}" +
      "a:hover{color:" + (d ? "#F2F4F7" : "#111827") + ";background:" + (d ? "#161C27" : "#E8EBF0") + "}" +
      "a:focus-visible{outline:2px solid " + (d ? "#7FA8FF" : "#2563EB") + ";outline-offset:1px}" +
      "a[aria-current]{color:" + (d ? "#F2F4F7" : "#111827") + ";background:" + (d ? "#1A2130" : "#FFFFFF") + ";box-shadow:0 0 0 1px " + (d ? "#283040" : "#D9DEE6") + "}" +
      "i{width:6px;height:6px;border-radius:2px;margin-inline-end:6px;background:currentColor;opacity:.55}" +
      "a[aria-current] i{opacity:1}" +
      "</style><nav dir=\"" + (ar ? "rtl" : "ltr") + "\" aria-label=\"" + (ar ? "مواقع العائلة" : "Family of sites") + "\">" +
      SITES.map(function (s) {
        var cur = here === s.host;
        return "<a href=\"" + s.url + "\"" + (cur ? " aria-current=\"page\"" : "") + "><i aria-hidden=\"true\"></i>" + (ar ? s.ar : s.en) + "</a>";
      }).join("") + "</nav>";
  }
  function mount() {
    if (!document.body) return;
    document.body.insertBefore(host, document.body.firstChild);
    // pages that fill the window (height: 100dvh) subtract this so nothing is pushed below the fold
    // 32px, or 26px on short screens (small phones), where every line of a page that fits the window counts
    var st = document.createElement("style");
    st.textContent = ":root{--family-bar:32px}@media (max-height:700px){:root{--family-bar:26px}}";
    (document.head || root).appendChild(st);
    draw();
    // redraw when the page switches language or theme
    new MutationObserver(draw).observe(root, { attributes: true, attributeFilter: ["lang", "data-theme", "dir"] });
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
