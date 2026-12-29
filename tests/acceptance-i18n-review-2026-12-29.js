const fs=require('fs'),vm=require('vm'),path=require('path');
function run(storage){
 const els={};const mk=()=>({innerHTML:'',textContent:'',hidden:false,dataset:{},style:{},classList:{toggle(){},add(){},remove(){}},querySelector:()=>null,querySelectorAll:()=>[],setAttribute(){},addEventListener(){},focus(){}});
 const ctx={console,localStorage:{getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=String(v),removeItem:k=>delete storage[k]},
 document:{getElementById:id=>els[id]||(els[id]=mk()),querySelector:()=>mk(),querySelectorAll:()=>[],documentElement:{},body:{classList:{toggle(){}}},addEventListener(){},createElement:()=>mk(),head:{appendChild(){}}},
 scrollTo(){},alert:()=>{},confirm:()=>true,setInterval:()=>0,clearInterval:()=>{},setTimeout:()=>0,
 SpeechSynthesisUtterance:function(t){this.text=t},speechSynthesis:{cancel(){},speak(u){ctx.__spoken=u}},crypto:{},navigator:{}};
 ctx.window=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
 vm.runInContext(fs.readFileSync(path.join(__dirname,'..','data.js'),'utf8'),ctx);
 vm.runInContext(fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8'),ctx);
 ctx.__els=els;return ctx;
}
let pass=0,fail=0;const T=(n,c)=>{console.log((c?'PASS':'FAIL')+' '+n);c?pass++:fail++};
const arRatio=t=>{const a=(t.match(/[\u0600-\u06FF]/g)||[]).length,l=(t.match(/[A-Za-z\u0600-\u06FF]/g)||[]).length;return l?a/l:0};
for(const lang of ['sv','en','bs']){
 const c=run({'bobo-settings':JSON.stringify({uiLang:lang,ages:['1-3','4-6','7-10']})});
 // every quiz/extra/order set exists, same lengths as Arabic, answer in options, question not mostly Arabic (except letters subject)
 let ok=true,detail='';
 for(const kind of ['letters','shapes','listen','story'])for(const lvl of ['1-3','4-6','7-10']){
   const qs=vm.runInContext(`quizSet('${kind}','${lvl}')`,c);
   const ar=vm.runInContext(`QUIZ['${kind}']['${lvl}']`,c);
   if(qs.length!==ar.length){ok=false;detail=kind+lvl+' len'}
   for(const [q,opts,right] of qs){if(!opts.includes(right)){ok=false;detail=kind+' answer'}if(kind!=='letters'&&arRatio(q)>.5){ok=false;detail=kind+' arabic q: '+q}}
 }
 for(const g of ['sound','harakat','pattern','diff','prophets','manners','langs']){
   const qs=vm.runInContext(`extraSet('${g}')`,c);const ar=vm.runInContext(`EXTRA_Q['${g}']`,c);
   if(qs.length!==ar.length){ok=false;detail=g+' len'}
   for(const [q,opts,right] of qs){if(!opts.includes(right)){ok=false;detail=g+' answer'}if(g!=='harakat'&&g!=='langs'&&arRatio(q)>.5){ok=false;detail=g+' arabic'}}
 }
 for(const g of ['order','wudu','prayer']){
   const o=vm.runInContext(`orderSet('${g}')`,c);const ar=vm.runInContext(`ORDER['${g}']`,c);
   if(o.length!==ar.length||new Set(o).size!==o.length||o.some(x=>arRatio(x)>.5)){ok=false;detail=g+' order'}
 }
 T(lang+' all game questions translated, answers valid '+detail,ok);
 // pronunciation language
 vm.runInContext(`speakQ(quizSet('story','4-6')[0][0])`,c);
 T(lang+' speakQ lang',c.__spoken.lang==={sv:'sv-SE',en:'en-GB',bs:'bs-BA'}[lang]);
 vm.runInContext(`speakQ('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ')`,c);
 T(lang+' Arabic text spoken ar-EG',c.__spoken.lang==='ar-EG');
 // render a quiz + extra + order game, check listen button and no undefined
 vm.runInContext(`openGame('story')`,c);
 let html=Object.values(c.__els).map(e=>e.innerHTML).join('');
 T(lang+' story quiz renders + listen btn',html.includes('speakQ')&&!html.includes('undefined'));
 vm.runInContext(`openGame('manners')`,c);
 html=Object.values(c.__els).map(e=>e.innerHTML).join('');
 T(lang+' manners renders translated',!html.includes('undefined')&&arRatio(html)<.5);
 vm.runInContext(`openGame('wudu')`,c);
 html=Object.values(c.__els).map(e=>e.innerHTML).join('');
 T(lang+' wudu order renders translated',!html.includes('undefined')&&arRatio(html)<.5);
}
// Arabic unchanged
const c=run({'bobo-settings':JSON.stringify({uiLang:'ar'})});
T('ar quiz original',vm.runInContext(`quizSet('story','1-3')[0][0]`,c).includes('السفينة'));
T('ar order original',vm.runInContext(`orderSet('wudu')[0]`,c).includes('النية'));
// pending packets data integrity: no approval changed
const by={};c.BOBO_VIDEOS.forEach(v=>{const k=v.lang+(v.candidate?'-pending':'-approved')+(v.music?'-music':'-nomusic');by[k]=(by[k]||0)+1});
console.log('counts',by);
T('pending counts unchanged sv33 bs25 ar41',by['sv-pending-music']+by['sv-pending-nomusic']===33&&by['bs-pending-music']+by['bs-pending-nomusic']===25&&by['ar-pending-music']+by['ar-pending-nomusic']===41);
T('arabic no-music pending =29',by['ar-pending-nomusic']===29);
console.log(`\n${pass} pass ${fail} fail`);process.exit(fail?1:0);
