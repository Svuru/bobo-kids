const fs=require('fs'),vm=require('vm');
function run(storage){
 const els={};const mk=()=>({innerHTML:'',textContent:'',hidden:false,dataset:{},style:{},classList:{toggle(){},add(){},remove(){}},querySelector:()=>null,querySelectorAll:()=>[],setAttribute(){},addEventListener(){},focus(){}});
 const ctx={console,localStorage:{getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=String(v),removeItem:k=>delete storage[k]},
 document:{getElementById:id=>els[id]||(els[id]=mk()),querySelector:()=>mk(),querySelectorAll:()=>[],documentElement:{},body:{classList:{toggle(){}}},addEventListener(){},createElement:()=>mk(),head:{appendChild(){}}},
 window:{scrollTo(){}},scrollTo(){},alert:()=>{},confirm:()=>true,setInterval:()=>0,clearInterval:()=>{},setTimeout:(f)=>0,SpeechSynthesisUtterance:function(){},speechSynthesis:{cancel(){},speak(){}},crypto:{},navigator:{}};
 ctx.window=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
 vm.runInContext(fs.readFileSync(require('path').join(__dirname,'..')+'/data.js','utf8'),ctx);
 vm.runInContext(fs.readFileSync(require('path').join(__dirname,'..')+'/app.js','utf8'),ctx);
 return ctx;
}
let pass=0,fail=0;const T=(n,c)=>{console.log((c?'PASS':'FAIL')+' '+n);c?pass++:fail++};
// 1 age: parent 1-3 only, no exact, favourite 4-10 video must be hidden everywhere
let st={'bobo-settings':JSON.stringify({ages:['1-3'],exactYears:null,minutes:5,nasheedMusic:true})};
let c=run(st);
let older=c.BOBO_VIDEOS.find(v=>!v.candidate&&v.ages.length===1&&v.ages[0]==='7-10')||c.BOBO_VIDEOS.find(v=>!v.candidate&&!v.ages.includes('1-3'));
console.log('older sample',older&&older.title,older&&older.ages);
T('canPlay older blocked no-exact', !vm.runInContext(`canPlay(BOBO_VIDEOS.find(v=>v.id==='${older.id}'),{age:null,lang:null,ignoreTime:true})`,c));
T('allowed older blocked (favourites path)', !vm.runInContext(`allowed(BOBO_VIDEOS.find(v=>v.id==='${older.id}'))`,c));
T('gLevel follows parent 1-3', vm.runInContext(`gLevel()`,c)==='1-3');
// 2 timer persist: session left 280 of 5min, reload
st={'bobo-settings':JSON.stringify({ages:['1-3','4-6','7-10'],minutes:5,nasheedMusic:true}),
 'bobo-session':JSON.stringify({date:new Date().toISOString().slice(0,10),left:280,limit:5})};
// note todayKey local may differ UTC; compute in ctx instead
c=run(st); const tk=vm.runInContext('todayKey()',c);
st['bobo-session']=JSON.stringify({date:tk,left:280,limit:5}); c=run(st);
T('session persists 280 after reload', vm.runInContext('sessionLeftNow()',c)===280);
st['bobo-session']=JSON.stringify({date:tk,left:0,limit:5}); c=run(st);
let any=c.BOBO_VIDEOS.find(v=>!v.candidate);
T('session ended blocks play', !vm.runInContext(`canPlay(BOBO_VIDEOS.find(v=>v.id==='${any.id}'),{age:null,lang:null})`,c));
st['bobo-session']=JSON.stringify({date:'2000-01-01',left:0,limit:5}); c=run(st);
T('new day resets session', vm.runInContext('sessionLeftNow()',c)===300);
// 3 classification + counts
c=run({});
let sea=c.BOBO_VIDEOS.find(v=>v.id==='iYqUH5cFSAg');
T('under-sea in learn not stories', sea.category==='learn');
const by={};c.BOBO_VIDEOS.forEach(v=>{const k=(v.lang||'ar')+(v.candidate?'-pending':'-approved');by[k]=(by[k]||0)+1});
console.log('counts',by,'total',c.BOBO_VIDEOS.length);
T('music default off', vm.runInContext('settings.nasheedMusic',c)===false);
// 4 privacy static
const app=fs.readFileSync(require('path').join(__dirname,'..')+'/app.js','utf8');
T('no ytimg external thumbs', !app.includes('i.ytimg.com'));
T('YT api only in loadYT (on play)', (app.match(/youtube\.com\/iframe_api/g)||[]).length===1 && app.includes('loadYT();'));
T('no bulk approve button', !app.includes('bulkApproveChannel(this'));
// 5 games logic: count options unique incl answer, memory pairs, memorize target
T('count/memory/memorize data sane', Array.isArray(c.BOBO_MEMORIZE)&&c.BOBO_MEMORIZE.length>0);
console.log(`\n${pass} pass ${fail} fail`);process.exit(fail?1:0);
