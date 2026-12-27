"""What each tool is asked to do. One recipe a tool: the package its README installs, files to start from, and three small
jobs. A job is (English name, Arabic name, command, text its output must contain). Jobs run with the network cut, so
nothing here may need the internet, a key, a GPU or a browser.

Add a tool: write its recipe, then `python checks/tools_check.py NAME`."""

PY, JS = "pypi", "npm"

RECIPES = {
    "yt-dlp/yt-dlp": (PY, ["yt-dlp[default]"], {
        "serve.py": "import http.server,threading,subprocess,sys,wave\n"
                    "w=wave.open('talk.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(8000);w.writeframes(b'\\0\\0'*8000);w.close()\n"
                    "s=http.server.ThreadingHTTPServer(('127.0.0.1',8000),http.server.SimpleHTTPRequestHandler);threading.Thread(target=s.serve_forever,daemon=True).start()\n"
                    "sys.exit(subprocess.run(['yt-dlp',*sys.argv[1:],'http://127.0.0.1:8000/talk.wav']).returncode)\n"}, [
        ("downloads a file from a local web page", "تنزيل ملف من صفحة ويب محلية", "python serve.py -o got.wav && cmp talk.wav got.wav && echo SAME", "SAME"),
        ("reads a file's details without downloading it", "قراءة بيانات الملف دون تنزيله", "python serve.py --simulate --print '%(title)s|%(ext)s'", "talk|wav"),
        ("lists over 1,000 supported sites", "عرض أكثر من 1000 موقع مدعوم", "n=$(yt-dlp --list-extractors | wc -l); test $n -gt 1000 && echo $n extractors", " extractors")]),
    "microsoft/markitdown": (PY, ["markitdown[docx,xlsx]"], {
        "a.html": "<h1>Report</h1><p>See <a href='https://example.com'>this</a></p><ul><li>one</li></ul>",
        "ar.html": "<meta charset='utf-8'><h2>تقرير</h2><table><tr><th>المدينة</th></tr><tr><td>الرياض</td></tr></table>",
        "x.py": "import openpyxl\nb=openpyxl.Workbook();s=b.active;s.append(['Item','Price']);s.append(['Pen',3]);b.save('t.xlsx')\n"}, [
        ("turns a web page into Markdown", "تحويل صفحة ويب إلى Markdown", "markitdown a.html", "[this](https://example.com)"),
        ("turns a spreadsheet into a Markdown table", "تحويل جدول Excel إلى جدول Markdown", "python x.py && markitdown t.xlsx", "| Pen | 3 |"),
        ("keeps an Arabic heading and table", "الحفاظ على عنوان وجدول بالعربية", "markitdown ar.html", "| الرياض |")]),
    "Textualize/rich": (PY, ["rich"], {
        "t.py": "from rich.console import Console\nfrom rich.table import Table\nt=Table(title='Stock');t.add_column('Item');t.add_column('Left',justify='right');t.add_row('Pens','12');Console(width=40).print(t)\n",
        "e.py": "from rich.traceback import install\ninstall(show_locals=True,width=80)\ndef f(total):\n    return total/0\nf(42)\n"}, [
        ("draws a table in the terminal", "رسم جدول في الطرفية", "python t.py", "│ Pens │   12 │"),
        ("shows variable values in an error", "إظهار قيم المتغيرات عند الخطأ", "python e.py 2>&1 || true", "total = 42"),
        ("formats JSON", "تنسيق JSON", "echo '{\"a\":[1,2]}' | python -m rich.json -", "\"a\": [")]),
    "streamlit/streamlit": (PY, ["streamlit"], {
        "app.py": "import streamlit as st\nst.title('مرحبا')\nn=st.number_input('n',value=2)\nif st.button('Double'): st.write(f'Result {n*2}')\n",
        "bad.py": "import streamlit as st\nst.write(1/0)\n",
        "t.py": "from streamlit.testing.v1 import AppTest\na=AppTest.from_file('app.py').run();print(a.title[0].value);a.number_input[0].set_value(21);a.button[0].click().run();print(a.markdown[0].value)\n",
        "b.py": "from streamlit.testing.v1 import AppTest\nprint(AppTest.from_file('bad.py').run().exception[0].value)\n",
        "s.py": "import subprocess,time,urllib.request\np=subprocess.Popen(['streamlit','run','app.py','--server.headless','true','--browser.gatherUsageStats','false'])\nfor _ in range(40):\n    try: print('HEALTH',urllib.request.urlopen('http://127.0.0.1:8501/_stcore/health').read().decode());break\n    except OSError: time.sleep(.5)\np.kill()\n"}, [
        ("starts its web server", "تشغيل خادم الويب", "python s.py", "HEALTH ok"),
        ("reacts to a number and a button", "الاستجابة لرقم وزر", "python t.py", "Result 42"),
        ("shows an app's error instead of dying", "إظهار خطأ التطبيق بدل التوقف", "python b.py", "division by zero")]),
    "gradio-app/gradio": (PY, ["gradio"], {
        "s.py": "import gradio as gr\nfrom gradio_client import Client\n\ndef double(n,t): return f'{t}: {n*2:g}'\nd=gr.Interface(double,[gr.Number(),gr.Textbox()],'text')\n_,url,_=d.launch(prevent_thread_lock=True,quiet=True)\nimport urllib.request,sys\nif sys.argv[1]=='page': print('STATUS',urllib.request.urlopen(url).status)\nelse: print(Client(url,verbose=False).predict(21,sys.argv[1],api_name='/double'))\nd.close()\n"}, [
        ("starts a web page for a Python function", "تشغيل صفحة ويب لدالة Python", "GRADIO_ANALYTICS_ENABLED=False python s.py page", "STATUS 200"),
        ("answers through its automatic API", "الرد عبر الواجهة البرمجية التلقائية", "GRADIO_ANALYTICS_ENABLED=False python s.py Total", "Total: 42"),
        ("handles Arabic text", "التعامل مع نص عربي", "GRADIO_ANALYTICS_ENABLED=False python s.py المجموع", "المجموع: 42")]),
    "explosion/spaCy": (PY, ["spacy"], {
        "t.py": "import spacy\nprint([t.text for t in spacy.blank('en')(\"Don't pay $5.\")])\n",
        "a.py": "import spacy\nprint([t.text for t in spacy.blank('ar')('ذهب أحمد إلى الرياض.')])\n",
        "m.py": "import spacy\nn=spacy.blank('en');r=n.add_pipe('entity_ruler');r.add_patterns([{'label':'CITY','pattern':'Riyadh'}])\nprint([(e.text,e.label_) for e in n('She moved to Riyadh.').ents])\n"}, [
        ("splits English into words", "تقسيم نص إنجليزي إلى كلمات", "python t.py", "'Do', \"n't\", 'pay', '$', '5', '.'"),
        ("splits Arabic into words", "تقسيم نص عربي إلى كلمات", "python a.py", "'إلى', 'الرياض', '.'"),
        ("finds names from your own rules", "إيجاد الأسماء بقواعدك الخاصة", "python m.py", "('Riyadh', 'CITY')")]),
    "langchain-ai/langgraph": (PY, ["langgraph"], {
        "g.py": "import sys\nfrom typing import TypedDict\nfrom langgraph.graph import StateGraph,START,END\nfrom langgraph.checkpoint.memory import InMemorySaver\nfrom langgraph.types import interrupt,Command\n"
                "class S(TypedDict): n:int\ndef add(s): return {'n':s['n']+1}\ndef ask(s): return {'n':s['n']*10 if interrupt('ok?')=='yes' else 0}\n"
                "g=StateGraph(S);g.add_node('add',add);g.add_edge(START,'add')\nif sys.argv[1]=='loop':\n    g.add_conditional_edges('add',lambda s:END if s['n']>=5 else 'add');print('LOOP',g.compile().invoke({'n':0}))\n"
                "else:\n    g.add_node('ask',ask);g.add_edge('add','ask');g.add_edge('ask',END);a=g.compile(checkpointer=InMemorySaver());c={'configurable':{'thread_id':'1'}};a.invoke({'n':1},c)\n"
                "    print('SAVED',a.get_state(c).values) if sys.argv[1]=='state' else print('RESUMED',a.invoke(Command(resume='yes'),c)['n'])\n"}, [
        ("repeats a step until a condition is met", "تكرار خطوة حتى يتحقق شرط", "python g.py loop", "LOOP {'n': 5}"),
        ("saves its state when paused", "حفظ الحالة عند التوقف", "python g.py state", "SAVED {'n': 2}"),
        ("waits for a person, then carries on", "انتظار موافقة شخص ثم المتابعة", "python g.py resume", "RESUMED 20")]),
    "duckdb/duckdb": (PY, ["duckdb"], {
        "q.py": "import duckdb,sys,time\nopen('s.csv','w',encoding='utf8').write('city,n\\nالرياض,3\\nجدة,4\\nالرياض,5\\n')\n"
                "if sys.argv[1]=='csv': print(duckdb.sql(\"select city,sum(n)::int from 's.csv' group by 1 order by 2 desc\").fetchall())\n"
                "elif sys.argv[1]=='pq': duckdb.sql(\"copy (select * from 's.csv') to 's.parquet'\");print('ROWS',duckdb.sql(\"select count(*) from 's.parquet'\").fetchall()[0][0])\n"
                "else: t=time.time();r=duckdb.sql('select count(distinct i%1000),sum(i)::bigint from range(10000000) t(i)').fetchall()[0];print('BIG',r,'in %.2f s'%(time.time()-t))\n"}, [
        ("sums a CSV file with Arabic names", "جمع أرقام ملف CSV بأسماء عربية", "python q.py csv", "[('الرياض', 8), ('جدة', 4)]"),
        ("writes and reads a Parquet file", "كتابة ملف Parquet وقراءته", "python q.py pq", "ROWS 3"),
        ("adds up 10 million rows", "جمع 10 ملايين صف", "python q.py big", "BIG (1000, 49999995000000)")]),
    "pytest-dev/pytest": (PY, ["pytest"], {
        "test_a.py": "import pytest\n@pytest.mark.parametrize('a,b',[(1,2),(2,4),(3,7)])\ndef test_double(a,b): assert a*2==b\ndef test_err():\n    with pytest.raises(ZeroDivisionError): 1/0\n"}, [
        ("finds and counts the tests that pass and fail", "إيجاد الاختبارات وعد الناجح والفاشل", "pytest -q || true", "1 failed, 3 passed"),
        ("explains why a test failed", "شرح سبب فشل اختبار", "pytest -q || true", "assert (3 * 2) == 7"),
        ("runs only the tests you name", "تشغيل الاختبارات التي تحددها فقط", "pytest -q -k err", "1 passed, 3 deselected")]),
    "nicolargo/glances": (PY, ["glances"], {}, [
        ("prints processor use as text", "عرض استهلاك المعالج كنص", "timeout 25 glances --stdout cpu.user --stop-after 2 2>&1", "cpu.user: "),
        ("prints memory use as text", "عرض استهلاك الذاكرة كنص", "timeout 25 glances --stdout mem.percent --stop-after 2 2>&1", "mem.percent: "),
        ("exports readings to a CSV file", "تصدير القراءات إلى ملف CSV", "timeout 25 glances --export csv --export-csv-file g.csv --stop-after 5 --quiet >/dev/null 2>&1; head -c 4000 g.csv", "cpu.user")]),
    "webpack/webpack": (JS, ["webpack", "webpack-cli"], {
        "src/index.mjs": "import {used} from './lib.mjs';console.log('OUT '+used());\nif(process.argv[2])import('./late.mjs').then(m=>console.log(m.default));\n",
        "src/lib.mjs": "export const used=()=>'مرحبا';export const dead=()=>'NEVER_USED_TEXT';\n", "src/late.mjs": "export default 'LATE';\n", "src/bad.mjs": "import './missing.mjs';\n"}, [
        ("bundles files that run, Arabic text included", "تجميع ملفات تعمل مع نص عربي", "npx webpack --mode production --target node --entry ./src/index.mjs >/dev/null && node dist/main.js && ! grep -r NEVER_USED_TEXT dist", "OUT مرحبا"),
        ("splits code that loads later", "فصل الكود الذي يُحمَّل لاحقًا", "npx webpack --mode production --target node --entry ./src/index.mjs >/dev/null && node dist/main.js x && echo FILES $(ls dist/*.js | wc -l)", "FILES 2"),
        ("names the missing file when a build fails", "تسمية الملف المفقود عند فشل البناء", "npx webpack --mode production --entry ./src/bad.mjs || true", "Can't resolve './missing.mjs'")]),
    "jestjs/jest": (JS, ["jest"], {
        "package.json": "{\"name\":\"t\",\"version\":\"1.0.0\"}", "sum.js": "exports.sum=(a,b)=>a+b;exports.unused=()=>1;",
        "a.test.js": "const {sum}=require('./sum');test('adds',()=>expect(sum(1,2)).toBe(3));test('mock',()=>{const f=jest.fn().mockReturnValue(7);expect(f('x')).toBe(7);expect(f).toHaveBeenCalledWith('x')});",
        "b.test.js": "test('wrong',()=>expect({a:1}).toEqual({a:2}));"}, [
        ("runs tests and mocks a function", "تشغيل الاختبارات ومحاكاة دالة", "npx jest a.test.js 2>&1", "2 passed, 2 total"),
        ("shows the difference when a test fails", "إظهار الفرق عند فشل اختبار", "npx jest b.test.js 2>&1 || true", "+   \"a\": 1"),
        ("measures how much code the tests cover", "قياس نسبة الكود المشمول بالاختبارات", "npx jest a.test.js --coverage 2>&1", "|      50 |")]),
    "google/zx": (JS, ["zx"], {
        "a.mjs": "const n='مرحبا; echo HACKED';const r=await $`echo ${n}`;console.log('SAFE',r.stdout.trim())\n",
        "b.mjs": "try{await $`exit 3`}catch(e){console.log('CODE',e.exitCode)}\n",
        "c.mjs": "const r=await Promise.all([1,2,3].map(i=>$`echo ${i}`));console.log('ALL',r.map(x=>x.stdout.trim()).join())\n"}, [
        ("passes odd text to a command safely", "تمرير نص غريب إلى أمر بأمان", "npx zx a.mjs", "SAFE مرحبا; echo HACKED"),
        ("reports a failed command's exit code", "الإبلاغ عن رمز خروج أمر فاشل", "npx zx b.mjs", "CODE 3"),
        ("runs commands side by side", "تشغيل أوامر بالتوازي", "npx zx c.mjs", "ALL 1,2,3")]),
    "apache/echarts": (JS, ["echarts"], {
        "a.mjs": "import * as echarts from 'echarts';const t=process.argv[2];const c=echarts.init(null,null,{renderer:'svg',ssr:true,width:400,height:300});\n"
                 "const n=t==='big'?50000:3;c.setOption({animation:false,title:{text:'المبيعات'},xAxis:{type:'category',data:[...Array(n).keys()].map(i=>'d'+i)},yAxis:{},series:[{type:t==='big'?'line':'bar',sampling:'lttb',data:[...Array(n).keys()].map(i=>i%97)}]});\n"
                 "const s=c.renderToSVGString();console.log(t==='ar'?s.match(/>المبيعات</)?.[0]:t==='big'?'KB '+(s.length<200000):'SVG '+s.startsWith('<svg'));c.dispose();\n"}, [
        ("draws a bar chart without a browser", "رسم مخطط أعمدة بلا متصفح", "node a.mjs bar", "SVG true"),
        ("keeps an Arabic title", "الحفاظ على عنوان عربي", "node a.mjs ar", ">المبيعات<"),
        ("draws 50,000 points in under 200 KB", "رسم 50 ألف نقطة في أقل من 200 كيلوبايت", "node a.mjs big", "KB true")]),
    "socketio/socket.io": (JS, ["socket.io", "socket.io-client"], {
        "a.mjs": "import {Server} from 'socket.io';import {io} from 'socket.io-client';const s=new Server(3111);const m=process.argv[2];\n"
                 "s.on('connection',k=>{k.on('echo',(t,cb)=>cb('got '+t));k.on('join',r=>{k.join(r);s.to(r).emit('room','hi '+r)});if(m==='back'&&!s.once1){s.once1=1;setTimeout(()=>k.conn.close(),100)}});\n"
                 "const c=io('http://127.0.0.1:3111',{reconnectionDelay:100});const end=t=>{console.log(t);process.exit()};let n=0;\n"
                 "c.on('connect',()=>{n++;if(m==='echo')c.emit('echo','مرحبا',end);if(m==='room')c.emit('join','r1');if(n===2)end('RECONNECTED')});c.on('room',end);setTimeout(()=>end('TIMEOUT'),8000);\n"}, [
        ("sends a message and gets the reply", "إرسال رسالة واستلام الرد", "node a.mjs echo", "got مرحبا"),
        ("sends to one room", "الإرسال إلى غرفة واحدة", "node a.mjs room", "hi r1"),
        ("reconnects by itself after a drop", "إعادة الاتصال تلقائيًا بعد الانقطاع", "node a.mjs back", "RECONNECTED")]),
    "pmndrs/zustand": (JS, ["zustand"], {
        "a.mjs": "import {createStore} from 'zustand/vanilla';import {persist,subscribeWithSelector} from 'zustand/middleware';const m=process.argv[2];\n"
                 "if(m==='set'){const s=createStore(set=>({n:0,add:()=>set(x=>({n:x.n+1}))}));s.getState().add();s.getState().add();console.log('N',s.getState().n)}\n"
                 "if(m==='pick'){const s=createStore(subscribeWithSelector(()=>({a:1,b:1})));let k=0;s.subscribe(x=>x.a,()=>k++);s.setState({b:2});s.setState({a:2});console.log('CALLS',k)}\n"
                 "if(m==='save'){const d={};const storage={getItem:k=>d[k]??null,setItem:(k,v)=>{d[k]=v},removeItem:k=>{delete d[k]}};const mk=()=>createStore(persist(()=>({city:''}),{name:'k',storage}));mk().setState({city:'جدة'});console.log('BACK',mk().getState().city)}\n"}, [
        ("changes shared state", "تغيير الحالة المشتركة", "node a.mjs set", "N 2"),
        ("only wakes the part that changed", "تنبيه الجزء الذي تغير فقط", "node a.mjs pick", "CALLS 1"),
        ("saves state and restores it", "حفظ الحالة واستعادتها", "node a.mjs save", "BACK جدة")]),
    "prettier/prettier": (JS, ["prettier"], {
        "a.js": "const a={b:1,c:'مرحبا'}\nfunction f(x){return x+1}", "a.md": "| a | bbb |\n|--|--|\n| 1 | 2 |\n", "bad.js": "function ( {"}, [
        ("tidies JavaScript", "ترتيب كود JavaScript", "npx prettier a.js", "const a = { b: 1, c: \"مرحبا\" };"),
        ("lines up a Markdown table", "محاذاة جدول Markdown", "npx prettier a.md", "| --- | --- |"),
        ("points to the line of a syntax error", "تحديد سطر الخطأ", "npx prettier bad.js 2>&1 || true", "(1:")]),
    "markedjs/marked": (JS, ["marked"], {
        "a.mjs": "import {marked} from 'marked';const m=process.argv[2];console.log(marked.parse(m==='table'?'|a|b|\\n|-|-|\\n|1|2|':m==='ar'?'# مرحبا\\n**مهم**':'<img src=x onerror=alert(1)>'))\n"}, [
        ("turns a Markdown table into HTML", "تحويل جدول Markdown إلى HTML", "node a.mjs table", "<td>1</td>"),
        ("handles Arabic Markdown", "التعامل مع Markdown بالعربية", "node a.mjs ar", "<strong>مهم</strong>"),
        ("passes raw HTML through, so clean it yourself", "يمرر HTML كما هو، فنظّفه بنفسك", "node a.mjs html", "onerror=alert(1)")]),
    "tailwindlabs/tailwindcss": (JS, ["tailwindcss", "@tailwindcss/cli"], {
        "in.css": "@import \"tailwindcss\";\n@theme{--color-brand:#123456;}\n", "a.html": "<div class=\"ms-4 hover:bg-brand md:grid\"></div>"}, [
        ("builds only the classes a page uses", "بناء الأصناف المستخدمة فقط", "npx @tailwindcss/cli -i in.css -o o.css 2>/dev/null; grep -q 'md\\\\:grid' o.css && ! grep -q 'md\\\\:flex' o.css && echo ONLY_USED", "ONLY_USED"),
        ("uses your own colour", "استخدام لونك الخاص", "npx @tailwindcss/cli -i in.css -o o.css 2>/dev/null; cat o.css", "--color-brand: #123456"),
        ("makes spacing that flips for Arabic", "مسافات تنعكس مع العربية", "npx @tailwindcss/cli -i in.css -o o.css 2>/dev/null; cat o.css", "margin-inline-start")]),
    "drizzle-team/drizzle-orm": (JS, ["drizzle-orm"], {
        "a.mjs": "import {DatabaseSync} from 'node:sqlite';import {drizzle} from 'drizzle-orm/sqlite-proxy';import {sqliteTable,integer,text} from 'drizzle-orm/sqlite-core';import {eq,sql} from 'drizzle-orm';\n"
                 "const q=new DatabaseSync(':memory:');q.exec('create table u(id integer primary key,name text not null)');\n"
                 "const db=drizzle(async(s,p,m)=>{const t=q.prepare(s);if(m==='run'){t.run(...p);return{rows:[]}}const r=t.all(...p).map(Object.values);return{rows:m==='get'?r[0]:r}});\n"
                 "const u=sqliteTable('u',{id:integer('id').primaryKey(),name:text('name').notNull()});const m=process.argv[2];\n"
                 "await db.insert(u).values([{name:'سارة'},{name:\"x'; drop table u;--\"}]);\n"
                 "if(m==='read')console.log(JSON.stringify(await db.select().from(u).where(eq(u.name,'سارة'))));\n"
                 "if(m==='safe')console.log('ROWS',(await db.select({n:sql`count(*)`}).from(u))[0].n);\n"
                 "if(m==='sql')console.log(db.select().from(u).where(eq(u.id,1)).toSQL().sql);\n"}, [
        ("saves and finds an Arabic name", "حفظ اسم عربي وإيجاده", "node a.mjs read", "[{\"id\":1,\"name\":\"سارة\"}]"),
        ("survives an SQL injection attempt", "الصمود أمام محاولة حقن SQL", "node a.mjs safe", "ROWS 2"),
        ("shows the SQL it will run", "إظهار أمر SQL الذي سينفذه", "node a.mjs sql", "where \"u\".\"id\" = ?")]),
}
