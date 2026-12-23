const app=document.getElementById('app');
let lang=null,age=null,cat=null,sub=null,query='',view='home',timer=null,remain=0,paused=false,sessionWatched=0;
const DEFAULTS={minutes:30,dailyMinutes:60,breakMinutes:15,nasheedMusic:true,
  ages:['1-3','4-6','7-10'],cats:null,rememberAge:true,calm:false,
  childName:'',childAvatar:'🦉',allowSearch:true,showFavourites:true,showHistory:true,
  langs:['ar','sv','en','bs'],calmOnly:false,blockedChannels:[],disabledVideos:[],exactYears:null,exactMonths:0,gamesEnabled:true,gameLevel:'auto'};
let settings={...DEFAULTS};
try{settings={...DEFAULTS,...JSON.parse(localStorage.getItem('bobo-settings')||'{}')}}catch(e){}
if(!localStorage.getItem('bobo-v6')){settings.nasheedMusic=true;localStorage.setItem('bobo-v6','1');save()}
if(!Array.isArray(settings.ages)||!settings.ages.length)settings.ages=[...DEFAULTS.ages];
const store=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||JSON.stringify(d))}catch(e){return d}};
let favourites=store('bobo-favourites',[]);           // slotIds / video ids
let history=store('bobo-history',[]);                 // {key,title,category,at,played}
let stars=store('bobo-stars',0);
let todayWatch=store('bobo-today',{date:'',seconds:0});
const todayKey=()=>new Date().toISOString().slice(0,10);
if(todayWatch.date!==todayKey())todayWatch={date:todayKey(),seconds:0};

function applyCalm(){document.body.classList.toggle('calm',!!settings.calm)}
function save(){localStorage.setItem('bobo-settings',JSON.stringify(settings))}
function saveLists(){localStorage.setItem('bobo-favourites',JSON.stringify(favourites));
  localStorage.setItem('bobo-history',JSON.stringify(history.slice(0,60)));
  localStorage.setItem('bobo-stars',JSON.stringify(stars));
  localStorage.setItem('bobo-today',JSON.stringify(todayWatch))}
