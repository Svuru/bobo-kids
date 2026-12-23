const app=document.getElementById('app');
let lang=null,age=null,cat=null,sub=null,query='',view='home',timer=null,remain=0,paused=false,sessionWatched=0;
const DEFAULTS={minutes:30,dailyMinutes:60,breakMinutes:15,nasheedMusic:true,
  ages:['1-3','4-6','7-10'],cats:null,rememberAge:true,calm:false,
  childName:'',childAvatar:'🦉',allowSearch:true,showFavourites:true,showHistory:true,
  langs:['ar','sv','en','bs'],calmOnly:false,blockedChannels:[],disabledVideos:[],exactYears:null,exactMonths:0,gamesEnabled:true,gameLevel:'auto',uiLang:'ar',pinHash:'',reviewOverrides:{},channelOverrides:{},profiles:[],activeProfile:'default',motion:true,sound:true,scheduleStart:'',scheduleEnd:''};
let settings={...DEFAULTS};
try{settings={...DEFAULTS,...JSON.parse(localStorage.getItem('bobo-settings')||'{}')}}catch(e){}
if(!localStorage.getItem('bobo-v6')){settings.nasheedMusic=true;localStorage.setItem('bobo-v6','1');save()}
if(!Array.isArray(settings.ages)||!settings.ages.length)settings.ages=[...DEFAULTS.ages];
const store=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||JSON.stringify(d))}catch(e){return d}};
let favourites=store('bobo-favourites',[]);           // slotIds / video ids
let history=store('bobo-history',[]);                 // {key,title,category,at,played}
let stars=store('bobo-stars',0);
let todayWatch=store('bobo-today',{date:'',seconds:0});
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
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
const channelOf=v=>(window.BOBO_CHANNELS||[]).find(c=>c.name===v.channel);
const reviewStatus=v=>settings.reviewOverrides[v.id]||(v.candidate?'pending':'approved');
const channelStatus=v=>settings.channelOverrides[v.channel]||((channelOf(v)&&channelOf(v).approved&&!v.candidate)?'approved':'pending');
function canPlay(v,o={}){if(!v||v.placeholder)return false;
 if(reviewStatus(v)!=='approved'||channelStatus(v)!=='approved')return false;
 const a=o.age!==undefined?o.age:age; if(a&&!v.ages.includes(a))return false;
 if(a&&!settings.ages.includes(a))return false;
 const l=o.lang!==undefined?o.lang:lang; if(l&&(v.lang||'ar')!==l)return false;
 if(!settings.langs.includes(v.lang||'ar'))return false;
 if(settings.cats&&!settings.cats.includes(v.category))return false;
 if(!settings.nasheedMusic&&v.music)return false;
 if(settings.calmOnly&&v.pace==='fast')return false;
 if(settings.blockedChannels.includes(v.channel)||settings.disabledVideos.includes(v.id))return false;
 if(todayWatch.seconds>=settings.dailyMinutes*60)return false;
 if(settings.scheduleStart&&settings.scheduleEnd){const now=new Date(),hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
  if(hm<settings.scheduleStart||hm>settings.scheduleEnd)return false}
 return true}
const allowed=v=>canPlay(v,{age:null,lang:null});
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
    :`<button class="thumb" onclick="play(this,'${esc(v.id)}')" aria-label="تشغيل ${esc(v.title)}">
      <img alt="" loading="lazy" src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg"><span class="play">▶</span></button>
      <p class="meta">${esc(v.channel||'')}</p>`}
  <p class="meta">${langOf(v.lang||'ar')?langOf(v.lang||'ar').emoji+' '+esc(langOf(v.lang||'ar').native)+' • ':''}${c?c.emoji+' '+esc(c.name):''}${v.minutes?' • حوالي '+v.minutes+' دقائق':' • المدة غير مسجلة'}${v.pace?' • إيقاع '+esc(v.pace):' • الإيقاع غير مصنف'}${v.music?' • 🎵 فيه موسيقى':' • بدون موسيقى'}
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
 save(); /* العمر لا يغيّر مدة الأهل */if(lang){view='cats'}render()};
function recommended(l){const y=settings.exactYears;const band=y==null?age:bandFor(y);
 const pool=VIDS.filter(v=>canPlay(v,{age:band,lang:l||lang||'ar'}));
 const scored=pool.map(v=>({v,score:10+(y!=null&&v.minutes&&v.minutes<=sessionFor(y)+(settings.exactMonths>=6?2:0)?3:0)+(v.category==='stories'?2:0)})).sort((a,b)=>b.score-a.score);
 const seen=new Set(),out=[];for(const x of scored){if(out.length>=6)break;if(seen.has(x.v.category)&&out.length<4)continue;seen.add(x.v.category);out.push(x.v)}return out}
window.openStories=l=>{lang=l||'ar';age=settings.exactYears!=null?bandFor(settings.exactYears):(age||'4-6');cat='stories';sub=null;view='list';render()};
window.goGames=()=>{view='games';render()};
window.openWorld=w=>{if(w==='games')return goGames();lang=lang||'ar';
 age=settings.exactYears!=null?bandFor(settings.exactYears):(age||'4-6');
 cat=w==='manners'?'akhlaq':w;if(!catOf(cat))cat='quran';sub=null;view='list';render()};

