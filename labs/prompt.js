  var T = {
    en: {
      kick: "2 min · free", h1: "Make AI <em>understand you the first time</em>", win: "Better answers. Less back and forth.",
      lede: "Most bad answers start with a one-line ask. Fix yours in about two minutes.",
      pick: "What are you working on?", start: "Start", skip: "Just let me write", resume: "Pick up where I left off",
      w_founder: "Founder", w_founder_d: "Launching our new app", w_dev: "Developer", w_dev_d: "A bug that won't go away",
      w_vibe: "Vibecoder", w_vibe_d: "My first website", w_student: "Student", w_student_d: "Studying for a final",
      step: "{n}/5", spot: "Which one would you send?", right: "Right.", wrong: "The other one gets the better answer.",
      yours: "Now write yours", use: "Use the example", finish: "See my prompt",
      ok: "{part} ✓", keys: "Ctrl + Enter for the next step",
      goal: "Result", context: "Context", example: "Example", research: "Research", ask: "Ask me",
      goal_t: "Say the result you want, not the steps", goal_l: "Describe what done looks like: what it's for, how long, what shape. Let the AI work out how to get there.",
      context_t: "Say who you are and who it's for", context_l: "It knows nothing about you or your readers unless you tell it.",
      example_t: "Show it one real example you like", example_l: "A real sample tells it more than \"catchy\" or \"professional\" ever will.",
      research_t: "For bigger jobs, let it look first", research_l: "Ask it to check how good ones are usually done first. Best for big jobs, in a chat that can search the web.",
      so_far: "your prompt so far", ask_t: "Let it ask you", ask_l: "End by inviting questions. It'll catch what you forgot to say instead of guessing.",
      goal_y: "It knows what a good result looks like.", context_y: "Now it can write for your actual readers.", example_y: "It can match your style instead of guessing it.",
      research_y: "It'll build on what already works, not on a guess.", ask_y: "Anything you left out comes back as a question, not a guess.",
      goal_g: "What should the result do?", context_g: "Who's this for?", example_g: "What does good look like to you?", research_g: "How is this usually done well?", ask_g: "What did you forget to mention?",
      goal_h: "Try \"I want … that …\"", context_h: "Try \"I run…\" or \"it's for…\"", example_h: "Try \"something like: …\"",
      research_h: "Try \"first check how good … are usually done\"", ask_h: "Try \"ask me up to 3 questions first\"",
      built: "Your prompt", clarity: "parts in", guessing: "What the AI would have to guess", guessed: "Nothing left to guess.",
      ghost: "+ {part}", empty: "Your answers show up here.",
      done_h: "Here's your prompt", done_p: "You picked the better ask {n} times out of 5. Send it, then try the one-liner and compare.",
      claude: "Open in Claude", gpt: "Open in ChatGPT", copy: "Copy", again: "Try another", edit: "Edit",
      prac_h: "Try your own", prac_p: "Type a real request. The five parts light up as you cover them.", ph: "can you write a thank-you note to a customer who…",
      private: "What you type stays in your browser.",
      cta_h: "Every project on Nextfit comes with a ready prompt.", cta_p: "Open a review and tap \"Ask an AI\".",
      to_tokens: "Next: spend fewer tokens", live_step: "Step {n}: {part}", live_done: "Your prompt is complete."
    },
    ar: {
      kick: "دقيقتان · مجانًا", h1: "اسأل الذكاء الاصطناعي <em>يفهمك من أول مرة</em>",
      win: "إجابات أفضل، وأخذ وعطا أقل.",
      lede: "أغلب الإجابات الضعيفة تبدأ بطلب من سطر واحد. صلّح طلبك في دقيقتين تقريبًا.",
      pick: "على إيش تشتغل؟", start: "ابدأ", skip: "خلّني أكتب على طول", resume: "أكمل من حيث وقفت",
      w_founder: "رائد أعمال", w_founder_d: "إطلاق تطبيقنا الجديد", w_dev: "مطوّر", w_dev_d: "خطأ ما يبي ينحل",
      w_vibe: "مبرمج بالذكاء", w_vibe_d: "أول موقع لي", w_student: "طالب", w_student_d: "مذاكرة للاختبار النهائي",
      step: "{n}/5", spot: "أيهم بترسل؟", right: "صح.", wrong: "الثاني يجيب إجابة أفضل.",
      yours: "الحين اكتب طلبك", use: "استخدم المثال", finish: "شوف طلبي",
      ok: "{part} ✓", keys: "Ctrl + Enter للخطوة التالية",
      goal: "النتيجة", context: "السياق", example: "المثال", research: "البحث", ask: "اسألني",
      goal_t: "قل النتيجة اللي تبيها، مو الخطوات", goal_l: "وصّف شكل الشي لما يخلص: لأي غرض، كم طوله، وبأي شكل. وخله هو يعرف كيف يوصل لها.",
      context_t: "قل مين أنت ولمين الكلام", context_l: "ما يعرف عنك ولا عن جمهورك شي إلا إذا قلت له.",
      example_t: "وره مثال حقيقي يعجبك", example_l: "مثال حقيقي يوصل له أكثر من كلمة «جذاب» أو «احترافي».",
      research_t: "للمهام الكبيرة، خله يدوّر أول", research_l: "اطلب منه يشوف كيف تنسوّى الأشياء الزينة عادةً قبل ما يبدأ. يفيد للمهام الكبيرة لما يكون البحث في الويب شغال.",
      so_far: "طلبك لين الحين", ask_t: "خله يسألك", ask_l: "اختم بدعوة إنه يسألك. بيلقط اللي نسيت تقوله بدل ما يخمّن.",
      goal_y: "الحين يعرف وش شكل النتيجة الزينة.", context_y: "الحين يقدر يكتب لجمهورك الحقيقي.", example_y: "بيمشي على أسلوبك بدل ما يخمّنه.",
      research_y: "بيبني على اللي ينجح فعلًا، مو على تخمين.", ask_y: "أي شي ناقص بيرجع لك سؤال، مو تخمين.",
      goal_g: "وش لازم تسوي النتيجة؟", context_g: "لمين هذا؟", example_g: "وش الزين عندك؟", research_g: "كيف ينسوّى هذا عادةً بشكل زين؟", ask_g: "وش نسيت تقوله؟",
      goal_h: "جرّب «ابغى … يخلي …»", context_h: "جرّب «عندي…» أو «لـ…»", example_h: "جرّب «مثل: …»",
      research_h: "جرّب «دوّر أول كيف تنسوّى …»", ask_h: "جرّب «اسألني 3 أسئلة قبل ما تبدأ»",
      built: "طلبك", clarity: "أجزاء", guessing: "اللي بيضطر يخمّنه", guessed: "ما بقى شي يخمّنه.",
      ghost: "+ {part}", empty: "إجاباتك تطلع هنا.",
      done_h: "هذا طلبك", done_p: "اخترت الطلب الأفضل {n} من 5. أرسله، وبعدين جرّب الطلب القصير وقارن.",
      claude: "افتح في Claude", gpt: "افتح في ChatGPT", copy: "نسخ", again: "جرّب غيره", edit: "تعديل",
      prac_h: "جرّب طلبك", prac_p: "اكتب طلبًا حقيقيًا، والأجزاء الخمسة تضيء كل ما غطّيت واحد.", ph: "ممكن تكتب رسالة شكر لعميل…",
      private: "اللي تكتبه يبقى في متصفحك.",
      cta_h: "كل مشروع في Nextfit معه طلب جاهز.", cta_p: "افتح مراجعة واضغط «اسأل الذكاء الاصطناعي».",
      to_tokens: "التالي: وفّر في التوكنز", live_step: "الخطوة {n}: {part}", live_done: "طلبك مكتمل."
    }
  };
  // each world: the one-liner people usually send, then one line for each part, typed the way people type
  var EX = {
    en: {
      founder: { weak: "write me a marketing email", p: [
        "I want a launch email for our invoicing app that gets shop owners to book a 10 minute demo. short, with one button",
        "we're a 5 person startup in riyadh. it's going to small shop owners who still do their invoices on paper",
        "something with this vibe: \"your invoices, done before your coffee gets cold\"",
        "before you write, look at what launch emails for small business apps usually do well",
        "if anything's unclear, ask me up to 3 questions before you start"] },
      dev: { weak: "fix my code", p: [
        "I need this python function to return the right total, even when the list is empty. just the fixed code and one line per change",
        "I'm on python 3.12, it adds up rows from our billing export. code is below",
        "for example an empty list should give back {\"total\": 0}",
        "first check how this kind of bug is usually handled in python before you change anything",
        "if you need to see more of the code, ask me first"] },
      vibe: { weak: "make me a website", p: [
        "I want a one page website for my coffee cart that gets people to order ahead. one html file that works on phones",
        "I sell from a cart in jeddah, mostly to uni students. I've never written code before",
        "menu items written like \"Spanish latte - 14 SAR\"",
        "look up what good small cafe websites usually include before you start",
        "ask me anything you need to know first, like my opening hours"] },
      student: { weak: "help me study", p: [
        "I want a 5 day study plan that gets me ready for my biology final, as a table with 10 practice questions at the end",
        "I'm a first year student at king saud uni. the exam covers 6 chapters and I'm weakest on genetics",
        "questions like \"what's the difference between a gene and an allele?\"",
        "first check how good study plans for science exams are usually built",
        "ask me a few questions about my schedule before you make it"] }
    },
    ar: {
      founder: { weak: "اكتب لي إيميل تسويقي", p: [
        "ابغى إيميل إطلاق لتطبيق الفواتير حقنا يخلي أصحاب المحلات يحجزون عرض 10 دقايق. قصير وفيه زر واحد",
        "احنا شركة ناشئة 5 أشخاص في الرياض، والإيميل رايح لأصحاب محلات صغيرة لسا يكتبون فواتيرهم على ورق",
        "شي بهالروح: «فواتيرك جاهزة قبل ما تبرد قهوتك»",
        "قبل ما تكتب، شوف وش تسوي إيميلات الإطلاق الناجحة لتطبيقات المشاريع الصغيرة",
        "إذا فيه شي مو واضح، اسألني لين 3 أسئلة قبل ما تبدأ"] },
      dev: { weak: "صلّح الكود", p: [
        "أبي الدالة هذي ترجع المجموع الصح حتى لو القائمة فاضية. عطني الكود المصلّح وسطر لكل تغيير",
        "أنا على Python 3.12، والدالة تجمع صفوف ملف الفوترة حقنا. الكود تحت",
        "مثلًا القائمة الفاضية لازم ترجع {\"total\": 0}",
        "أول شي شوف كيف ينحل هالنوع من الأخطاء عادةً في بايثون قبل ما تغيّر شي",
        "إذا تحتاج تشوف باقي الكود، اسألني أول"] },
      vibe: { weak: "سوّ لي موقع", p: [
        "ابغى موقع صفحة وحدة لعربة القهوة حقتي يخلي الناس يطلبون قبل ما يوصلون. ملف HTML واحد يشتغل على الجوال",
        "أبيع من عربة في جدة، أغلب زبايني طلاب جامعة. وعمري ما كتبت كود",
        "المنيو مكتوب مثل: «سبانش لاتيه - 14 ريال»",
        "دوّر أول وش تحط مواقع المقاهي الصغيرة الناجحة",
        "اسألني أي شي تحتاجه قبل، مثل أوقات الدوام"] },
      student: { weak: "ساعدني أذاكر", p: [
        "ابغى خطة مذاكرة 5 أيام تجهزني لاختبار الأحياء النهائي، في جدول ومعها 10 أسئلة تدريب",
        "أنا طالب سنة أولى في جامعة الملك سعود، الاختبار 6 فصول وأضعف شي عندي الوراثة",
        "أسئلة مثل: «وش الفرق بين الجين والأليل؟»",
        "أول شي شوف كيف تنبني خطط المذاكرة الزينة لاختبارات العلوم",
        "اسألني كم سؤال عن جدولي قبل ما تسويها"] }
    }
  };
  // what each part looks like in a prompt: a light check in the browser, in English and Arabic
  var CHECK = {
    goal: /(^|[\s:،,.])(write|draft|create|make|build|plan|summari[sz]e|explain|compare|list|review|fix|find|translate|suggest|design|analy[sz]e|rewrite|improve|give me|help me|i want|i need|can you|could you|اكتب|صغ|أنشئ|انشئ|سوّ|سو|ابنِ|ابن|خطّط|خطط|لخّص|لخص|اشرح|قارن|راجع|صحّح|صحح|صلّح|صلح|اعرف|ترجم|اقترح|صمّم|صمم|حلّل|حلل|أعد|حسّن|حسن|ساعدني|أبغى|ابغى|أبي|ابي|أريد|اريد|أحتاج|احتاج|ممكن|تقدر)(?=[\s:،,.]|$)/i,
    context: /(\b(i am|i'm|i run|i work|i sell|we are|we're|our|my|for (a|an|my|our|new|small)|audience|readers|customers|users|students|because|currently|background|context)\b|أنا|انا|نحن|احنا|إحنا|عندي|لدي|أبيع|ابيع|شركتي|مشروعي|متجري|عملائي|زبائني|زبايني|جمهور|القرّاء|القراء|لأن|لان|حاليًا|حاليا|السياق)/i,
    example: /(\b(for example|e\.g\.|example|like this|such as|sample|like:)\b|```|[“"«].{3,}[”"»]|مثال|مثلًا|مثلا|مثل:|على سبيل المثال|نموذج)/i,
    research: /(\b(research|look up|look at|look into|check how|find out how|best practices?|what works|usually|search (the web|online))\b|ابحث|دوّر|دور على|شوف كيف|شوف وش|أفضل الممارسات|عادةً|عادة)/i,
    ask: /(\b(ask me|any questions|questions? (first|before)|check with me|clarify)\b|اسألني|اسالني|أسئلة قبل)/i
  };
  // S.s: 0 the start, 1-5 one part each, 6 the finished prompt and free practice; S.a: what the person wrote for each part
  var KEY = STORE + "-lab", S = { w: "founder", s: 0, a: {} }, seen = {}, shown = {};
  try { var saved = JSON.parse(localStorage.getItem(KEY) || "null"); if (saved && EX.en[saved.w] && saved.a) S = saved; } catch (e) {}
  if (/[?&]practice\b/.test(location.search)) S.s = 6;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function pc(p) { return cssc(PARTS.indexOf(p)); }
  function ex() { return EX[L()][S.w]; }
  function filled(p) { return (S.a[p] || "").trim(); }
  function prompt() { return PARTS.map(filled).filter(Boolean).join("\n"); }
  function n() { return PARTS.filter(filled).length; }
  function good(k) { return k % 2 ? "b" : "a"; }
  function right() { var r = 0; for (var k = 1; k <= 5; k++) if (seen[k] === good(k)) r++; return r; }
  function open(url, s) { if (!s.trim()) return toast(t("none")); window.open(url + encodeURIComponent(s), "_blank", "noopener"); }

  function steps() {
    var el = $("steps"); el.hidden = S.s === 0;
    el.innerHTML = PARTS.map(function (p, i) {
      var k = i + 1, cls = S.s === k ? "now" : (filled(p) || S.s > k ? "done" : "");
      return "<li><button type=\"button\" " + pc(p) + ' class="' + cls + '" data-go="' + k + '"' + (cls ? "" : " disabled") + (S.s === k ? ' aria-current="step"' : "") +
        "><i></i><span>" + esc(t(p)) + (filled(p) ? '<b class="ck" aria-hidden="true">✓</b>' : "") + "</span></button></li>";
    }).join("");
  }
  function side() {
    var el = $("side"); el.hidden = S.s === 0;
    if (el.hidden) return;
    var k = n();
    el.innerHTML = '<div class="card"><h3>' + esc(t("built")) + "</h3>" +
      '<div class="meter"><b>' + k + '<small>/5</small></b><div class="bar" aria-hidden="true">' + PARTS.map(function (p) { return "<i " + pc(p) + ' class="' + (filled(p) ? "on" : "") + '"></i>'; }).join("") + "</div><span>" + esc(t("clarity")) + "</span></div>" +
      '<div class="built">' + (k ? PARTS.map(function (p) {
        if (!filled(p)) return '<div class="ghost">' + esc(t("ghost", { part: t(p) })) + "</div>";
        var fresh = !shown[p]; shown[p] = 1;  // a part pops in once, not on every keystroke
        return '<div class="pc' + (fresh ? " new" : "") + '" ' + pc(p) + "><sup>" + esc(t(p)) + "</sup>" + esc(filled(p)) + "</div>";
      }).join("") : '<p class="empty-note">' + esc(t("empty")) + "</p>") + "</div></div>" +
      '<div class="card"><h3>' + esc(t("guessing")) + '</h3><ul class="guess">' + PARTS.map(function (p) {
        return '<li class="' + (filled(p) ? "gone" : "") + '"><span class="q" aria-hidden="true">' + (filled(p) ? "✓" : "?") + "</span><span>" + esc(t(p + "_g")) + "</span></li>";
      }).join("") + "</ul>" + (k === 5 ? '<p class="empty-note" style="margin-top:10px">' + esc(t("guessed")) + "</p>" : "") + "</div>";
    PARTS.forEach(function (p) { if (!filled(p)) delete shown[p]; });
  }

  function intro() {
    var mid = n() && n() < 5, first = PARTS.findIndex(function (p) { return !filled(p); }) + 1;
    return '<div class="enter"><span class="kick">' + esc(t("kick")) + "</span><h1>" + t("h1") + '</h1><p class="win">' + esc(t("win")) + '</p><p class="lede">' + esc(t("lede")) + "</p>" +
      '<p class="lbl">' + esc(t("pick")) + '</p><div class="worlds" role="group" aria-label="' + esc(t("pick")) + '">' + ["founder", "dev", "vibe", "student"].map(function (w) {
        return '<button type="button" class="world" data-w="' + w + '" aria-pressed="' + (S.w === w) + '"><b>' + esc(t("w_" + w)) + "</b><small>" + esc(t("w_" + w + "_d")) + "</small></button>";
      }).join("") + "</div>" +
      '<div class="row"><button type="button" class="btn pri" data-go="' + (mid ? first : 1) + '">' + esc(mid ? t("resume") : t("start")) + ARR + "</button>" +
      '<button type="button" class="link" data-go="6">' + esc(t("skip")) + "</button></div></div>";
  }
  function part(k) {
    var p = PARTS[k - 1], e = ex(), q = seen[k];
    // which would you send: the one-liner (or what came before) against the same plus this part (marked), the better one not always second
    // after step 1 the lines already written collapse to one chip (the full prompt is in the side card), so the quiz stays one screen tall
    var plain = k === 1 ? esc(e.weak) : '<span class="prev">' + esc(t("so_far")) + "</span>",
        plus = k === 1 ? "<mark>" + esc(e.p[0]) + "</mark>" : plain + "\n<mark>" + esc(e.p[k - 1]) + "</mark>",
        gd = good(k), opts = { a: gd === "a" ? plus : plain, b: gd === "b" ? plus : plain };
    return '<div class="enter" ' + pc(p) + '><span class="tag">' + esc(t("step", { n: k })) + " · " + esc(t(p)) + "</span>" +
      (right() ? '<span class="score" id="score">' + esc(t("score", { n: right() })) + "</span>" : "") +
      '<h2 id="st-h" tabindex="-1">' + esc(t(p + "_t")) + '</h2><p class="lede">' + esc(t(p + "_l")) + "</p>" +
      '<p class="lbl">' + esc(t("spot")) + '</p><div class="quiz pq">' + ["a", "b"].map(function (o) {
        var cls = q ? (o === gd ? "right" : (q === o ? "wrong" : "dim")) : "";
        return '<button type="button" class="opt ' + cls + '" data-o="' + o + '" data-good="' + gd + '"' + (q ? " disabled" : "") + '><span class="ab">' + o.toUpperCase() + '</span><span class="tx">' + opts[o] + "</span></button>";
      }).join("") + "</div>" +
      (q ? '<p class="fb">' + (q === "skip" ? "" : "<b>" + esc(q === gd ? t("right") : t("wrong")) + "</b> ") + esc(t(p + "_y")) + "</p>" +
        '<div class="yours"><p class="lbl">' + esc(t("yours")) + '</p><textarea id="mine" ' + pc(p) + ' placeholder="' + esc(e.p[k - 1]) + '">' + esc(S.a[p] || "") + "</textarea>" +
        '<p class="hint" id="hint" aria-live="polite"></p>' +
        '<div class="row">' + (k > 1 ? '<button type="button" class="btn sm" data-go="' + (k - 1) + '">' + esc(t("back")) + "</button>" : "") +
        '<button type="button" class="btn sm" id="use">' + esc(t("use")) + '</button><button type="button" class="btn pri" id="next" data-go="' + (k + 1) + '">' + esc(k === 5 ? t("finish") : t("next")) + ARR + "</button></div></div>" : "") +
      "</div>";
  }
  function done() {
    var all = prompt(), k = n();
    return '<div class="enter">' + (k === 5 ? '<span class="badge" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>' : "") +
      (k ? '<h2 tabindex="-1" id="st-h">' + esc(t("done_h")) + '</h2><p class="lede">' + esc(t("done_p", { n: right() })) + '</p><div class="final">' + esc(all) + "</div>" +
        '<div class="row"><button type="button" class="btn pri" data-open="claude">' + esc(t("claude")) + '</button><button type="button" class="btn" data-open="gpt">' + esc(t("gpt")) + '</button><button type="button" class="btn" data-copy="built">' + esc(t("copy")) + "</button></div>" +
        '<div class="row" style="margin-top:6px"><button type="button" class="link" data-go="1">' + esc(t("edit")) + '</button><button type="button" class="link" data-again>' + esc(t("again")) + '</button><a class="link" href="' + esc(href("tokens", "/tokens")) + '">' + esc(t("to_tokens")) + "</a></div>" : "") +
      '<section class="practice' + (k ? "" : " solo") + '"><h2 id="' + (k ? "pr-h" : "st-h") + '" tabindex="-1">' + esc(t("prac_h")) + '</h2><p class="lede">' + esc(t("prac_p")) + "</p>" +
      '<textarea id="free" style="min-height:140px;margin-top:12px" placeholder="' + esc(t("ph")) + '"></textarea><ul class="checks" id="fchecks"></ul>' +
      '<div class="row"><button type="button" class="btn pri sm" data-open="claude" data-src="free">' + esc(t("claude")) + '</button><button type="button" class="btn sm" data-open="gpt" data-src="free">' + esc(t("gpt")) + '</button><button type="button" class="btn sm" data-copy="free">' + esc(t("copy")) + "</button></div>" +
      '<p class="empty-note" style="margin-top:10px">' + esc(t("private")) + "</p></section>" +
      (CFG.cta ? '<div class="cta"><b>' + esc(t("cta_h")) + "</b>" + esc(t("cta_p")) + "</div>" : "") + (k ? "" : '<div class="row"><button type="button" class="link" data-go="0">' + esc(t("back")) + "</button></div>") + "</div>";
  }
  function hint() {
    var p = PARTS[S.s - 1], v = $("mine").value, h = $("hint");
    S.a[p] = v; save(); side(); steps();
    var ok = v.trim() && CHECK[p].test(v);
    h.className = "hint" + (ok ? " ok" : ""); h.textContent = !v.trim() ? (matchMedia("(pointer: coarse)").matches ? t(p + "_h") : t("keys")) : ok ? "✓ " + t("ok", { part: t(p) }) : t(p + "_h");
  }
  function fcheck() {
    var v = $("free").value;
    $("fchecks").innerHTML = PARTS.map(function (p) { var ok = v.trim() && CHECK[p].test(v); return "<li " + pc(p) + ' class="' + (ok ? "ok" : "") + '">' + esc(t(p)) + '<span class="sr">' + (ok ? " ✓" : " ✗") + "</span></li>"; }).join("");
  }
  function go(k, focus) {
    S.s = k; save();
    $("stage").innerHTML = k === 0 ? intro() : k === 6 ? done() : part(k);
    if (k === go.last && $("stage").firstElementChild) $("stage").firstElementChild.classList.remove("enter");  // same step redrawn: only its new pieces animate
    go.last = k;
    steps(); side();
    if ($("mine")) { $("mine").oninput = hint; hint(); }
    if ($("free")) { $("free").oninput = fcheck; fcheck(); }
    if (focus) { var h = $("st-h") || $("stage"); h.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: "smooth" }); }
    if (k === 6 && n() === 5 && focus) setTimeout(function () { burst(document.querySelector(".badge")); }, 150);
    say(k >= 1 && k <= 5 ? t("live_step", { n: k, part: t(PARTS[k - 1]) }) : k === 6 && n() === 5 ? t("live_done") : "");
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.w) { if (b.dataset.w !== S.w) { S.w = b.dataset.w; S.a = {}; seen = {}; shown = {}; } go(0); return; }
    if (b.dataset.o) {
      seen[S.s] = b.dataset.o; go(S.s);
      var picked = document.querySelector('.opt[data-o="' + b.dataset.o + '"]');
      if (b.dataset.o === b.dataset.good) { burst(picked); var sc = $("score"); if (sc) sc.classList.add("bump"); } else if (picked) picked.classList.add("now");
      say((b.dataset.o === b.dataset.good ? t("right") : t("wrong")) + " " + t(PARTS[S.s - 1] + "_y"));
      setTimeout(function () { var m = $("mine"); if (m) { m.focus({ preventScroll: true }); m.scrollIntoView({ behavior: "smooth", block: "center" }); } }, 60);
      return;
    }
    if (b.id === "use") { $("mine").value = ex().p[S.s - 1]; hint(); $("mine").focus(); return; }
    if (b.dataset.go != null) { var k = +b.dataset.go; if (k >= 1 && k <= 5 && !seen[k] && filled(PARTS[k - 1])) seen[k] = "skip"; go(k, true); return; }
    if (b.dataset.open) { var src = b.dataset.src === "free" ? $("free").value : prompt(); open(b.dataset.open === "claude" ? "https://claude.ai/new?q=" : "https://chatgpt.com/?q=", src); return; }
    if (b.dataset.copy) { copy(b.dataset.copy === "free" ? $("free").value : prompt()); return; }
    if (b.hasAttribute("data-again")) { S.a = {}; seen = {}; shown = {}; go(0, true); return; }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && e.target.id === "mine") { e.preventDefault(); $("next").click(); }
  });
  PARTS.forEach(function (p, i) { if (filled(p)) { seen[i + 1] = "skip"; shown[p] = 1; } });  // parts already written skip their quiz
  boot(function () {
    chrome("t_prompts");
    $("side").setAttribute("aria-label", t("built"));
    var keep = $("free") && $("free").value;
    go(S.s);
    if (keep) { $("free").value = keep; fcheck(); }
  });