function esc(s){return String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
const AGES=window.BOBO_AGES, CATS=window.BOBO_CATEGORIES, VIDS=window.BOBO_VIDEOS;
const LANGS=window.BOBO_LANGUAGES||[];
const langOf=id=>LANGS.find(l=>l.id===id);
const catOf=id=>CATS.find(c=>c.id===id), ageOf=id=>AGES.find(a=>a.id===id);
const keyOf=v=>v.placeholder?v.slotId:v.id;
const allowed=v=>(settings.nasheedMusic||!v.music)&&(!settings.calmOnly||v.pace!=='fast')
  &&!(v.channel&&settings.blockedChannels.includes(v.channel))
  &&!(v.id&&settings.disabledVideos.includes(v.id));
const inLang=v=>!lang||(v.lang||'ar')===lang;
const visibleCats=()=>CATS.filter(c=>!settings.cats||settings.cats.includes(c.id));
const approvedIn=(a,cid)=>VIDS.filter(v=>!v.placeholder&&inLang(v)&&v.category===cid&&v.ages.includes(a)&&allowed(v)).length;
const plannedIn=(a,cid)=>VIDS.filter(v=>v.placeholder&&inLang(v)&&v.category===cid&&v.ages.includes(a)&&allowed(v)).length;
const totalApproved=()=>VIDS.filter(v=>!v.placeholder).length;
const isFav=v=>favourites.includes(keyOf(v));

function setNav(){document.querySelectorAll('.bottomNav button').forEach(b=>
  b.setAttribute('aria-pressed',String(b.dataset.view===view)))}
function steps(n){const s=['1 اللغة','2 العمر','3 القسم','4 المشاهدة'];
  return `<div class="steps" aria-hidden="true">${s.map((x,i)=>`<span class="${i+1===n?'on':''}">${x}</span>`).join('')}</div>`}
function crumbs(){const p=['<button class="crumb" onclick="goHome()">🏠 اللغة</button>'];
  if(lang)p.push(`<button class="crumb" onclick="pickLang('${lang}')">${langOf(lang)?.emoji||''} ${esc(langOf(lang)?.native||lang)}</button>`);
  if(age)p.push(`<button class="crumb" onclick="cats()">${esc(ageOf(age)?.label||age)}</button>`);
  if(cat)p.push(`<span class="crumb on">${esc(catOf(cat)?.name||'')}</span>`);
  return `<nav class="crumbs" aria-label="مسار التنقل">${p.join('<span aria-hidden="true">‹</span>')}</nav>`}
function favBtn(v){return `<button class="fav ${isFav(v)?'on':''}" aria-pressed="${isFav(v)}"
  aria-label="${isFav(v)?'إزالة من المفضلة':'إضافة إلى المفضلة'}: ${esc(v.title)}"
  onclick="toggleFav('${esc(keyOf(v))}')">${isFav(v)?'❤️':'🤍'}</button>`}
function videoCard(v,i){const c=catOf(v.category);
  return `<article class="video"><div class="vhead"><h3>${esc(v.title)}</h3>${favBtn(v)}</div>
  ${v.placeholder
    ?`<div class="thumb soon-thumb" aria-hidden="true">${c?c.emoji:'🌙'}</div>
      <p class="soon">قريباً — بانتظار اعتماد القنوات من الأهل</p>`
    :`<button class="thumb" onclick="play(${i},'${esc(v.id)}')" aria-label="تشغيل ${esc(v.title)}">
      <img alt="" loading="lazy" src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg"><span class="play">▶</span></button>
      <p class="meta">${esc(v.channel||'')}</p>`}
  <p class="meta">${langOf(v.lang||'ar')?langOf(v.lang||'ar').emoji+' '+esc(langOf(v.lang||'ar').native)+' • ':''}${c?c.emoji+' '+esc(c.name):''}${v.minutes?' • حوالي '+v.minutes+' دقائق':''}${v.music?' • 🎵 فيه موسيقى':' • بدون موسيقى'}${v.candidate?' • ⏳ قناة مرشحة':''}
  • ${v.ages.map(a=>esc(ageOf(a)?.label||a)).join('، ')}</p>
  ${v.tags&&v.tags.length?`<p class="tags">${v.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</p>`:''}
  </article>`}
function recordHistory(v,played){const k=keyOf(v);
  history=[{key:k,title:v.title,category:v.category,at:Date.now(),played:!!played},
           ...history.filter(h=>h.key!==k)].slice(0,60);saveLists()}
window.toggleFav=k=>{favourites=favourites.includes(k)?favourites.filter(x=>x!==k):[k,...favourites];
  saveLists();render()};
window.goHome=()=>{view='home';lang=null;age=null;cat=null;sub=null;query='';render()};
window.pickLang=l=>{lang=l;cat=null;sub=null;query='';if(settings.exactYears!=null){age=bandFor(settings.exactYears);view='cats'}else{age=null;view='ages'}render()};
window.goFavourites=()=>{view='favourites';render()};
window.goHistory=()=>{view='history';render()};

function dailyPick(){const pool=VIDS.filter(v=>!v.placeholder&&allowed(v)&&inLang(v)&&(!age||v.ages.includes(age)));
  if(!pool.length)return null;
  const seed=[...todayKey()].reduce((s,ch)=>s+ch.charCodeAt(0),0);
  return pool[seed%pool.length]}


const bandFor=y=>y<=3?'1-3':y<=6?'4-6':'7-10';
const exactAgeLabel=()=>settings.exactYears==null?'':`${settings.exactYears} سنة${settings.exactMonths?` و${settings.exactMonths} شهور`:''}`;
const sessionFor=y=>y<=2?10:y<=3?15:y<=6?20:y<=8?30:40;
function ageForm(){return `<section class="panel ageExact"><h2>🎂 كم عمر طفلك بالظبط؟</h2>
<p class="note">اكتب العمر بالسنين والشهور، وبوبو يرشّح فيديوهات وألعاب مناسبة لعمره بالظبط. يتحفظ على الجهاز فقط.</p>
<div class="ageInputs"><label>السنين<input id="exactY" type="number" min="1" max="10" value="${settings.exactYears??''}" placeholder="مثال: 5"></label>
<label>الشهور<input id="exactM" type="number" min="0" max="11" value="${settings.exactMonths||0}"></label>
<button class="btn ageSave" onclick="saveExactAge()">✅ رشّح لي المناسب</button></div>
${settings.exactYears!=null?`<p class="note">عمر طفلك: <strong>${exactAgeLabel()}</strong> • فئة ${ageOf(bandFor(settings.exactYears))?.label} • جلسة مقترحة ${sessionFor(settings.exactYears)} دقيقة</p>`:''}</section>`}
window.saveExactAge=()=>{const y=+document.getElementById('exactY').value,m=+document.getElementById('exactM').value||0;
 if(!(y>=1&&y<=10)){alert('اكتب عمر من سنة إلى 10 سنوات');return}
 settings.exactYears=y;settings.exactMonths=Math.min(11,Math.max(0,m));age=bandFor(y);
 settings.minutes=sessionFor(y);save();if(lang){view='cats'}render()};
function recommended(l){const y=settings.exactYears;const band=y==null?age:bandFor(y);
 const pool=VIDS.filter(v=>!v.placeholder&&allowed(v)&&(v.lang||'ar')===(l||lang||'ar'));
 const scored=pool.map(v=>({v,score:(band&&v.ages.includes(band)?10:0)+(y!=null&&v.minutes&&v.minutes<=sessionFor(y)?3:0)+(v.category==='stories'?2:0)})).sort((a,b)=>b.score-a.score);
 const seen=new Set(),out=[];for(const x of scored){if(out.length>=6)break;if(seen.has(x.v.category)&&out.length<4)continue;seen.add(x.v.category);out.push(x.v)}return out}
window.openStories=l=>{lang=l||'ar';age=settings.exactYears!=null?bandFor(settings.exactYears):(age||'4-6');cat='stories';sub=null;view='list';render()};
window.goGames=()=>{view='games';render()};

function home(){const list=LANGS.filter(l=>settings.langs.includes(l.id));
  const pick=dailyPick();
  app.innerHTML=steps(1)+`<section class="hero"><h2>${settings.childAvatar} أهلاً${settings.childName?' يا '+esc(settings.childName):''} في منصة بوبو! 🌟</h2>
  <p>اختر لغتك أولاً — كل لغة لها قسمها المستقل. ${stars?`معك ${stars} ⭐`:''}</p></section>
  ${ageForm()}
  <section class="panel"><h2>🌙 قصص الأنبياء — موجودة هنا على طول</h2>
  <button class="resume" onclick="openStories('ar')">▶ افتح قصص الأنبياء بالعربي (${VIDS.filter(v=>!v.placeholder&&(v.lang||'ar')==='ar'&&v.category==='stories').length} فيديو)</button>
  <div class="grid">${VIDS.filter(v=>!v.placeholder&&(v.lang||'ar')==='ar'&&v.category==='stories'&&allowed(v)).slice(0,3).map((v,i)=>videoCard(v,i)).join('')}</div></section>
  ${settings.exactYears!=null?`<section class="panel"><h2>⭐ مرشّح لعمر ${exactAgeLabel()}</h2><div class="grid">${recommended('ar').map((v,i)=>videoCard(v,i)).join('')}</div></section>`:''}
  ${settings.gamesEnabled?`<section class="panel"><h2>🎮 ألعاب تنمية المهارات والذكاء</h2><p class="note">ذاكرة وحروف وأرقام وأشكال واستماع وأسئلة قصص وحفظ قرآن — بمستوى يناسب العمر.</p><button class="resume" onclick="goGames()">🎮 العب وتعلّم</button></section>`:''}
  <div class="grid langs">${list.map(l=>{const n=VIDS.filter(v=>inLang2(v,l.id)&&!v.placeholder).length;
    const p=VIDS.filter(v=>inLang2(v,l.id)&&v.placeholder).length;
    return `<button class="card ${l.cls}" onclick="pickLang('${l.id}')" aria-label="${esc(l.name)}">
    <span class="big">${l.emoji}</span>${esc(l.native)}<small>${esc(l.desc)}</small>
    <small>${n?n+' فيديو معتمد':p+' فيديو قيد الإعداد — قريباً'}</small></button>`}).join('')}</div>
  ${pick?`<section class="panel"><h2>🌞 اختيار اليوم</h2><div class="grid one">${videoCard(pick,0)}</div></section>`:''}
  <section class="panel"><h2>🧠 احفظ مع بوبو</h2>
    <p class="note">كرّر السورة أو الدعاء مع الأهل، واضغط الزر كل مرة، واجمع النجوم ⭐</p>
    <div class="collections">${(window.BOBO_MEMORIZE||[]).map(m=>{const c=memCount(m.id);
      return `<div class="collection"><span class="big">${m.emoji}</span><strong>${esc(m.title)}</strong>
      <small>${c} من ${m.target} مرات ${c>=m.target?'🏆 أحسنت!':''}</small>
      <button class="chip" onclick="memRepeat('${m.id}')">🔁 كرّرتها مرة</button></div>`}).join('')}</div></section>
  <p class="note">🛡️ كل فيديو يُراجع كاملاً ويُعتمد من الأهل قبل ظهوره. لا بحث حر على يوتيوب، لا تعليقات،
  لا روابط خارجية، لا إعلانات من عندنا، ولا تشغيل تلقائي لفيديو آخر. تقدر تقفل الفيديوهات اللي فيها موسيقى من إعدادات الأهل.</p>`}
const inLang2=(v,l)=>(v.lang||'ar')===l;
let memorize=store('bobo-memorize',{});
const memCount=id=>memorize[id]||0;
window.memRepeat=id=>{memorize[id]=memCount(id)+1;
  const m=(window.BOBO_MEMORIZE||[]).find(x=>x.id===id);
  if(m&&memorize[id]===m.target)stars++;
  localStorage.setItem('bobo-memorize',JSON.stringify(memorize));saveLists();render()};
function agesView(){const list=AGES.filter(a=>settings.ages.includes(a.id)&&VIDS.some(v=>inLang(v)&&v.ages.includes(a.id)&&allowed(v)));
  const l=langOf(lang);const last=settings.rememberAge&&localStorage.getItem('bobo-age');
  app.innerHTML=crumbs()+steps(2)+ageForm()+`<section class="hero"><h2>${l?l.emoji:''} ${esc(l?.hello||'')} كم عمرك؟</h2>
  <p>اختر عمرك، وبعدها اختر ماذا تريد أن تشاهد بلغة ${esc(l?.name||'')}.</p></section>
  ${last&&settings.ages.includes(last)?`<button class="resume" onclick="pickAge('${last}')">▶ أكمل من آخر عمر اخترته (${esc(ageOf(last)?.label||last)})</button>`:''}
  <div class="grid ages">${list.map(a=>`<button class="card ${a.cls}" onclick="pickAge('${a.id}')" aria-label="العمر ${a.label}">
    <span class="big">${a.emoji}</span>${a.label}<small>${a.desc}</small>
    <small class="goals">${a.goals.join(' • ')}</small><small>${a.session}</small><small>${VIDS.filter(v=>inLang(v)&&v.ages.includes(a.id)&&allowed(v)).length} فيديو</small></button>`).join('')}</div>
  <section class="panel"><h2>🎁 مجموعات بوبو</h2><div class="collections">
    ${window.BOBO_COLLECTIONS.filter(col=>VIDS.some(v=>inLang(v)&&col.categories.includes(v.category)&&allowed(v))).map(col=>`<button class="collection" onclick="openCollection('${col.id}')">
      <span class="big">${col.emoji}</span><strong>${esc(col.name)}</strong><small>${esc(col.desc)}</small>
      <small>${col.ages.map(a=>esc(ageOf(a)?.label||a)).join('، ')}</small></button>`).join('')}
  </div></section>`}
window.pickAge=a=>{age=a;cat=null;sub=null;query='';view='cats';
  if(settings.rememberAge)localStorage.setItem('bobo-age',a);render()};
window.openCollection=id=>{const col=window.BOBO_COLLECTIONS.find(c=>c.id===id);if(!col)return;
  age=col.ages.find(a=>settings.ages.includes(a))||col.ages[0];
  view='collection';cat=null;sub=null;query='';window._collection=col;render()};

function cats(){const a=ageOf(age);
  app.innerHTML=crumbs()+steps(3)+`<section class="hero"><h2>${a?a.emoji:''} ماذا تريد أن تشاهد؟</h2>
  <p>عمرك: ${esc(a?.label||age)} — ${esc(a?.session||'')}</p></section>
  ${settings.allowSearch?`<label class="search">🔍 ابحث داخل مكتبة بوبو فقط
    <input id="q" type="search" value="${esc(query)}" placeholder="مثال: سورة، صلاة، أذكار…" autocomplete="off"></label>
    <div id="searchResults"></div>`:''}
  <div class="grid">${visibleCats().map(c=>{const n=approvedIn(age,c.id);
    const total=VIDS.filter(v=>!v.placeholder&&inLang(v)&&v.category===c.id).length;
    return `<button class="card cat" style="background:${c.color}" onclick="pickCat('${c.id}')">
    <span class="big">${c.emoji}</span>${c.name}<small>${esc(c.desc)}</small>
    <small>${total?total+' فيديو'+(n&&n!==total?' • '+n+' لعمرك':''):'قريباً'}</small></button>`}).join('')}</div>`;
  app.innerHTML+=`${settings.exactYears!=null?`<section class="panel"><h2>⭐ مرشّح لعمر ${exactAgeLabel()} بلغتك</h2><div class="grid">${recommended(lang).map((v,i)=>videoCard(v,i)).join('')}</div></section>`:''}
  ${settings.gamesEnabled?`<button class="resume" onclick="goGames()">🎮 ألعاب مهارات لعمرك</button>`:''}`;
  const q=document.getElementById('q');
  if(q){q.addEventListener('input',()=>{query=q.value.trim();renderSearch()});if(query)renderSearch()}}
function renderSearch(){const box=document.getElementById('searchResults');if(!box)return;
  if(!query){box.innerHTML='';return}
  const q=query.toLowerCase();
  const hits=VIDS.filter(v=>inLang(v)&&v.ages.includes(age)&&allowed(v)&&
    (v.title.toLowerCase().includes(q)||(v.channel||'').toLowerCase().includes(q)||(catOf(v.category)?.name||'').includes(query)||(v.tags||[]).some(t=>t.toLowerCase().includes(q))));
  box.innerHTML=`<section class="panel"><h2>نتائج البحث في مكتبة بوبو (${hits.length})</h2>
    ${hits.length?`<div class="grid">${hits.map((v,i)=>videoCard(v,i)).join('')}</div>`
      :'<p class="note">لا نتائج هنا. جرّب كلمة أخرى، أو اختر قسماً من تحت.</p>'}</section>`}
window.pickCat=c=>{cat=c;sub=null;view='list';render()};
window.pickSub=s=>{sub=sub===s?null:s;render()};

function list(){const c=catOf(cat);
  let vids=VIDS.filter(v=>inLang(v)&&v.category===cat&&v.ages.includes(age)&&allowed(v));
  let fallback=false;
  if(!vids.length){vids=VIDS.filter(v=>inLang(v)&&v.category===cat&&allowed(v));fallback=vids.length>0}
  if(!vids.length){vids=VIDS.filter(v=>inLang(v)&&v.category===cat);fallback=vids.length>0}
  if(sub)vids=vids.filter(v=>(v.tags||[]).includes(sub));
  const real=vids.filter(v=>!v.placeholder).length;
  app.innerHTML=crumbs()+steps(4)+`<section class="hero"><h2>${c?c.emoji+' '+esc(c.name):''}</h2>
  <p>${esc(c?.desc||'')} — ${real?real+' فيديو'+(fallback?' — كل فيديوهات القسم بلغتك':' لعمرك'):'لسه بنجهّز فيديوهات معتمدة للقسم ده.'}</p></section>
  ${c&&c.subtopics?`<div class="chips" role="group" aria-label="موضوعات القسم">
    ${c.subtopics.filter(st=>VIDS.some(v=>inLang(v)&&v.category===cat&&v.ages.includes(age)&&allowed(v)&&(v.tags||[]).includes(st)))
      .map(s=>`<button class="chip ${sub===s?'on':''}" aria-pressed="${sub===s}" onclick="pickSub('${esc(s)}')">${esc(s)}</button>`).join('')}</div>`:''}
  <div class="grid">${vids.length?vids.map((v,i)=>videoCard(v,i)).join('')
    :'<p class="note">لا توجد فيديوهات هنا بعد. ارجع واختر قسماً آخر.</p>'}</div>`}

function collection(){const col=window._collection;if(!col)return goHome();
  const vids=VIDS.filter(v=>inLang(v)&&col.categories.includes(v.category)&&v.ages.includes(age)&&allowed(v));
  app.innerHTML=crumbs()+steps(4)+`<section class="hero"><h2>${col.emoji} ${esc(col.name)}</h2>
  <p>${esc(col.desc)} — لعمر ${esc(ageOf(age)?.label||age)}</p></section>
  <div class="grid">${vids.length?vids.map((v,i)=>videoCard(v,i)).join('')
    :'<p class="note">المجموعة دي لسه بتتجهز.</p>'}</div>`}

function favouritesView(){const vids=VIDS.filter(v=>isFav(v)&&allowed(v));
  app.innerHTML=`<section class="hero"><h2>❤️ مفضلتي</h2>
  <p>${vids.length?vids.length+' فيديو تحبه':'اضغط القلب 🤍 على أي فيديو عشان يظهر هنا.'}</p></section>
  <div class="grid">${vids.map((v,i)=>videoCard(v,i)).join('')}</div>`}
function historyView(){app.innerHTML=`<section class="hero"><h2>🕘 شاهدت مؤخراً</h2>
  <p>${history.length?'آخر ما فتحته في منصة بوبو':'لسه ما شاهدتش حاجة. اختر عمرك وابدأ!'}</p></section>
  ${history.length?`<ul class="recent big-list">${history.map(h=>`<li>${catOf(h.category)?.emoji||'🌙'}
    <span>${esc(h.title)}<small>${new Date(h.at).toLocaleDateString('ar-EG')} ${h.played?'• تم التشغيل':''}</small></span></li>`).join('')}</ul>
    <p class="note">مسح السجل من إعدادات الأهل 🔒.</p>`:''}`}

window.play=(i,id)=>{const v=VIDS.find(x=>x.id===id);if(!v)return;
  if(todayWatch.seconds>=settings.dailyMinutes*60){showTimesUp('وصلت لحد المشاهدة اليومي');return}
  startTimer();recordHistory(v,true);stars++;saveLists();
  const el=document.querySelectorAll('.video')[i];if(!el)return;
  const thumb=el.querySelector('.thumb');if(!thumb)return;
  thumb.outerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0&playsinline=1&autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="فيديو معتمد: ${esc(v.title)}"></iframe>`};

function showTimesUp(msg){clearInterval(timer);timer=null;paused=false;
  document.getElementById('timerBar').hidden=true;view='home';
  app.innerHTML=`<section class="hero center"><h2>🌙 ${esc(msg)}، أحسنت!</h2>
  <p>وقت الراحة واللعب بعيداً عن الشاشة. معك ${stars} ⭐</p>
  <button class="resume" onclick="goHome()">🏠 رجوع للرئيسية</button></section>`;setNav()}
function timerLabel(){const bar=document.getElementById('timerBar');
  bar.innerHTML=`<span>⏰ باقي ${Math.floor(remain/60)}:${String(remain%60).padStart(2,'0')} من وقت المشاهدة</span>
  <button onclick="togglePause()" aria-label="${paused?'استئناف المؤقّت':'إيقاف المؤقّت مؤقتاً'}">${paused?'▶ أكمل':'⏸ إيقاف مؤقت'}</button>`}
window.togglePause=()=>{paused=!paused;timerLabel()};
function startTimer(){if(timer)return;remain=settings.minutes*60;sessionWatched=0;paused=false;
  const bar=document.getElementById('timerBar');bar.hidden=false;timerLabel();
  timer=setInterval(()=>{if(paused)return;remain--;sessionWatched++;todayWatch.seconds++;saveLists();
    if(settings.breakMinutes&&sessionWatched>0&&sessionWatched%(settings.breakMinutes*60)===0&&remain>0){
      paused=true;timerLabel();alert('🌿 وقت فاصل صغير: قوم اتحرك واشرب ماء، وبعدين اضغط «أكمل».')}
    timerLabel();
    if(remain<=0||todayWatch.seconds>=settings.dailyMinutes*60)
      showTimesUp(remain<=0?'انتهى وقت المشاهدة':'وصلت لحد المشاهدة اليومي')},1000)}


/* ===== ألعاب المهارات v9 ===== */
let game=null,gState={};
const gLevel=()=>settings.gameLevel!=='auto'?settings.gameLevel:(settings.exactYears==null?'4-6':bandFor(settings.exactYears));
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
function award(n=1){stars+=n;saveLists()}
window.openGame=g=>{game=g;gState={};view='games';render()};
function gamesView(){if(!settings.gamesEnabled){app.innerHTML='<section class="hero"><h2>الألعاب مقفولة من الأهل 🔒</h2></section>';return}
 const lvl=gLevel();const list=[['memory','🧩','لعبة الذاكرة','طابق الصور المتشابهة'],['letters','🔤','الحروف والكلمات','تعرّف على الحرف والكلمة'],['count','🔢','العدّ والأرقام','عدّ واختر الرقم الصحيح'],['shapes','🎨','الأشكال والألوان','ميّز الشكل واللون'],['listen','👂','اسمع وافهم','استماع وفهم ولغة'],['story','🌙','أسئلة قصص الأنبياء','فهم واستيعاب القصة'],['quran','📖','احفظ مع بوبو','تكرار وحفظ قصار السور']];
 if(!game){app.innerHTML=`<section class="hero"><h2>🎮 ألعاب بوبو</h2><p>مستوى ${ageOf(lvl)?.label||lvl}${settings.exactYears!=null?' • عمر '+exactAgeLabel():''} • معك ${stars} ⭐</p></section>
 <div class="collections">${list.map(g=>`<button class="collection" onclick="openGame('${g[0]}')"><span class="big">${g[1]}</span><strong>${g[2]}</strong><small>${g[3]}</small></button>`).join('')}</div>`;return}
 const head=`<button class="back" onclick="openGame(null)">‹ كل الألعاب</button><section class="hero"><h2>${list.find(g=>g[0]===game)[1]} ${list.find(g=>g[0]===game)[2]}</h2><p>مستوى ${ageOf(lvl)?.label} • ${stars} ⭐</p></section>`;
 if(game==='memory')return memoryGame(head,lvl);
 if(game==='letters')return quizGame(head,'letters',lvl);
 if(game==='count')return countGame(head,lvl);
 if(game==='shapes')return quizGame(head,'shapes',lvl);
 if(game==='listen')return quizGame(head,'listen',lvl);
 if(game==='story')return quizGame(head,'story',lvl);
 if(game==='quran'){app.innerHTML=head+`<div class="collections">${(window.BOBO_MEMORIZE||[]).map(m=>{const c=memCount(m.id);return `<div class="collection"><span class="big">${m.emoji}</span><strong>${esc(m.title)}</strong><small>${c} من ${m.target} ${c>=m.target?'🏆':''}</small><button class="chip" onclick="memRepeat('${m.id}')">🔁 كرّرتها</button></div>`}).join('')}</div>`;return}}
function memoryGame(head,lvl){const icons=lvl==='1-3'?['🌙','⭐','🕌']:lvl==='4-6'?['🌙','⭐','🕌','📖','🕊️']:['🌙','⭐','🕌','📖','🕊️','🌴','💧','🍯'];
 if(!gState.cards){gState={cards:shuffle([...icons,...icons]),open:[],done:[],moves:0}}
 const st=gState;app.innerHTML=head+`<p class="note">طابق كل صورتين زي بعض. المحاولات: ${st.moves} ${st.done.length===icons.length?'🏆 أحسنت! كسبت نجمة':''}</p>
 <div class="memoryGrid">${st.cards.map((c,i)=>{const show=st.open.includes(i)||st.done.includes(c);return `<button class="memCard ${show?'on':''}" onclick="memPick(${i})" aria-label="بطاقة ذاكرة">${show?c:'🦉'}</button>`}).join('')}</div>
 <button class="resume" onclick="gState={};render()">🔁 لعبة جديدة</button>`}
window.memPick=i=>{const st=gState;if(st.open.includes(i)||st.done.includes(st.cards[i]))return;st.open.push(i);
 if(st.open.length===2){st.moves++;const[a,b]=st.open;if(st.cards[a]===st.cards[b]){st.done.push(st.cards[a]);st.open=[];if(st.done.length*2===st.cards.length)award(1)}else setTimeout(()=>{st.open=[];render()},800)}render()};
const QUIZ={
 letters:{'1-3':[['أي حرف يبدأ كلمة «أسد»؟ 🦁',['أ','ب','م'],'أ'],['أي حرف يبدأ كلمة «باب»؟ 🚪',['س','ب','ن'],'ب']],
 '4-6':[['كلمة «قمر» تبدأ بحرف؟ 🌙',['ق','ك','ف'],'ق'],['أي كلمة فيها حرف «س»؟',['شمس','قمر','باب'],'شمس'],['رتّب: م ـ س ـ ج ـ د',['مسجد','سدمج','جدمس'],'مسجد']],
 '7-10':[['جمع كلمة «كتاب»؟ 📖',['كتب','كتابات','كاتب'],'كتب'],['عكس كلمة «كبير»؟',['صغير','طويل','سريع'],'صغير'],['أي كلمة معناها مكان الصلاة؟',['مسجد','سوق','حديقة'],'مسجد']]},
 shapes:{'1-3':[['أين الدائرة؟ 🔴',['⚪ دائرة','⬛ مربع','🔺 مثلث'],'⚪ دائرة'],['أي لون هو الأخضر؟',['🟢','🔴','🔵'],'🟢']],
 '4-6':[['كم ضلع للمثلث؟ 🔺',['3','4','5'],'3'],['أي شكل له 4 أضلاع متساوية؟',['مربع','دائرة','مثلث'],'مربع']],
 '7-10':[['كم ضلع للسداسي؟',['6','5','8'],'6'],['زاوية قائمة قياسها؟',['90°','45°','180°'],'90°']]},
 listen:{'1-3':[['اسمع: «القطة تقول مياو» 🐱 مين قال مياو؟',['القطة','الكلب','العصفور'],'القطة']],
 '4-6':[['«ذهب أحمد إلى المسجد وصلى ثم عاد للبيت» أين ذهب أحمد أولاً؟',['المسجد','البيت','السوق'],'المسجد'],['«مع سارة 3 تفاحات أكلت واحدة» كم بقي؟',['2','3','1'],'2']],
 '7-10':[['«قرأ يوسف قصة عن الصبر، فتعلم أن ينتظر بهدوء» ما الدرس؟',['الصبر','السرعة','النوم'],'الصبر'],['English: The cat is under the table. Where is the cat?',['Under the table','On the table','In the bag'],'Under the table'],['Svenska: Boken ligger på bordet. Var ligger boken?',['På bordet','Under bordet','I väskan'],'På bordet']]},
 story:{'1-3':[['من بنى السفينة بأمر الله؟ 🚢',['نوح عليه السلام','يوسف عليه السلام','موسى عليه السلام'],'نوح عليه السلام']],
 '4-6':[['من ابتلعه الحوت؟ 🐋',['يونس عليه السلام','إبراهيم عليه السلام','آدم عليه السلام'],'يونس عليه السلام'],['من أول الأنبياء؟',['آدم عليه السلام','نوح عليه السلام','عيسى عليه السلام'],'آدم عليه السلام'],['من صبر على البلاء؟',['أيوب عليه السلام','يونس عليه السلام','هود عليه السلام'],'أيوب عليه السلام']],
 '7-10':[['من كلم الله تكليماً؟',['موسى عليه السلام','إسماعيل عليه السلام','زكريا عليه السلام'],'موسى عليه السلام'],['من رفع قواعد البيت مع إسماعيل؟',['إبراهيم عليه السلام','يعقوب عليه السلام','شعيب عليه السلام'],'إبراهيم عليه السلام'],['من فسّر رؤيا الملك في مصر؟',['يوسف عليه السلام','هارون عليه السلام','لوط عليه السلام'],'يوسف عليه السلام']]}};
function quizGame(head,kind,lvl){const qs=QUIZ[kind][lvl]||QUIZ[kind]['4-6'];
 if(gState.q==null){gState={q:0,score:0,msg:''}}
 if(gState.q>=qs.length){app.innerHTML=head+`<section class="hero center"><h2>🏆 خلصت اللعبة!</h2><p>نتيجتك ${gState.score} من ${qs.length}</p><button class="resume" onclick="gState={};render()">🔁 العب تاني</button></section>`;return}
 const[q,opts]=qs[gState.q];app.innerHTML=head+`<p class="note">سؤال ${gState.q+1} من ${qs.length} • نتيجتك ${gState.score}</p>
 <section class="panel"><h2>${esc(q)}</h2>${kind==='listen'?`<button class="chip" onclick="speakQ('${esc(q)}')">🔊 اسمع السؤال</button>`:''}
 <div class="collections">${shuffle([...opts]).map(o=>`<button class="collection" onclick="answerQ('${kind}','${esc(o)}')"><strong>${esc(o)}</strong></button>`).join('')}</div>
 ${gState.msg?`<p class="note">${esc(gState.msg)}</p>`:''}</section>`}
window.speakQ=t=>{try{const u=new SpeechSynthesisUtterance(t);u.lang=/[A-Za-z]/.test(t)&&!/[\u0600-\u06FF]/.test(t)?'en':'ar';speechSynthesis.speak(u)}catch(e){}};
window.answerQ=(kind,o)=>{const qs=QUIZ[kind][gLevel()];const right=qs[gState.q][2];
 if(o===right){gState.score++;award(1);gState.msg='✅ صح! كسبت نجمة ⭐'}else gState.msg='❌ الصح: '+right;
 gState.q++;setTimeout(render,900);render()};
function countGame(head,lvl){const max=lvl==='1-3'?5:lvl==='4-6'?10:20;
 if(gState.n==null)gState={n:1+Math.floor(Math.random()*max),score:0,round:0};
 const n=gState.n,opts=shuffle([n,n+1,Math.max(1,n-1)]);const icons=['⭐','🌙','🍎','🕊️'];
 app.innerHTML=head+`<p class="note">عدّ الصور واختر الرقم الصحيح • نتيجتك ${gState.score}</p>
 <div class="countBox">${icons[gState.round%4].repeat(n)}</div>
 <div class="collections">${opts.map(o=>`<button class="collection" onclick="answerCount(${o})"><strong>${o}</strong></button>`).join('')}</div>`}
window.answerCount=o=>{if(o===gState.n){gState.score++;award(1)}gState.round++;gState.n=null;render()};

function render(){setNav();
  if(view==='home')home();else if(view==='ages')agesView();else if(view==='cats')cats();else if(view==='list')list();
  else if(view==='collection')collection();else if(view==='favourites')favouritesView();
  else if(view==='history')historyView();else if(view==='games')gamesView();else home();
  window.scrollTo({top:0})}

/* ---------- بوابة وإعدادات الأهل ---------- */
document.getElementById('parentBtn').onclick=openGate;
document.querySelector('.bottomNav [data-view="parents"]').onclick=openGate;
function openGate(){const a=3+Math.floor(Math.random()*7),b=2+Math.floor(Math.random()*8);
  const m=document.getElementById('modal');m.hidden=false;
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-label="بوابة الأهل"><h2>🔒 للأهل فقط</h2>
  <p>كم ${a} + ${b} ؟</p><input id="ans" inputmode="numeric" autocomplete="off" aria-label="الإجابة">
  <button class="btn" id="ok">دخول</button>
  <button class="back wide" onclick="document.getElementById('modal').hidden=true">إلغاء</button></div>`;
  document.getElementById('ans').focus();
  document.getElementById('ok').onclick=()=>{if(+document.getElementById('ans').value===a+b)parentPanel();
    else alert('إجابة غير صحيحة')}}
function dashboard(){return `<p class="note">القنوات المعتمدة: ${(window.BOBO_CHANNELS||[]).filter(c=>c.approved).length} • مرشحات سويدية/بوسنية للمراجعة: ${(window.BOBO_CHANNELS||[]).filter(c=>!c.approved).length}</p><table class="dash"><thead><tr><th>القسم</th><th>معتمد</th><th>قيد الإعداد</th></tr></thead>
  <tbody>${CATS.map(c=>`<tr><td>${c.emoji} ${esc(c.name)}</td>
  <td>${VIDS.filter(v=>!v.placeholder&&v.category===c.id).length}</td>
  <td>${VIDS.filter(v=>v.placeholder&&v.category===c.id).length}</td></tr>`).join('')}</tbody></table>
  <p class="note">إجمالي المعتمد: ${totalApproved()} • خانات مخططة: ${VIDS.filter(v=>v.placeholder).length}
  • نجوم الطفل: ${stars} ⭐ • مشاهدة اليوم: ${Math.floor(todayWatch.seconds/60)} من ${settings.dailyMinutes} دقيقة.
  الفيديوهات المعروضة من القنوات المعتمدة، وتقدر تخفي أي قناة أو فيديو من فوق.</p>`}
function parentPanel(){const m=document.getElementById('modal');
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-label="إعدادات الأهل"><h2>إعدادات الأهل</h2>
  <p class="note">✅ أنت الآن في منطقة الأهل. من هنا تعتمد وتدير المحتوى: القنوات المعتمدة،
  إظهار/إخفاء كل فيديو، والأقسام واللغات الظاهرة للطفل. اضغط «حفظ» تحت لتطبيق تغييراتك.</p>
  ${dashboard()}
  <fieldset><legend>القنوات المعتمدة وإدارتها</legend>
  ${(window.BOBO_CHANNELS||[]).map(c=>{const n=VIDS.filter(v=>!v.placeholder&&v.channel===c.name).length;
    return `<label class="check"><input type="checkbox" class="chanChk" value="${esc(c.name)}" ${settings.blockedChannels.includes(c.name)?'':'checked'}>
    ${c.approved?'✅ معتمدة':'⏳ مرشحة'}: ${esc(c.name)} <small>(${esc(langOf(c.lang)?.native||c.lang)} • ${n} فيديو في المنصة${settings.blockedChannels.includes(c.name)?' • مخفية الآن':''})</small></label>`}).join('')}
  <p class="note">إلغاء علامة أي قناة يخفي كل فيديوهاتها عن الطفل فوراً بعد الحفظ.</p></fieldset>
  <fieldset><legend>الفيديوهات في المنصة (${totalApproved()}) — إظهار/إخفاء</legend>
  <div class="parentVideos">${VIDS.filter(v=>!v.placeholder).map(v=>
    `<label class="check"><input type="checkbox" class="vidChk" value="${esc(v.id)}" ${settings.disabledVideos.includes(v.id)?'':'checked'}>
    <span>${esc(v.title)}<small>${esc(v.channel||'')} • ${esc(langOf(v.lang||'ar')?.native||'')} • ${esc(catOf(v.category)?.name||'')} • ${v.ages.join('، ')}${v.music?' • فيه موسيقى':''}</small></span></label>`).join('')||'<p class="note">لا فيديوهات بعد.</p>'}</div></fieldset>
  <fieldset><legend>ملف الطفل (على الجهاز فقط)</legend>
    <label>اسم الطفل (اختياري)<input id="childName" maxlength="24" value="${esc(settings.childName)}" autocomplete="off"></label>
    <div class="presets" role="group" aria-label="صورة الطفل">${['🦉','🌙','⭐','🕊️','🐣','🦁'].map(e=>
      `<button type="button" class="chip avatar ${settings.childAvatar===e?'on':''}" data-avatar="${e}" aria-pressed="${settings.childAvatar===e}">${e}</button>`).join('')}</div>
  </fieldset>
  <fieldset><legend>وقت المشاهدة</legend>
    <label>الجلسة الواحدة (دقيقة)<input id="mins" type="number" min="5" max="180" step="5" value="${settings.minutes}"></label>
    <div class="presets">${[10,15,30,45,60].map(n=>`<button type="button" class="chip" onclick="document.getElementById('mins').value=${n}">${n} د</button>`).join('')}</div>
    <label>الحد اليومي (دقيقة)<input id="daily" type="number" min="5" max="300" step="5" value="${settings.dailyMinutes}"></label>
    <label>فاصل حركة كل (دقيقة، 0 = بدون)<input id="brk" type="number" min="0" max="60" step="5" value="${settings.breakMinutes}"></label>
    <button type="button" class="back wide" id="extendBtn">تمديد الجلسة الحالية 10 دقائق</button>
  </fieldset>
  <fieldset><legend>الأعمار المسموحة</legend>${AGES.map(a=>`<label class="check"><input type="checkbox" class="ageChk" value="${a.id}" ${settings.ages.includes(a.id)?'checked':''}> ${a.label}</label>`).join('')}</fieldset>
  <fieldset><legend>الأقسام الظاهرة</legend>${CATS.map(c=>`<label class="check"><input type="checkbox" class="catChk" value="${c.id}" ${!settings.cats||settings.cats.includes(c.id)?'checked':''}> ${c.emoji} ${c.name}</label>`).join('')}</fieldset>
  <fieldset><legend>اللغات الظاهرة</legend>${LANGS.map(l=>`<label class="check"><input type="checkbox" class="langChk" value="${l.id}" ${settings.langs.includes(l.id)?'checked':''}> ${l.emoji} ${esc(l.native)} (${esc(l.name)})</label>`).join('')}</fieldset>
  <fieldset><legend>خيارات</legend>
    <label class="check"><input id="calmOnly" type="checkbox" ${settings.calmOnly?'checked':''}> محتوى هادئ فقط (إخفاء الفيديوهات سريعة الإيقاع)</label>
    <label class="check"><input id="music" type="checkbox" ${settings.nasheedMusic?'checked':''}> السماح بفيديوهات فيها موسيقى (اقفلها لو عايز بدون موسيقى بس)</label>
    <label class="check"><input id="allowSearch" type="checkbox" ${settings.allowSearch?'checked':''}> السماح بالبحث داخل مكتبة بوبو فقط</label>
    <label class="check"><input id="showFav" type="checkbox" ${settings.showFavourites?'checked':''}> إظهار المفضلة</label>
    <label class="check"><input id="showHist" type="checkbox" ${settings.showHistory?'checked':''}> إظهار «شاهدت مؤخراً»</label>
    <label class="check"><input id="calm" type="checkbox" ${settings.calm?'checked':''}> الوضع الهادئ (إيقاف الحركات)</label>
    <label class="check"><input id="gamesEnabled" type="checkbox" ${settings.gamesEnabled?"checked":""}> إظهار ألعاب المهارات والذكاء</label>
    <label class="check"><input id="remember" type="checkbox" ${settings.rememberAge?'checked':''}> تذكّر آخر عمر اختاره الطفل</label>
  </fieldset>
  <fieldset><legend>البيانات على الجهاز</legend>
    <button type="button" class="back wide" id="exportBtn">تصدير الإعدادات والمفضلة والسجل (JSON)</button>
    <label>استيراد ملف إعدادات<input id="importFile" type="file" accept="application/json"></label>
    <button type="button" class="back wide" id="clearHistBtn">مسح سجل المشاهدة والنجوم</button>
    <button type="button" class="back wide" id="clearFavBtn">مسح المفضلة</button>
  </fieldset>
  <p class="note">الفيديوهات بتضمين رسمي من يوتيوب بلا تحميل ولا إعادة رفع.
  قد تظهر إعلانات داخل مشغّل يوتيوب حسب القناة — راجعوا ذلك عند الاعتماد.</p>
  <p class="note"><a href="privacy.html">سياسة الخصوصية</a> — لا حسابات ولا تتبع ولا إعلانات من عندنا.</p>
  <button class="btn" id="saveBtn">حفظ</button>
  <button class="back wide" onclick="document.getElementById('modal').hidden=true">إغلاق بدون حفظ</button>
  <button class="back wide" id="resetBtn">إعادة الإعدادات الافتراضية</button></div>`;
  let avatar=settings.childAvatar;
  m.querySelectorAll('[data-avatar]').forEach(b=>b.onclick=()=>{avatar=b.dataset.avatar;
    m.querySelectorAll('[data-avatar]').forEach(x=>{x.classList.toggle('on',x===b);
      x.setAttribute('aria-pressed',String(x===b))})});
  document.getElementById('extendBtn').onclick=()=>{if(timer){remain+=600;timerLabel();
    alert('تم تمديد الجلسة 10 دقائق')}else alert('لا توجد جلسة مشاهدة شغالة الآن')};
  document.getElementById('exportBtn').onclick=()=>{
    const blob=new Blob([JSON.stringify({settings,favourites,history,stars},null,2)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);
    a.download='bobo-settings.json';a.click();URL.revokeObjectURL(a.href)};
  document.getElementById('importFile').onchange=e=>{const f=e.target.files[0];if(!f)return;
    f.text().then(t=>{try{const d=JSON.parse(t);
      if(d.settings)settings={...DEFAULTS,...d.settings};
      if(Array.isArray(d.favourites))favourites=d.favourites;
      if(Array.isArray(d.history))history=d.history.slice(0,60);
      if(typeof d.stars==='number')stars=d.stars;
      save();saveLists();applyCalm();m.hidden=true;goHome();alert('تم الاستيراد بنجاح');
    }catch(err){alert('ملف غير صالح')}})};
  document.getElementById('clearHistBtn').onclick=()=>{history=[];stars=0;saveLists();parentPanel()};
  document.getElementById('clearFavBtn').onclick=()=>{favourites=[];saveLists();parentPanel()};
  document.getElementById('saveBtn').onclick=()=>{
    settings.minutes=Math.min(180,Math.max(5,+document.getElementById('mins').value||30));
    settings.dailyMinutes=Math.min(300,Math.max(5,+document.getElementById('daily').value||60));
    settings.breakMinutes=Math.min(60,Math.max(0,+document.getElementById('brk').value||0));
    settings.childName=document.getElementById('childName').value.trim().slice(0,24);
    settings.childAvatar=avatar;
    settings.nasheedMusic=document.getElementById('music').checked;
    settings.calmOnly=document.getElementById('calmOnly').checked;
    const lg=[...document.querySelectorAll('.langChk:checked')].map(x=>x.value);
    if(lg.length)settings.langs=lg;
    settings.blockedChannels=[...document.querySelectorAll('.chanChk:not(:checked)')].map(x=>x.value);
    settings.disabledVideos=[...document.querySelectorAll('.vidChk:not(:checked)')].map(x=>x.value);
    settings.allowSearch=document.getElementById('allowSearch').checked;
    settings.showFavourites=document.getElementById('showFav').checked;
    settings.showHistory=document.getElementById('showHist').checked;
    settings.rememberAge=document.getElementById('remember').checked;settings.gamesEnabled=document.getElementById('gamesEnabled').checked;
    settings.calm=document.getElementById('calm').checked;applyCalm();
    const ages=[...document.querySelectorAll('.ageChk:checked')].map(x=>x.value);
    if(ages.length)settings.ages=ages;
    const sel=[...document.querySelectorAll('.catChk:checked')].map(x=>x.value);
    settings.cats=!sel.length||sel.length===CATS.length?null:sel;
    save();m.hidden=true;goHome()};
  document.getElementById('resetBtn').onclick=()=>{settings={...DEFAULTS};
    localStorage.removeItem('bobo-age');save();applyCalm();m.hidden=true;goHome()}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.getElementById('modal').hidden=true});
document.getElementById('modal').addEventListener('click',e=>{if(e.target.id==='modal')e.target.hidden=true});
applyCalm();render();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
