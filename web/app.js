const {lessons,stages,files}=course;
const $=s=>document.querySelector(s);
const icons={
 book:'M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21',
 pen:'M12 20H21M4 15L16 3Q17 2 18 3L21 6Q22 7 21 8L9 20L3 21ZM14 5L19 10',
 search:'M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16L22 22',
 help:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9A3 3 0 1 1 13.5 11.6Q12 12 12 14M12 17H12.01',
 moon:'M21 14A9.5 9.5 0 0 1 10 3A9.5 9.5 0 1 0 21 14Z',
 sun:'M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6.5 6.5M17.5 17.5L19 19M5 19L6.5 17.5M17.5 6.5L19 5',
 menu:'M3 6H21M3 12H21M3 18H21',
 clock:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 6V12L16 14',
 code:'M7 7L2 12L7 17M17 7L22 12L17 17M14 4L10 20',
 copy:'M9 9H21V21H9ZM15 5V3H3V15H5',
 term:'M4 6L10 12L4 18M12 18H20',
 play:'M6 4L20 12L6 20Z',
 right:'M4 12H20M14 6L20 12L14 18',
 left:'M20 12H4M10 6L4 12L10 18',
 check:'M5 12L10 17L20 6',
 bulb:'M9 17C9 13 5 13 5 9A7 7 0 0 1 19 9C19 13 15 13 15 17ZM10 21H14',
 flag:'M5 21V4Q9 2 13 4T21 4V15Q17 17 13 15T5 15'
};
function icon(k){return `<svg class="i" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`}
function esc(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function rich(s){return esc(s).split('`').map((p,i)=>i%2?'<code>'+p+'</code>':p).join('')}
const storeKey='rust-room-v1';
let state={},persistent=true;
try{state=JSON.parse(localStorage.getItem(storeKey))||{}}catch{persistent=false}
function save(){try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{persistent=false}}
state.done??={};state.answers??={};
let current,mode,variant,step,lesson;
function correct(n){return [0,1,2].filter(k=>state.answers[n+'-'+k]).length}
function setTheme(){
 document.documentElement.classList.toggle('night',!!state.dark);
 $('#theme').innerHTML=icon(state.dark?'sun':'moon');
}
function side(){
 const done=lessons.filter(l=>correct(l.n)===3).length;
 $('#sidebar').innerHTML=`<div class="progressTitle"><strong>学习进度</strong><span>${done} / ${lessons.length} 课</span></div>
 <progress max="${lessons.length}" value="${done}" aria-label="随堂题全部答对的课数"></progress>
 ${persistent?'':'<small>当前浏览器无法保存进度</small>'}
 ${stages.map((name,k)=>`<div class="stage">第${'一二三四五'[k]}阶段 · ${name}</div>
 ${lessons.filter(l=>l.group===k).map(l=>`<a href="#lesson-${l.n}" class="lessonLink ${l===lesson&&mode==='course'?'selected':''}"><span class="num">${l.n}</span>${l.nav}${correct(l.n)===3?icon('check'):''}</a>`).join('')}`).join('')}
 <p class="small">每课 3 题全对即计入进度。${persistent?'数据保存在当前浏览器。':''}</p>`;
}
function syntax(src){
 return src.split('\n').map(line=>{
   let s='',end=0;
   for (const m of line.matchAll(/\/\/.*|"(?:\\.|[^"\\])*"|#\[.*?\]|\b(?:let|mut|pub|struct|fn|for|while|in|if|as|else|mod|match|use|impl|continue|return|true|false)\b|\b\d+(?:\.\d+)?(?:_\w+)?\b|\b[a-z_]\w*!?(?=\()|\b(?:[A-Z]\w*|[iuf]\d+|str|bool|usize)\b/g)){
     const v=m[0];
     const c=v.startsWith('//')?'comment':v.startsWith('"')?'str':/^\d/.test(v)?'number':line[m.index+v.length]==='('?'func':/^[A-Z]/.test(v)?'type':'kw';
     s+=esc(line.slice(end,m.index))+`<b class="${c}">${esc(v)}</b>`;end=m.index+v.length;
   }
   return '<span class="line">'+s+esc(line.slice(end))+'</span>';
 }).join('\n');
}
function copyButton(){return `<button class="copy" data-action="copy">${icon('copy')}复制</button>`}
function editor(source,file){
 return `<div class="editor"><div class="file">${icon('code')} ${file}${copyButton()}</div><pre tabindex="0">${syntax(source)}</pre></div>`;
}
function cmd(text){return `<div class="cmd"><pre>${esc(text)}</pre>${copyButton()}</div>`}
function section(iconName,name,tag=''){return `<h2>${icon(iconName)}${name}${tag?'<small>'+tag+'</small>':''}</h2>`}
function renderLab(){
 const {cases,n}=lesson,d=cases[variant];
 const wide=d.code.split('\n').length>10;
 $('#lab').innerHTML=`<div class="choices">${cases.map((v,i)=>`<button data-action="case" data-i="${i}" aria-pressed="${i===variant}">${v.name}</button>`).join('')}</div>
 ${n==='15'?`<div class="inputfile">${variant===2?'data/missing.txt 找不到文件':`data/${variant?'short':'week'}.txt　<code>${files[variant].split('\n').map(t=>t||'空行').join(' ↵ ')}</code>`}</div>`:''}
 <div class="workspace ${wide?'wide':''}">${editor(d.code,'l'+n+'.rs'+(variant?' · 改写版':''))}
 <div class="result"><div class="resultTitle">${icon('term')}${n==='14'?'测试结果':'运行结果'}<small>预编译演示</small></div>
 <div id="out" aria-live="polite"><button class="primary" data-action="show">${icon('play')}查看结果</button><small>先猜一猜，再揭晓</small></div></div></div>
 <div id="explain" aria-live="polite"></div>`;
}
function ownership(){
 const clone=variant===2, moved=step>0&&!clone;
 const sentences=[
  '第 2 行创建一份 String。现在只有 a 管理这份笔记。',
  clone?'第 3 行复制内容。b 负责副本，a 保留原件。':'第 3 行转交所有权。笔记仍然只有一份，现在由 b 管理。',
  ['第 4 行读取 b，可以打印。','第 4 行又读取 a，可是 a 已经移出。编译器会在程序运行前发现冲突。','第 4 行可以分别读取 a 和 b。'][variant]
 ];
 return `<div class="ownership">
 <div class="row"><strong>跟着代码看所有权</strong><span class="small">第 ${step+1} / 3 步</span></div>
 <div class="memory">
 <div class="${moved?'gone':'live'}"><b>a</b> ${moved?'已移出':icon('right')+' 笔记 ①'}</div>
 <div class="${step?'live':'gone'}"><b>b</b> ${step?icon('right')+' 笔记 '+(clone?'②':'①'):'尚未创建'}</div>
 </div>
 <div class="row"><span>${sentences[step]}</span><button class="secondary" data-action="step">${step===2?'从头看':'下一步'} ${icon('right')}</button></div></div>`;
}
function trace(){
 const {n,cases}=lesson, d=cases[variant];
 let data=[];
 if(d.values){
   const before=d.values.slice(0,step).reduce((s,v)=>s+v,0);
   return `<div class="trace"><strong>第 ${step+1} 轮</strong>${d.values.map((m,i)=>`<span class="cell ${step===i?'focus':''}">${m}</span>`).join('')}<span>${before} + ${d.values[step]} = ${before+d.values[step]}</span><button class="secondary" data-action="step">${step===d.values.length-1?'从头看':'下一轮'} ${icon('right')}</button></div>`;
 }
 if(n==='07'){
   document.querySelectorAll('#lab .line').forEach((line,i)=>line.classList.toggle('point',i===step+1));
   return ownership();
 }
 if(n==='08')data=[['note 持有','&note 只读','note 继续用'],['note 持有','&mut note 修改','note 已更新'],['a 还要读','b 想修改','借用冲突']][variant];
 if(n==='09')return `<div class="trace">下标 → ${[10,20,30].map((v,i)=>`<span class="cell ${variant===0&&i<2||variant===1&&i>0?'focus':''}">[${i}]　${v}</span>`).join('')} ${variant===2?'[4] 不存在':'高亮的是借出的部分'}</div>`;
 if(n==='13')data=['10, 20, 0, 30','20, 30',d.out];
 if(n==='06')data=[variant===1?'4 轮':'2 轮','× 25',variant===2?'() 丢弃了值':d.out+' 分钟'];
 if(n==='04')data=[['20 ≥ 20','true','达标'],['19 ≥ 20','false','继续加油'],['20 > 20','false','继续加油']][variant];
 if(n==='12')data=[['" 25 "','Ok(25)','取出 25'],['"abc"','Err','提前返回'],['"-1"','Err','提前返回']][variant];
 return data.length?`<div class="trace">${data.map(v=>'<span class="cell">'+esc(v)+'</span>').join(icon('right'))}</div>`:'';
}
function show(){
 const d=lesson.cases[variant];
 $('#out').innerHTML=`<pre class="${d.error?'error':''}">${esc(d.out)}</pre><button class="text" data-action="hide">收起结果</button>`;
 $('#explain').innerHTML=`<div id="trace">${trace()}</div><div class="why">${icon('bulb')}<div>${d.why}</div></div>`;
}
function quiz(){
 const {n,quiz,fill}=lesson;
 const block=(k,q,body,why)=>{
   const ok=!!state.answers[n+'-'+k];
   return `<div class="question" id="q${k}"><h3>${k+1}. ${esc(q)}</h3>${body}
   <div class="feedback" aria-live="polite">${ok?'✓ 已答对。'+esc(why):''}</div></div>`;
 };
 return `<section id="quiz">${section('pen','随堂小测',correct(n)+' / 3')}
 ${quiz.map(([q,opts,a,why],k)=>block(k,q,opts.map((opt,j)=>`<button class="option ${state.answers[n+'-'+k]&&j===a?'right':''}" data-action="answer" data-q="${k}" data-i="${j}"><span>${'ABC'[j]}</span>${esc(opt)}</button>`).join(''),why)).join('')}
 ${block(2,fill[0],`<form id="fill"><div class="blank"><code>${esc(fill[1]).replace('___',`<input aria-label="填入缺少的代码" autocomplete="off" autocapitalize="off" spellcheck="false" value="${state.answers[n+'-2']?fill[2]:''}">`)}</code><button class="secondary">检查答案</button></div></form><details><summary>给我一点提示</summary>${esc(fill[3])}</details>`,fill[1].replace('___',fill[2]))}
 <div class="row"><span class="small" id="passed">${correct(n)===3?'本课 3 题全对，可以挑战本机练习了。':'答错了可以再试，答对 3 题自动记为学完。'}</span><button class="text" data-action="retry">重新做题</button></div></section>`;
}
function evaluate(k,val){
 const {n,quiz,fill}=lesson,choice=k!==2;
 const ok=choice?val===quiz[k][2]:val.trim()===fill[2];
 const q=$('#q'+k),key=n+'-'+k;
 if(choice){
   q.querySelectorAll('.option').forEach((el,i)=>{el.className='option'+(val===i?(ok?' right':' wrong'):'')});
 }
 const feedback=q.querySelector('.feedback');
 feedback.classList.toggle('error',!ok);
 feedback.textContent=(ok?'✓ 答对了。':'再试一次。')+(choice?quiz[k][3]:ok?fill[1].replace('___',fill[2]):fill[3]);
 if(ok)state.answers[key]=true;else delete state.answers[key];
 save();side();
 $('#quiz h2 small').textContent=correct(n)+' / 3';
 $('#passed').textContent=correct(n)===3?'本课 3 题全对，可以挑战本机练习了。':'答错了可以再试，答对 3 题自动记为学完。';
}
const cd='cd "$HOME/Documents/GitHub/Learning-Rust-Shelley"';
function setup(){
 return `<ol><li>在 Mac 上按 ⌘ + 空格，搜“终端”，回车。复制下行到终端，按回车进入课程文件夹。文件夹移动过的话，输入 <code>cd </code>（含一个空格），再把文件夹拖进终端。</li></ol>${cmd(cd)}
 <p>先原样运行本课示范，确认看到了和网页第一个版本一样的结果。</p>
 ${cmd('cargo '+(lesson.n==='14'?'test':'run')+' --example l'+lesson.n)}
 <p>l 是小写字母 L，表示示范。p 表示待完成的练习。打开 <code>examples</code> 文件夹，用代码编辑器打开练习文件。也能在终端用下面的命令打开文本编辑，保存时保持纯文本和 .rs 后缀。</p>${cmd('open -a TextEdit examples/p'+lesson.n+'.rs')}
 <p>如果引号自动变弯，在「编辑 → 替换」里关掉智能引号。第一课只需要改箭头之间的文字，文件其他部分可以先跳过。</p>`;
}
function practice(){
 const {hw,n}=lesson;
 return `<section id="practice">${section('flag','本机练习')}
 <div class="paper"><h3>${hw.name}</h3><p>${esc(hw.task)}</p>
 <details ${n==='01'?'open':''}><summary>第一次用终端？跟着这几步做</summary>${setup()}</details>
 <p>打开 <code>examples/p${n}.rs</code>，改好箭头之间的代码，按 ⌘ + S 保存。回到终端，依次执行下面两行。第一行看输出，第二行跑测试。</p>
 ${cmd('cargo run --example p'+n+'\ncargo test --example p'+n)}
 <p>看到 <code>1 passed</code> 就通过了。原始练习故意留有错误，若看到 <code>FAILED</code>，对照下面的提示再试。</p>
 <details><summary>我卡住了，看看提示</summary><p>${esc(hw.hint)}</p></details>
 <details><summary>对照参考写法</summary>${editor(hw.solution,'箭头之间的代码')}<p>完整文件在 <code>answers/p${n}.rs</code>。看完合上答案，试着自己再写一次。</p></details>
 ${n==='15'?`<p>最后运行完整周报，换一份文件做对比。然后试着在 l15 里用自己的 stats 计算，把达标天数也打印出来。</p>${cmd('cargo run --example l15 -- data/short.txt')}
`:''}
 <label class="mark"><input type="checkbox" id="completed" ${state.done[n]?'checked':''}> 我已在本机通过这道练习</label></div></section>`;
}
function page(){
 const l=lesson;
 return `<div class="hero"><div><div class="meta"><b>第 ${l.n} 课</b> ${icon('clock')} 约 ${l.time} 分钟</div>
 <h1>${l.title}</h1><p>${l.intro}</p></div>${$('#art').innerHTML}</div>
 <section class="first">${section('code','动手试一试')}<p>${l.lead}</p><div id="lab"></div></section>
 <section>${section('book','拆开来读')}<div class="notes">${l.notes.map(([h,p],i)=>`<div class="note"><span>${i+1}</span><div><h3>${h}</h3><p>${rich(p)}</p></div></div>`).join('')}</div>
 <div class="tip">${icon('bulb')}<div><strong>容易踩的坑</strong><br>${esc(l.pit)}</div></div></section>
 ${quiz()}${practice()}
 <div class="pager">${current?`<a href="#lesson-${lessons[current-1].n}">${icon('left')} 上一课</a>`:'<a href="#guide">学习指南</a>'}
 ${current<lessons.length-1?`<a class="primary" href="#lesson-${lessons[current+1].n}">下一课 · ${lessons[current+1].nav} ${icon('right')}</a>`:'<a class="primary" href="#exercises">回顾练习册 →</a>'}</div>`;
}
function exercises(){
 return `<h1>练习册</h1><p>共 45 道随堂题，答对了 ${Object.keys(state.answers).length} 道。本机练习通过 ${lessons.filter(l=>state.done[l.n]).length} / 15 道，完成后请手动勾选。</p>
 <div class="list">${lessons.map(l=>`<div class="entry"><strong>${l.n}　${l.hw.name}</strong><a href="#lesson-${l.n}-quiz">小测 ${correct(l.n)}/3</a><a href="#lesson-${l.n}-practice">${state.done[l.n]?'✓ 已完成':'本机练习'} →</a></div>`).join('')}</div>`;
}
const dictionary=[
 ['命令','cargo run --example l01','运行第 1 课示范。示范以小写 L 开头，练习以 p 开头。'],
 ['命令','cargo test --example p01','只验收第 1 题。改完保存后再跑一次。'],
 ['命令','cargo check --example p01','检查能否编译，不运行程序。'],
 ['命令','cargo new hello_rust','在课程目录以外新建项目。进入 hello_rust 后，编辑 src/main.rs，用 cargo run 运行。'],
 ['命令','rustc --explain E0382','在终端查一个报错编号的完整说明。'],
 ['语法','// 注释','从两个斜杠到行尾是留给人看的说明。'],
 ['语法','let mut x: i32 = 1;','let 声明变量，mut 让它可更新，冒号后标类型。'],
 ['语法','println!("{x}");','打印变量。列表等复杂值可用调试格式 {x:?}。'],
 ['语法','fn twice(x: i32) -> i32 { x * 2 }','函数最后的表达式给出返回值，不带分号。'],
 ['语法','for m in 1..=3 { println!("{m}"); }','范围包含 3。去掉等号则只取 1 和 2。'],
 ['语法','if x > 0 { "正" } else { "非正" }','两条分支选择一个结果。'],
 ['数据','String / &str','前者拥有可增长的文本，后者借用一段文本。字符用单引号，字符串用双引号。'],
 ['数据','a / &a / &mut a / a.clone()','以 String 为例，传值移动、共享借用、可变借用、独立复制。'],
 ['数据','Vec<T> / &[T]','拥有一组同类型元素的向量 / 借来的一段连续元素。T 代指元素类型。'],
 ['数据','Option<T> → Some(x) / None','可能有值，或没有值。'],
 ['数据','Result<T, E> → Ok(x) / Err(e)','可能成功，或失败并给出原因。'],
 ['报错','could not find Cargo.toml','终端不在项目目录。按学习指南中的 cd 命令进入课程目录。'],
 ['报错','E0308 · mismatched types','类型不符。对照 expected 和 found，检查数字类型、引用符号或末尾分号。'],
 ['报错','E0384 · cannot assign twice','不可变变量再次赋值。需要更新时在 let 后加 mut。'],
 ['报错','E0382 · use of moved value','值已移走。只读用 &，需要独立副本才用 clone。'],
 ['报错','E0502 / E0499 · cannot borrow','借用重叠。找出第一个引用的最后使用处，把下一次修改放在它之后。'],
 ['报错','FAILED · assertion failed','测试执行了，但行为不符合要求。检查失败位置，比较实际结果和期望值。']
];
function search(value=''){
 const rows=dictionary.filter(row=>row.join(' ').toLowerCase().includes(value.trim().toLowerCase()));
 $('#refs').innerHTML=rows.map(([type,s,p])=>`<div class="ref"><small>${type}</small><div><code>${esc(s)}</code><p>${p}</p></div></div>`).join('')||'<p>没找到。试试“借用”“命令”或“E0382”。</p>';
}
function guide(){
 return `<h1>从零开始怎么学？</h1>
 <p>每次学一课。课头时间供阅读和随堂题参考，本机练习可以单独留 10 到 20 分钟。所有权和借用值得多练一天。</p>
 ${section('book','一课走四步')}
 <ol><li>先猜输出，再点「查看结果」。换一个版本，找出改变的那一行。网页展示本机预先编译的样例，文件里的修改不会影响网页。</li>
 <li>读「拆开来读」，合上页面，用自己的话解释一遍。</li>
 <li>做 2 道选择题和 1 道填空。3 题都答对，这一课就计入左侧进度。</li>
 <li>打开本机练习，改动箭头之间的几行。测试通过后手动勾选。下次先凭记忆重写昨天那几行。</li></ol>
 ${section('flag','第一次打开终端')}${setup()}
 <p>终端用来输入命令，Cargo 帮你调用编译器、运行程序、执行测试。Cargo.toml 记录项目名称和版本等信息。如果换了电脑，先用下列命令检查工具是否可用。</p>
 ${cmd('rustc --version\ncargo --version')}
 <p>如果显示 command not found，按 <a href="https://www.rust-lang.org/tools/install">Rust 安装说明</a> 配置后重开终端。</p>
 ${section('bulb','怎么判断自己学会了？')}
 <ul><li>第 1–6 课后，能独立写一个函数，算出一周总分钟数并判断是否达标。</li><li>第 7–9 课后，能说明函数参数何时用 String、&amp;str 和 &amp;mut String。</li><li>第 10–13 课后，能区分缺失和输入错误，并筛出达标的记录。</li><li>第 14–15 课后，给自己的文件生成学习周报，补上空输入、恰好达标和错误字符三种测试。</li></ul>
 <p>下一步可以先学泛型和 trait，再深入生命周期与并发。按需查 <a href="https://doc.rust-lang.org/book/">The Rust Book</a>、<a href="https://doc.rust-lang.org/rust-by-example/">Rust by Example</a> 和 <a href="https://doc.rust-lang.org/cargo/commands/cargo-test.html">Cargo 测试手册</a>。本机也能用 <code>rustup doc --book</code> 打开已安装的书。</p>
 <p>进度只保存在当前浏览器。清除本地数据、改用其他浏览器或移动网页文件，进度可能丢失。手写的代码单独保存在 examples 文件夹。</p>
 <a href="#course" class="primary">回到第 ${lesson.n} 课 →</a>`;
}
function menu(open){
 document.body.classList.toggle('open',open);$('.menu').setAttribute('aria-expanded',String(open));
}
function render(){
 const [,id,anchor]=location.hash.match(/^#lesson-(\d\d)(?:-(quiz|practice))?$/)||[];
 current=Math.max(0,lessons.findIndex(l=>l.n===(id||state.last)));
 lesson=lessons[current];variant=step=0;
 mode=['#guide','#exercises','#reference'].includes(location.hash)?location.hash.slice(1):'course';
 if(mode==='course'){state.last=lesson.n;save()}
 menu(false);
 $('#topnav').innerHTML=[['course','book','课程学习'],['exercises','pen','练习册'],['reference','search','速查手册']].map(([key,ic,label])=>`<a href="#${key}" class="${mode===key?'active':''}">${icon(ic)}${label}</a>`).join('');
 $('#guide').innerHTML=icon('help')+'学习指南';
 side();
 const m=$('#main');
 m.className=mode;
 m.innerHTML=mode==='course'?page():mode==='guide'?guide():mode==='exercises'?exercises():`<h1>速查手册</h1><input id="search" type="search" aria-label="搜索速查手册" placeholder="查语法、命令或错误编号，例如 E0382"><div id="refs"></div>`;
 if(mode==='reference')search();
 if(mode==='course')renderLab();
 document.title=$('h1').textContent+' · Rust 自习室';
 window.scrollTo(0,0);
 if(anchor)$('#'+anchor).scrollIntoView();
 const selected=$('.lessonLink.selected');
 if(selected){
   const pane=$('aside'), y=selected.offsetTop;
   if(y<pane.scrollTop||y+64>pane.scrollTop+pane.clientHeight)pane.scrollTop=y-pane.clientHeight/2;
 }
}
document.addEventListener('click',async e=>{
 if(e.target.closest('a')) menu(false);
 const b=e.target.closest('[data-action]');if(!b)return;
 const i=Number(b.dataset.i);
 switch(b.dataset.action){
 case 'menu':menu(!document.body.classList.contains('open'));break;
 case 'theme':state.dark=!state.dark;setTheme();save();break;
 case 'case':variant=i;step=0;renderLab();$('.choices [aria-pressed="true"]').focus({preventScroll:true});break;
 case 'show':show();break;
 case 'hide':step=0;renderLab();break;
 case 'step':step=(step+1)%(lesson.cases[variant].values?.length||3);$('#trace').innerHTML=trace();break;
 case 'answer':evaluate(Number(b.dataset.q),i);break;
 case 'retry':
   for(let j=0;j<3;j++)delete state.answers[lesson.n+'-'+j];
   save();side();$('#quiz').outerHTML=quiz();$('#quiz').scrollIntoView();break;
 case 'copy':{
   const pre=b.closest('.editor,.cmd').querySelector('pre'),source=pre.textContent;
   try{await navigator.clipboard.writeText(source);b.textContent='已复制'}
   catch{const r=document.createRange();r.selectNodeContents(pre);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='请按 ⌘C'}
   setTimeout(()=>b.innerHTML=icon('copy')+'复制',1900);break;
 }
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.addEventListener('input',e=>{if(e.target.id==='search')search(e.target.value)});
document.addEventListener('change',e=>{if(e.target.id==='completed'){state.done[lesson.n]=e.target.checked;save()}});
document.addEventListener('submit',e=>{if(e.target.id==='fill'){e.preventDefault();evaluate(2,$('#fill input').value)}});
$('.menu').innerHTML=icon('menu');setTheme();render();
window.addEventListener('hashchange',render);