function home(){const list=LANGS.filter(l=>settings.langs.includes(l.id));
  const pick=dailyPick();
  app.innerHTML=steps(1)+`<section class="hero"><h2>${settings.childAvatar} أهلاً${settings.childName?' يا '+esc(settings.childName):''} في منصة بوبو! 🌟</h2>
  <p>اختر لغتك أولاً — كل لغة لها قسمها المستقل. ${stars?`معك ${stars} ⭐`:''}</p></section>
  ${ageForm()}
  <section class="panel"><h2>🌙 قصص الأنبياء — موجودة هنا على طول</h2>
  <button class="resume" onclick="openStories('ar')">▶ افتح قصص الأنبياء بالعربي (${VIDS.filter(v=>canPlay(v,{age:null,lang:'ar'})&&v.category==='stories').length} فيديو)</button>
  <div class="grid">${VIDS.filter(v=>!v.placeholder&&(v.lang||'ar')==='ar'&&v.category==='stories'&&allowed(v)).slice(0,3).map((v,i)=>videoCard(v,i)).join('')}</div></section>
  ${settings.exactYears!=null?`<section class="panel"><h2>⭐ مرشّح لعمر ${exactAgeLabel()}</h2><div class="grid">${recommended('ar').map((v,i)=>videoCard(v,i)).join('')}</div></section>`:''}
  ${settings.gamesEnabled?`<section class="panel"><h2>🎮 ألعاب تنمية المهارات والذكاء</h2><p class="note">ذاكرة وحروف وأرقام وأشكال واستماع وأسئلة قصص وحفظ قرآن — بمستوى يناسب العمر.</p><button class="resume" onclick="goGames()">🎮 العب وتعلّم</button></section>`:''}
  <section class="panel worlds"><h2>🦉 عوالم بوبو</h2><div class="collections">
  ${[['quran','📖','عالم القرآن'],['stories','🌙','عالم قصص الأنبياء'],['learn','🔤','عالم الحروف والكلمات'],['games','🧠','عالم الذكاء والألعاب'],['manners','💚','عالم الأخلاق'],['adhkar','🤲','عالم الاسترخاء وقبل النوم']].map(w=>`<button class="collection" onclick="openWorld('${w[0]}')"><span class="big">${w[1]}</span><strong>${w[2]}</strong></button>`).join('')}
  </div><p class="note">🤲 أذكار موثقة قصيرة: «سبحان الله وبحمده» • «الحمد لله» • «الله أكبر» • قبل الأكل: «بسم الله» — كرّروها مع الأهل.</p></section>
  <div class="grid langs">${list.map(l=>{const n=VIDS.filter(v=>canPlay(v,{age:null,lang:l.id})).length;
    const p=VIDS.filter(v=>inLang2(v,l.id)&&v.placeholder).length;
    return `<button class="card ${l.cls}" onclick="pickLang('${l.id}')" aria-label="${esc(l.name)}">
    <span class="big">${l.emoji}</span>${esc(l.native)}<small>${esc(l.desc)}</small>
    <small>${n?n+' فيديو معتمد':'لا محتوى معتمد بعد — بانتظار مراجعة الأهل'}</small></button>`}).join('')}</div>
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
  let fallback=false; /* لا تجاوز للعمر أو الاعتماد */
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

/* ===== مشغل V10: YouTube IFrame API، فيديو واحد، وقت حقيقي ===== */
let ytPlayer=null,ytReady=false,playingId=null,playedSeconds=0,starAwarded=false;
(function loadYT(){const t=document.createElement('script');t.src='https://www.youtube.com/iframe_api';document.head.appendChild(t)})();
window.onYouTubeIframeAPIReady=()=>{ytReady=true};
function stopPlayer(){if(ytPlayer){try{ytPlayer.stopVideo()}catch(e){} try{ytPlayer.destroy()}catch(e){} ytPlayer=null}
 playingId=null;clearInterval(timer);timer=null;paused=false;const b=document.getElementById('timerBar');if(b)b.hidden=true}
window.play=(btn,id)=>{const v=VIDS.find(x=>x.id===id);if(!v||!canPlay(v)) {alert('هذا الفيديو غير متاح للطفل الآن (اعتماد/عمر/وقت).');return}
 const card=btn.closest('.video');if(!card)return;stopPlayer();
 const thumb=card.querySelector('.thumb');if(!thumb)return;
 const holder=document.createElement('div');holder.id='yt-'+id;holder.className='ytHolder';thumb.replaceWith(holder);
 playingId=id;playedSeconds=0;starAwarded=false;recordHistory(v,false);
 const create=()=>{ytPlayer=new YT.Player(holder.id,{host:'https://www.youtube-nocookie.com',videoId:id,
  playerVars:{rel:0,playsinline:1,autoplay:1},
  events:{onStateChange:e=>{if(e.data===YT.PlayerState.PLAYING)startTimer();
    else if(e.data===YT.PlayerState.PAUSED){paused=true;timerLabel()}
    else if(e.data===YT.PlayerState.ENDED){finishWatch(v)}},
   onError:()=>{settings.reviewOverrides[id]='unavailable';save();stopPlayer();alert('الفيديو غير متاح حالياً وتم عزله للمراجعة.');render()}}})};
 if(ytReady&&window.YT&&YT.Player)create();else{holder.innerHTML='<p class="note">جارٍ تحميل المشغل…</p>';
  const iv=setInterval(()=>{if(window.YT&&YT.Player){clearInterval(iv);create()}},300);
  setTimeout(()=>clearInterval(iv),10000)}};
function finishWatch(v){if(!starAwarded&&playedSeconds>=30){stars++;starAwarded=true}
 recordHistory(v,true);saveLists();stopPlayer();render()}
function showTimesUp(msg){stopPlayer();view='home';
  app.innerHTML=`<section class="hero center"><h2>🌙 ${esc(msg)}، أحسنت!</h2>
  <p>وقت الراحة واللعب بعيداً عن الشاشة. معك ${stars} ⭐</p>
  <button class="resume" onclick="goHome()">🏠 رجوع للرئيسية</button></section>`;setNav()}
function timerLabel(){const bar=document.getElementById('timerBar');if(!bar||!timer)return;
  bar.hidden=false;bar.innerHTML=`<span>⏰ باقي ${Math.floor(remain/60)}:${String(remain%60).padStart(2,'0')} من وقت المشاهدة</span>
  <button onclick="togglePause()" aria-label="${paused?'استئناف':'إيقاف مؤقت'}">${paused?'▶ أكمل':'⏸ إيقاف مؤقت'}</button>`}
window.togglePause=()=>{paused=!paused;if(ytPlayer){try{paused?ytPlayer.pauseVideo():ytPlayer.playVideo()}catch(e){}}timerLabel()};
function startTimer(){paused=false;
 if(!timer){remain=Math.min(settings.minutes*60,Math.max(0,settings.dailyMinutes*60-todayWatch.seconds));sessionWatched=0;
  timer=setInterval(()=>{if(paused||!ytPlayer)return;let st;try{st=ytPlayer.getPlayerState()}catch(e){return}
   if(st!==1)return;remain--;sessionWatched++;playedSeconds++;todayWatch.seconds++;
   if(playedSeconds===60&&!starAwarded){stars++;starAwarded=true}
   saveLists();timerLabel();
   if(settings.breakMinutes&&sessionWatched>0&&sessionWatched%(settings.breakMinutes*60)===0&&remain>0){
     paused=true;try{ytPlayer.pauseVideo()}catch(e){}timerLabel();alert('🌿 وقت فاصل: قوم اتحرك واشرب ماء، ثم اضغط أكمل.')}
   if(remain<=0||todayWatch.seconds>=settings.dailyMinutes*60)showTimesUp('انتهى وقت المشاهدة')},1000)}
 timerLabel()}

/* ===== ألعاب المهارات v9 ===== */
let game=null,gState={};
const gLevel=()=>settings.gameLevel!=='auto'?settings.gameLevel:(settings.exactYears==null?'4-6':bandFor(settings.exactYears));
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
function award(n=1){stars+=n;saveLists()}
window.openGame=g=>{game=g;gState={};view='games';render()};
function gamesView(){if(!settings.gamesEnabled){app.innerHTML='<section class="hero"><h2>الألعاب مقفولة من الأهل 🔒</h2></section>';return}
 const lvl=gLevel();const list=[['memory','🧩','لعبة الذاكرة','طابق الصور'],['letters','🔤','الحروف والكلمات','حرف وكلمة'],['count','🔢','العدّ والأرقام','عدّ واختر'],['shapes','🎨','الأشكال والألوان','ميّز الشكل'],['listen','👂','اسمع وافهم','استماع ولغة'],['story','🌙','أسئلة قصص الأنبياء','فهم القصة'],['quran','📖','احفظ مع بوبو','حفظ قصار السور'],['puzzle','🖼️','تركيب الصور','رتّب القطع'],['sound','🔊','مطابقة الأصوات','صوت وصورة'],['word','🧱','ترتيب الحروف','كوّن كلمة'],['harakat','✨','الحروف بالحركات','فتحة وضمة وكسرة'],['math','➕','جمع وطرح','أرقام ممتعة'],['pattern','🔷','الأنماط','ما التالي؟'],['diff','👀','اكتشف الاختلاف','ملاحظة بصرية'],['order','📚','ترتيب أحداث القصة','تسلسل منطقي'],['maze','🌀','المتاهة','تفكير منطقي'],['vmemory','🧠','الذاكرة البصرية','تذكّر الصور'],['wudu','💧','ترتيب الوضوء','خطوات الوضوء'],['prayer','🕌','تعلّم الصلاة','خطوات تدريجية'],['prophets','🌙','مسابقة الأنبياء','أسماء وقصص'],['manners','💚','الأخلاق اليومية','مواقف وآداب'],['langs','🌍','كلمات اللغات الأربع','عربي سويدي إنجليزي بوسني']];
 if(!game){app.innerHTML=`<section class="hero"><h2>🎮 ألعاب بوبو</h2><p>مستوى ${ageOf(lvl)?.label||lvl}${settings.exactYears!=null?' • عمر '+exactAgeLabel():''} • معك ${stars} ⭐</p></section>
 <div class="collections">${list.map(g=>`<button class="collection" onclick="openGame('${g[0]}')"><span class="big">${g[1]}</span><strong>${g[2]}</strong><small>${g[3]}</small></button>`).join('')}</div>`;return}
 const head=`<button class="back" onclick="openGame(null)">‹ كل الألعاب</button><section class="hero"><h2>${list.find(g=>g[0]===game)[1]} ${list.find(g=>g[0]===game)[2]}</h2><p>مستوى ${ageOf(lvl)?.label} • ${stars} ⭐</p></section>`;
 if(game==='memory')return memoryGame(head,lvl);
 if(game==='letters')return quizGame(head,'letters',lvl);
 if(game==='count')return countGame(head,lvl);
 if(game==='shapes')return quizGame(head,'shapes',lvl);
 if(game==='listen')return quizGame(head,'listen',lvl);
 if(game==='story')return quizGame(head,'story',lvl);
 if(['puzzle','sound','word','harakat','math','pattern','diff','order','maze','vmemory','wudu','prayer','prophets','manners','langs'].includes(game))return extraGame(head,game,lvl);
 if(game==='quran'){app.innerHTML=head+`<div class="collections">${(window.BOBO_MEMORIZE||[]).map(m=>{const c=memCount(m.id);return `<div class="collection"><span class="big">${m.emoji}</span><strong>${esc(m.title)}</strong><small>${c} من ${m.target} ${c>=m.target?'🏆':''}</small><button class="chip" onclick="memRepeat('${m.id}')">🔁 كرّرتها</button></div>`}).join('')}</div>`;return}}
function memoryGame(head,lvl){const icons=lvl==='1-3'?['🌙','⭐','🕌']:lvl==='4-6'?['🌙','⭐','🕌','📖','🕊️']:['🌙','⭐','🕌','📖','🕊️','🌴','💧','🍯'];
 if(!gState.cards){gState={cards:shuffle([...icons,...icons]),open:[],done:[],moves:0}}
 const st=gState;app.innerHTML=head+`<p class="note">طابق كل صورتين زي بعض. المحاولات: ${st.moves} ${st.done.length===icons.length?'🏆 أحسنت! كسبت نجمة':''}</p>
 <div class="memoryGrid">${st.cards.map((c,i)=>{const show=st.open.includes(i)||st.done.includes(c);return `<button class="memCard ${show?'on':''}" onclick="memPick(${i})" aria-label="بطاقة ذاكرة">${show?c:'🦉'}</button>`}).join('')}</div>
 <button class="resume" onclick="gState={};render()">🔁 لعبة جديدة</button>`}
window.memPick=i=>{const st=gState;if(st.lock||st.open.length>=2||st.open.includes(i)||st.done.includes(st.cards[i]))return;st.open.push(i);
 if(st.open.length===2){st.moves++;const[a,b]=st.open;if(st.cards[a]===st.cards[b]){st.done.push(st.cards[a]);st.open=[];if(st.done.length*2===st.cards.length)award(1)}else{st.lock=true;setTimeout(()=>{st.open=[];st.lock=false;render()},1100)}}render()};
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
 if(gState.q==null){gState={q:0,score:0,msg:'',order:shuffle(qs.map((_,i)=>i)),opts:{},lock:false}}
 if(gState.q>=qs.length){app.innerHTML=head+`<section class="hero center"><h2>🏆 خلصت اللعبة!</h2><p>نتيجتك ${gState.score} من ${qs.length}</p><button class="resume" onclick="gState={};render()">🔁 العب تاني</button></section>`;return}
 const qi=gState.order[gState.q];const[q,opts]=qs[qi];if(!gState.opts[qi])gState.opts[qi]=shuffle([...opts]);app.innerHTML=head+`<p class="note">سؤال ${gState.q+1} من ${qs.length} • نتيجتك ${gState.score}</p>
 <section class="panel"><h2>${esc(q)}</h2>${kind==='listen'?`<button class="chip" onclick="speakQ('${esc(q)}')">🔊 اسمع السؤال</button>`:''}
 <div class="collections">${gState.opts[qi].map(o=>`<button class="collection" onclick="answerQ('${kind}',this.dataset.o)" data-o="${esc(o)}"><strong>${esc(o)}</strong></button>`).join('')}</div>
 ${gState.msg?`<p class="note">${esc(gState.msg)}</p>`:''}</section>`}
window.speakQ=t=>{try{const u=new SpeechSynthesisUtterance(t);u.lang=/[A-Za-z]/.test(t)&&!/[\u0600-\u06FF]/.test(t)?'en':'ar';speechSynthesis.speak(u)}catch(e){}};
window.answerQ=(kind,o)=>{if(gState.lock)return;gState.lock=true;const qs=QUIZ[kind][gLevel()]||QUIZ[kind]['4-6'];
 const right=qs[gState.order[gState.q]][2];
 if(o===right){gState.score++;award(1);gState.msg='✅ صح! كسبت نجمة ⭐'}else gState.msg='❌ الصح: '+right;
 render();setTimeout(()=>{gState.q++;gState.msg='';gState.lock=false;render()},1400)};
function countGame(head,lvl){const max=lvl==='1-3'?5:lvl==='4-6'?10:20;
 if(gState.score==null)gState={score:0,round:0};if(gState.n==null)gState.n=1+Math.floor(Math.random()*max);
 const n=gState.n;if(!gState.opts)gState.opts=shuffle([...new Set([n,n+1,n+2,Math.max(1,n-1)])].slice(0,3));const opts=gState.opts;const icons=['⭐','🌙','🍎','🕊️'];
 app.innerHTML=head+`<p class="note">عدّ الصور واختر الرقم الصحيح • نتيجتك ${gState.score}</p>
 <div class="countBox">${icons[gState.round%4].repeat(n)}</div>
 <div class="collections">${opts.map(o=>`<button class="collection" onclick="answerCount(${o})"><strong>${o}</strong></button>`).join('')}</div>`}
window.answerCount=o=>{if(gState.lock)return;gState.lock=true;if(o===gState.n){gState.score++;award(1)}render();setTimeout(()=>{gState.round++;gState.n=null;gState.opts=null;gState.lock=false;render()},700)};

const ORDER={order:['استيقظ أحمد','توضأ','صلى الفجر','أفطر مع أهله'],wudu:['النية والبسملة','غسل الكفين','المضمضة والاستنشاق','غسل الوجه','غسل اليدين إلى المرفقين','مسح الرأس والأذنين','غسل القدمين'],
prayer:['الوضوء','استقبال القبلة','تكبيرة الإحرام','قراءة الفاتحة','الركوع','السجود','التشهد والتسليم']};
const EXTRA_Q={sound:[['أي صوت للقطة؟',['مياو 🐱','هوهو 🐶','صياح 🐓'],'مياو 🐱'],['أي صوت للعصفور؟',['زقزقة 🐦','مياو 🐱','خوار 🐄'],'زقزقة 🐦']],
harakat:[['بَ تُقرأ؟',['بَ','بُ','بِ'],'بَ'],['مُ في «مُحمد» عليها؟',['ضمة','فتحة','كسرة'],'ضمة'],['بِسْمِ: الباء عليها؟',['كسرة','ضمة','سكون'],'كسرة']],
pattern:[['🌙 ⭐ 🌙 ⭐ ما التالي؟',['🌙','⭐','☀️'],'🌙'],['🔴 🔵 🔴 🔵 ما التالي؟',['🔴','🔵','🟢'],'🔴']],
diff:[['🌙⭐🕌🌴  /  🌙⭐🕌🌲 ما المختلف؟',['الشجرة','الهلال','المسجد'],'الشجرة']],
prophets:[['من أبو البشر؟',['آدم عليه السلام','نوح عليه السلام','إبراهيم عليه السلام'],'آدم عليه السلام'],['من صاحب السفينة؟',['نوح عليه السلام','يوسف عليه السلام','أيوب عليه السلام'],'نوح عليه السلام'],['من كليم الله؟',['موسى عليه السلام','هارون عليه السلام','زكريا عليه السلام'],'موسى عليه السلام']],
manners:[['قابلت صديقك، تقول؟',['السلام عليكم','لا أتكلم','أدفعه'],'السلام عليكم'],['قبل الأكل تقول؟',['بسم الله','الحمد لله بعد الأكل فقط','لا شيء'],'بسم الله'],['أخطأت مع أمك، تفعل؟',['أعتذر وأصلح','أهرب','أغضب'],'أعتذر وأصلح']],
langs:[['«سلام» بالإنجليزية؟',['Peace','Book','Water'],'Peace'],['«ماء» بالسويدية؟',['Vatten','Bok','Sol'],'Vatten'],['«كتاب» بالبوسنية؟',['Knjiga','Voda','Sunce'],'Knjiga'],['«شمس» بالإنجليزية؟',['Sun','Moon','Star'],'Sun']]};
function extraGame(head,g,lvl){
 if(ORDER[g]){if(!gState.items)gState={items:shuffle([...ORDER[g]]),picked:[],msg:''};
  const st=gState;app.innerHTML=head+`<p class="note">اضغط الخطوات بالترتيب الصحيح</p>
  <div class="collections">${st.items.map(x=>`<button class="collection" ${st.picked.includes(x)?'disabled':''} onclick="pickOrder('${g}',this.dataset.x)" data-x="${esc(x)}"><strong>${st.picked.includes(x)?'✅ ':''}${esc(x)}</strong></button>`).join('')}</div>
  <p class="note">${esc(st.msg)} ${st.picked.length===ORDER[g].length?'🏆 أحسنت!':''}</p><button class="resume" onclick="gState={};render()">🔁 من جديد</button>`;return}
 if(g==='puzzle'){if(!gState.tiles)gState={tiles:shuffle(['🌙','⭐','🕌','🌴','🕊️','📖','💧','🍯','☀️']),sel:null,moves:0};
  const target=['☀️','⭐','🌙','🌴','🕌','🕊️','💧','📖','🍯'];const st=gState;
  app.innerHTML=head+`<p class="note">بدّل قطعتين حتى تكتمل الصورة. المحاولات ${st.moves}</p><div class="memoryGrid">${st.tiles.map((t,i)=>`<button class="memCard ${st.sel===i?'on':''}" onclick="puzzlePick(${i})">${t}</button>`).join('')}</div>
  <p class="note">${JSON.stringify(st.tiles)===JSON.stringify(target)?'🏆 كملت الصورة!':'الصورة الهدف: '+target.join(' ')}</p>`;return}
 if(g==='word'){const words=lvl==='1-3'?['باب','نور']:lvl==='4-6'?['مسجد','قمر','كتاب']:['مدرسة','صلاة','قرآن'];
  if(!gState.word)gState={word:words[Math.floor(Math.random()*words.length)],picked:[],score:0};
  const st=gState;app.innerHTML=head+`<p class="note">رتّب الحروف: ${st.picked.join('')||'…'}</p><div class="collections">${shuffle([...st.word]).map((c,i)=>`<button class="collection" onclick="wordPick('${c}')"><strong>${c}</strong></button>`).join('')}</div>
  <button class="resume" onclick="gState={};render()">🔁 كلمة جديدة</button><p class="note">${st.picked.join('')===st.word?'🏆 كوّنت كلمة '+st.word:''}</p>`;return}
 if(g==='math'){const max=lvl==='1-3'?5:lvl==='4-6'?10:20;if(gState.a==null){gState.a=1+Math.floor(Math.random()*max);gState.b=1+Math.floor(Math.random()*max);gState.op=Math.random()<.5?'+':'-';if(gState.op==='-'&&gState.b>gState.a)[gState.a,gState.b]=[gState.b,gState.a];gState.score=gState.score||0}
  const ans=gState.op==='+'?gState.a+gState.b:gState.a-gState.b;const opts=shuffle([...new Set([ans,ans+1,Math.max(0,ans-1)])]);
  app.innerHTML=head+`<section class="panel center"><h2>${gState.a} ${gState.op} ${gState.b} = ؟</h2><div class="collections">${opts.map(o=>`<button class="collection" onclick="mathAns(${o},${ans})"><strong>${o}</strong></button>`).join('')}</div><p class="note">نتيجتك ${gState.score||0}</p></section>`;return}
 if(g==='maze'){if(!gState.pos)gState={pos:0,msg:''};const path=[0,1,2,5,8];
  app.innerHTML=head+`<p class="note">ساعد بوبو 🦉 يوصل للمسجد 🕌: اضغط مربعاً مجاوراً</p><div class="memoryGrid">${Array.from({length:9},(_,i)=>`<button class="memCard" onclick="mazePick(${i})">${i===gState.pos?'🦉':i===8?'🕌':[3,4,6,7].includes(i)?'🌴':'·'}</button>`).join('')}</div><p class="note">${esc(gState.msg)}</p>`;return}
 if(g==='vmemory'){if(!gState.seq)gState={seq:shuffle(['🌙','⭐','🕌','📖']).slice(0,lvl==='1-3'?2:3),show:true,picked:[]};
  const st=gState;app.innerHTML=head+(st.show?`<p class="countBox">${st.seq.join(' ')}</p><button class="resume" onclick="gState.show=false;render()">أنا حفظت، اختبرني</button>`
  :`<p class="note">اضغط بنفس الترتيب: ${st.picked.join(' ')}</p><div class="collections">${['🌙','⭐','🕌','📖'].map(x=>`<button class="collection" onclick="vmemPick('${x}')"><strong>${x}</strong></button>`).join('')}</div>
  <p class="note">${st.picked.length===st.seq.length?(JSON.stringify(st.picked)===JSON.stringify(st.seq)?'🏆 ذاكرة قوية!':'حاول مرة أخرى') :''}</p><button class="resume" onclick="gState={};render()">🔁 جديد</button>`);return}
 const qs=EXTRA_Q[g];if(qs){if(gState.q==null)gState={q:0,score:0,msg:'',lock:false,order:shuffle(qs.map((_,i)=>i))};
  if(gState.q>=qs.length){app.innerHTML=head+`<section class="hero center"><h2>🏆 ${gState.score} من ${qs.length}</h2><button class="resume" onclick="gState={};render()">🔁 العب تاني</button></section>`;return}
  const[q,opts]=qs[gState.order[gState.q]];
  app.innerHTML=head+`<section class="panel"><h2>${esc(q)}</h2><div class="collections">${shuffle([...opts]).map(o=>`<button class="collection" onclick="extraAns('${g}',this.dataset.o)" data-o="${esc(o)}"><strong>${esc(o)}</strong></button>`).join('')}</div><p class="note">${esc(gState.msg)}</p></section>`;return}}
window.pickOrder=(g,x)=>{const st=gState;if(st.picked.includes(x))return;
 if(ORDER[g][st.picked.length]===x){st.picked.push(x);st.msg='✅ صح، كمّل';if(st.picked.length===ORDER[g].length)award(1)}
 else st.msg='فكّر: إيه الخطوة الجاية؟';render()};
window.puzzlePick=i=>{const st=gState;if(st.sel==null){st.sel=i}else{[st.tiles[st.sel],st.tiles[i]]=[st.tiles[i],st.tiles[st.sel]];st.sel=null;st.moves++}render()};
window.wordPick=c=>{gState.picked.push(c);if(gState.picked.join('')===gState.word)award(1);render()};
window.mathAns=(o,ans)=>{if(gState.lock)return;gState.lock=true;if(o===ans){gState.score=(gState.score||0)+1;award(1)}
 setTimeout(()=>{const sc=gState.score;gState={score:sc};render()},800);render()};
window.mazePick=i=>{const p=gState.pos;const adj=[p-3,p+3,p%3?p-1:-1,p%3<2?p+1:-1].includes(i);
 if(adj&&![3,4,6,7].includes(i)){gState.pos=i;gState.msg=i===8?'🏆 وصلت المسجد!':'';if(i===8)award(1)}else gState.msg='الطريق ده مقفول 🌴';render()};
window.vmemPick=x=>{gState.picked.push(x);if(gState.picked.length===gState.seq.length&&JSON.stringify(gState.picked)===JSON.stringify(gState.seq))award(1);render()};
window.extraAns=(g,o)=>{if(gState.lock)return;gState.lock=true;const qs=EXTRA_Q[g];const right=qs[gState.order[gState.q]][2];
 if(o===right){gState.score++;award(1);gState.msg='✅ صح!'}else gState.msg='❌ الصح: '+right;render();
 setTimeout(()=>{gState.q++;gState.msg='';gState.lock=false;render()},1300)};


function render(){if(view!=='list'&&view!=='collection'&&view!=='favourites'&&view!=='home'&&view!=='cats')stopPlayer();setNav();
  if(view==='home')home();else if(view==='ages')agesView();else if(view==='cats')cats();else if(view==='list')list();
  else if(view==='collection')collection();else if(view==='favourites')favouritesView();
  else if(view==='history')historyView();else if(view==='games')gamesView();else home();
  window.scrollTo({top:0})}

/* ---------- بوابة وإعدادات الأهل ---------- */
document.getElementById('parentBtn').onclick=openGate;
document.querySelector('.bottomNav [data-view="parents"]').onclick=openGate;
async function hashPin(pin){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('bobo:'+pin));
 return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return 'x'+pin.length}}
function openGate(){const m=document.getElementById('modal');m.hidden=false;
 if(settings.pinHash){m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><h2>🔒 للأهل فقط</h2>
 <p>أدخل رمز PIN</p><input id="pin" type="password" inputmode="numeric" autocomplete="off" aria-label="رمز PIN">
 <button class="btn" id="ok">دخول</button><button class="back wide" onclick="document.getElementById('modal').hidden=true">إلغاء</button></div>`;
 document.getElementById('pin').focus();
 document.getElementById('ok').onclick=async()=>{if(await hashPin(document.getElementById('pin').value)===settings.pinHash)parentPanel();else alert('رمز غير صحيح')};return}
 const a=3+Math.floor(Math.random()*7),b=2+Math.floor(Math.random()*8);
 m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><h2>🔒 للأهل فقط</h2>
 <p>كم ${a} + ${b} ؟ (بعد الدخول عيّن PIN من الإعدادات)</p><input id="ans" inputmode="numeric" autocomplete="off">
 <button class="btn" id="ok">دخول</button><button class="back wide" onclick="document.getElementById('modal').hidden=true">إلغاء</button></div>`;
 document.getElementById('ok').onclick=()=>{if(+document.getElementById('ans').value===a+b)parentPanel();else alert('إجابة غير صحيحة')}}
function dashboard(){const pend=VIDS.filter(v=>reviewStatus(v)==='pending').length,appr=VIDS.filter(v=>reviewStatus(v)==='approved').length,rej=VIDS.filter(v=>reviewStatus(v)==='rejected').length,unav=VIDS.filter(v=>reviewStatus(v)==='unavailable').length;return `<p class="note">مراجعة المحتوى: ✅ معتمد ${appr} • ⏳ Pending ${pend} (مخفي عن الطفل) • ❌ مرفوض ${rej} • ⚠️ غير متاح ${unav}</p><p class="note">القنوات المعتمدة: ${(window.BOBO_CHANNELS||[]).filter(c=>c.approved).length} • مرشحات سويدية/بوسنية للمراجعة: ${(window.BOBO_CHANNELS||[]).filter(c=>!c.approved).length}</p><table class="dash"><thead><tr><th>القسم</th><th>معتمد</th><th>قيد الإعداد</th></tr></thead>
  <tbody>${CATS.map(c=>`<tr><td>${c.emoji} ${esc(c.name)}</td>
  <td>${VIDS.filter(v=>!v.placeholder&&v.category===c.id).length}</td>
  <td>${VIDS.filter(v=>v.placeholder&&v.category===c.id).length}</td></tr>`).join('')}</tbody></table>
  <p class="note">إجمالي المعتمد: ${totalApproved()} • خانات مخططة: ${VIDS.filter(v=>v.placeholder).length}
  • نجوم الطفل: ${stars} ⭐ • مشاهدة اليوم: ${Math.floor(todayWatch.seconds/60)} من ${settings.dailyMinutes} دقيقة.
  الفيديوهات المعروضة من القنوات المعتمدة، وتقدر تخفي أي قناة أو فيديو من فوق.</p>`}
window.reviewVideo=(id,st)=>{const v=VIDS.find(x=>x.id===id);if(!v)return;
 settings.reviewOverrides[id]=st;if(st==='approved')settings.channelOverrides[v.channel]='approved';save();parentPanel()};
function profileData(){return store('bobo-profile-data',{})}
window.switchProfile=id=>{const all=profileData();all[settings.activeProfile]={favourites,history,stars,memorize};
 const d=all[id]||{};favourites=d.favourites||[];history=d.history||[];stars=d.stars||0;memorize=d.memorize||{};
 settings.activeProfile=id;localStorage.setItem('bobo-profile-data',JSON.stringify(all));save();saveLists();goHome()};
function parentPanel(){const m=document.getElementById('modal');
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-label="إعدادات الأهل"><h2>إعدادات الأهل</h2>
  <p class="note">✅ أنت الآن في منطقة الأهل. من هنا تعتمد وتدير المحتوى: القنوات المعتمدة،
  إظهار/إخفاء كل فيديو، والأقسام واللغات الظاهرة للطفل. اضغط «حفظ» تحت لتطبيق تغييراتك.</p>
  ${dashboard()}
  <fieldset><legend>⏳ مراجعة المحتوى غير المعتمد (مخفي عن الطفل)</legend>
  <div class="parentVideos">${VIDS.filter(v=>reviewStatus(v)==='pending').map(v=>`<div class="check"><span>${esc(v.title)}<small>${esc(v.channel)} • ${esc(langOf(v.lang)?.native||'')} • ${esc(catOf(v.category)?.name||'')}</small></span>
  <button type="button" class="chip" onclick="reviewVideo('${esc(v.id)}','approved')">✅ اعتماد الفيديو والقناة</button>
  <button type="button" class="chip" onclick="reviewVideo('${esc(v.id)}','rejected')">❌ رفض</button></div>`).join('')||'<p class="note">لا عناصر Pending.</p>'}</div></fieldset>
  <fieldset><legend>🔐 رمز PIN للأهل ولغة الواجهة</legend>
  <label>تعيين/تغيير PIN (4-8 أرقام، اتركه فارغاً للإبقاء)<input id="newPin" type="password" inputmode="numeric" maxlength="8" autocomplete="new-password"></label>
  <label>لغة الواجهة (مستقلة عن لغة المحتوى)<select id="uiLang">${[['ar','العربية'],['sv','Svenska'],['en','English'],['bs','Bosanski']].map(x=>`<option value="${x[0]}" ${settings.uiLang===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></label>
  <label class="check"><input id="motion" type="checkbox" ${settings.motion?'checked':''}> الحركات والمؤثرات</label>
  <label class="check"><input id="sound" type="checkbox" ${settings.sound?'checked':''}> المؤثرات الصوتية/النطق</label>
  <label>بداية وقت الاستخدام<input id="schedStart" type="time" value="${esc(settings.scheduleStart)}"></label>
  <label>نهاية وقت الاستخدام<input id="schedEnd" type="time" value="${esc(settings.scheduleEnd)}"></label></fieldset>
  <fieldset><legend>👧👦 ملفات الأطفال (أشقاء)</legend>
  <p class="note">الملف الحالي: ${esc(settings.activeProfile)} • الملفات: ${settings.profiles.map(x=>esc(x.name)).join('، ')||'لا ملفات إضافية'}</p>
  <label>اسم ملف جديد<input id="profileName" maxlength="24"></label>
  <button type="button" class="back wide" id="addProfileBtn">إضافة ملف طفل</button>
  ${settings.profiles.map(x=>`<button type="button" class="chip" onclick="switchProfile('${esc(x.id)}')">تبديل إلى ${esc(x.name)}</button>`).join('')}
  </fieldset>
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
  const ap=document.getElementById('addProfileBtn');if(ap)ap.onclick=()=>{const n=document.getElementById('profileName').value.trim();if(!n)return;
   settings.profiles.push({id:'p'+Date.now(),name:n});save();parentPanel()};
  document.getElementById('saveBtn').onclick=async()=>{
    const np=document.getElementById('newPin').value.trim();
    if(np){if(!/^\d{4,8}$/.test(np)){alert('PIN يجب أن يكون 4-8 أرقام');return}settings.pinHash=await hashPin(np)}
    settings.uiLang=document.getElementById('uiLang').value;settings.motion=document.getElementById('motion').checked;
    settings.sound=document.getElementById('sound').checked;settings.scheduleStart=document.getElementById('schedStart').value;
    settings.scheduleEnd=document.getElementById('schedEnd').value;document.body.classList.toggle('calm',!settings.motion||settings.calm);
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
