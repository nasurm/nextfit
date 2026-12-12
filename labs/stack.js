
  // Stack picker: say what you're building, get a free-first stack, each pick with why, its free limit and when you'd
  // start paying. Rules only, in the browser. Limits were read from each tool's own page on CHECKED; every card links there.
  var CHECKED = "2026-12-12";
  var T = {
    en: {
      kick: "1 min · free", h1: "What should I <em>build it with?</em>", win: "A free-first stack, with the catch spelled out.",
      lede: "Pick what you're building and answer three questions. Every pick says why, what's free, and when you'd start paying.",
      pick: "What are you building?", q: "A few questions", go: "Show my stack", again: "Start over",
      k_site: "A website", k_site_d: "Landing page, portfolio, docs",
      k_app: "A web app", k_app_d: "Accounts and saved data",
      k_ai: "An AI assistant", k_ai_d: "A chatbot or helper on your data",
      k_bot: "A bot or API", k_bot_d: "Telegram, WhatsApp, a backend",
      k_store: "A shop", k_store_d: "Sell products or bookings",
      k_mobile: "A phone app", k_mobile_d: "On people's home screens",
      k_auto: "An automation", k_auto_d: "Scheduled jobs, data, reports",
      o_login: "People sign in and save things", o_ai: "It uses an AI model", o_paid: "It's a business (people pay, or it sells)",
      o_private: "It handles private data (customers, health, money)",
      yes: "Yes", no: "No",
      res_h: "Your free-first stack", res_p: "Start here. Each card says when the free plan stops being enough.",
      free: "Free", pay: "You'd pay when", why: "Why", open: "Pricing page",
      r_host: "Host", r_front: "Pages", r_data: "Data and sign-in", r_logic: "Server logic", r_model: "AI model", r_email: "Email",
      r_server: "Always-on server", r_jobs: "Scheduled jobs", r_flow: "Workflows", r_app: "App", r_notebook: "Notebooks", r_pay: "Payments", r_share: "Share results",
      side_h: "Limits to watch", side_empty: "Your picks show up here.", checked: "Free limits checked on {d}. Plans change, so open the pricing page before you rely on one.",
      copy: "Copy my stack", warn: "Heads-up",
      w_paid_gh: "GitHub Pages isn't meant for running a business, so the business version starts on Cloudflare Pages.",
      w_private_ai: "With private data, keep it on your own machine (Ollama) or use a paid plan whose terms say your data isn't used for training.",
      w_gemini: "On the free tier, Google may use what you send to improve its products. Fine for a demo, not for customer data.",
      live: "Your stack has {n} parts."
    },
    ar: {
      kick: "دقيقة · مجانًا", h1: "بإيش <em>أبنيه؟</em>", win: "أدوات مجانية أول، والشرط مكتوب بوضوح.",
      lede: "اختر وش تبني وجاوب ثلاث أسئلة. كل اختيار يقول ليش، وش المجاني فيه، ومتى بتبدأ تدفع.",
      pick: "وش تبني؟", q: "كم سؤال", go: "ورني أدواتي", again: "ابدأ من جديد",
      k_site: "موقع", k_site_d: "صفحة تعريفية، معرض أعمال، توثيق",
      k_app: "تطبيق ويب", k_app_d: "حسابات وبيانات محفوظة",
      k_ai: "مساعد ذكاء اصطناعي", k_ai_d: "شات بوت أو مساعد على بياناتك",
      k_bot: "بوت أو API", k_bot_d: "تيليجرام، واتساب، خادم",
      k_store: "متجر", k_store_d: "تبيع منتجات أو حجوزات",
      k_mobile: "تطبيق جوال", k_mobile_d: "على شاشة الناس الرئيسية",
      k_auto: "أتمتة", k_auto_d: "مهام مجدولة، بيانات، تقارير",
      o_login: "الناس يسجلون دخول ويحفظون أشياء", o_ai: "يستخدم نموذج ذكاء اصطناعي", o_paid: "مشروع تجاري (الناس تدفع، أو يبيع)",
      o_private: "فيه بيانات خاصة (عملاء، صحة، فلوس)",
      yes: "نعم", no: "لا",
      res_h: "أدواتك المجانية أول", res_p: "ابدأ من هنا. كل بطاقة تقول متى الخطة المجانية ما تكفي.",
      free: "مجانًا", pay: "بتدفع لما", why: "ليش", open: "صفحة الأسعار",
      r_host: "الاستضافة", r_front: "الصفحات", r_data: "البيانات وتسجيل الدخول", r_logic: "منطق الخادم", r_model: "نموذج الذكاء", r_email: "الإيميل",
      r_server: "خادم شغّال دايم", r_jobs: "مهام مجدولة", r_flow: "سير العمل", r_app: "التطبيق", r_notebook: "دفاتر البيانات", r_pay: "الدفع", r_share: "انشر النتائج",
      side_h: "حدود انتبه لها", side_empty: "اختياراتك تطلع هنا.", checked: "الحدود المجانية متحققة بتاريخ {d}. الخطط تتغير، فافتح صفحة الأسعار قبل ما تعتمد عليها.",
      copy: "انسخ أدواتي", warn: "انتبه",
      w_paid_gh: "GitHub Pages مو مخصص لتشغيل مشروع تجاري، فالنسخة التجارية تبدأ على Cloudflare Pages.",
      w_private_ai: "مع البيانات الخاصة، خلها على جهازك (Ollama) أو استخدم خطة مدفوعة شروطها تقول إن بياناتك ما تُستخدم للتدريب.",
      w_gemini: "في الخطة المجانية، ممكن Google تستخدم اللي ترسله لتحسين منتجاتها. ينفع للتجربة، مو لبيانات العملاء.",
      live: "أدواتك فيها {n} أجزاء."
    }
  };
  // each tool: its name, why (by language), what's free, when you'd pay, and its own pricing or limits page
  var TOOLS = {
    ghpages: { n: "GitHub Pages", u: "https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits",
      en: ["Plain files straight from your repo, nothing to run.", "Public repos, personal and project sites.", "You need a private repo or it becomes a business."],
      ar: ["ملفات عادية من المستودع مباشرة، ما فيه شي يشتغل.", "مستودعات عامة، مواقع شخصية ومشاريع.", "تحتاج مستودع خاص أو يصير مشروع تجاري."] },
    cfpages: { n: "Cloudflare Pages", u: "https://developers.cloudflare.com/pages/platform/limits/",
      en: ["Fast everywhere, your own domain, fine for a business.", "500 builds a month.", "You deploy more than about 15 times a day."],
      ar: ["سريع في كل مكان، دومينك الخاص، وينفع للتجاري.", "500 نشر في الشهر.", "تنشر أكثر من 15 مرة تقريبًا في اليوم."] },
    vercel: { n: "Vercel (Hobby)", u: "https://vercel.com/docs/plans/hobby",
      en: ["Best fit for Next.js, previews for every change.", "Personal, non-commercial use. 100 GB transfer and 1M function calls a month.", "It earns money, or you need a team."],
      ar: ["الأنسب لـ Next.js، ومعاينة لكل تغيير.", "استخدام شخصي غير تجاري. 100 GB نقل ومليون استدعاء في الشهر.", "يصير يجيب فلوس، أو تحتاج فريق."] },
    workers: { n: "Cloudflare Workers", u: "https://developers.cloudflare.com/workers/platform/limits/",
      en: ["Small server code with no server to look after. Keeps API keys off the page.", "100,000 requests a day.", "Steady traffic passes 100k requests a day."],
      ar: ["كود خادم صغير بدون خادم تهتم فيه. يخلي مفاتيح الـ API بعيد عن الصفحة.", "100,000 طلب في اليوم.", "الزيارات تتجاوز 100 ألف طلب يوميًا."] },
    supabase: { n: "Supabase", u: "https://supabase.com/pricing",
      en: ["A real Postgres database with sign-in built in.", "500 MB database, 50,000 monthly users, 1 GB files, 2 active projects.", "You outgrow 500 MB, or can't let it pause: free projects pause after a week with no activity."],
      ar: ["قاعدة بيانات Postgres حقيقية وتسجيل دخول جاهز.", "قاعدة 500 MB، و50,000 مستخدم شهريًا، و1 GB ملفات، ومشروعين نشطين.", "تتجاوز 500 MB، أو ما تقدر يوقف: المشاريع المجانية توقف بعد أسبوع بدون نشاط."] },
    resend: { n: "Resend", u: "https://resend.com/pricing",
      en: ["Sign-in codes and receipts from your own domain.", "3,000 emails a month, 100 a day.", "You send more than 100 emails in a day."],
      ar: ["أكواد الدخول والإيصالات من دومينك.", "3,000 إيميل في الشهر، 100 في اليوم.", "ترسل أكثر من 100 إيميل في يوم."] },
    openrouter: { n: "OpenRouter (free models)", u: "https://openrouter.ai/docs/api-reference/limits",
      en: ["One key, many models, including free ones to try ideas.", "Models ending in :free: 20 a minute, 50 a day (1,000 a day once you've bought $10 of credit).", "Real users arrive: 50 a day runs out fast."],
      ar: ["مفتاح واحد ونماذج كثيرة، منها مجانية تجرّب فيها أفكارك.", "النماذج اللي تنتهي بـ ‎:free‎: 20 في الدقيقة، 50 في اليوم (1,000 لما تشتري رصيد 10 دولار).", "يجون مستخدمين حقيقيين: الـ 50 تخلص بسرعة."] },
    gemini: { n: "Gemini API (free tier)", u: "https://ai.google.dev/gemini-api/docs/pricing",
      en: ["Strong models with a free tier, good in Arabic.", "Free tier with rate limits per model.", "You need higher limits, or customer data: then use the paid tier."],
      ar: ["نماذج قوية مع خطة مجانية، وزينة بالعربي.", "خطة مجانية بحدود لكل نموذج.", "تحتاج حدود أعلى، أو بيانات عملاء: وقتها الخطة المدفوعة."] },
    ollama: { n: "Ollama (on your machine)", u: "https://ollama.com",
      en: ["Open models on your own computer or server. Nothing leaves it.", "$0. As fast as your machine.", "Answers are too slow for your users; then rent a GPU or use an API."],
      ar: ["نماذج مفتوحة على جهازك أو خادمك. ما يطلع شي منه.", "صفر دولار. سرعته على قد جهازك.", "الردود بطيئة على مستخدمينك؛ وقتها استأجر GPU أو استخدم API."] },
    oracle: { n: "Oracle Cloud Always Free", u: "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm",
      en: ["A real server that stays on, for bots and anything long-running.", "Always Free compute. Oracle may reclaim instances it sees as idle.", "You need a promise it stays up, or more than the free shape."],
      ar: ["خادم حقيقي شغّال دايم، للبوتات وأي شي يشتغل طويل.", "سيرفرات مجانية دائمًا. Oracle ممكن تسترجع السيرفر اللي تشوفه خامل.", "تحتاج ضمان إنه يبقى شغّال، أو أكبر من الحجم المجاني."] },
    render: { n: "Render (free)", u: "https://render.com/docs/free",
      en: ["Push code, get a URL. Easiest way to run a small backend.", "Free web services sleep after 15 minutes idle and take about a minute to wake.", "Users notice the wake-up wait."],
      ar: ["ارفع الكود وتاخذ رابط. أسهل طريقة تشغّل خادم صغير.", "الخدمات المجانية تنام بعد 15 دقيقة بدون زيارات وتاخذ دقيقة تقريبًا عشان تصحى.", "المستخدمين يلاحظون انتظار الصحيان."] },
    actions: { n: "GitHub Actions", u: "https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions",
      en: ["Run a script on a schedule, right next to your code.", "Free on public repos. Private repos: $12 of compute a month (about 2,000 Linux minutes).", "Private jobs run for hours every day."],
      ar: ["شغّل سكربت بجدول، جنب كودك.", "مجاني للمستودعات العامة. الخاصة: 12 دولار حوسبة شهريًا (قرابة 2,000 دقيقة لينكس).", "مهام خاصة تشتغل ساعات كل يوم."] },
    n8n: { n: "n8n (self-hosted)", u: "https://docs.n8n.io/hosting/",
      en: ["Drag-and-drop workflows that connect your apps.", "The community edition is free on your own server.", "You'd rather not run a server: n8n Cloud is paid."],
      ar: ["سير عمل بالسحب والإفلات يربط تطبيقاتك.", "نسخة المجتمع مجانية على خادمك.", "ما تبي تشغّل خادم: n8n Cloud مدفوع."] },
    colab: { n: "Google Colab", u: "https://research.google.com/colaboratory/faq.html",
      en: ["Python notebooks in the browser, with a GPU sometimes.", "Free, but resources aren't guaranteed and sessions end after 12 hours at most.", "You need a GPU you can count on."],
      ar: ["دفاتر بايثون في المتصفح، ومعها GPU أحيانًا.", "مجاني، بس الموارد مو مضمونة والجلسة تنتهي بعد 12 ساعة بالكثير.", "تحتاج GPU تعتمد عليه."] },
    checkout: { n: "A payment provider's hosted checkout",
      en: ["You never touch card numbers: the provider's own page takes the payment.", "No monthly fee on most providers; a cut of each sale.", "From your first sale: every payment has a fee."],
      ar: ["ما تلمس أرقام البطاقات أبد: صفحة المزوّد نفسه تاخذ الدفع.", "أغلب المزوّدين بدون رسوم شهرية؛ ياخذون نسبة من كل بيعة.", "من أول بيعة: كل عملية لها رسوم."] },
    hfspaces: { n: "Hugging Face Spaces", u: "https://huggingface.co/docs/hub/spaces-overview",
      en: ["Put a Streamlit or Gradio dashboard online in minutes.", "Free CPU Basic hardware; a free Space sleeps when nobody uses it.", "You need a GPU, or it must answer instantly."],
      ar: ["انشر لوحة Streamlit أو Gradio بدقايق.", "عتاد CPU Basic مجاني؛ المساحة المجانية تنام لما محد يستخدمها.", "تحتاج GPU، أو لازم يرد على طول."] },
    pwa: { n: "Installable web app (PWA)", u: "https://web.dev/explore/progressive-web-apps",
      en: ["Your web app on the home screen, no store review, one codebase.", "$0 beyond your hosting.", "You need store listing or phone features the web can't reach."],
      ar: ["تطبيقك على الشاشة الرئيسية بدون مراجعة متجر، وبكود واحد.", "صفر دولار غير الاستضافة.", "تحتاج تكون في المتجر أو مزايا جوال ما يوصلها الويب."] },
    expo: { n: "Expo (React Native)", u: "https://expo.dev/pricing",
      en: ["One codebase for iPhone and Android; test on your phone with Expo Go.", "Free plan with a limited number of cloud builds a month.", "You build often in the cloud. The stores charge too: Apple $99 a year, Google Play $25 once."],
      ar: ["كود واحد للآيفون والأندرويد؛ جرّبه على جوالك بـ Expo Go.", "خطة مجانية بعدد محدود من البناء السحابي شهريًا.", "تبني كثير في السحابة. والمتاجر لها رسوم: Apple 99 دولار سنويًا، وGoogle Play 25 دولار مرة وحدة."] }
  };
  // the rules: what each kind starts with, then what each answer adds or swaps
  function build(o) {
    var k = o.kind, s = [], warn = [];
    function add(role, id) { if (!s.some(function (x) { return x.id === id; })) s.push({ role: role, id: id }); }
    var front = o.paid ? "cfpages" : "ghpages";
    if (o.paid && k === "site") warn.push("w_paid_gh");
    if (k === "site") add("r_host", front);
    if (k === "app" || k === "ai") { add("r_front", "cfpages"); add("r_logic", "workers"); }
    if (k === "app") add("r_data", "supabase");
    if (k === "store") { add("r_front", "cfpages"); add("r_pay", "checkout"); add("r_logic", "workers"); }
    if (k === "bot") { add("r_logic", "workers"); add("r_server", o.paid ? "oracle" : "render"); }
    if (k === "mobile") { add("r_app", "pwa"); add("r_front", "cfpages"); add("r_app", "expo"); }
    if (k === "auto") { add("r_jobs", "actions"); add("r_flow", "n8n"); add("r_server", "oracle"); add("r_notebook", "colab"); add("r_share", "hfspaces"); }
    if (o.login) { add("r_data", "supabase"); add("r_email", "resend"); }
    if (o.ai || k === "ai") {
      if (o.priv) { add("r_model", "ollama"); warn.push("w_private_ai"); }
      else { add("r_model", "openrouter"); add("r_model", "gemini"); if (o.paid) warn.push("w_gemini"); }
    }
    return { s: s, warn: warn };
  }
  var KEY = STORE + "-stack", S = { kind: "", login: false, ai: false, paid: false, priv: false, done: false };
  try { var saved = JSON.parse(localStorage.getItem(KEY) || "null"); if (saved && typeof saved.kind === "string") S = saved; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  var KINDS = ["site", "app", "ai", "store", "bot", "mobile", "auto"], OPTS = ["login", "ai", "paid", "priv"];
  function tl(id) { return TOOLS[id][L()]; }

  function chooser() {
    return '<div class="enter"><span class="kick">' + esc(t("kick")) + "</span><h1>" + t("h1") + '</h1><p class="win">' + esc(t("win")) + '</p><p class="lede">' + esc(t("lede")) + "</p>" +
      '<p class="lbl">' + esc(t("pick")) + '</p><div class="worlds" role="group" aria-label="' + esc(t("pick")) + '">' + KINDS.map(function (k) {
        return '<button type="button" class="world" data-k="' + k + '" aria-pressed="' + (S.kind === k) + '"><b>' + esc(t("k_" + k)) + "</b><small>" + esc(t("k_" + k + "_d")) + "</small></button>";
      }).join("") + "</div>" +
      (S.kind ? '<p class="lbl">' + esc(t("q")) + '</p><div class="qs">' + OPTS.map(function (q, i) {
        var lab = t("o_" + (q === "priv" ? "private" : q));
        return '<div class="qrow" ' + cssc(i) + '><span>' + esc(lab) + '</span><div class="yn" role="group" aria-label="' + esc(lab) + '">' +
          '<button type="button" data-q="' + q + '" data-v="1" aria-pressed="' + !!S[q] + '">' + esc(t("yes")) + '</button><button type="button" data-q="' + q + '" data-v="0" aria-pressed="' + !S[q] + '">' + esc(t("no")) + "</button></div></div>";
      }).join("") + '</div><div class="row"><button type="button" class="btn pri" id="show">' + esc(t("go")) + ARR + "</button></div>" : "") + "</div>";
  }
  function result() {
    var r = build(S);
    return '<div class="enter"><h2 id="st-h" tabindex="-1">' + esc(t("res_h")) + '</h2><p class="lede">' + esc(t("res_p")) + "</p>" +
      (r.warn.length ? '<ul class="tips">' + r.warn.map(function (w) { return "<li><b>" + esc(t("warn")) + ":</b> " + esc(t(w)) + "</li>"; }).join("") + "</ul>" : "") +
      '<div class="stack">' + r.s.map(function (x, i) {
        var d = tl(x.id);
        return '<article class="tool" ' + cssc(i % 5) + '><span class="tag">' + esc(t(x.role)) + "</span><h3>" + esc(TOOLS[x.id].n) + "</h3>" +
          '<p><b>' + esc(t("why")) + ":</b> " + esc(d[0]) + "</p><p><b>" + esc(t("free")) + ":</b> " + esc(d[1]) + "</p><p><b>" + esc(t("pay")) + ":</b> " + esc(d[2]) + "</p>" +
          (TOOLS[x.id].u ? '<a class="link" href="' + esc(TOOLS[x.id].u) + '" target="_blank" rel="noopener">' + esc(t("open")) + "</a>" : "") + "</article>";
      }).join("") + "</div>" +
      (CFG.lessons && CFG.lessons[S.kind] ? '<div class="cta"><a class="btn" href="' + esc(CFG.lessons[S.kind].href) + '">' + esc(CFG.lessons[S.kind][L()] || CFG.lessons[S.kind].ar) + ARR + "</a></div>" : "") +
      '<div class="row"><button type="button" class="btn pri" data-copy>' + esc(t("copy")) + '</button><button type="button" class="link" data-again>' + esc(t("again")) + "</button></div>" +
      '<p class="empty-note" style="margin-top:12px">' + esc(t("checked", { d: CHECKED })) + "</p></div>";
  }
  function side() {
    var el = $("side"); el.hidden = !S.kind;
    if (el.hidden) return;
    var r = build(S);
    el.innerHTML = '<div class="card"><h3>' + esc(t("side_h")) + '</h3><ul class="tl">' + r.s.map(function (x, i) {
      return "<li " + cssc(i % 5) + "><span>" + esc(TOOLS[x.id].n) + '</span><span></span><small class="empty-note" style="grid-column:1/-1">' + esc(tl(x.id)[1]) + "</small></li>";
    }).join("") + "</ul></div>";
  }
  function text() {
    var r = build(S);
    return r.s.map(function (x) { var d = tl(x.id); return t(x.role) + ": " + TOOLS[x.id].n + "\n  " + t("free") + ": " + d[1] + "\n  " + t("pay") + ": " + d[2] + (TOOLS[x.id].u ? "\n  " + TOOLS[x.id].u : ""); }).join("\n") +
      "\n(" + t("checked", { d: CHECKED }) + ")";
  }
  function go(focus) {
    save();
    $("stage").innerHTML = S.done && S.kind ? result() : chooser();
    side();
    if (focus) { var h = $("st-h") || $("stage"); h.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: "smooth" }); }
    if (S.done) say(t("live", { n: build(S).s.length }));
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.k) { S.kind = b.dataset.k; S.done = false; go(); return; }
    if (b.dataset.q) { S[b.dataset.q] = b.dataset.v === "1"; go(); return; }
    if (b.id === "show") { S.done = true; go(true); burst(document.querySelector(".stack")); return; }
    if (b.hasAttribute("data-copy")) { copy(text()); return; }
    if (b.hasAttribute("data-again")) { S = { kind: "", login: false, ai: false, paid: false, priv: false, done: false }; go(true); return; }
  });
  boot(function () {
    chrome("t_stack");
    $("side").setAttribute("aria-label", t("side_h"));
    go();
  });
