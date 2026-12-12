  var T = {
    en: {
      kick: "2 min · free", h1: "Same results. <em>Fewer tokens.</em>", win: "Chat limits that last longer. API bills that shrink.",
      lede: "Five habits, about two minutes. Pick the one closest to how you use AI.",
      pick: "How do you use AI?", skip: "Just check a prompt",
      w_chat: "I chat with it", w_chat_d: "ChatGPT, Claude or Gemini apps",
      w_code: "I code with an agent", w_code_d: "Claude Code, Cursor, Copilot",
      w_api: "I pay for an API", w_api_d: "My app calls a model", waste: "Wasted on:",
      w_chat_x: "whole files pasted in, one endless chat, screenshots",
      w_code_x: "the agent opening every file, old sessions, long rule files",
      w_api_x: "too many chunks, long answers, the top model on easy jobs",
      step: "{n}/5", spot: "Which one uses fewer tokens?", right: "Right.", wrong: "It's the other one.",
      saved: "{p}% fewer tokens", tk: "~{n} tokens", tk_b: "billed as ~{n} tokens", finish: "See my habits",
      side_h: "Tokens per ask", side_avg: "fewer tokens on average", side_empty: "Your picks show up here.",
      done_h: "Your five habits", done_p: "On these asks the lean version used about {p}% fewer tokens. You spotted it {n} times out of 5.",
      done_chat: "On a ChatGPT, Claude or Gemini plan, that means hitting your usage limit later.",
      done_code: "On a Claude Code or Cursor plan your limits last longer; on API pricing it's the same cut on the bill.",
      done_api: "On API pricing, that's roughly the same cut on your bill.",
      extra: "For any of these: small jobs like a quick rewrite or a yes/no label rarely need the biggest model, and the smaller ones cost a fraction per token.",
      copy_list: "Copy the list", to_prompts: "Next: write clearer prompts", again: "Try another",
      chk_h: "Check a prompt", chk_p: "Paste something you're about to send. You'll get a rough token count and what you could trim.",
      ph: "paste a prompt here…", chk_n: "~{n} tokens", private: "What you paste stays in your browser.",
      chk_rough: "Rough count. Each model counts a little differently, and Arabic usually takes more tokens per word than English.",
      tip_long: "That's long. If your question is about one part, paste just that part.",
      tip_lines: "Lots of lines. If it's a log or a file, keep the bit around the error.",
      tip_out: "You're asking for a long answer. Output costs more than input, so ask for the length you need.",
      tip_len: "Say how long you want it back: \"3 bullets\" or \"under 100 words\".",
      tip_dup: "Some lines are repeated. Cut the copies.",
      tip_img: "If it's a screenshot of text, paste the text instead. Images cost more.",
      tip_ok: "Looks lean. Send it.",
      split_h: "How a model cuts it", split_p: "Each chip is roughly one token. Models cut text into pieces like these, and you pay per piece.",
      split_more: "+{n} more", cost_h: "What it costs", cost_p: "Type the prices from your model's pricing page, in dollars per million tokens.",
      p_in: "Input $ / 1M", p_out: "Output $ / 1M", a_len: "Answer tokens", calls: "Calls a day",
      per_call: "per call", per_day: "a day", per_month: "a month (30 days)", cost_none: "Add a price to see the cost.",
      live_step: "Step {n} of 5", live_done: "Your five habits."
    },
    ar: {
      split_h: "كيف يقطّعه النموذج", split_p: "كل قطعة تقريبًا توكن واحد. النماذج تقطّع النص لقطع مثل هذي، وتدفع على كل قطعة.",
      split_more: "+{n} كمان", cost_h: "كم يكلّف", cost_p: "اكتب الأسعار من صفحة أسعار نموذجك، بالدولار لكل مليون توكن.",
      p_in: "المدخل $ / مليون", p_out: "الرد $ / مليون", a_len: "توكنز الرد", calls: "طلبات في اليوم",
      per_call: "للطلب", per_day: "في اليوم", per_month: "في الشهر (30 يوم)", cost_none: "حط سعر عشان تشوف التكلفة.",
      kick: "دقيقتان · مجانًا", h1: "نفس النتيجة، <em>بتوكنز أقل</em>", win: "حدود المحادثة تطول، وفاتورة الـ API تنزل.",
      lede: "خمس عادات في دقيقتين تقريبًا. اختر الأقرب لطريقتك.",
      pick: "كيف تستخدم الذكاء الاصطناعي؟", skip: "بس افحص طلب",
      w_chat: "أسولف معه", w_chat_d: "تطبيقات ChatGPT أو Claude أو Gemini",
      w_code: "أبرمج مع وكيل", w_code_d: "Claude Code أو Cursor أو Copilot",
      w_api: "أدفع على API", w_api_d: "تطبيقي يكلّم نموذج", waste: "تروح على:",
      w_chat_x: "ملفات كاملة، محادثة ما تخلص، صور شاشة",
      w_code_x: "وكيل يفتح كل ملف، جلسات قديمة، ملف قواعد طويل",
      w_api_x: "مقاطع كثيرة، ردود طويلة، أقوى نموذج على مهام سهلة",
      step: "{n}/5", spot: "أيهم ياخذ توكنز أقل؟", right: "صح.", wrong: "الثاني ياخذ أقل.",
      saved: "توكنز أقل بـ {p}%", tk: "~{n} توكن", tk_b: "يُحسب كـ ~{n} توكن", finish: "شوف عاداتي",
      side_h: "التوكنز لكل طلب", side_avg: "أقل في المتوسط", side_empty: "اختياراتك تطلع هنا.",
      done_h: "عاداتك الخمس", done_p: "في هذي الطلبات النسخة المختصرة استهلكت توكنز أقل بحوالي {p}%. عرفتها {n} من 5.",
      done_chat: "في اشتراك ChatGPT أو Claude أو Gemini، هذا يعني توصل لحدّك متأخر.",
      done_code: "في اشتراك Claude Code أو Cursor حدودك تطول، وبتسعير الـ API نفس النسبة تنقص من الفاتورة.",
      done_api: "بتسعير الـ API، هذي تقريبًا نفس النسبة تنقص من فاتورتك.",
      extra: "ولكل الحالات: المهام الصغيرة مثل إعادة صياغة سريعة أو تصنيف نعم/لا نادرًا تحتاج أكبر نموذج، والنماذج الأصغر سعر التوكن فيها جزء بسيط.",
      copy_list: "انسخ القائمة", to_prompts: "التالي: اكتب طلبات أوضح", again: "جرّب غيره",
      chk_h: "افحص طلب", chk_p: "الصق شي ناوي ترسله، وتطلع لك تقدير للتوكنز ووش تقدر تشيل.",
      ph: "الصق الطلب هنا…", chk_n: "~{n} توكن", private: "اللي تلصقه يبقى في متصفحك.",
      chk_rough: "تقدير تقريبي. كل نموذج يحسب بشكل مختلف شوي، والعربي غالبًا ياخذ توكنز أكثر للكلمة من الإنجليزي.",
      tip_long: "هذا طويل. إذا سؤالك عن جزء واحد، الصق هذا الجزء بس.",
      tip_lines: "أسطر كثيرة. إذا هو سجل أو ملف، خل الجزء اللي حول الخطأ.",
      tip_out: "طالب إجابة طويلة. الرد أغلى من السؤال، فاطلب الطول اللي تحتاجه.",
      tip_len: "حدد طول الرد: «3 نقاط» أو «أقل من 100 كلمة».",
      tip_dup: "فيه أسطر مكررة. احذف النسخ.",
      tip_img: "إذا هي صورة شاشة فيها نص، الصق النص بدالها. الصور أغلى.",
      tip_ok: "مختصر وزين. أرسله.",
      live_step: "الخطوة {n} من 5", live_done: "عاداتك الخمس."
    }
  };
  // each world: five habits. t the habit, l why it matters, a the costly ask, b the lean one, ta/tb rough tokens, y what changed.
  // bill: the lean one sends the same tokens but is billed for fewer (caching, batch)
  var W = {
    en: {
      chat: [
        { t: "Paste only the part you're asking about", l: "Everything you paste gets read, and it stays in the chat, so it counts again with every follow-up.",
          a: "[pastes the whole 40-page lease]\nwhat's the notice period if I want to move out early?", ta: 20000,
          b: "[pastes only section 12, Ending the lease]\nwhat's the notice period if I want to move out early?", tb: 700,
          y: "Same answer. The other 39 pages had nothing to do with the question." },
        { t: "Say how long the answer should be", l: "What the AI writes back is the costly part. Paid APIs charge several times more for it, and in a chat app long answers use up your limit faster.",
          a: "explain intermittent fasting", ta: 1400,
          b: "explain intermittent fasting in 5 bullets, I just want the basics", tb: 220,
          y: "Without a length it tends to write a whole article, with history and a meal plan you didn't ask for." },
        { t: "New topic, new chat", l: "Every message sends the whole chat along with it. Message 60 drags the first 59 behind it.",
          a: "(message 61 of your trip-planning chat)\nbtw what's a quick dinner with chicken and rice?", ta: 30000,
          b: "(new chat)\nquick dinner with chicken and rice? 20 minutes max", tb: 60,
          y: "Your dinner question was carrying three weeks of flight and hotel talk. Chat apps count that against your limits too." },
        { t: "Paste the text, not a screenshot", l: "Images are counted by size. A full-screen screenshot can cost more than a page of typed text.",
          a: "[full-screen screenshot of an error box]\nwhy does this keep happening?", ta: 1600,
          b: "\"Error 0x80070005: access denied\" when installing updates on windows 11. why?", tb: 40,
          y: "It only needed one line from that screenshot. Copy the error text when you can." },
        { t: "Ask related things in one message", l: "Three messages in a row means the chat gets sent three times.",
          a: "msg 1: make this paragraph shorter\nmsg 2: now fix the grammar\nmsg 3: now make it sound friendlier", ta: 2400,
          b: "make this paragraph shorter, fix the grammar, and make it sound a bit friendlier", tb: 800,
          y: "One round instead of three, and you skip two drafts you were going to throw away." }
      ],
      code: [
        { t: "Tell it which file", l: "If you don't say where to look, the agent opens file after file, and every one is tokens.",
          a: "login is broken, fix it", ta: 60000,
          b: "login fails after the token expires. check isExpired() in src/auth/session.ts", tb: 6000,
          y: "With a file and a function name it reads one file instead of searching through 25." },
        { t: "Clear the chat between tasks", l: "The agent re-reads the whole session on every turn. Old tasks keep costing you until you clear them.",
          a: "(3 hours into a session about the checkout page)\nnow add dark mode to settings", ta: 150000,
          b: "/clear\nadd dark mode to the settings page. theme colors are in styles/theme.css", tb: 8000,
          y: "The checkout work had nothing to do with dark mode. /clear in Claude Code, or a new chat in Cursor, drops it." },
        { t: "Keep the rules file short", l: "CLAUDE.md, .cursorrules and AGENTS.md are loaded into every request, whether they help that turn or not.",
          a: "a 900-line CLAUDE.md with the whole style guide and old meeting notes", ta: 12000,
          b: "a 40-line CLAUDE.md: how to run tests, where things live, and the 5 rules it keeps breaking", tb: 600,
          y: "You pay for that file on every turn of every session. Move the rest to docs it can open when it needs them." },
        { t: "Let a small model do the looking around", l: "Searching and reading files is most of an agent's work, and a small model does it fine. Save the biggest model for planning, or for when the same error keeps coming back.",
          a: "find every place that calls getUser() and update it to the new signature", ta: 45000,
          b: "have a subagent on a small model list every call to getUser() with file and line, then update them", tb: 4000,
          y: "Your main session gets a short list instead of 30 opened files, and the reading is billed at a small model's price. In Claude Code, give the subagent model: haiku." },
        { t: "Run only the tests you need", l: "Everything a command prints goes back into the agent's context.",
          a: "run all the tests", ta: 25000,
          b: "run tests/test_auth.py and only show me what fails", tb: 1500,
          y: "A full test run can print thousands of lines, and the agent reads every one." }
      ],
      api: [
        { t: "Send fewer, better chunks", l: "In a search-then-answer (RAG) app, every chunk you add is billed, whether the model uses it or not.",
          a: "the top 20 search results + the user's question", ta: 10000,
          b: "the top 3 results after re-ranking + the user's question", tb: 1500,
          y: "The answer is usually in the first few chunks anyway. Re-rank, then cut." },
        { t: "Cap the output", l: "Set max_tokens and ask only for what your code reads. Output is usually priced several times higher than input.",
          a: "Classify this review as positive or negative and explain your reasoning.", ta: 400,
          b: "Classify this review. Reply with one word: positive or negative.\n(max_tokens: 5)", tb: 110,
          y: "Your code throws the explanation away, so don't pay for it." },
        { t: "Put the fixed part first, and cache it", l: "Prompt caching bills a repeated opening at a fraction of the price (on Claude, a cache read costs a tenth). The opening has to be exactly the same each call.",
          a: "today's date and the question, then your 4,000-token instructions", ta: 4050,
          b: "your 4,000-token instructions (cached), then today's date and the question", tb: 450, bill: 1,
          y: "With the date first, the opening changed on every call, so nothing was ever read from the cache." },
        { t: "Send easy jobs to a small model", l: "Sorting, tagging and pulling out fields rarely need the top model. Small ones (Haiku, Flash, the mini models) often cost a fifth of the price or less.",
          a: "label 10,000 reviews as positive or negative with the top model", ta: 2000000,
          b: "the same 10,000 on a small model, after checking 100 of them against the top model's answers", tb: 400000, bill: 1,
          y: "Same labels for a fraction of the bill. Test on a sample first, and keep the big model for the hard questions." },
        { t: "Batch what can wait", l: "Anthropic, OpenAI and Google each have a batch API at half price, with results within 24 hours.",
          a: "summarise 10,000 support tickets tonight, one live call each", ta: 5000000,
          b: "send the same 10,000 through the batch API", tb: 2500000, bill: 1,
          y: "Same model and the same answers for half the bill. Use it for anything nobody is waiting on." }
      ]
    },
    ar: {
      chat: [
        { t: "الصق الجزء اللي تسأل عنه بس", l: "كل شي تلصقه ينقرأ، ويبقى في المحادثة، فينحسب عليك مرة ثانية مع كل سؤال بعده.",
          a: "[يلصق عقد الإيجار كامل، 40 صفحة]\nكم مدة الإشعار إذا بطلع من الشقة بدري؟", ta: 20000,
          b: "[يلصق البند 12 بس، إنهاء العقد]\nكم مدة الإشعار إذا بطلع من الشقة بدري؟", tb: 700,
          y: "نفس الإجابة. الـ 39 صفحة الباقية ما لها دخل بالسؤال." },
        { t: "حدد طول الإجابة", l: "اللي يكتبه لك هو الجزء الغالي. الـ API المدفوعة تحسبه بأضعاف السؤال، وفي تطبيق المحادثة الردود الطويلة تخلّص حدّك أسرع.",
          a: "اشرح لي الصيام المتقطع", ta: 1400,
          b: "اشرح لي الصيام المتقطع في 5 نقاط، أبي الأساسيات بس", tb: 220,
          y: "بدون طول محدد يكتب لك مقال كامل، فيه تاريخ وجدول وجبات ما طلبته." },
        { t: "موضوع جديد، محادثة جديدة", l: "كل رسالة ترسل معها المحادثة كاملة. الرسالة رقم 60 تسحب الـ 59 اللي قبلها.",
          a: "(الرسالة 61 في محادثة تخطيط السفر)\nعلى فكرة، وش عشاء سريع بدجاج ورز؟", ta: 30000,
          b: "(محادثة جديدة)\nعشاء سريع بدجاج ورز؟ 20 دقيقة بالكثير", tb: 60,
          y: "سؤال العشاء كان شايل معه ثلاث أسابيع من كلام الطيران والفنادق، والتطبيقات تحسبه من حدّك بعد." },
        { t: "الصق النص، مو صورة الشاشة", l: "الصور تنحسب بحجمها. صورة شاشة كاملة ممكن تكلّف أكثر من صفحة نص.",
          a: "[صورة شاشة كاملة لرسالة خطأ]\nليش يطلع لي هذا كل مرة؟", ta: 1600,
          b: "«Error 0x80070005: access denied» لما أثبّت تحديثات ويندوز 11. ليش؟", tb: 40,
          y: "كان يحتاج سطر واحد من الصورة. انسخ نص الخطأ إذا تقدر." },
        { t: "اسأل الأشياء المترابطة في رسالة وحدة", l: "ثلاث رسائل ورا بعض يعني المحادثة تنرسل ثلاث مرات.",
          a: "رسالة 1: اختصر هالفقرة\nرسالة 2: الحين صحح القواعد\nرسالة 3: الحين خلها ألطف", ta: 2400,
          b: "اختصر هالفقرة، وصحح القواعد، وخلها ألطف شوي", tb: 800,
          y: "جولة وحدة بدل ثلاث، وتختصر مسودتين كنت بترميهم." }
      ],
      code: [
        { t: "قل له أي ملف", l: "إذا ما قلت وين يدوّر، الوكيل يفتح ملف ورا ملف، وكل ملف توكنز.",
          a: "تسجيل الدخول خربان، صلّحه", ta: 60000,
          b: "تسجيل الدخول يفشل بعد ما ينتهي التوكن. شيّك على isExpired() في src/auth/session.ts", tb: 6000,
          y: "مع اسم الملف والدالة يقرأ ملف واحد بدل ما يدوّر في 25." },
        { t: "امسح المحادثة بين المهام", l: "الوكيل يعيد قراءة الجلسة كاملة كل دور. المهام القديمة تكلّفك لين تمسحها.",
          a: "(بعد 3 ساعات في جلسة عن صفحة الدفع)\nالحين ضيف الوضع الليلي للإعدادات", ta: 150000,
          b: "/clear\nضيف الوضع الليلي لصفحة الإعدادات. ألوان الثيم في styles/theme.css", tb: 8000,
          y: "شغل صفحة الدفع ما له علاقة بالوضع الليلي. ‎/clear في Claude Code، أو محادثة جديدة في Cursor، يشيله." },
        { t: "خل ملف القواعد قصير", l: "CLAUDE.md و .cursorrules و AGENTS.md تنحمّل مع كل طلب، سواء فادت أو لا.",
          a: "ملف CLAUDE.md من 900 سطر فيه دليل الأسلوب كامل وملاحظات اجتماعات قديمة", ta: 12000,
          b: "ملف CLAUDE.md من 40 سطر: كيف تشغّل الاختبارات، وين الأشياء، و5 قواعد دايم يكسرها", tb: 600,
          y: "تدفع حق هالملف كل دور في كل جلسة. انقل الباقي لمستندات يفتحها وقت الحاجة." },
        { t: "خل نموذج صغير يدوّر عنك", l: "التدوير في الملفات وقراءة الكود أغلب شغل الوكيل، والنموذج الصغير يسويه زين. خل النموذج الكبير للتخطيط، أو لما يتكرر نفس الخطأ.",
          a: "دوّر على كل مكان ينادي getUser() وحدّثه للشكل الجديد", ta: 45000,
          b: "خل وكيل فرعي على نموذج صغير يطلع لي كل استدعاء لـ getUser() بالملف والسطر، وبعدين حدّثها", tb: 4000,
          y: "جلستك الأساسية يوصلها قائمة قصيرة بدل 30 ملف مفتوح، والقراءة تنحسب بسعر النموذج الصغير. في Claude Code حط model: haiku للوكيل الفرعي." },
        { t: "شغّل الاختبارات اللي تحتاجها بس", l: "كل شي يطبعه الأمر يرجع لسياق الوكيل.",
          a: "شغّل كل الاختبارات", ta: 25000,
          b: "شغّل tests/test_auth.py وورني اللي يفشل بس", tb: 1500,
          y: "تشغيل كل الاختبارات ممكن يطبع آلاف الأسطر، والوكيل يقرأها كلها." }
      ],
      api: [
        { t: "أرسل مقاطع أقل وأدق", l: "في تطبيق يبحث ثم يجاوب (RAG)، كل مقطع تضيفه محسوب عليك، استخدمه النموذج أو لا.",
          a: "أول 20 نتيجة بحث + سؤال المستخدم", ta: 10000,
          b: "أول 3 نتائج بعد إعادة الترتيب + سؤال المستخدم", tb: 1500,
          y: "الإجابة غالبًا في أول كم مقطع. رتّب، وبعدين قص." },
        { t: "حدد سقف للرد", l: "حط max_tokens واطلب اللي يقرأه كودك بس. الرد غالبًا سعره أضعاف المدخل.",
          a: "صنّف هذي المراجعة إيجابية أو سلبية واشرح سببك.", ta: 400,
          b: "صنّف هذي المراجعة. رد بكلمة وحدة: إيجابية أو سلبية.\n(max_tokens: 5)", tb: 110,
          y: "كودك يرمي الشرح، فلا تدفع حقه." },
        { t: "حط الجزء الثابت أول، وخزّنه", l: "التخزين المؤقت للطلب (prompt caching) يحسب البداية المكررة بجزء من السعر (في Claude قراءة الكاش بعُشر السعر). لازم البداية تكون نفسها بالضبط كل مرة.",
          a: "تاريخ اليوم والسؤال، وبعدها تعليماتك اللي 4,000 توكن", ta: 4050,
          b: "تعليماتك اللي 4,000 توكن (مخزّنة)، وبعدها تاريخ اليوم والسؤال", tb: 450, bill: 1,
          y: "لما التاريخ أول، البداية تتغير كل طلب، فما انقرأ شي من الكاش أبد." },
        { t: "ودّ المهام السهلة لنموذج صغير", l: "التصنيف والوسم واستخراج البيانات نادرًا تحتاج أقوى نموذج. النماذج الصغيرة (Haiku و Flash ونماذج mini) غالبًا سعرها خُمس السعر أو أقل.",
          a: "صنّف 10,000 مراجعة إيجابية أو سلبية بأقوى نموذج", ta: 2000000,
          b: "نفس الـ 10,000 على نموذج صغير، بعد ما تجرّبه على 100 وتقارنها بإجابات النموذج الكبير", tb: 400000, bill: 1,
          y: "نفس التصنيف بجزء من الفاتورة. جرّب على عينة أول، وخل النموذج الكبير للأسئلة الصعبة." },
        { t: "جمّع اللي يقدر ينتظر", l: "Anthropic و OpenAI و Google كلهم عندهم batch API بنص السعر، والنتائج خلال 24 ساعة.",
          a: "لخّص 10,000 تذكرة دعم الليلة، كل وحدة بطلب مباشر", ta: 5000000,
          b: "نفس الـ 10,000 عن طريق الـ batch API", tb: 2500000, bill: 1,
          y: "نفس النموذج ونفس الإجابات بنص الفاتورة. استخدمه لأي شي محد ينتظره." }
      ]
    }
  };
  // S.s: 0 the start, 1-5 one habit each, 6 the habits and the prompt check; S.p: which option was tapped at each step
  var KEY = STORE + "-tokenlab", S = { w: "chat", s: 0, p: {} };
  try { var saved = JSON.parse(localStorage.getItem(KEY) || "null"); if (saved && W.en[saved.w] && saved.p) S = saved; } catch (e) {}
  if (/[?&]check\b/.test(location.search)) S.s = 6;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function hs() { return W[L()][S.w]; }
  function good(k) { return k % 2 ? "b" : "a"; }
  function right() { var r = 0; for (var k = 1; k <= 5; k++) if (S.p[k] === good(k)) r++; return r; }
  function pct(h) { return Math.round((1 - h.tb / h.ta) * 100); }
  function avg() { var d = [], hh = hs(); for (var k = 1; k <= 5; k++) if (S.p[k]) d.push(pct(hh[k - 1])); return d.length ? Math.round(d.reduce(function (a, b) { return a + b; }, 0) / d.length) : 0; }
  function num(x) { return x.toLocaleString(L() === "ar" ? "ar-SA-u-nu-latn" : "en-US"); }
  function est(s) { var ar = (s.match(/[؀-ۿ]/g) || []).length; return Math.round((s.length - ar) / 4 + ar / 2.5); }

  function steps() {
    var el = $("steps"); el.hidden = S.s === 0;
    var hh = hs();
    el.innerHTML = hh.map(function (h, i) {
      var k = i + 1, cls = S.s === k ? "now" : (S.p[k] || S.s > k ? "done" : "");
      return '<li><button type="button" ' + cssc(i) + ' class="' + cls + '" data-go="' + k + '"' + (cls ? "" : " disabled") + (S.s === k ? ' aria-current="step"' : "") +
        "><i></i><span>" + esc(t("step", { n: k })) + (S.p[k] ? '<b class="ck" aria-hidden="true">✓</b>' : "") + "</span></button></li>";
    }).join("");
  }
  function side() {
    var el = $("side"); el.hidden = S.s === 0 || S.s === 6;
    if (el.hidden) return;
    var hh = hs(), any = Object.keys(S.p).length;
    el.innerHTML = '<div class="card"><h3>' + esc(t("side_h")) + "</h3>" +
      (any ? '<div class="big">' + avg() + "%<small>" + esc(t("side_avg")) + "</small></div>" : '<p class="empty-note">' + esc(t("side_empty")) + "</p>") +
      '<ul class="tl">' + hh.map(function (h, i) {
        if (!S.p[i + 1]) return '<li class="ghost"><span>' + esc(h.t) + "</span><span></span></li>";
        return "<li " + cssc(i) + "><span>" + esc(h.t) + "</span><span>" + num(h.ta) + " → " + num(h.tb) + '</span><i style="--w:' + (100 - pct(h)) + '%"></i></li>';
      }).join("") + "</ul></div>";
  }
  function intro() {
    return '<div class="enter"><span class="kick">' + esc(t("kick")) + "</span><h1>" + t("h1") + '</h1><p class="win">' + esc(t("win")) + '</p><p class="lede">' + esc(t("lede")) + "</p>" +
      '<p class="lbl">' + esc(t("pick")) + '</p><div class="worlds" role="group" aria-label="' + esc(t("pick")) + '">' + ["chat", "code", "api"].map(function (w) {
        return '<button type="button" class="world" data-w="' + w + '"><b>' + esc(t("w_" + w)) + "</b><small>" + esc(t("w_" + w + "_d")) + '</small><small class="waste"><b>' + esc(t("waste")) + "</b> " + esc(t("w_" + w + "_x")) + "</small></button>";
      }).join("") + "</div>" +
      '<div class="row"><button type="button" class="link" data-go="6">' + esc(t("skip")) + "</button></div></div>";
  }
  function habit(k) {
    var h = hs()[k - 1], q = S.p[k], gd = good(k), bad = gd === "a" ? "b" : "a", o = {};
    o[gd] = { x: h.b, n: h.tb, bill: h.bill }; o[bad] = { x: h.a, n: h.ta };
    return '<div class="enter" ' + cssc(k - 1) + '><span class="tag">' + esc(t("step", { n: k })) + "</span>" +
      (right() ? '<span class="score" id="score">' + esc(t("score", { n: right() })) + "</span>" : "") +
      '<h2 id="st-h" tabindex="-1">' + esc(h.t) + '</h2><p class="lede">' + esc(h.l) + "</p>" +
      '<p class="lbl">' + esc(t("spot")) + '</p><div class="quiz">' + ["a", "b"].map(function (x) {
        var cls = q ? (x === gd ? "right" : (q === x ? "wrong" : "dim")) : "";
        return '<button type="button" class="opt ' + cls + '" data-o="' + x + '" data-good="' + gd + '"' + (q ? " disabled" : "") + '><span class="ab">' + x.toUpperCase() +
          '</span><span><span class="tx">' + esc(o[x].x) + "</span>" + (q ? '<br><span class="tk">' + esc(t(o[x].bill ? "tk_b" : "tk", { n: num(o[x].n) })) + "</span>" : "") + "</span></button>";
      }).join("") + "</div>" +
      (q ? '<p class="fb"><b>' + esc(q === gd ? t("right") : t("wrong")) + '</b> <span class="saved">' + esc(t("saved", { p: pct(h) })) + "</span>. " + esc(h.y) + "</p>" +
        '<div class="row">' + (k > 1 ? '<button type="button" class="btn sm" data-go="' + (k - 1) + '">' + esc(t("back")) + "</button>" : "") +
        '<button type="button" class="btn pri" id="next" data-go="' + (k + 1) + '">' + esc(k === 5 ? t("finish") : t("next")) + ARR + "</button></div>" : "") +
      "</div>";
  }
  function done() {
    var hh = hs(), k = Object.keys(S.p).length;
    return '<div class="enter">' + (k ? '<span class="badge" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>' +
        '<h2 tabindex="-1" id="st-h">' + esc(t("done_h")) + '</h2><p class="lede">' + esc(t("done_p", { p: avg(), n: right() })) + " " + esc(t("done_" + S.w)) + "</p>" +
        '<ol class="habits">' + hh.map(function (h, i) { return "<li " + cssc(i) + "><span>" + esc(h.t) + "</span></li>"; }).join("") + "</ol>" +
        '<p class="empty-note" style="margin-top:12px">' + esc(t("extra")) + "</p>" +
        '<div class="row"><button type="button" class="btn pri" data-copy>' + esc(t("copy_list")) + '</button><a class="btn" href="' + esc(href("prompts", "/prompts")) + '">' + esc(t("to_prompts")) + ARR + "</a></div>" +
        '<div class="row" style="margin-top:6px"><button type="button" class="link" data-again>' + esc(t("again")) + "</button></div>" : "") +
      '<section class="practice' + (k ? "" : " solo") + '"><h2 id="' + (k ? "pr-h" : "st-h") + '" tabindex="-1">' + esc(t("chk_h")) + '</h2><p class="lede">' + esc(t("chk_p")) + "</p>" +
      '<textarea id="free" style="min-height:140px;margin-top:12px" placeholder="' + esc(t("ph")) + '"></textarea>' +
      '<p class="count" id="cnt" aria-live="polite"></p><ul class="tips" id="tips"></ul>' +
      '<div id="split" class="split-wrap" hidden><h3 class="sub">' + esc(t("split_h")) + '</h3><p class="empty-note">' + esc(t("split_p")) + '</p><div class="split" id="chips"></div></div>' +
      '<div class="cost"><h3 class="sub">' + esc(t("cost_h")) + '</h3><p class="empty-note">' + esc(t("cost_p")) + '</p><div class="cost-in">' +
        [["pin", "p_in", "0.50"], ["pout", "p_out", "1.50"], ["aout", "a_len", "300"], ["cpd", "calls", "100"]].map(function (f) {
          return '<label><span>' + esc(t(f[1])) + '</span><input id="' + f[0] + '" type="number" min="0" step="any" inputmode="decimal" placeholder="' + f[2] + '"' + (f[0] === "aout" ? ' value="300"' : f[0] === "cpd" ? ' value="100"' : "") + "></label>";
        }).join("") + '</div><p class="cost-out" id="cost" aria-live="polite"></p></div>' +
      '<p class="empty-note" style="margin-top:10px">' + esc(t("chk_rough")) + " " + esc(t("private")) + "</p></section>" +
      (k ? "" : '<div class="row"><button type="button" class="link" data-go="0">' + esc(t("back")) + "</button></div>") + "</div>";
  }
  // a picture of how text is cut: words, then long words in pieces of about four letters (two or three in Arabic),
  // punctuation on its own. Not any one model's exact cut, which is why the count says rough.
  function pieces(v) {
    var out = [], m, re = /\s*[^\s\w؀-ۿ]|\s*[\w؀-ۿ]+/g;
    while ((m = re.exec(v)) && out.length < 400) {
      var w = m[0], ar = /[؀-ۿ]/.test(w), size = ar ? 3 : 4, lead = (w.match(/^\s*/) || [""])[0], core = w.slice(lead.length);
      if (core.length <= size + 1) { out.push(w); continue; }
      for (var i = 0; i < core.length; i += size) out.push((i ? "" : lead) + core.slice(i, i + size));
    }
    return out;
  }
  function money(x) { return "$" + (x >= 100 ? Math.round(x).toLocaleString("en-US") : x >= 1 ? x.toFixed(2) : x.toFixed(4)); }
  function cost() {
    var v = $("free") ? $("free").value : "", n = est(v), f = function (id) { var x = parseFloat(($(id) || {}).value); return isFinite(x) && x >= 0 ? x : 0; };
    var pi = f("pin"), po = f("pout"), a = f("aout"), c = f("cpd"), el = $("cost");
    if (!el) return;
    if (!pi && !po) { el.textContent = t("cost_none"); return; }
    var one = (n * pi + a * po) / 1e6;
    el.innerHTML = "<b>" + money(one) + "</b> " + esc(t("per_call")) + " · <b>" + money(one * c) + "</b> " + esc(t("per_day")) + " · <b>" + money(one * c * 30) + "</b> " + esc(t("per_month"));
  }
  function check() {
    var v = $("free").value, s = v.trim(), n = est(v), tips = [];
    $("cnt").textContent = s ? t("chk_n", { n: num(n) }) : "";
    var sp = $("split"); if (sp) {
      sp.hidden = !s;
      var pc = s ? pieces(v) : [], shown = pc.slice(0, 160);
      $("chips").innerHTML = shown.map(function (x, i) { return '<span style="--c:var(--p-' + PARTS[i % 5] + ')">' + esc(x.replace(/\n/g, "⏎").replace(/ /g, "·")) + "</span>"; }).join("") +
        (pc.length > shown.length ? '<span class="more">' + esc(t("split_more", { n: num(pc.length - shown.length) })) + "</span>" : "");
    }
    cost();
    if (!s) { $("tips").innerHTML = ""; return; }
    var lines = v.split(/\n/).map(function (x) { return x.trim(); }).filter(function (x) { return x.length > 20; }), dup = {};
    if (n > 1500) tips.push("tip_long");
    if (v.split(/\n/).length > 80) tips.push("tip_lines");
    if (/\b(in detail|detailed|everything|comprehensive|thorough|all about|full explanation|step[- ]by[- ]step|elaborate)\b|بالتفصيل|مفصل|كل شي|كل شيء|شامل|شرح كامل/i.test(v)) tips.push("tip_out");
    else if (!/\d+\s*(words?|bullets?|points?|lines?|sentences?|paragraphs?|كلمة|كلمات|نقاط|نقطة|أسطر|سطر|جمل|فقرات)|\b(short|brief|briefly|one line|one word|concise|tl;?dr|yes or no)\b|مختصر|باختصار|سطر واحد|كلمة وحدة|كلمة واحدة/i.test(v)) tips.push("tip_len");
    if (lines.some(function (x) { if (dup[x]) return true; dup[x] = 1; return false; })) tips.push("tip_dup");
    if (/screenshot|screen shot|attached (image|picture)|سكرين|صورة الشاشة|صورة شاشة/i.test(v)) tips.push("tip_img");
    $("tips").innerHTML = (tips.length ? tips : ["tip_ok"]).map(function (k) { return '<li class="' + (k === "tip_ok" ? "ok" : "") + '">' + esc(t(k)) + "</li>"; }).join("");
  }
  function go(k, focus) {
    S.s = k; save();
    $("stage").innerHTML = k === 0 ? intro() : k === 6 ? done() : habit(k);
    if (k === go.last && $("stage").firstElementChild) $("stage").firstElementChild.classList.remove("enter");
    go.last = k;
    steps(); side();
    if ($("free")) { $("free").oninput = check; check(); }
    ["pin", "pout", "aout", "cpd"].forEach(function (id) { if ($(id)) $(id).oninput = cost; });
    if (focus) { var h = $("st-h") || $("stage"); h.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: "smooth" }); }
    if (k === 6 && Object.keys(S.p).length && focus) setTimeout(function () { burst(document.querySelector(".badge")); }, 150);
    say(k >= 1 && k <= 5 ? t("live_step", { n: k }) + ": " + hs()[k - 1].t : k === 6 && Object.keys(S.p).length ? t("live_done") : "");
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.w) { if (b.dataset.w !== S.w) { S.w = b.dataset.w; S.p = {}; } go(1, true); return; }  // picking a world starts it
    if (b.dataset.o) {
      S.p[S.s] = b.dataset.o; go(S.s);
      var picked = document.querySelector('.opt[data-o="' + b.dataset.o + '"]'), h = hs()[S.s - 1];
      if (b.dataset.o === b.dataset.good) { burst(picked); var sc = $("score"); if (sc) sc.classList.add("bump"); } else if (picked) picked.classList.add("now");
      say((b.dataset.o === b.dataset.good ? t("right") : t("wrong")) + " " + t("saved", { p: pct(h) }) + ". " + h.y);
      setTimeout(function () { var nx = $("next"); if (nx) nx.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 60);
      return;
    }
    if (b.dataset.go != null) { go(+b.dataset.go, true); return; }
    if (b.hasAttribute("data-copy")) { copy(hs().map(function (h, i) { return (i + 1) + ". " + h.t + ": " + h.l; }).join("\n")); return; }
    if (b.hasAttribute("data-again")) { S.p = {}; go(0, true); return; }
  });
  boot(function () {
    chrome("t_tokens");
    $("side").setAttribute("aria-label", t("side_h"));
    var keep = $("free") && $("free").value;
    go(S.s);
    if (keep) { $("free").value = keep; check(); }
  });
