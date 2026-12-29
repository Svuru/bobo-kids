const app=document.getElementById('app');
let lang=null,age=null,cat=null,sub=null,query='',view='home',timer=null,remain=0,paused=false,sessionWatched=0;
const DEFAULTS={minutes:30,dailyMinutes:60,breakMinutes:15,nasheedMusic:false,
  ages:['1-3','4-6','7-10'],cats:null,rememberAge:true,calm:false,
  childName:'',childAvatar:'🦉',allowSearch:true,showFavourites:true,showHistory:true,
  langs:['ar','sv','en','bs'],calmOnly:false,blockedChannels:[],disabledVideos:[],exactYears:null,exactMonths:0,gamesEnabled:true,gameLevel:'auto',uiLang:'ar',pinHash:'',reviewOverrides:{},channelOverrides:{},profiles:[],activeProfile:'default',motion:true,sound:true,scheduleStart:'',scheduleEnd:''};
let settings={...DEFAULTS};
try{settings={...DEFAULTS,...JSON.parse(localStorage.getItem('bobo-settings')||'{}')}}catch(e){}
/* music default OFF for new installs; existing parent choice in stored settings is preserved */
if(!Array.isArray(settings.ages)||!settings.ages.length)settings.ages=[...DEFAULTS.ages];
const store=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||JSON.stringify(d))}catch(e){return d}};
let favourites=store('bobo-favourites',[]);           // slotIds / video ids
let history=store('bobo-history',[]);                 // {key,title,category,at,played}
let stars=store('bobo-stars',0);
let todayWatch=store('bobo-today',{date:'',seconds:0});
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
if(todayWatch.date!==todayKey())todayWatch={date:todayKey(),seconds:0};
/* جلسة مشاهدة محفوظة: تبقى بعد التنقل وإعادة التحميل، وتتصفر مع يوم جديد */
let sessionState=store('bobo-session',null);
function sessionLeftNow(){if(!sessionState||sessionState.date!==todayKey())return settings.minutes*60;
 return Math.max(0,Math.min(sessionState.left,settings.minutes*60+(sessionState.extended||0)))}
function saveSession(left,extended){sessionState={date:todayKey(),left:Math.max(0,Math.round(left)),limit:settings.minutes,extended:extended||(sessionState&&sessionState.date===todayKey()?sessionState.extended||0:0)};
 try{localStorage.setItem('bobo-session',JSON.stringify(sessionState))}catch(e){}}
function rolloverDay(){if(todayWatch.date!==todayKey()){todayWatch={date:todayKey(),seconds:0};
  sessionState=null;try{localStorage.removeItem('bobo-session')}catch(e){}saveLists()}}

/* ===== V10+: واجهة متعددة اللغات (ar افتراضي، sv/en/bs) + سجل يومي للتقارير ===== */
const I18N={
ar:{appTitle:'منصة بوبو',parents:'للأهل',navHome:'الرئيسية',navFav:'مفضلتي',navGames:'ألعاب',navHistory:'شاهدت',footerNote:'محتوى منتقى باعتماد الأهل',privacy:'الخصوصية',
stepLang:'اللغة',stepAge:'العمر',stepCat:'القسم',stepWatch:'المشاهدة',favAdd:'إضافة إلى المفضلة',favRemove:'إزالة من المفضلة',soon:'قريباً — بانتظار اعتماد القنوات من الأهل',play:'تشغيل',aboutMin:'حوالي {n} دقائق',durUnknown:'المدة غير مسجلة',pace:'إيقاع {p}',paceUnknown:'الإيقاع غير مصنف',withMusic:'🎵 فيه موسيقى',noMusic:'بدون موسيقى',
welcome:'أهلاً في منصة بوبو! 🌟',welcomeName:'أهلاً يا {name} في منصة بوبو! 🌟',chooseLang:'اختر لغتك أولاً — كل لغة لها قسمها المستقل.',youHaveStars:'معك {n} ⭐',storiesAlways:'🌙 قصص الأنبياء — موجودة هنا على طول',openStoriesAr:'▶ افتح قصص الأنبياء بالعربي ({n} فيديو)',videos:'{n} فيديو',recommendedAge:'⭐ مرشّح لعمر {age}',recommendedAgeLang:'⭐ مرشّح لعمر {age} بلغتك',gamesPanel:'🎮 ألعاب تنمية المهارات والذكاء',gamesDesc:'ذاكرة وحروف وأرقام وأشكال واستماع وأسئلة قصص وحفظ قرآن — بمستوى يناسب العمر.',playLearn:'🎮 العب وتعلّم',worlds:'🦉 عوالم بوبو',adhkarNote:'🤲 أذكار موثقة قصيرة: «سبحان الله وبحمده» • «الحمد لله» • «الله أكبر» • قبل الأكل: «بسم الله» — كرّروها مع الأهل.',approvedVideos:'{n} فيديو معتمد',noApprovedYet:'لا محتوى معتمد بعد — بانتظار مراجعة الأهل',dailyPick:'🌞 اختيار اليوم',memorizeTitle:'🧠 احفظ مع بوبو',memorizeDesc:'كرّر السورة أو الدعاء مع الأهل، واضغط الزر كل مرة، واجمع النجوم ⭐',timesOf:'{c} من {t} مرات',wellDone:'🏆 أحسنت!',repeatedOnce:'🔁 كرّرتها مرة',repeated:'🔁 كرّرتها',safetyNote:'🛡️ كل فيديو يُراجع ويُعتمد من الأهل قبل ظهوره. لا بحث حر على يوتيوب، لا تعليقات، لا روابط خارجية، لا إعلانات من عندنا، ولا تشغيل تلقائي لفيديو آخر. تقدر تقفل الفيديوهات اللي فيها موسيقى من إعدادات الأهل.',
ageExactTitle:'🎂 كم عمر طفلك بالظبط؟',ageExactDesc:'اكتب العمر بالسنين والشهور، وبوبو يرشّح فيديوهات وألعاب مناسبة لعمره بالظبط. يتحفظ على الجهاز فقط.',years:'السنين',months:'الشهور',example5:'مثال: 5',recommendBtn:'✅ رشّح لي المناسب',yourChildAge:'عمر طفلك',ageBand:'فئة',suggestedSession:'جلسة مقترحة {n} دقيقة',ageAlert:'اكتب عمر من سنة إلى 10 سنوات',yearsWord:'سنة',monthsWord:'شهور',andWord:'و',
howOld:'كم عمرك؟',chooseAgeDesc:'اختر عمرك، وبعدها اختر ماذا تريد أن تشاهد بلغة {lang}.',continueAge:'▶ أكمل من آخر عمر اخترته ({age})',collectionsTitle:'🎁 مجموعات بوبو',ageAria:'العمر {age}',
whatWatch:'ماذا تريد أن تشاهد؟',yourAge:'عمرك',searchLabel:'🔍 ابحث داخل مكتبة بوبو فقط',searchPh:'مثال: سورة، صلاة، أذكار…',searchResults:'نتائج البحث في مكتبة بوبو ({n})',noResults:'لا نتائج هنا. جرّب كلمة أخرى، أو اختر قسماً من تحت.',gamesForAge:'🎮 ألعاب مهارات لعمرك',comingSoon:'قريباً',forYourAge:'{n} لعمرك',
listForAge:'{n} فيديو لعمرك',listAllLang:'{n} فيديو — كل فيديوهات القسم بلغتك',preparingCat:'لسه بنجهّز فيديوهات معتمدة للقسم ده.',subtopics:'موضوعات القسم',noVideosHere:'لا توجد فيديوهات هنا بعد. ارجع واختر قسماً آخر.',collectionForAge:'لعمر {age}',collectionPreparing:'المجموعة دي لسه بتتجهز.',
favTitle:'❤️ مفضلتي',favCount:'{n} فيديو تحبه',favEmpty:'اضغط القلب 🤍 على أي فيديو عشان يظهر هنا.',historyTitle:'🕘 شاهدت مؤخراً',historySub:'آخر ما فتحته في منصة بوبو',historyEmpty:'لسه ما شاهدتش حاجة. اختر عمرك وابدأ!',played:'تم التشغيل',clearFromParents:'مسح السجل من إعدادات الأهل 🔒.',
notAvailable:'هذا الفيديو غير متاح للطفل الآن (اعتماد/عمر/وقت).',loadingPlayer:'جارٍ تحميل المشغل…',videoUnavailable:'الفيديو غير متاح حالياً وتم عزله للمراجعة.',timesUpWell:'{msg}، أحسنت!',restMsg:'وقت الراحة واللعب بعيداً عن الشاشة. معك {n} ⭐',backHome:'🏠 رجوع للرئيسية',timeLeft:'⏰ باقي {t} من وقت المشاهدة',resume:'▶ أكمل',pause:'⏸ إيقاف مؤقت',breakAlert:'🌿 وقت فاصل: قوم اتحرك واشرب ماء، ثم اضغط أكمل.',watchEnded:'انتهى وقت المشاهدة',
gamesLocked:'الألعاب مقفولة من الأهل 🔒',boboGames:'🎮 ألعاب بوبو',level:'مستوى',ageWord:'عمر',allGames:'‹ كل الألعاب',matchPairs:'طابق كل صورتين زي بعض.',moves:'المحاولات',wonStar:'🏆 أحسنت! كسبت نجمة',newGame:'🔁 لعبة جديدة',memoryCard:'بطاقة ذاكرة',questionOf:'سؤال {a} من {b}',score:'نتيجتك',finishedGame:'🏆 خلصت اللعبة!',yourScore:'نتيجتك {a} من {b}',playAgain:'🔁 العب تاني',listenQ:'🔊 اسمع السؤال',correctStar:'✅ صح! كسبت نجمة ⭐',correctIs:'❌ الصح: {x}',countDesc:'عدّ الصور واختر الرقم الصحيح',pressOrder:'اسحب كل خطوة لمكانها الصحيح 🖐️ أو اضغط الخطوة ثم اضغط مكانها.',puzzleHint:'اسحب قطعة فوق قطعة لتبديلهما 🖐️ أو اضغط قطعة ثم اضغط القطعة الثانية.',wordHint:'اسحب الحروف لمكانها لتكوين الكلمة 🖐️ أو اضغط الحرف ثم اضغط مكانه.',stepsLabel:'الخطوات:',dragMe:'اسحبني أو اضغطني',choosePlace:'اختر مكانها 👆',targetPic:'الصورة الهدف',newPic:'🔁 صورة جديدة',newWord:'🔁 كلمة جديدة',correctContinue:'✅ صح، كمّل',thinkNext:'فكّر: إيه الخطوة الجاية؟',fromStart:'🔁 من جديد',
parentsOnly:'🔒 للأهل فقط',enterPin:'أدخل رمز PIN',enter:'دخول',cancel:'إلغاء',wrongPin:'رمز غير صحيح',mathGate:'كم {a} + {b} ؟ (بعد الدخول عيّن PIN من الإعدادات)',wrongAnswer:'إجابة غير صحيحة',parentSettings:'إعدادات الأهل',parentIntro:'✅ أنت الآن في منطقة الأهل. من هنا تعتمد وتدير المحتوى: القنوات المعتمدة، إظهار/إخفاء كل فيديو، والأقسام واللغات الظاهرة للطفل. اضغط «حفظ» تحت لتطبيق تغييراتك.',
reviewCounts:'مراجعة المحتوى: ✅ معتمد {a} • ⏳ قيد المراجعة {p} (مخفي عن الطفل) • ❌ مرفوض {r} • ⚠️ غير متاح {u}',channelsCounts:'القنوات المعتمدة: {a} • مرشحات للمراجعة: {c}',dashCat:'القسم',dashApproved:'معتمد',dashPlanned:'قيد الإعداد',dashTotal:'إجمالي المعتمد: {a} • خانات مخططة: {p} • نجوم الطفل: {s} ⭐ • مشاهدة اليوم: {w} من {d} دقيقة.',dashNote:'الفيديوهات المعروضة من القنوات المعتمدة، وتقدر تخفي أي قناة أو فيديو من تحت.',
weeklyTitle:'📊 تقرير الأسبوع (آخر 7 أيام)',weeklyDesc:'من سجل الجهاز المحلي فقط — بلا حسابات ولا تتبع. المشاهدة والنجوم تُسجَّل يوماً بيوم من الآن؛ الأيام قبل تفعيل التسجيل قد تظهر ناقصة.',dayCol:'اليوم',watchCol:'مشاهدة (دقيقة)',videosCol:'فيديوهات',gamesCol:'ألعاب',starsCol:'نجوم جديدة',total7:'المجموع (7 أيام)',activeDays:'أيام نشطة: {n} من 7',avgWatch:'متوسط المشاهدة: {n} دقيقة/يوم نشط',topCategory:'أكثر قسم شاهده: {c} ({n})',noWeekly:'لا نشاط مسجل في آخر 7 أيام بعد.',todayWord:'اليوم',
reviewTitle:'⏳ مراجعة المحتوى غير المعتمد (مخفي عن الطفل)',filterLang:'اللغة',filterCat:'القسم',filterChannel:'القناة',allLangs:'كل اللغات',allCats:'كل الأقسام',allChannels:'كل القنوات',searchReview:'بحث',searchReviewPh:'عنوان، قناة، وسم…',statusWord:'الحالة',allStatuses:'كل الحالات',stPending:'⏳ قيد المراجعة',stApproved:'✅ معتمد',stRejected:'❌ مرفوض',stUnavailable:'⚠️ غير متاح',showingOf:'يُعرض {n} من {t} قيد المراجعة',noReviewMatch:'لا عناصر مطابقة للفلاتر.',approveBtn:'✅ اعتماد الفيديو والقناة',rejectBtn:'❌ رفض',backPendingBtn:'↩ إعادة للمراجعة',bulkApprove:'✅ اعتماد كل فيديوهات القناة ({n})',confirmBulk:'اعتماد كل الفيديوهات قيد المراجعة من قناة «{channel}»؟ ({n} فيديو) ستظهر للطفل فوراً.',pendingByLang:'قيد المراجعة حسب اللغة',pendingByChannel:'قيد المراجعة حسب القناة — اعتماد جماعي',noPending:'لا عناصر قيد المراجعة. 🎉',
pinLangHead:'🔐 رمز PIN للأهل ولغة الواجهة',pinLabel:'تعيين/تغيير PIN (4-8 أرقام، اتركه فارغاً للإبقاء)',uiLangLabel:'لغة الواجهة (مستقلة عن لغة المحتوى)',motionLabel:'الحركات والمؤثرات',soundLabel:'المؤثرات الصوتية/النطق',schedStart:'بداية وقت الاستخدام',schedEnd:'نهاية وقت الاستخدام',profilesHead:'👧👦 ملفات الأطفال (أشقاء)',channelsHead:'القنوات المعتمدة وإدارتها',videosHead:'الفيديوهات في المنصة ({n}) — إظهار/إخفاء',childProfileHead:'ملف الطفل (على الجهاز فقط)',watchTimeHead:'وقت المشاهدة',agesHead:'الأعمار المسموحة',catsHead:'الأقسام الظاهرة',langsHead:'اللغات الظاهرة',optionsHead:'خيارات',dataHead:'البيانات على الجهاز',saveBtn:'حفظ',closeNoSave:'إغلاق بدون حفظ',resetBtn:'إعادة الإعدادات الافتراضية'},
sv:{appTitle:'BOBO-plattformen',parents:'För föräldrar',navHome:'Hem',navFav:'Favoriter',navGames:'Spel',navHistory:'Sett',footerNote:'Utvalt innehåll godkänt av föräldrar',privacy:'Integritet',
stepLang:'Språk',stepAge:'Ålder',stepCat:'Kategori',stepWatch:'Titta',favAdd:'Lägg till i favoriter',favRemove:'Ta bort från favoriter',soon:'Snart — väntar på föräldrars godkännande av kanaler',play:'Spela',aboutMin:'ca {n} min',durUnknown:'längd ej registrerad',pace:'tempo {p}',paceUnknown:'tempo ej klassat',withMusic:'🎵 med musik',noMusic:'utan musik',
welcome:'Välkommen till BOBO! 🌟',welcomeName:'Hej {name}, välkommen till BOBO! 🌟',chooseLang:'Välj språk först — varje språk har sin egen del.',youHaveStars:'Du har {n} ⭐',storiesAlways:'🌙 Profeternas berättelser — alltid här',openStoriesAr:'▶ Öppna profetberättelser på arabiska ({n} videor)',videos:'{n} videor',recommendedAge:'⭐ Rekommenderat för {age}',recommendedAgeLang:'⭐ Rekommenderat för {age} på ditt språk',gamesPanel:'🎮 Spel för färdigheter och tänkande',gamesDesc:'Minne, bokstäver, siffror, former, lyssning, berättelsefrågor och Koranmemorering — på rätt nivå för åldern.',playLearn:'🎮 Spela och lär',worlds:'🦉 BOBO:s världar',adhkarNote:'🤲 Korta dhikr: «Subhanallah wa bihamdih» • «Alhamdulillah» • «Allahu akbar» • före mat: «Bismillah» — upprepa med föräldrar.',approvedVideos:'{n} godkända videor',noApprovedYet:'Inget godkänt innehåll ännu — väntar på föräldrars granskning',dailyPick:'🌞 Dagens val',memorizeTitle:'🧠 Memorera med BOBO',memorizeDesc:'Upprepa suran eller duan med föräldrar, tryck varje gång och samla stjärnor ⭐',timesOf:'{c} av {t} gånger',wellDone:'🏆 Bra gjort!',repeatedOnce:'🔁 Jag upprepade den',repeated:'🔁 Upprepade',safetyNote:'🛡️ Varje video granskas och godkänns av föräldrar innan den visas. Ingen fri YouTube-sökning, inga kommentarer, inga externa länkar, ingen reklam från oss och ingen automatisk nästa video. Videor med musik kan stängas av i föräldrainställningarna.',
ageExactTitle:'🎂 Hur gammalt är ditt barn exakt?',ageExactDesc:'Skriv åldern i år och månader så rekommenderar BOBO videor och spel som passar exakt. Sparas bara på enheten.',years:'År',months:'Månader',example5:'t.ex. 5',recommendBtn:'✅ Visa det som passar',yourChildAge:'Ditt barns ålder',ageBand:'grupp',suggestedSession:'föreslagen session {n} min',ageAlert:'Skriv en ålder mellan 1 och 10 år',yearsWord:'år',monthsWord:'månader',andWord:'och',
howOld:'Hur gammal är du?',chooseAgeDesc:'Välj din ålder och sedan vad du vill se på {lang}.',continueAge:'▶ Fortsätt med senaste åldern ({age})',collectionsTitle:'🎁 BOBO-samlingar',ageAria:'Ålder {age}',
whatWatch:'Vad vill du titta på?',yourAge:'Din ålder',searchLabel:'🔍 Sök bara i BOBO-biblioteket',searchPh:'t.ex. sura, bön, dhikr…',searchResults:'Sökresultat i BOBO-biblioteket ({n})',noResults:'Inga resultat här. Prova ett annat ord eller välj en kategori nedan.',gamesForAge:'🎮 Färdighetsspel för din ålder',comingSoon:'Snart',forYourAge:'{n} för din ålder',
listForAge:'{n} videor för din ålder',listAllLang:'{n} videor — hela kategorin på ditt språk',preparingCat:'Vi förbereder godkända videor för den här kategorin.',subtopics:'Kategorins ämnen',noVideosHere:'Inga videor här ännu. Gå tillbaka och välj en annan kategori.',collectionForAge:'för {age}',collectionPreparing:'Den här samlingen förbereds fortfarande.',
favTitle:'❤️ Mina favoriter',favCount:'{n} videor du gillar',favEmpty:'Tryck på hjärtat 🤍 på en video så visas den här.',historyTitle:'🕘 Senast sett',historySub:'Det senaste du öppnade i BOBO',historyEmpty:'Du har inte sett något ännu. Välj ålder och börja!',played:'spelades',clearFromParents:'Rensa historiken i föräldrainställningarna 🔒.',
notAvailable:'Den här videon är inte tillgänglig för barnet nu (godkännande/ålder/tid).',loadingPlayer:'Laddar spelaren…',videoUnavailable:'Videon är inte tillgänglig nu och har isolerats för granskning.',timesUpWell:'{msg}, bra gjort!',restMsg:'Tid för vila och lek borta från skärmen. Du har {n} ⭐',backHome:'🏠 Tillbaka hem',timeLeft:'⏰ {t} kvar av tittartiden',resume:'▶ Fortsätt',pause:'⏸ Pausa',breakAlert:'🌿 Paus: rör på dig och drick vatten, tryck sedan Fortsätt.',watchEnded:'Tittartiden är slut',
gamesLocked:'Spelen är låsta av föräldrar 🔒',boboGames:'🎮 BOBO-spel',level:'Nivå',ageWord:'ålder',allGames:'‹ Alla spel',matchPairs:'Para ihop likadana bilder.',moves:'Försök',wonStar:'🏆 Bra! Du vann en stjärna',newGame:'🔁 Nytt spel',memoryCard:'minneskort',questionOf:'Fråga {a} av {b}',score:'Din poäng',finishedGame:'🏆 Spelet är klart!',yourScore:'Din poäng {a} av {b}',playAgain:'🔁 Spela igen',listenQ:'🔊 Lyssna på frågan',correctStar:'✅ Rätt! Du vann en stjärna ⭐',correctIs:'❌ Rätt svar: {x}',countDesc:'Räkna bilderna och välj rätt siffra',pressOrder:'Dra varje steg till rätt plats 🖐️ eller tryck på steget och sedan på dess plats.',puzzleHint:'Dra en bit över en annan för att byta 🖐️ eller tryck på två bitar.',wordHint:'Dra bokstäverna till sina platser för att bilda ordet 🖐️ eller tryck på bokstaven och sedan platsen.',stepsLabel:'Steg:',dragMe:'Dra eller tryck på mig',choosePlace:'Välj dess plats 👆',targetPic:'Målbild',newPic:'🔁 Ny bild',newWord:'🔁 Nytt ord',correctContinue:'✅ Rätt, fortsätt',thinkNext:'Tänk: vad är nästa steg?',fromStart:'🔁 Börja om',
parentsOnly:'🔒 Endast för föräldrar',enterPin:'Ange PIN-kod',enter:'Logga in',cancel:'Avbryt',wrongPin:'Fel kod',mathGate:'Vad är {a} + {b}? (sätt en PIN i inställningarna efteråt)',wrongAnswer:'Fel svar',parentSettings:'Föräldrainställningar',parentIntro:'✅ Du är nu i föräldraområdet. Här godkänner och styr du innehåll: godkända kanaler, visa/dölj varje video, kategorier och språk för barnet. Tryck på «Spara» nedan för att tillämpa.',
reviewCounts:'Innehållsgranskning: ✅ godkända {a} • ⏳ väntande {p} (dolda för barnet) • ❌ avvisade {r} • ⚠️ otillgängliga {u}',channelsCounts:'Godkända kanaler: {a} • kandidater att granska: {c}',dashCat:'Kategori',dashApproved:'Godkända',dashPlanned:'Förbereds',dashTotal:'Totalt godkända: {a} • planerade platser: {p} • barnets stjärnor: {s} ⭐ • tittat idag: {w} av {d} min.',dashNote:'Videor visas från godkända kanaler; du kan dölja valfri kanal eller video nedan.',
weeklyTitle:'📊 Veckorapport (senaste 7 dagarna)',weeklyDesc:'Endast från enhetens lokala historik — inga konton, ingen spårning. Tittande och stjärnor registreras dag för dag från nu; dagar före registreringen kan vara ofullständiga.',dayCol:'Dag',watchCol:'Tittat (min)',videosCol:'Videor',gamesCol:'Spel',starsCol:'Nya stjärnor',total7:'Totalt (7 dagar)',activeDays:'Aktiva dagar: {n} av 7',avgWatch:'Snitt tittande: {n} min/aktiv dag',topCategory:'Mest sedda kategori: {c} ({n})',noWeekly:'Ingen aktivitet registrerad de senaste 7 dagarna ännu.',todayWord:'idag',
reviewTitle:'⏳ Granska ej godkänt innehåll (dolt för barnet)',filterLang:'Språk',filterCat:'Kategori',filterChannel:'Kanal',allLangs:'Alla språk',allCats:'Alla kategorier',allChannels:'Alla kanaler',searchReview:'Sök',searchReviewPh:'titel, kanal, tagg…',statusWord:'Status',allStatuses:'Alla statusar',stPending:'⏳ Väntande',stApproved:'✅ Godkänd',stRejected:'❌ Avvisad',stUnavailable:'⚠️ Otillgänglig',showingOf:'Visar {n} av {t} väntande',noReviewMatch:'Inga poster matchar filtren.',approveBtn:'✅ Godkänn video och kanal',rejectBtn:'❌ Avvisa',backPendingBtn:'↩ Tillbaka till granskning',bulkApprove:'✅ Godkänn alla kanalens videor ({n})',confirmBulk:'Godkänna alla väntande videor från kanalen «{channel}»? ({n} videor) De visas för barnet direkt.',pendingByLang:'Väntande per språk',pendingByChannel:'Väntande per kanal — godkänn alla',noPending:'Inga väntande poster. 🎉',
pinLangHead:'🔐 Föräldra-PIN och gränssnittsspråk',pinLabel:'Sätt/ändra PIN (4–8 siffror, lämna tomt för att behålla)',uiLangLabel:'Gränssnittsspråk (oberoende av innehållsspråk)',motionLabel:'Rörelser och effekter',soundLabel:'Ljudeffekter/uppläsning',schedStart:'Användningstid börjar',schedEnd:'Användningstid slutar',profilesHead:'👧👦 Barnprofiler (syskon)',channelsHead:'Godkända kanaler och hantering',videosHead:'Videor i plattformen ({n}) — visa/dölj',childProfileHead:'Barnprofil (endast på enheten)',watchTimeHead:'Tittartid',agesHead:'Tillåtna åldrar',catsHead:'Visade kategorier',langsHead:'Visade språk',optionsHead:'Alternativ',dataHead:'Data på enheten',saveBtn:'Spara',closeNoSave:'Stäng utan att spara',resetBtn:'Återställ standardinställningar'},
en:{appTitle:'BOBO Platform',parents:'For parents',navHome:'Home',navFav:'Favourites',navGames:'Games',navHistory:'Watched',footerNote:'Curated content approved by parents',privacy:'Privacy',
stepLang:'Language',stepAge:'Age',stepCat:'Category',stepWatch:'Watch',favAdd:'Add to favourites',favRemove:'Remove from favourites',soon:'Coming soon — waiting for parents to approve channels',play:'Play',aboutMin:'about {n} min',durUnknown:'duration not recorded',pace:'pace {p}',paceUnknown:'pace not classified',withMusic:'🎵 with music',noMusic:'no music',
welcome:'Welcome to BOBO! 🌟',welcomeName:'Hi {name}, welcome to BOBO! 🌟',chooseLang:'Choose your language first — each language has its own section.',youHaveStars:'You have {n} ⭐',storiesAlways:'🌙 Stories of the Prophets — always here',openStoriesAr:'▶ Open Prophet stories in Arabic ({n} videos)',videos:'{n} videos',recommendedAge:'⭐ Recommended for {age}',recommendedAgeLang:'⭐ Recommended for {age} in your language',gamesPanel:'🎮 Skill and thinking games',gamesDesc:'Memory, letters, numbers, shapes, listening, story questions and Qur’an memorisation — at the right level for the age.',playLearn:'🎮 Play and learn',worlds:'🦉 BOBO Worlds',adhkarNote:'🤲 Short authentic adhkar: “Subhanallah wa bihamdih” • “Alhamdulillah” • “Allahu akbar” • before eating: “Bismillah” — repeat them with parents.',approvedVideos:'{n} approved videos',noApprovedYet:'No approved content yet — waiting for parent review',dailyPick:'🌞 Pick of the day',memorizeTitle:'🧠 Memorise with BOBO',memorizeDesc:'Repeat the surah or dua with parents, tap each time, and collect stars ⭐',timesOf:'{c} of {t} times',wellDone:'🏆 Well done!',repeatedOnce:'🔁 I repeated it',repeated:'🔁 Repeated',safetyNote:'🛡️ Every video is reviewed and approved by parents before it appears. No free YouTube search, no comments, no external links, no ads from us, and no automatic next video. You can turn off videos with music in parent settings.',
ageExactTitle:'🎂 How old is your child exactly?',ageExactDesc:'Enter the age in years and months and BOBO will recommend videos and games that fit exactly. Saved on this device only.',years:'Years',months:'Months',example5:'e.g. 5',recommendBtn:'✅ Show what fits',yourChildAge:'Your child’s age',ageBand:'group',suggestedSession:'suggested session {n} min',ageAlert:'Enter an age from 1 to 10 years',yearsWord:'years',monthsWord:'months',andWord:'and',
howOld:'How old are you?',chooseAgeDesc:'Choose your age, then what you want to watch in {lang}.',continueAge:'▶ Continue with your last age ({age})',collectionsTitle:'🎁 BOBO collections',ageAria:'Age {age}',
whatWatch:'What do you want to watch?',yourAge:'Your age',searchLabel:'🔍 Search inside the BOBO library only',searchPh:'e.g. surah, prayer, adhkar…',searchResults:'Search results in the BOBO library ({n})',noResults:'No results here. Try another word, or choose a category below.',gamesForAge:'🎮 Skill games for your age',comingSoon:'Coming soon',forYourAge:'{n} for your age',
listForAge:'{n} videos for your age',listAllLang:'{n} videos — the whole category in your language',preparingCat:'We are still preparing approved videos for this category.',subtopics:'Category topics',noVideosHere:'No videos here yet. Go back and choose another category.',collectionForAge:'for age {age}',collectionPreparing:'This collection is still being prepared.',
favTitle:'❤️ My favourites',favCount:'{n} videos you love',favEmpty:'Tap the heart 🤍 on any video and it will appear here.',historyTitle:'🕘 Recently watched',historySub:'The last things you opened in BOBO',historyEmpty:'You have not watched anything yet. Choose your age and start!',played:'played',clearFromParents:'Clear history from parent settings 🔒.',
notAvailable:'This video is not available to the child right now (approval/age/time).',loadingPlayer:'Loading player…',videoUnavailable:'The video is unavailable now and has been isolated for review.',timesUpWell:'{msg}, well done!',restMsg:'Time to rest and play away from the screen. You have {n} ⭐',backHome:'🏠 Back home',timeLeft:'⏰ {t} of watch time left',resume:'▶ Continue',pause:'⏸ Pause',breakAlert:'🌿 Break time: move around and drink water, then tap Continue.',watchEnded:'Watch time is over',
gamesLocked:'Games are locked by parents 🔒',boboGames:'🎮 BOBO Games',level:'Level',ageWord:'age',allGames:'‹ All games',matchPairs:'Match each pair of identical pictures.',moves:'Moves',wonStar:'🏆 Well done! You won a star',newGame:'🔁 New game',memoryCard:'memory card',questionOf:'Question {a} of {b}',score:'Your score',finishedGame:'🏆 Game finished!',yourScore:'Your score {a} of {b}',playAgain:'🔁 Play again',listenQ:'🔊 Hear the question',correctStar:'✅ Correct! You won a star ⭐',correctIs:'❌ Correct: {x}',countDesc:'Count the pictures and choose the right number',pressOrder:'Drag each step to its correct place 🖐️ or tap the step then tap its place.',puzzleHint:'Drag one piece onto another to swap them 🖐️ or tap one piece then the second.',wordHint:'Drag the letters to their places to make the word 🖐️ or tap a letter then its place.',stepsLabel:'Steps:',dragMe:'Drag or tap me',choosePlace:'Choose its place 👆',targetPic:'Target picture',newPic:'🔁 New picture',newWord:'🔁 New word',correctContinue:'✅ Correct, keep going',thinkNext:'Think: what is the next step?',fromStart:'🔁 Start again',
parentsOnly:'🔒 For parents only',enterPin:'Enter PIN',enter:'Enter',cancel:'Cancel',wrongPin:'Wrong PIN',mathGate:'What is {a} + {b}? (set a PIN in settings after entering)',wrongAnswer:'Wrong answer',parentSettings:'Parent settings',parentIntro:'✅ You are now in the parent area. Here you approve and manage content: approved channels, show/hide each video, and the categories and languages shown to the child. Tap “Save” below to apply your changes.',
reviewCounts:'Content review: ✅ approved {a} • ⏳ pending {p} (hidden from child) • ❌ rejected {r} • ⚠️ unavailable {u}',channelsCounts:'Approved channels: {a} • candidates to review: {c}',dashCat:'Category',dashApproved:'Approved',dashPlanned:'In preparation',dashTotal:'Total approved: {a} • planned slots: {p} • child stars: {s} ⭐ • watched today: {w} of {d} minutes.',dashNote:'Videos are shown from approved channels; you can hide any channel or video below.',
weeklyTitle:'📊 Weekly report (last 7 days)',weeklyDesc:'From this device’s local history only — no accounts, no tracking. Watching and stars are recorded day by day from now on; days before recording started may be incomplete.',dayCol:'Day',watchCol:'Watched (min)',videosCol:'Videos',gamesCol:'Games',starsCol:'New stars',total7:'Total (7 days)',activeDays:'Active days: {n} of 7',avgWatch:'Average watching: {n} min/active day',topCategory:'Most-watched category: {c} ({n})',noWeekly:'No activity recorded in the last 7 days yet.',todayWord:'today',
reviewTitle:'⏳ Review unapproved content (hidden from child)',filterLang:'Language',filterCat:'Category',filterChannel:'Channel',allLangs:'All languages',allCats:'All categories',allChannels:'All channels',searchReview:'Search',searchReviewPh:'title, channel, tag…',statusWord:'Status',allStatuses:'All statuses',stPending:'⏳ Pending',stApproved:'✅ Approved',stRejected:'❌ Rejected',stUnavailable:'⚠️ Unavailable',showingOf:'Showing {n} of {t} pending',noReviewMatch:'No items match the filters.',approveBtn:'✅ Approve video and channel',rejectBtn:'❌ Reject',backPendingBtn:'↩ Back to pending',bulkApprove:'✅ Approve all channel videos ({n})',confirmBulk:'Approve all pending videos from channel “{channel}”? ({n} videos) They will appear to the child immediately.',pendingByLang:'Pending by language',pendingByChannel:'Pending by channel — bulk approve',noPending:'No pending items. 🎉',
pinLangHead:'🔐 Parent PIN and interface language',pinLabel:'Set/change PIN (4–8 digits, leave empty to keep)',uiLangLabel:'Interface language (separate from content language)',motionLabel:'Motion and effects',soundLabel:'Sound effects/speech',schedStart:'Use time starts',schedEnd:'Use time ends',profilesHead:'👧👦 Child profiles (siblings)',channelsHead:'Approved channels and management',videosHead:'Videos on the platform ({n}) — show/hide',childProfileHead:'Child profile (on this device only)',watchTimeHead:'Watch time',agesHead:'Allowed ages',catsHead:'Shown categories',langsHead:'Shown languages',optionsHead:'Options',dataHead:'Data on this device',saveBtn:'Save',closeNoSave:'Close without saving',resetBtn:'Reset to defaults'},
bs:{appTitle:'BOBO platforma',parents:'Za roditelje',navHome:'Početna',navFav:'Omiljeno',navGames:'Igre',navHistory:'Gledano',footerNote:'Odabran sadržaj koji odobravaju roditelji',privacy:'Privatnost',
stepLang:'Jezik',stepAge:'Uzrast',stepCat:'Kategorija',stepWatch:'Gledanje',favAdd:'Dodaj u omiljeno',favRemove:'Ukloni iz omiljenog',soon:'Uskoro — čeka odobrenje kanala od roditelja',play:'Pusti',aboutMin:'oko {n} min',durUnknown:'trajanje nije zabilježeno',pace:'tempo {p}',paceUnknown:'tempo nije klasificirano',withMusic:'🎵 s muzikom',noMusic:'bez muzike',
welcome:'Dobrodošli u BOBO! 🌟',welcomeName:'Zdravo {name}, dobrodošli u BOBO! 🌟',chooseLang:'Prvo izaberite jezik — svaki jezik ima svoj dio.',youHaveStars:'Imaš {n} ⭐',storiesAlways:'🌙 Priče o poslanicima — uvijek ovdje',openStoriesAr:'▶ Otvori priče o poslanicima na arapskom ({n} videa)',videos:'{n} videa',recommendedAge:'⭐ Preporučeno za {age}',recommendedAgeLang:'⭐ Preporučeno za {age} na tvom jeziku',gamesPanel:'🎮 Igre vještina i razmišljanja',gamesDesc:'Memorija, slova, brojevi, oblici, slušanje, pitanja iz priča i učenje Kur’ana napamet — na nivou za uzrast.',playLearn:'🎮 Igraj i uči',worlds:'🦉 BOBO svjetovi',adhkarNote:'🤲 Kratki zikr: «Subhanallahi ve bihamdihi» • «Elhamdulillah» • «Allahu ekber» • prije jela: «Bismillah» — ponavljajte s roditeljima.',approvedVideos:'{n} odobrenih videa',noApprovedYet:'Još nema odobrenog sadržaja — čeka pregled roditelja',dailyPick:'🌞 Izbor dana',memorizeTitle:'🧠 Uči napamet s BOBO-om',memorizeDesc:'Ponavljaj suru ili dovu s roditeljima, pritisni svaki put i skupljaj zvjezdice ⭐',timesOf:'{c} od {t} puta',wellDone:'🏆 Bravo!',repeatedOnce:'🔁 Ponovio/la sam',repeated:'🔁 Ponovljeno',safetyNote:'🛡️ Svaki video roditelji pregledaju i odobre prije nego se pojavi. Nema slobodne pretrage na YouTubeu, komentara, vanjskih linkova, naših reklama ni automatskog sljedećeg videa. Videe s muzikom možete isključiti u postavkama za roditelje.',
ageExactTitle:'🎂 Koliko tačno godina ima vaše dijete?',ageExactDesc:'Unesite uzrast u godinama i mjesecima i BOBO će preporučiti videe i igre koji tačno odgovaraju. Čuva se samo na uređaju.',years:'Godine',months:'Mjeseci',example5:'npr. 5',recommendBtn:'✅ Pokaži šta odgovara',yourChildAge:'Uzrast vašeg djeteta',ageBand:'grupa',suggestedSession:'predložena sesija {n} min',ageAlert:'Unesite uzrast od 1 do 10 godina',yearsWord:'godina',monthsWord:'mjeseci',andWord:'i',
howOld:'Koliko imaš godina?',chooseAgeDesc:'Izaberi uzrast, pa šta želiš gledati na jeziku: {lang}.',continueAge:'▶ Nastavi s posljednjim uzrastom ({age})',collectionsTitle:'🎁 BOBO kolekcije',ageAria:'Uzrast {age}',
whatWatch:'Šta želiš gledati?',yourAge:'Tvoj uzrast',searchLabel:'🔍 Pretražuj samo BOBO biblioteku',searchPh:'npr. sura, namaz, zikr…',searchResults:'Rezultati pretrage u BOBO biblioteci ({n})',noResults:'Ovdje nema rezultata. Probaj drugu riječ ili izaberi kategoriju ispod.',gamesForAge:'🎮 Igre vještina za tvoj uzrast',comingSoon:'Uskoro',forYourAge:'{n} za tvoj uzrast',
listForAge:'{n} videa za tvoj uzrast',listAllLang:'{n} videa — cijela kategorija na tvom jeziku',preparingCat:'Još pripremamo odobrene videe za ovu kategoriju.',subtopics:'Teme kategorije',noVideosHere:'Ovdje još nema videa. Vrati se i izaberi drugu kategoriju.',collectionForAge:'za uzrast {age}',collectionPreparing:'Ova kolekcija se još priprema.',
favTitle:'❤️ Moje omiljeno',favCount:'{n} videa koje voliš',favEmpty:'Pritisni srce 🤍 na bilo kojem videu i pojavit će se ovdje.',historyTitle:'🕘 Nedavno gledano',historySub:'Posljednje što si otvorio/la u BOBO-u',historyEmpty:'Još nisi ništa gledao/la. Izaberi uzrast i počni!',played:'pušteno',clearFromParents:'Obriši historiju u postavkama za roditelje 🔒.',
notAvailable:'Ovaj video trenutno nije dostupan djetetu (odobrenje/uzrast/vrijeme).',loadingPlayer:'Učitavanje plejera…',videoUnavailable:'Video trenutno nije dostupan i izdvojen je za pregled.',timesUpWell:'{msg}, bravo!',restMsg:'Vrijeme za odmor i igru daleko od ekrana. Imaš {n} ⭐',backHome:'🏠 Nazad na početnu',timeLeft:'⏰ Ostalo je {t} vremena za gledanje',resume:'▶ Nastavi',pause:'⏸ Pauziraj',breakAlert:'🌿 Pauza: prošetaj i popij vode, pa pritisni Nastavi.',watchEnded:'Vrijeme za gledanje je završeno',
gamesLocked:'Igre su zaključali roditelji 🔒',boboGames:'🎮 BOBO igre',level:'Nivo',ageWord:'uzrast',allGames:'‹ Sve igre',matchPairs:'Spari iste slike.',moves:'Pokušaji',wonStar:'🏆 Bravo! Osvojio/la si zvjezdicu',newGame:'🔁 Nova igra',memoryCard:'kartica memorije',questionOf:'Pitanje {a} od {b}',score:'Tvoj rezultat',finishedGame:'🏆 Igra je završena!',yourScore:'Tvoj rezultat {a} od {b}',playAgain:'🔁 Igraj ponovo',listenQ:'🔊 Poslušaj pitanje',correctStar:'✅ Tačno! Osvojio/la si zvjezdicu ⭐',correctIs:'❌ Tačno: {x}',countDesc:'Prebroj slike i izaberi tačan broj',pressOrder:'Povuci svaki korak na pravo mjesto 🖐️ ili pritisni korak pa njegovo mjesto.',puzzleHint:'Povuci jedan dio preko drugog da ih zamijeniš 🖐️ ili pritisni dva dijela.',wordHint:'Povuci slova na njihova mjesta da napraviš riječ 🖐️ ili pritisni slovo pa njegovo mjesto.',stepsLabel:'Koraci:',dragMe:'Povuci ili pritisni me',choosePlace:'Izaberi njegovo mjesto 👆',targetPic:'Ciljna slika',newPic:'🔁 Nova slika',newWord:'🔁 Nova riječ',correctContinue:'✅ Tačno, nastavi',thinkNext:'Razmisli: koji je sljedeći korak?',fromStart:'🔁 Ispočetka',
parentsOnly:'🔒 Samo za roditelje',enterPin:'Unesite PIN',enter:'Uđi',cancel:'Otkaži',wrongPin:'Pogrešan PIN',mathGate:'Koliko je {a} + {b}? (nakon ulaska postavite PIN u postavkama)',wrongAnswer:'Pogrešan odgovor',parentSettings:'Postavke za roditelje',parentIntro:'✅ Sada ste u području za roditelje. Ovdje odobravate i upravljate sadržajem: odobreni kanali, prikazivanje/skrivanje svakog videa te kategorije i jezici za dijete. Pritisnite «Sačuvaj» ispod da primijenite promjene.',
reviewCounts:'Pregled sadržaja: ✅ odobreno {a} • ⏳ na čekanju {p} (skriveno od djeteta) • ❌ odbijeno {r} • ⚠️ nedostupno {u}',channelsCounts:'Odobreni kanali: {a} • kandidati za pregled: {c}',dashCat:'Kategorija',dashApproved:'Odobreno',dashPlanned:'U pripremi',dashTotal:'Ukupno odobreno: {a} • planirana mjesta: {p} • zvjezdice djeteta: {s} ⭐ • gledano danas: {w} od {d} minuta.',dashNote:'Videi se prikazuju s odobrenih kanala; možete sakriti bilo koji kanal ili video ispod.',
weeklyTitle:'📊 Sedmični izvještaj (posljednjih 7 dana)',weeklyDesc:'Samo iz lokalne historije ovog uređaja — bez računa i praćenja. Gledanje i zvjezdice bilježe se dan po dan od sada; dani prije početka bilježenja mogu biti nepotpuni.',dayCol:'Dan',watchCol:'Gledano (min)',videosCol:'Videi',gamesCol:'Igre',starsCol:'Nove zvjezdice',total7:'Ukupno (7 dana)',activeDays:'Aktivni dani: {n} od 7',avgWatch:'Prosječno gledanje: {n} min/aktivni dan',topCategory:'Najgledanija kategorija: {c} ({n})',noWeekly:'Još nema zabilježene aktivnosti u posljednjih 7 dana.',todayWord:'danas',
reviewTitle:'⏳ Pregled neodobrenog sadržaja (skriveno od djeteta)',filterLang:'Jezik',filterCat:'Kategorija',filterChannel:'Kanal',allLangs:'Svi jezici',allCats:'Sve kategorije',allChannels:'Svi kanali',searchReview:'Pretraga',searchReviewPh:'naslov, kanal, oznaka…',statusWord:'Status',allStatuses:'Svi statusi',stPending:'⏳ Na čekanju',stApproved:'✅ Odobreno',stRejected:'❌ Odbijeno',stUnavailable:'⚠️ Nedostupno',showingOf:'Prikazano {n} od {t} na čekanju',noReviewMatch:'Nijedna stavka ne odgovara filterima.',approveBtn:'✅ Odobri video i kanal',rejectBtn:'❌ Odbij',backPendingBtn:'↩ Vrati na čekanje',bulkApprove:'✅ Odobri sve videe kanala ({n})',confirmBulk:'Odobriti sve videe na čekanju s kanala «{channel}»? ({n} videa) Odmah će se pojaviti djetetu.',pendingByLang:'Na čekanju po jeziku',pendingByChannel:'Na čekanju po kanalu — odobri sve',noPending:'Nema stavki na čekanju. 🎉',
pinLangHead:'🔐 PIN za roditelje i jezik sučelja',pinLabel:'Postavi/promijeni PIN (4–8 cifara, ostavi prazno da zadržiš)',uiLangLabel:'Jezik sučelja (nezavisno od jezika sadržaja)',motionLabel:'Pokreti i efekti',soundLabel:'Zvučni efekti/govor',schedStart:'Početak vremena korištenja',schedEnd:'Kraj vremena korištenja',profilesHead:'👧👦 Profili djece (braća i sestre)',channelsHead:'Odobreni kanali i upravljanje',videosHead:'Videi na platformi ({n}) — prikaži/sakrij',childProfileHead:'Profil djeteta (samo na uređaju)',watchTimeHead:'Vrijeme gledanja',agesHead:'Dozvoljeni uzrasti',catsHead:'Prikazane kategorije',langsHead:'Prikazani jezici',optionsHead:'Opcije',dataHead:'Podaci na uređaju',saveBtn:'Sačuvaj',closeNoSave:'Zatvori bez čuvanja',resetBtn:'Vrati zadane postavke'}};
Object.assign(I18N.ar,{confirmClear:'متأكد؟ لا يمكن التراجع.',currentProfile:'الملف الحالي',profilesWord:'الملفات',noExtraProfiles:'لا ملفات إضافية',newProfileName:'اسم ملف جديد',addProfile:'إضافة ملف طفل',switchTo:'تبديل إلى {name}',approvedCh:'✅ معتمدة',candidateCh:'⏳ مرشحة',videosInPlatform:'{n} فيديو في المنصة',hiddenNow:'مخفية الآن',uncheckChannelNote:'إلغاء علامة أي قناة يخفي كل فيديوهاتها عن الطفل فوراً بعد الحفظ.',noVideosYet:'لا فيديوهات بعد.',childNameLabel:'اسم الطفل (اختياري)',childAvatarLabel:'صورة الطفل',sessionMin:'الجلسة الواحدة (دقيقة)',dailyLimit:'الحد اليومي (دقيقة)',breakEvery:'فاصل حركة كل (دقيقة، 0 = بدون)',extendSession:'تمديد الجلسة الحالية 10 دقائق',minShort:'د',optCalmOnly:'محتوى هادئ فقط (إخفاء الفيديوهات سريعة الإيقاع)',optMusic:'السماح بفيديوهات فيها موسيقى (اقفلها لو عايز بدون موسيقى بس)',optSearch:'السماح بالبحث داخل مكتبة بوبو فقط',optFav:'إظهار المفضلة',optHist:'إظهار «شاهدت مؤخراً»',optCalm:'الوضع الهادئ (إيقاف الحركات)',optGames:'إظهار ألعاب المهارات والذكاء',optRemember:'تذكّر آخر عمر اختاره الطفل',exportBtn:'تصدير الإعدادات والمفضلة والسجل (JSON)',importLabel:'استيراد ملف إعدادات',clearHistBtn:'مسح سجل المشاهدة والنجوم والتقرير الأسبوعي',clearFavBtn:'مسح المفضلة',embedNote:'الفيديوهات بتضمين رسمي من يوتيوب بلا تحميل ولا إعادة رفع. قد تظهر إعلانات داخل مشغّل يوتيوب حسب القناة — راجعوا ذلك عند الاعتماد.',privacyNote:'لا حسابات ولا تتبع ولا إعلانات من عندنا.',privacyPolicy:'سياسة الخصوصية'});
Object.assign(I18N.sv,{confirmClear:'Är du säker? Kan inte ångras.',currentProfile:'Aktuell profil',profilesWord:'Profiler',noExtraProfiles:'inga extra profiler',newProfileName:'Nytt profilnamn',addProfile:'Lägg till barnprofil',switchTo:'Byt till {name}',approvedCh:'✅ Godkänd',candidateCh:'⏳ Kandidat',videosInPlatform:'{n} videor i plattformen',hiddenNow:'dold nu',uncheckChannelNote:'Att avmarkera en kanal döljer alla dess videor för barnet direkt efter sparning.',noVideosYet:'Inga videor ännu.',childNameLabel:'Barnets namn (valfritt)',childAvatarLabel:'Barnets bild',sessionMin:'En session (minuter)',dailyLimit:'Daglig gräns (minuter)',breakEvery:'Rörelsepaus var (minuter, 0 = ingen)',extendSession:'Förläng aktuell session med 10 minuter',minShort:'min',optCalmOnly:'Endast lugnt innehåll (dölj snabba videor)',optMusic:'Tillåt videor med musik (stäng av för endast utan musik)',optSearch:'Tillåt sökning endast i BOBO-biblioteket',optFav:'Visa favoriter',optHist:'Visa «Senast sett»',optCalm:'Lugnt läge (stoppa rörelser)',optGames:'Visa färdighets- och tankespel',optRemember:'Kom ihåg barnets senaste ålder',exportBtn:'Exportera inställningar, favoriter och historik (JSON)',importLabel:'Importera inställningsfil',clearHistBtn:'Rensa tittarhistorik, stjärnor och veckorapport',clearFavBtn:'Rensa favoriter',embedNote:'Videor bäddas in officiellt från YouTube utan nedladdning eller återuppladdning. Reklam kan visas i YouTube-spelaren beroende på kanal — kontrollera vid godkännande.',privacyNote:'inga konton, ingen spårning, ingen reklam från oss.',privacyPolicy:'Integritetspolicy'});
Object.assign(I18N.en,{confirmClear:'Are you sure? This cannot be undone.',currentProfile:'Current profile',profilesWord:'Profiles',noExtraProfiles:'no extra profiles',newProfileName:'New profile name',addProfile:'Add child profile',switchTo:'Switch to {name}',approvedCh:'✅ Approved',candidateCh:'⏳ Candidate',videosInPlatform:'{n} videos on the platform',hiddenNow:'hidden now',uncheckChannelNote:'Unchecking any channel hides all its videos from the child immediately after saving.',noVideosYet:'No videos yet.',childNameLabel:'Child name (optional)',childAvatarLabel:'Child picture',sessionMin:'Single session (minutes)',dailyLimit:'Daily limit (minutes)',breakEvery:'Movement break every (minutes, 0 = none)',extendSession:'Extend current session by 10 minutes',minShort:'min',optCalmOnly:'Calm content only (hide fast-paced videos)',optMusic:'Allow videos with music (turn off for no-music only)',optSearch:'Allow searching inside the BOBO library only',optFav:'Show favourites',optHist:'Show “Recently watched”',optCalm:'Calm mode (stop motion)',optGames:'Show skill and thinking games',optRemember:'Remember the child’s last chosen age',exportBtn:'Export settings, favourites and history (JSON)',importLabel:'Import settings file',clearHistBtn:'Clear watch history, stars and weekly report',clearFavBtn:'Clear favourites',embedNote:'Videos use official YouTube embedding with no downloading or re-uploading. Ads may appear inside the YouTube player depending on the channel — check this when approving.',privacyNote:'no accounts, no tracking, no ads from us.',privacyPolicy:'Privacy policy'});
Object.assign(I18N.bs,{confirmClear:'Jeste li sigurni? Ne može se poništiti.',currentProfile:'Trenutni profil',profilesWord:'Profili',noExtraProfiles:'nema dodatnih profila',newProfileName:'Ime novog profila',addProfile:'Dodaj profil djeteta',switchTo:'Prebaci na {name}',approvedCh:'✅ Odobren',candidateCh:'⏳ Kandidat',videosInPlatform:'{n} videa na platformi',hiddenNow:'sada skriveno',uncheckChannelNote:'Uklanjanje oznake kanala odmah nakon čuvanja skriva sve njegove videe od djeteta.',noVideosYet:'Još nema videa.',childNameLabel:'Ime djeteta (opcionalno)',childAvatarLabel:'Slika djeteta',sessionMin:'Jedna sesija (minuta)',dailyLimit:'Dnevna granica (minuta)',breakEvery:'Pauza za kretanje svakih (minuta, 0 = bez)',extendSession:'Produži trenutnu sesiju za 10 minuta',minShort:'min',optCalmOnly:'Samo miran sadržaj (sakrij brze videe)',optMusic:'Dozvoli videe s muzikom (isključi za samo bez muzike)',optSearch:'Dozvoli pretragu samo u BOBO biblioteci',optFav:'Prikaži omiljeno',optHist:'Prikaži «Nedavno gledano»',optCalm:'Mirni režim (zaustavi pokrete)',optGames:'Prikaži igre vještina i razmišljanja',optRemember:'Zapamti posljednji uzrast djeteta',exportBtn:'Izvezi postavke, omiljeno i historiju (JSON)',importLabel:'Uvezi datoteku postavki',clearHistBtn:'Obriši historiju gledanja, zvjezdice i sedmični izvještaj',clearFavBtn:'Obriši omiljeno',embedNote:'Videi koriste službeno YouTube ugrađivanje bez preuzimanja ili ponovnog postavljanja. Reklame se mogu pojaviti u YouTube plejeru ovisno o kanalu — provjerite pri odobravanju.',privacyNote:'bez računa, praćenja i naših reklama.',privacyPolicy:'Politika privatnosti'});
const uiLang=()=>I18N[settings.uiLang]?settings.uiLang:'ar';
const t=(k,v={})=>{let s=(I18N[uiLang()]&&I18N[uiLang()][k])||I18N.ar[k]||k;
 for(const key in v)s=s.split('{'+key+'}').join(v[key]);return s};
const CAT_I18N={quran:{sv:'Koranen',en:'Holy Qur’an',bs:'Kur’an'},stories:{sv:'Profeternas berättelser',en:'Stories of the Prophets',bs:'Priče o poslanicima'},seerah:{sv:'Profetens liv (sira)',en:'The Prophet’s Seerah',bs:'Sira Poslanika'},prayer:{sv:'Tvagning och bön',en:'Wudu and Prayer',bs:'Abdest i namaz'},adhkar:{sv:'Dhikr och duor',en:'Adhkar and Duas',bs:'Zikr i dove'},akhlaq:{sv:'Goda vanor och moral',en:'Manners and Morals',bs:'Lijepo ponašanje'},nasheed:{sv:'Nasheeder utan musik',en:'Nasheeds without music',bs:'Ilahije bez muzike'},arabic:{sv:'Arabiska bokstäver och ord',en:'Arabic letters and words',bs:'Arapska slova i riječi'},ramadan:{sv:'Ramadan och högtider',en:'Ramadan and occasions',bs:'Ramazan i prilike'},learn:{sv:'Lär och upptäck',en:'Learn and discover',bs:'Uči i otkrivaj'}};
const CAT_DESC_I18N={quran:{sv:'Recitation och memorering av korta suror, lugnt och tydligt',en:'Recitation and memorisation of short surahs, clear and calm',bs:'Učenje i pamćenje kratkih sura, jasno i mirno'},stories:{sv:'Profeternas berättelser på ett sätt som passar åldern',en:'Stories of the Prophets told in an age-appropriate way',bs:'Priče o poslanicima na način primjeren uzrastu'},seerah:{sv:'Händelser ur Profetens ﷺ liv, moral och barmhärtighet',en:'Moments from the life, character and mercy of the Prophet ﷺ',bs:'Događaji iz života, morala i milosti Poslanika ﷺ'},prayer:{sv:'Lär tvagning och bön steg för steg genom att härma',en:'Learn wudu and prayer step by step by imitation',bs:'Uči abdest i namaz korak po korak oponašanjem'},adhkar:{sv:'Morgon-, kvälls- och sov-dhikr och korta dagliga duor',en:'Morning, evening and bedtime adhkar and short daily duas',bs:'Jutarnji, večernji i zikr prije spavanja i kratke dnevne dove'},akhlaq:{sv:'Ärlighet, respekt för föräldrar, renlighet och att dela',en:'Honesty, kindness to parents, cleanliness and sharing',bs:'Iskrenost, poštovanje roditelja, čistoća i dijeljenje'},nasheed:{sv:'Barnnasheeder med bara röster — som standard utan instrument',en:'Children’s nasheeds with voices only — no instruments by default',bs:'Dječije ilahije samo glasom — bez instrumenata po zadanim postavkama'},arabic:{sv:'Arabiska bokstäver och ord från Koranen och vardagen',en:'Arabic letters and words from the Qur’an and daily life',bs:'Arapska slova i riječi iz Kur’ana i svakodnevnog života'},ramadan:{sv:'Ramadan, eid och hajj för barn',en:'Ramadan, Eid and Hajj for children',bs:'Ramazan, Bajram i hadž za djecu'},learn:{sv:'Bokstäver, siffror, färger och upptäckter',en:'Letters, numbers, colours and discovery',bs:'Slova, brojevi, boje i otkrivanje'}};
const catName=c=>c?((CAT_I18N[c.id]&&CAT_I18N[c.id][uiLang()])||c.name):'';
const catDesc=c=>c?((CAT_DESC_I18N[c.id]&&CAT_DESC_I18N[c.id][uiLang()])||c.desc||''):'';
const AGE_I18N={'1-3':{sv:['1–3 år','Stora bilder, lugna ljud och mycket korta videor','Korta sessioner: 5–10 min, alltid med föräldrar',['Lyssna på Koranen och kort dhikr','Lära de första orden','Lugn före sömnen']],en:['1–3 years','Big pictures, calm sounds and very short videos','Short sessions: 5–10 min, always with parents',['Hearing the Qur’an and short adhkar','Learning first words','Calm before sleep']],bs:['1–3 godine','Velike slike, mirni zvukovi i vrlo kratki videi','Kratke sesije: 5–10 min, uvijek s roditeljima',['Slušanje Kur’ana i kratkog zikra','Učenje prvih riječi','Mir prije spavanja']]},
'4-6':{sv:['4–6 år','Korta suror, berättelser, tvagning och bön, dagliga vanor','Sessioner: 10–20 min med rörelsepauser',['Memorera korta suror','Lära tvagning och bön genom att härma','Profetberättelser och moral']],en:['4–6 years','Short surahs, stories, wudu and prayer, daily manners','Sessions: 10–20 min with movement breaks',['Memorising short surahs','Learning wudu and prayer by imitation','Prophet stories and morals']],bs:['4–6 godina','Kratke sure, priče, abdest i namaz, svakodnevne navike','Sesije: 10–20 min s pauzama za kretanje',['Pamćenje kratkih sura','Učenje abdesta i namaza oponašanjem','Priče o poslanicima i moral']]},
'7-10':{sv:['7–10 år','Profetberättelser, sira, memorering och djupare förståelse','Sessioner: 20–30 min med samtal efteråt',['Förstå korta surors betydelser','Siran och profetberättelserna','Fullständiga dagliga dhikr och duor']],en:['7–10 years','Prophet stories, seerah, memorisation and deeper understanding','Sessions: 20–30 min with discussion afterwards',['Understanding short surahs’ meanings','The Seerah and Prophet stories','Complete daily adhkar and duas']],bs:['7–10 godina','Priče o poslanicima, sira, pamćenje i dublje razumijevanje','Sesije: 20–30 min s razgovorom poslije',['Razumijevanje značenja kratkih sura','Sira i priče o poslanicima','Potpun svakodnevni zikr i dove']]}};
const ageLabel=a=>a?((AGE_I18N[a.id]&&AGE_I18N[a.id][uiLang()]&&AGE_I18N[a.id][uiLang()][0])||a.label):'';
const ageDesc=a=>a?((AGE_I18N[a.id]&&AGE_I18N[a.id][uiLang()]&&AGE_I18N[a.id][uiLang()][1])||a.desc||''):'';
const ageSession=a=>a?((AGE_I18N[a.id]&&AGE_I18N[a.id][uiLang()]&&AGE_I18N[a.id][uiLang()][2])||a.session||''):'';
const ageGoals=a=>a?((AGE_I18N[a.id]&&AGE_I18N[a.id][uiLang()]&&AGE_I18N[a.id][uiLang()][3])||a.goals||[]):[];
const COL_I18N={morning:{sv:['Min morgon med BOBO','Kort dhikr och recitation för dagens början'],en:['My morning with BOBO','Short adhkar and recitation to start the day'],bs:['Moje jutro s BOBO-om','Kratak zikr i učenje za početak dana']},bedtime:{sv:['Före sömnen','Lugn recitation, dhikr och lugn nasheed'],en:['Before sleep','Calm recitation, adhkar and a gentle nasheed'],bs:['Prije spavanja','Mirno učenje, zikr i nježna ilahija']},'first-surahs':{sv:['Första surorna jag memorerar','Korta suror med lugn upprepning'],en:['First surahs I memorise','Short surahs with calm repetition'],bs:['Prve sure koje učim napamet','Kratke sure uz mirno ponavljanje']},prophets:{sv:['Profeternas berättelser','En ny del varje gång'],en:['Stories of the Prophets','A new episode each time'],bs:['Priče o poslanicima','Nova epizoda svaki put']},'prayer-steps':{sv:['Jag lär mig bönen','Tvagning och bön steg för steg'],en:['I learn prayer','Wudu and prayer step by step'],bs:['Učim namaz','Abdest i namaz korak po korak']},manners:{sv:['Mina fina vanor','Ärlighet, respekt, renlighet och att dela'],en:['My beautiful manners','Honesty, kindness, cleanliness and sharing'],bs:['Moje lijepo ponašanje','Iskrenost, dobrota, čistoća i dijeljenje']},little:{sv:['De små först','Kort och lugnt för våra yngsta vänner'],en:['Little ones first','Short and calm for our youngest friends'],bs:['Najmlađi prvo','Kratko i mirno za naše najmlađe prijatelje']},'ramadan-pack':{sv:['Ramadan med BOBO','Ramadan, eid och hajj för barn'],en:['Ramadan with BOBO','Ramadan, Eid and Hajj for children'],bs:['Ramazan s BOBO-om','Ramazan, Bajram i hadž za djecu']}};
const colName=c=>c?((COL_I18N[c.id]&&COL_I18N[c.id][uiLang()]&&COL_I18N[c.id][uiLang()][0])||c.name):'';
const colDesc=c=>c?((COL_I18N[c.id]&&COL_I18N[c.id][uiLang()]&&COL_I18N[c.id][uiLang()][1])||c.desc||''):'';

Object.assign(I18N.ar,{orderDone:'🏆 أحسنت! رتّبت كل الخطوات صح',puzzleDone:'🏆 كملت الصورة! أحسنت',puzzleArrange:'رتّب القطع زي الصورة الهدف',wordGhost:' الحرف الباهت يساعدك.',wordDone:'🏆 كوّنت كلمة «{w}» أحسنت!',wordBuilt:'الكلمة: {w}',mazeHint:'ساعد بوبو 🦉 يوصل للمسجد 🕌: اضغط مربعاً مجاوراً',mazeDone:'🏆 وصلت المسجد!',mazeBlocked:'الطريق ده مقفول 🌴',vmemTest:'أنا حفظت، اختبرني',vmemOrder:'اضغط بنفس الترتيب: {x}',vmemStrong:'🏆 ذاكرة قوية!',vmemRetry:'حاول مرة أخرى',newBtn:'🔁 جديد',slotLabel:'المكان {n}',emptyWord:'فارغ',returnSwap:'اضغط للإرجاع أو اسحب للتبديل',pieceLabel:'قطعة {x}',letterPlace:'مكان الحرف {n}',letterLabel:'حرف {x}',orderWrong:'مش هنا 🤔 فكّر: إيه الخطوة رقم {n}؟',orderPicked:'اخترت «{x}» — اضغط مكانها الصحيح 👆',orderReturned:'رجّعت الخطوة، حطها في مكانها',orderSwap:'في خطوات مش في مكانها، بدّلها 🔄',orderContinue:'حطيتها، كمّل الباقي',wordWrong:'مش هنا 🤔 دور على حرف «{x}»',wordPicked:'اخترت حرف «{x}» — اضغط مكانه 👆',wordReturned:'رجّعت الحرف، حطه في مكانه الصح',wordSwap:'قربت! في حروف مش في مكانها، بدّلها 🔄',wordContinue:'حطيت الحرف، كمّل الكلمة',scoreLine:'نتيجتك {n}'});
Object.assign(I18N.sv,{orderDone:'🏆 Bra! Du ordnade alla steg rätt',puzzleDone:'🏆 Bilden är klar! Bra!',puzzleArrange:'Ordna bitarna som målbilden',wordGhost:' Den bleka bokstaven hjälper dig.',wordDone:'🏆 Du bildade ordet «{w}»!',wordBuilt:'Ordet: {w}',mazeHint:'Hjälp BOBO 🦉 till moskén 🕌: tryck på en ruta bredvid',mazeDone:'🏆 Du kom till moskén!',mazeBlocked:'Den vägen är stängd 🌴',vmemTest:'Jag minns, testa mig',vmemOrder:'Tryck i samma ordning: {x}',vmemStrong:'🏆 Starkt minne!',vmemRetry:'Försök igen',newBtn:'🔁 Ny',slotLabel:'Plats {n}',emptyWord:'tom',returnSwap:'Tryck för att ta tillbaka eller dra för att byta',pieceLabel:'bit {x}',letterPlace:'Bokstavsplats {n}',letterLabel:'bokstav {x}',orderWrong:'Inte här 🤔 Tänk: vilket är steg {n}?',orderPicked:'Du valde «{x}» — tryck på rätt plats 👆',orderReturned:'Steget togs tillbaka, sätt det på rätt plats',orderSwap:'Några steg är på fel plats, byt dem 🔄',orderContinue:'Placad, fortsätt med resten',wordWrong:'Inte här 🤔 Leta efter bokstaven «{x}»',wordPicked:'Du valde bokstaven «{x}» — tryck på dess plats 👆',wordReturned:'Bokstaven togs tillbaka, sätt den rätt',wordSwap:'Nära! Några bokstäver är fel, byt dem 🔄',wordContinue:'Bokstaven är placerad, fortsätt ordet',scoreLine:'Din poäng {n}'});
Object.assign(I18N.en,{orderDone:'🏆 Well done! You ordered all the steps correctly',puzzleDone:'🏆 Picture complete! Well done',puzzleArrange:'Arrange the pieces like the target picture',wordGhost:' The pale letter helps you.',wordDone:'🏆 You made the word “{w}”!',wordBuilt:'Word: {w}',mazeHint:'Help BOBO 🦉 reach the mosque 🕌: tap a neighbouring square',mazeDone:'🏆 You reached the mosque!',mazeBlocked:'That path is blocked 🌴',vmemTest:'I remember, test me',vmemOrder:'Tap in the same order: {x}',vmemStrong:'🏆 Strong memory!',vmemRetry:'Try again',newBtn:'🔁 New',slotLabel:'Place {n}',emptyWord:'empty',returnSwap:'Tap to return or drag to swap',pieceLabel:'piece {x}',letterPlace:'Letter place {n}',letterLabel:'letter {x}',orderWrong:'Not here 🤔 Think: what is step {n}?',orderPicked:'You chose “{x}” — tap its correct place 👆',orderReturned:'Step returned, put it in its place',orderSwap:'Some steps are in the wrong place, swap them 🔄',orderContinue:'Placed, keep going',wordWrong:'Not here 🤔 Look for the letter “{x}”',wordPicked:'You chose the letter “{x}” — tap its place 👆',wordReturned:'Letter returned, put it in the right place',wordSwap:'Close! Some letters are misplaced, swap them 🔄',wordContinue:'Letter placed, finish the word',scoreLine:'Your score {n}'});
Object.assign(I18N.bs,{orderDone:'🏆 Bravo! Poredao/la si sve korake tačno',puzzleDone:'🏆 Slika je gotova! Bravo',puzzleArrange:'Posloži dijelove kao ciljnu sliku',wordGhost:' Blijedo slovo ti pomaže.',wordDone:'🏆 Napravio/la si riječ «{w}»!',wordBuilt:'Riječ: {w}',mazeHint:'Pomozi BOBO-u 🦉 da stigne do džamije 🕌: pritisni susjedno polje',mazeDone:'🏆 Stigao/la si do džamije!',mazeBlocked:'Taj put je zatvoren 🌴',vmemTest:'Zapamtio/la sam, testiraj me',vmemOrder:'Pritisni istim redoslijedom: {x}',vmemStrong:'🏆 Jako pamćenje!',vmemRetry:'Pokušaj ponovo',newBtn:'🔁 Novo',slotLabel:'Mjesto {n}',emptyWord:'prazno',returnSwap:'Pritisni za vraćanje ili povuci za zamjenu',pieceLabel:'dio {x}',letterPlace:'Mjesto slova {n}',letterLabel:'slovo {x}',orderWrong:'Nije ovdje 🤔 Razmisli: koji je korak {n}?',orderPicked:'Izabrao/la si «{x}» — pritisni pravo mjesto 👆',orderReturned:'Korak je vraćen, stavi ga na mjesto',orderSwap:'Neki koraci su na pogrešnom mjestu, zamijeni ih 🔄',orderContinue:'Stavljeno, nastavi',wordWrong:'Nije ovdje 🤔 Traži slovo «{x}»',wordPicked:'Izabrao/la si slovo «{x}» — pritisni njegovo mjesto 👆',wordReturned:'Slovo je vraćeno, stavi ga na pravo mjesto',wordSwap:'Blizu! Neka slova su pogrešna, zamijeni ih 🔄',wordContinue:'Slovo je stavljeno, dovrši riječ',scoreLine:'Tvoj rezultat {n}'});
const GAME_I18N={memory:{ar:['لعبة الذاكرة','طابق الصور'],sv:['Minnesspel','Para bilder'],en:['Memory game','Match the pictures'],bs:['Igra memorije','Spari slike']},letters:{ar:['الحروف والكلمات','حرف وكلمة'],sv:['Bokstäver och ord','Bokstav och ord'],en:['Letters and words','Letter and word'],bs:['Slova i riječi','Slovo i riječ']},count:{ar:['العدّ والأرقام','عدّ واختر'],sv:['Räkning och siffror','Räkna och välj'],en:['Counting and numbers','Count and choose'],bs:['Brojanje i brojevi','Prebroj i izaberi']},shapes:{ar:['الأشكال والألوان','ميّز الشكل'],sv:['Former och färger','Känn igen formen'],en:['Shapes and colours','Spot the shape'],bs:['Oblici i boje','Prepoznaj oblik']},listen:{ar:['اسمع وافهم','استماع ولغة'],sv:['Lyssna och förstå','Lyssning och språk'],en:['Listen and understand','Listening and language'],bs:['Slušaj i razumij','Slušanje i jezik']},story:{ar:['أسئلة قصص الأنبياء','فهم القصة'],sv:['Frågor om profetberättelser','Förstå berättelsen'],en:['Prophet story questions','Understand the story'],bs:['Pitanja o pričama poslanika','Razumij priču']},quran:{ar:['احفظ مع بوبو','حفظ قصار السور'],sv:['Memorera med BOBO','Korta suror'],en:['Memorise with BOBO','Short surahs'],bs:['Uči napamet s BOBO-om','Kratke sure']},puzzle:{ar:['تركيب الصور','رتّب القطع'],sv:['Bildpussel','Ordna bitarna'],en:['Picture puzzle','Arrange the pieces'],bs:['Slagalica','Posloži dijelove']},sound:{ar:['مطابقة الأصوات','صوت وصورة'],sv:['Para ljud','Ljud och bild'],en:['Match the sounds','Sound and picture'],bs:['Spari zvukove','Zvuk i slika']},word:{ar:['ترتيب الحروف','كوّن كلمة'],sv:['Ordna bokstäver','Bild ett ord'],en:['Arrange letters','Make a word'],bs:['Posloži slova','Napravi riječ']},harakat:{ar:['الحروف بالحركات','فتحة وضمة وكسرة'],sv:['Bokstäver med harakat','Fatha, damma, kasra'],en:['Letters with harakat','Fatha, damma, kasra'],bs:['Slova s harakatima','Fetha, damma, kesra']},math:{ar:['جمع وطرح','أرقام ممتعة'],sv:['Addition och subtraktion','Roliga siffror'],en:['Add and subtract','Fun numbers'],bs:['Sabiranje i oduzimanje','Zabavni brojevi']},pattern:{ar:['الأنماط','ما التالي؟'],sv:['Mönster','Vad kommer sedan?'],en:['Patterns','What comes next?'],bs:['Obrasci','Šta je sljedeće?']},diff:{ar:['اكتشف الاختلاف','ملاحظة بصرية'],sv:['Hitta skillnaden','Visuell uppmärksamhet'],en:['Spot the difference','Visual attention'],bs:['Pronađi razliku','Vizuelna pažnja']},order:{ar:['ترتيب أحداث القصة','تسلسل منطقي'],sv:['Ordna berättelsen','Logisk ordning'],en:['Order the story','Logical sequence'],bs:['Poredaj priču','Logičan redoslijed']},maze:{ar:['المتاهة','تفكير منطقي'],sv:['Labyrint','Logiskt tänkande'],en:['Maze','Logical thinking'],bs:['Lavirint','Logičko razmišljanje']},vmemory:{ar:['الذاكرة البصرية','تذكّر الصور'],sv:['Visuellt minne','Kom ihåg bilderna'],en:['Visual memory','Remember the pictures'],bs:['Vizuelna memorija','Zapamti slike']},wudu:{ar:['ترتيب الوضوء','خطوات الوضوء'],sv:['Tvagningens ordning','Tvagningens steg'],en:['Wudu order','Steps of wudu'],bs:['Redoslijed abdesta','Koraci abdesta']},prayer:{ar:['تعلّم الصلاة','خطوات تدريجية'],sv:['Lär dig bönen','Steg för steg'],en:['Learn prayer','Step by step'],bs:['Uči namaz','Korak po korak']},prophets:{ar:['مسابقة الأنبياء','أسماء وقصص'],sv:['Profetquiz','Namn och berättelser'],en:['Prophets quiz','Names and stories'],bs:['Kviz o poslanicima','Imena i priče']},manners:{ar:['الأخلاق اليومية','مواقف وآداب'],sv:['Vardagsmoral','Situationer och vanor'],en:['Daily manners','Situations and etiquette'],bs:['Svakodnevno ponašanje','Situacije i bonton']},langs:{ar:['كلمات اللغات الأربع','عربي سويدي إنجليزي بوسني'],sv:['Ord på fyra språk','Arabiska, svenska, engelska, bosniska'],en:['Words in four languages','Arabic, Swedish, English, Bosnian'],bs:['Riječi na četiri jezika','Arapski, švedski, engleski, bosanski']}};
const GAME_HINT={ar:'اتبع التعليمات على الشاشة، واضغط الإجابة الصحيحة بهدوء.',sv:'Följ instruktionerna på skärmen och tryck lugnt på rätt svar.',en:'Follow the instructions on screen and calmly tap the correct answer.',bs:'Prati upute na ekranu i mirno dodirni tačan odgovor.'};
window.gameHint=()=>GAME_HINT[uiLang()]||GAME_HINT.ar;
const gameName=id=>(GAME_I18N[id]&&(GAME_I18N[id][uiLang()]||GAME_I18N[id].ar)||[id,''])[0];
const gameDesc=id=>(GAME_I18N[id]&&(GAME_I18N[id][uiLang()]||GAME_I18N[id].ar)||[id,''])[1];
const WORLD_I18N={quran:{ar:'عالم القرآن',sv:'Koranens värld',en:'Qur’an World',bs:'Svijet Kur’ana'},stories:{ar:'عالم قصص الأنبياء',sv:'Profetberättelsernas värld',en:'Prophet Stories World',bs:'Svijet priča o poslanicima'},learn:{ar:'عالم الحروف والكلمات',sv:'Bokstävernas värld',en:'Letters and Words World',bs:'Svijet slova i riječi'},games:{ar:'عالم الذكاء والألعاب',sv:'Tänkandets och spelens värld',en:'Thinking and Games World',bs:'Svijet razmišljanja i igara'},manners:{ar:'عالم الأخلاق',sv:'Moralens värld',en:'Manners World',bs:'Svijet lijepog ponašanja'},adhkar:{ar:'عالم الاسترخاء وقبل النوم',sv:'Lugn och före sömnen',en:'Calm and Bedtime World',bs:'Svijet mira i prije spavanja'}};
const worldName=w=>(WORLD_I18N[w]&&(WORLD_I18N[w][uiLang()]||WORLD_I18N[w].ar))||w;
function applyUiLang(){const l=uiLang();document.documentElement.lang=l;
 document.documentElement.dir=l==='ar'?'rtl':'ltr';document.title='BOBO Kids — '+t('appTitle');
 const h=document.getElementById('appTitle');if(h)h.textContent=t('appTitle');
 const pb=document.getElementById('parentBtn');if(pb){pb.textContent='🔒 '+t('parents');pb.setAttribute('aria-label',t('parentSettings'))}
 const nav={home:'navHome',favourites:'navFav',games:'navGames',history:'navHistory',parents:'parents'};
 document.querySelectorAll('.bottomNav button').forEach(b=>{const s=b.querySelector('span');
  if(s&&nav[b.dataset.view])s.textContent=t(nav[b.dataset.view])});
 const fn=document.getElementById('footerNote');if(fn)fn.textContent=t('footerNote');
 const pl=document.getElementById('privacyLink');if(pl)pl.textContent=t('privacy');
 const nv=document.querySelector('.bottomNav');if(nv)nv.setAttribute('aria-label',t('navHome'))}
/* سجل يومي محلي: { 'YYYY-MM-DD': {watchSeconds,gamePlays,starsEarned,memorizeRepeats,videos:[],categories:{}} } */
const dayKeyOf=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
let daily=store('bobo-daily',null);
if(!daily||typeof daily!=='object'){daily={};
 /* ترحيل أول مرة من السجل/مشاهدة اليوم الموجودين، بلا اختراع ثوانٍ أو نجوم ماضية */
 for(const h of history){if(!h||!h.at)continue;const k=dayKeyOf(new Date(h.at));
  const d=daily[k]=daily[k]||{watchSeconds:0,gamePlays:0,starsEarned:0,memorizeRepeats:0,videos:[],categories:{}};
  if(h.key&&!d.videos.includes(h.key)){d.videos.push(h.key);
   if(h.category)d.categories[h.category]=(d.categories[h.category]||0)+1}}
 if(todayWatch.seconds>0){const k=todayKey();
  const d=daily[k]=daily[k]||{watchSeconds:0,gamePlays:0,starsEarned:0,memorizeRepeats:0,videos:[],categories:{}};
  d.watchSeconds=Math.max(d.watchSeconds,todayWatch.seconds)}}
function dayRec(key=todayKey()){if(!daily[key]){daily[key]={watchSeconds:0,gamePlays:0,starsEarned:0,memorizeRepeats:0,videos:[],categories:{}};
  const keys=Object.keys(daily).sort();while(keys.length>60)delete daily[keys.shift()]}
 const d=daily[key];d.videos=d.videos||[];d.categories=d.categories||{};return d}
function earnStars(n=1){stars+=n;dayRec().starsEarned+=n;saveLists()}


function applyCalm(){document.body.classList.toggle('calm',!!settings.calm)}
function save(){localStorage.setItem('bobo-settings',JSON.stringify(settings))}
function saveLists(){localStorage.setItem('bobo-favourites',JSON.stringify(favourites));
  localStorage.setItem('bobo-history',JSON.stringify(history.slice(0,60)));
  localStorage.setItem('bobo-stars',JSON.stringify(stars));
  localStorage.setItem('bobo-today',JSON.stringify(todayWatch));
  localStorage.setItem('bobo-daily',JSON.stringify(daily))}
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
 /* قيود الأهل دائماً: حتى بلا عمر دقيق وبلا اختيار عمر (المفضلة/الرئيسية/البحث) */
 if(!v.ages.some(x=>settings.ages.includes(x)))return false;
 const exact=settings.exactYears!=null?bandFor(settings.exactYears):null;
 if(exact&&(!v.ages.includes(exact)||!settings.ages.includes(exact)))return false;
 const a=o.age!==undefined?o.age:age; if(a&&!v.ages.includes(a))return false;
 if(a&&!settings.ages.includes(a))return false;
 const l=o.lang!==undefined?o.lang:lang; if(l&&(v.lang||'ar')!==l)return false;
 if(!settings.langs.includes(v.lang||'ar'))return false;
 if(settings.cats&&!settings.cats.includes(v.category))return false;
 if(!settings.nasheedMusic&&v.music)return false;
 if((settings.calmOnly||settings.calm)&&v.pace==='fast')return false;
 if(settings.blockedChannels.includes(v.channel)||settings.disabledVideos.includes(v.id))return false;
 if(!o.ignoreTime){rolloverDay();if(sessionLeftNow()<=0)return false;if(todayWatch.seconds>=settings.dailyMinutes*60)return false;
  if(settings.scheduleStart&&settings.scheduleEnd){const now=new Date(),hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
   const inWin=settings.scheduleStart<=settings.scheduleEnd?(hm>=settings.scheduleStart&&hm<=settings.scheduleEnd):(hm>=settings.scheduleStart||hm<=settings.scheduleEnd);
   if(!inWin)return false}}
 return true}
const allowed=v=>canPlay(v,{age:null,lang:null,ignoreTime:true});
const exactBand=()=>settings.exactYears!=null?bandFor(settings.exactYears):age;
const inLang=v=>!lang||(v.lang||'ar')===lang;
const visibleCats=()=>CATS.filter(c=>!settings.cats||settings.cats.includes(c.id));
const approvedIn=(a,cid)=>VIDS.filter(v=>!v.placeholder&&inLang(v)&&v.category===cid&&v.ages.includes(a)&&allowed(v)).length;
const plannedIn=(a,cid)=>VIDS.filter(v=>v.placeholder&&inLang(v)&&v.category===cid&&v.ages.includes(a)&&allowed(v)).length;
const totalApproved=()=>VIDS.filter(v=>!v.placeholder&&reviewStatus(v)==='approved').length;
const isFav=v=>favourites.includes(keyOf(v));

function setNav(){document.querySelectorAll('.bottomNav button').forEach(b=>
  b.setAttribute('aria-pressed',String(b.dataset.view===view)))}
function steps(n){const s=['1 '+t('stepLang'),'2 '+t('stepAge'),'3 '+t('stepCat'),'4 '+t('stepWatch')];
  return `<div class="steps" aria-hidden="true">${s.map((x,i)=>`<span class="${i+1===n?'on':''}">${x}</span>`).join('')}</div>`}
function crumbs(){const p=[`<button class="crumb" onclick="goHome()">🏠 ${t('stepLang')}</button>`];
  if(lang)p.push(`<button class="crumb" onclick="pickLang('${lang}')">${langOf(lang)?.emoji||''} ${esc(langOf(lang)?.native||lang)}</button>`);
  if(age)p.push(`<button class="crumb" onclick="cats()">${esc(ageLabel(ageOf(age))||age)}</button>`);
  if(cat)p.push(`<span class="crumb on">${esc(catName(catOf(cat)))}</span>`);
  return `<nav class="crumbs" aria-label="${t('navHome')}">${p.join('<span aria-hidden="true">‹</span>')}</nav>`}
function favBtn(v){return `<button class="fav ${isFav(v)?'on':''}" aria-pressed="${isFav(v)}"
  aria-label="${isFav(v)?t('favRemove'):t('favAdd')}: ${esc(v.title)}"
  onclick="toggleFav('${esc(keyOf(v))}')">${isFav(v)?'❤️':'🤍'}</button>`}
function videoCard(v,i){const c=catOf(v.category);
  return `<article class="video"><div class="vhead"><h3>${esc(v.title)}</h3>${favBtn(v)}</div>
  ${v.placeholder
    ?`<div class="thumb soon-thumb" aria-hidden="true">${c?c.emoji:'🌙'}</div>
      <p class="soon">${t('soon')}</p>`
    :`<button class="thumb" onclick="play(this,'${esc(v.id)}')" aria-label="${t('play')} ${esc(v.title)}">
      <span class="thumbArt" aria-hidden="true">${c?c.emoji:'🌙'}</span><span class="play">▶</span></button>
      <p class="meta">${esc(v.channel||'')}</p>`}
  <p class="meta">${langOf(v.lang||'ar')?langOf(v.lang||'ar').emoji+' '+esc(langOf(v.lang||'ar').native)+' • ':''}${c?c.emoji+' '+esc(catName(c)):''}${v.minutes?' • '+t('aboutMin',{n:v.minutes}):' • '+t('durUnknown')}${v.pace?' • '+t('pace',{p:esc(v.pace)}):' • '+t('paceUnknown')}${v.music?' • '+t('withMusic'):' • '+t('noMusic')}
  • ${v.ages.map(a=>esc(ageLabel(ageOf(a))||a)).join('، ')}</p>
  ${v.tags&&v.tags.length?`<p class="tags">${v.tags.map(tg=>`<span>${esc(tg)}</span>`).join('')}</p>`:''}
  </article>`}
function recordHistory(v,played){const k=keyOf(v);
  history=[{key:k,title:v.title,category:v.category,at:Date.now(),played:!!played},
           ...history.filter(h=>h.key!==k)].slice(0,60);
  const d=dayRec();if(!d.videos.includes(k)){d.videos.push(k);
   if(v.category)d.categories[v.category]=(d.categories[v.category]||0)+1}
  saveLists()}
window.toggleFav=k=>{favourites=favourites.includes(k)?favourites.filter(x=>x!==k):[k,...favourites];
  saveLists();render()};
window.goHome=()=>{view='home';lang=null;age=null;cat=null;sub=null;query='';render()};
window.pickLang=l=>{lang=l;cat=null;sub=null;query='';if(settings.exactYears!=null){age=bandFor(settings.exactYears);view='cats'}else{age=null;view='ages'}render()};
window.goFavourites=()=>{view='favourites';render()};
window.goHistory=()=>{view='history';render()};

function dailyPick(){const pool=VIDS.filter(v=>!v.placeholder&&allowed(v)&&inLang(v)&&(!exactBand()||v.ages.includes(exactBand())));
  if(!pool.length)return null;
  const seed=[...todayKey()].reduce((s,ch)=>s+ch.charCodeAt(0),0);
  return pool[seed%pool.length]}


const bandFor=y=>y<=3?'1-3':y<=6?'4-6':'7-10';
const exactAgeLabel=()=>settings.exactYears==null?'':`${settings.exactYears} ${t('yearsWord')}${settings.exactMonths?` ${t('andWord')}${settings.exactMonths} ${t('monthsWord')}`:''}`;
const sessionFor=y=>y<=2?10:y<=3?15:y<=6?20:y<=8?30:40;
function ageForm(){return `<section class="panel ageExact"><h2>${t('ageExactTitle')}</h2>
<p class="note">${t('ageExactDesc')}</p>
<div class="ageInputs"><label>${t('years')}<input id="exactY" type="number" min="1" max="10" value="${settings.exactYears??''}" placeholder="${t('example5')}"></label>
<label>${t('months')}<input id="exactM" type="number" min="0" max="11" value="${settings.exactMonths||0}"></label>
<button class="btn ageSave" onclick="saveExactAge()">${t('recommendBtn')}</button></div>
${settings.exactYears!=null?`<p class="note">${t('yourChildAge')}: <strong>${exactAgeLabel()}</strong> • ${t('ageBand')} ${ageLabel(ageOf(bandFor(settings.exactYears)))} • ${t('suggestedSession',{n:sessionFor(settings.exactYears)})}</p>`:''}</section>`}
window.saveExactAge=()=>{const y=+document.getElementById('exactY').value,m=+document.getElementById('exactM').value||0;
 if(!(y>=1&&y<=10)){alert(t('ageAlert'));return}
 settings.exactYears=y;settings.exactMonths=Math.min(11,Math.max(0,m));age=bandFor(y);
 save(); /* العمر لا يغيّر مدة الأهل */if(lang){view='cats'}render()};
function recommended(l){const y=settings.exactYears;const band=y==null?age:bandFor(y);
 const pool=VIDS.filter(v=>canPlay(v,{age:band,lang:l||lang||'ar'}));
 const scored=pool.map(v=>({v,score:10+(y!=null&&v.minutes&&v.minutes<=sessionFor(y)+(settings.exactMonths>=6?2:0)?3:0)+(v.category==='stories'?2:0)})).sort((a,b)=>b.score-a.score);
 const seen=new Set(),out=[];for(const x of scored){if(out.length>=6)break;if(seen.has(x.v.category)&&out.length<4)continue;seen.add(x.v.category);out.push(x.v)}return out}
window.openStories=l=>{lang=l||'ar';age=settings.exactYears!=null?bandFor(settings.exactYears):age;if(!age){lang=l||'ar';view='ages';render();return}cat='stories';sub=null;view='list';render()};
window.goGames=()=>{view='games';render()};
window.openWorld=w=>{if(w==='games')return goGames();lang=lang||'ar';
 age=settings.exactYears!=null?bandFor(settings.exactYears):(age&&settings.ages.includes(age)?age:settings.ages[0]);
 cat=w==='manners'?'akhlaq':w;if(!catOf(cat))cat='quran';sub=null;view='list';render()};

function home(){const list=LANGS.filter(l=>settings.langs.includes(l.id));
  const pick=dailyPick();
  app.innerHTML=steps(1)+`<section class="hero"><h2>${settings.childAvatar} ${settings.childName?t('welcomeName',{name:esc(settings.childName)}):t('welcome')}</h2>
  <p>${t('chooseLang')} ${stars?t('youHaveStars',{n:stars}):''}</p></section>
  ${ageForm()}
  <section class="panel"><h2>${t('storiesAlways')}</h2>
  <button class="resume" onclick="openStories('ar')">${t('openStoriesAr',{n:VIDS.filter(v=>canPlay(v,{age:null,lang:'ar'})&&v.category==='stories').length})}</button>
  <div class="grid">${VIDS.filter(v=>!v.placeholder&&(v.lang||'ar')==='ar'&&v.category==='stories'&&allowed(v)&&(!exactBand()||v.ages.includes(exactBand()))).slice(0,3).map((v,i)=>videoCard(v,i)).join('')}</div></section>
  ${settings.exactYears!=null?`<section class="panel"><h2>${t('recommendedAge',{age:exactAgeLabel()})}</h2><div class="grid">${recommended('ar').map((v,i)=>videoCard(v,i)).join('')}</div></section>`:''}
  ${settings.gamesEnabled?`<section class="panel"><h2>${t('gamesPanel')}</h2><p class="note">${t('gamesDesc')}</p><button class="resume" onclick="goGames()">${t('playLearn')}</button></section>`:''}
  <section class="panel worlds"><h2>${t('worlds')}</h2><div class="collections">
  ${[['quran','📖'],['stories','🌙'],['learn','🔤'],['games','🧠'],['manners','💚'],['adhkar','🤲']].map(w=>`<button class="collection" onclick="openWorld('${w[0]}')"><span class="big">${w[1]}</span><strong>${worldName(w[0])}</strong></button>`).join('')}
  </div><p class="note">${t('adhkarNote')}</p></section>
  <div class="grid langs">${list.map(l=>{const n=VIDS.filter(v=>canPlay(v,{age:null,lang:l.id})).length;
    return `<button class="card ${l.cls}" onclick="pickLang('${l.id}')" aria-label="${esc(l.native)}">
    <span class="big">${l.emoji}</span>${esc(l.native)}<small>${esc(l.desc)}</small>
    <small>${n?t('approvedVideos',{n}):t('noApprovedYet')}</small></button>`}).join('')}</div>
  ${pick?`<section class="panel"><h2>${t('dailyPick')}</h2><div class="grid one">${videoCard(pick,0)}</div></section>`:''}
  <section class="panel"><h2>${t('memorizeTitle')}</h2>
    <p class="note">${t('memorizeDesc')}</p>
    <div class="collections">${(window.BOBO_MEMORIZE||[]).map(m=>{const c=memCount(m.id);
      return `<div class="collection"><span class="big">${m.emoji}</span><strong>${esc(memTitle(m))}</strong>
      <small>${t('timesOf',{c,t:m.target})} ${c>=m.target?t('wellDone'):''}</small>
      <button class="chip" onclick="memRepeat('${m.id}')">${t('repeatedOnce')}</button></div>`}).join('')}</div></section>
  <p class="note">${t('safetyNote')}</p>`}
const inLang2=(v,l)=>(v.lang||'ar')===l;
let memorize=store('bobo-memorize',{});
const memCount=id=>memorize[id]||0;
window.memRepeat=id=>{memorize[id]=memCount(id)+1;dayRec().memorizeRepeats++;
  const m=(window.BOBO_MEMORIZE||[]).find(x=>x.id===id);
  if(m&&memorize[id]===m.target)earnStars(1);
  localStorage.setItem('bobo-memorize',JSON.stringify(memorize));saveLists();render()};
function agesView(){const list=AGES.filter(a=>settings.ages.includes(a.id)&&VIDS.some(v=>inLang(v)&&v.ages.includes(a.id)&&allowed(v)));
  const l=langOf(lang);const last=settings.rememberAge&&localStorage.getItem('bobo-age');
  app.innerHTML=crumbs()+steps(2)+ageForm()+`<section class="hero"><h2>${l?l.emoji:''} ${esc(l?.hello||'')} ${t('howOld')}</h2>
  <p>${t('chooseAgeDesc',{lang:esc(l?.native||'')})}</p></section>
  ${last&&settings.ages.includes(last)?`<button class="resume" onclick="pickAge('${last}')">${t('continueAge',{age:esc(ageLabel(ageOf(last))||last)})}</button>`:''}
  <div class="grid ages">${list.map(a=>`<button class="card ${a.cls}" onclick="pickAge('${a.id}')" aria-label="${t('ageAria',{age:ageLabel(a)})}">
    <span class="big">${a.emoji}</span>${ageLabel(a)}<small>${esc(ageDesc(a))}</small>
    <small class="goals">${ageGoals(a).join(' • ')}</small><small>${esc(ageSession(a))}</small><small>${t('videos',{n:VIDS.filter(v=>inLang(v)&&v.ages.includes(a.id)&&allowed(v)).length})}</small></button>`).join('')}</div>
  <section class="panel"><h2>${t('collectionsTitle')}</h2><div class="collections">
    ${window.BOBO_COLLECTIONS.filter(col=>VIDS.some(v=>inLang(v)&&col.categories.includes(v.category)&&allowed(v))).map(col=>`<button class="collection" onclick="openCollection('${col.id}')">
      <span class="big">${col.emoji}</span><strong>${esc(colName(col))}</strong><small>${esc(colDesc(col))}</small>
      <small>${col.ages.map(a=>esc(ageLabel(ageOf(a))||a)).join('، ')}</small></button>`).join('')}
  </div></section>`}
window.pickAge=a=>{if(!settings.ages.includes(a))a=settings.ages[0];if(settings.exactYears!=null&&a!==bandFor(settings.exactYears))a=bandFor(settings.exactYears);age=a;cat=null;sub=null;query='';view='cats';
  if(settings.rememberAge)localStorage.setItem('bobo-age',a);render()};
window.openCollection=id=>{const col=window.BOBO_COLLECTIONS.find(c=>c.id===id);if(!col)return;
  age=exactBand()||col.ages.find(a=>settings.ages.includes(a))||settings.ages[0];
  view='collection';cat=null;sub=null;query='';window._collection=col;render()};

function cats(){const a=ageOf(age);
  app.innerHTML=crumbs()+steps(3)+`<section class="hero"><h2>${a?a.emoji:''} ${t('whatWatch')}</h2>
  <p>${t('yourAge')}: ${esc(ageLabel(a)||age)} — ${esc(ageSession(a))}</p></section>
  ${settings.allowSearch?`<label class="search">${t('searchLabel')}
    <input id="q" type="search" value="${esc(query)}" placeholder="${t('searchPh')}" autocomplete="off"></label>
    <div id="searchResults"></div>`:''}
  <div class="grid">${visibleCats().map(c=>{const n=approvedIn(age,c.id);
    const total=VIDS.filter(v=>!v.placeholder&&inLang(v)&&v.category===c.id&&allowed(v)).length;
    return `<button class="card cat" style="background:${c.color}" onclick="pickCat('${c.id}')">
    <span class="big">${c.emoji}</span>${esc(catName(c))}<small>${esc(catDesc(c))}</small>
    <small>${total?t('videos',{n:total})+(n&&n!==total?' • '+t('forYourAge',{n}):''):t('comingSoon')}</small></button>`}).join('')}</div>`;
  app.innerHTML+=`${settings.exactYears!=null?`<section class="panel"><h2>${t('recommendedAgeLang',{age:exactAgeLabel()})}</h2><div class="grid">${recommended(lang).map((v,i)=>videoCard(v,i)).join('')}</div></section>`:''}
  ${settings.gamesEnabled?`<button class="resume" onclick="goGames()">${t('gamesForAge')}</button>`:''}`;
  const q=document.getElementById('q');
  if(q){q.addEventListener('input',()=>{query=q.value.trim();renderSearch()});if(query)renderSearch()}}
function renderSearch(){const box=document.getElementById('searchResults');if(!box)return;
  if(!query){box.innerHTML='';return}
  const q=query.toLowerCase();
  const hits=VIDS.filter(v=>inLang(v)&&v.ages.includes(age)&&allowed(v)&&
    (v.title.toLowerCase().includes(q)||(v.channel||'').toLowerCase().includes(q)||(catOf(v.category)?.name||'').includes(query)||catName(catOf(v.category)).toLowerCase().includes(q)||(v.tags||[]).some(tg=>tg.toLowerCase().includes(q))));
  box.innerHTML=`<section class="panel"><h2>${t('searchResults',{n:hits.length})}</h2>
    ${hits.length?`<div class="grid">${hits.map((v,i)=>videoCard(v,i)).join('')}</div>`
      :`<p class="note">${t('noResults')}</p>`}</section>`}
window.pickCat=c=>{cat=c;sub=null;view='list';render()};
window.pickSub=s=>{sub=sub===s?null:s;render()};

function list(){const c=catOf(cat);
  let vids=VIDS.filter(v=>inLang(v)&&v.category===cat&&v.ages.includes(age)&&allowed(v));
  let fallback=false; /* لا تجاوز للعمر أو الاعتماد */
  if(sub)vids=vids.filter(v=>(v.tags||[]).includes(sub));
  const real=vids.filter(v=>!v.placeholder).length;
  app.innerHTML=crumbs()+steps(4)+`<section class="hero"><h2>${c?c.emoji+' '+esc(catName(c)):''}</h2>
  <p>${esc(catDesc(c))} — ${real?(fallback?t('listAllLang',{n:real}):t('listForAge',{n:real})):t('preparingCat')}</p></section>
  ${c&&c.subtopics?`<div class="chips" role="group" aria-label="${t('subtopics')}">
    ${c.subtopics.filter(st=>VIDS.some(v=>inLang(v)&&v.category===cat&&v.ages.includes(age)&&allowed(v)&&(v.tags||[]).includes(st)))
      .map(s=>`<button class="chip ${sub===s?'on':''}" aria-pressed="${sub===s}" onclick="pickSub('${esc(s)}')">${esc(s)}</button>`).join('')}</div>`:''}
  <div class="grid">${vids.length?vids.map((v,i)=>videoCard(v,i)).join('')
    :`<p class="note">${t('noVideosHere')}</p>`}</div>`}

function collection(){const col=window._collection;if(!col)return goHome();
  const vids=VIDS.filter(v=>inLang(v)&&col.categories.includes(v.category)&&v.ages.includes(age)&&allowed(v));
  app.innerHTML=crumbs()+steps(4)+`<section class="hero"><h2>${col.emoji} ${esc(colName(col))}</h2>
  <p>${esc(colDesc(col))} — ${t('collectionForAge',{age:esc(ageLabel(ageOf(age))||age)})}</p></section>
  <div class="grid">${vids.length?vids.map((v,i)=>videoCard(v,i)).join('')
    :`<p class="note">${t('collectionPreparing')}</p>`}</div>`}

function favouritesView(){const vids=VIDS.filter(v=>isFav(v)&&allowed(v)&&(!exactBand()||v.ages.includes(exactBand())));
  app.innerHTML=`<section class="hero"><h2>${t('favTitle')}</h2>
  <p>${vids.length?t('favCount',{n:vids.length}):t('favEmpty')}</p></section>
  <div class="grid">${vids.map((v,i)=>videoCard(v,i)).join('')}</div>`}
function historyView(){const loc={ar:'ar-EG',sv:'sv-SE',en:'en-GB',bs:'bs-BA'}[uiLang()];
  app.innerHTML=`<section class="hero"><h2>${t('historyTitle')}</h2>
  <p>${history.length?t('historySub'):t('historyEmpty')}</p></section>
  ${history.length?`<ul class="recent big-list">${history.map(h=>`<li>${catOf(h.category)?.emoji||'🌙'}
    <span>${esc(h.title)}<small>${new Date(h.at).toLocaleDateString(loc)} ${h.played?'• '+t('played'):''}</small></span></li>`).join('')}</ul>
    <p class="note">${t('clearFromParents')}</p>`:''}`}

/* ===== مشغل V10: YouTube IFrame API، فيديو واحد، وقت حقيقي ===== */
let ytPlayer=null,ytReady=false,playingId=null,playedSeconds=0,starAwarded=false,sessionLeft=sessionLeftNow();
let ytLoading=false,playToken=0;function loadYT(){if(ytLoading||window.YT)return;ytLoading=true;const t=document.createElement('script');t.src='https://www.youtube.com/iframe_api';document.head.appendChild(t)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ytPlayer){try{ytPlayer.pauseVideo()}catch(e){}paused=true;timerLabel()}});
window.onYouTubeIframeAPIReady=()=>{ytReady=true};
function stopPlayer(){playToken++;if(ytPlayer){try{ytPlayer.stopVideo()}catch(e){} try{ytPlayer.destroy()}catch(e){} ytPlayer=null}
 playingId=null;clearInterval(timer);timer=null;paused=false;if(sessionLeft!=null)saveSession(sessionLeft);const b=document.getElementById('timerBar');if(b)b.hidden=true}
window.play=(btn,id)=>{rolloverDay();sessionLeft=sessionLeftNow();const v=VIDS.find(x=>x.id===id);if(sessionLeft<=0){showTimesUp(t('watchEnded'));return}if(!v||!canPlay(v,{age:exactBand(),lang:(v&&v.lang)||lang})) {alert(t('notAvailable'));return}
 const card=btn.closest('.video');if(!card)return;stopPlayer();const myToken=++playToken;loadYT();
 const thumb=card.querySelector('.thumb');if(!thumb)return;
 const holder=document.createElement('div');holder.id='yt-'+id;holder.className='ytHolder';thumb.replaceWith(holder);
 playingId=id;playedSeconds=0;starAwarded=false;recordHistory(v,false);
 const create=()=>{if(myToken!==playToken||!document.body.contains(holder))return;ytPlayer=new YT.Player(holder.id,{host:'https://www.youtube-nocookie.com',videoId:id,
  playerVars:{rel:0,playsinline:1,autoplay:1},
  events:{onStateChange:e=>{if(e.data===YT.PlayerState.PLAYING)startTimer();
    else if(e.data===YT.PlayerState.PAUSED){paused=true;timerLabel()}
    else if(e.data===YT.PlayerState.ENDED){finishWatch(v)}},
   onError:()=>{settings.reviewOverrides[id]='unavailable';save();stopPlayer();alert(t('videoUnavailable'));render()}}})};
 if(ytReady&&window.YT&&YT.Player)create();else{holder.innerHTML=`<p class="note">${t('loadingPlayer')}</p>`;
  const iv=setInterval(()=>{if(myToken!==playToken){clearInterval(iv);return}if(window.YT&&YT.Player){clearInterval(iv);create()}},300);
  setTimeout(()=>clearInterval(iv),10000)}};
function finishWatch(v){if(!starAwarded&&playedSeconds>=30){earnStars(1);starAwarded=true}
 recordHistory(v,true);saveLists();stopPlayer();render()}
function showTimesUp(msg){stopPlayer();view='home';
  app.innerHTML=`<section class="hero center"><h2>🌙 ${t('timesUpWell',{msg:esc(msg)})}</h2>
  <p>${t('restMsg',{n:stars})}</p>
  <button class="resume" onclick="goHome()">${t('backHome')}</button></section>`;setNav()}
function timerLabel(){const bar=document.getElementById('timerBar');if(!bar||!timer)return;
  bar.hidden=false;bar.innerHTML=`<span>${t('timeLeft',{t:Math.floor(remain/60)+':'+String(remain%60).padStart(2,'0')})}</span>
  <button onclick="togglePause()" aria-label="${paused?t('resume'):t('pause')}">${paused?t('resume'):t('pause')}</button>`}
window.togglePause=()=>{paused=!paused;if(ytPlayer){try{paused?ytPlayer.pauseVideo():ytPlayer.playVideo()}catch(e){}}timerLabel()};
function startTimer(){paused=false;
 if(!timer){rolloverDay();sessionLeft=sessionLeftNow();remain=Math.min(sessionLeft,Math.max(0,settings.dailyMinutes*60-todayWatch.seconds));
  timer=setInterval(()=>{if(paused||!ytPlayer)return;let st;try{st=ytPlayer.getPlayerState()}catch(e){return}
   if(st!==1)return;if(todayWatch.date!==todayKey()){rolloverDay();sessionLeft=settings.minutes*60;remain=Math.min(sessionLeft,settings.dailyMinutes*60)}
   remain--;sessionLeft=Math.max(0,remain);saveSession(sessionLeft);sessionWatched++;playedSeconds++;todayWatch.seconds++;dayRec().watchSeconds++;
   if(playedSeconds===60&&!starAwarded){earnStars(1);starAwarded=true}
   saveLists();timerLabel();
   if(settings.breakMinutes&&sessionWatched>0&&sessionWatched%(settings.breakMinutes*60)===0&&remain>0){
     paused=true;try{ytPlayer.pauseVideo()}catch(e){}timerLabel();alert(t('breakAlert'))}
   if(remain<=0||todayWatch.seconds>=settings.dailyMinutes*60)showTimesUp(t('watchEnded'))},1000)}
 timerLabel()}

/* ===== ألعاب المهارات v9 ===== */
let game=null,gState={};
const gLevel=()=>{let l=settings.gameLevel!=='auto'?settings.gameLevel:(settings.exactYears!=null?bandFor(settings.exactYears):(age||settings.ages[0]||'4-6'));
 return settings.ages.includes(l)?l:settings.ages[0]};
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
function award(n=1){const d=dayRec();d.gameStars=d.gameStars||0;if(d.gameStars>=10)return;d.gameStars+=n;earnStars(n)}
window.openGame=g=>{game=g;gState={};view='games';if(g){dayRec().gamePlays++;saveLists()}render()};
function gamesView(){if(!settings.gamesEnabled){app.innerHTML=`<section class="hero"><h2>${t('gamesLocked')}</h2></section>`;return}
 const lvl=gLevel();const list=[['memory','🧩'],['letters','🔤'],['count','🔢'],['shapes','🎨'],['listen','👂'],['story','🌙'],['quran','📖'],['puzzle','🖼️'],['sound','🔊'],['word','🧱'],['harakat','✨'],['math','➕'],['pattern','🔷'],['diff','👀'],['order','📚'],['maze','🌀'],['vmemory','🧠'],['wudu','💧'],['prayer','🕌'],['prophets','🌙'],['manners','💚'],['langs','🌍']];
 if(!game){app.innerHTML=`<section class="hero"><h2>${t('boboGames')}</h2><p>${t('level')} ${ageLabel(ageOf(lvl))||lvl}${settings.exactYears!=null?' • '+t('ageWord')+' '+exactAgeLabel():''} • ${t('youHaveStars',{n:stars})}</p></section>
 <div class="collections">${list.map(g=>`<button class="collection" onclick="openGame('${g[0]}')"><span class="big">${g[1]}</span><strong>${gameName(g[0])}</strong><small>${gameDesc(g[0])}</small></button>`).join('')}</div>`;return}
 const head=`<button class="back" onclick="openGame(null)">${t('allGames')}</button><section class="hero"><h2>${list.find(g=>g[0]===game)[1]} ${gameName(game)}</h2><p>${t('level')} ${ageLabel(ageOf(lvl))} • ${stars} ⭐</p><p class="note">${gameDesc(game)} — ${gameHint()}</p><button class="chip" onclick="speakQ(gameHint())">🔊 ${t('listenQ')}</button></section>`;
 if(game==='memory')return memoryGame(head,lvl);
 if(game==='letters')return quizGame(head,'letters',lvl);
 if(game==='count')return countGame(head,lvl);
 if(game==='shapes')return quizGame(head,'shapes',lvl);
 if(game==='listen')return quizGame(head,'listen',lvl);
 if(game==='story')return quizGame(head,'story',lvl);
 if(['puzzle','sound','word','harakat','math','pattern','diff','order','maze','vmemory','wudu','prayer','prophets','manners','langs'].includes(game))return extraGame(head,game,lvl);
 if(game==='quran'){app.innerHTML=head+`<div class="collections">${(window.BOBO_MEMORIZE||[]).map(m=>{const c=memCount(m.id);return `<div class="collection"><span class="big">${m.emoji}</span><strong>${esc(memTitle(m))}</strong><small>${t('timesOf',{c,t:m.target})} ${c>=m.target?'🏆':''}</small><button class="chip" onclick="speakQ(this.dataset.q)" data-q="${esc(memTitle(m))}">${t('listenQ')}</button><button class="chip" onclick="memRepeat('${m.id}')">${t('repeated')}</button></div>`}).join('')}</div>`;return}}
function memoryGame(head,lvl){const icons=lvl==='1-3'?['🌙','⭐','🕌']:lvl==='4-6'?['🌙','⭐','🕌','📖','🕊️']:['🌙','⭐','🕌','📖','🕊️','🌴','💧','🍯'];
 if(!gState.cards){gState={cards:shuffle([...icons,...icons]),open:[],done:[],moves:0}}
 const st=gState;app.innerHTML=head+`<p class="note">${t('matchPairs')} ${t('moves')}: ${st.moves} ${st.done.length===icons.length?t('wonStar'):''}</p>
 <div class="memoryGrid">${st.cards.map((c,i)=>{const show=st.open.includes(i)||st.done.includes(c);return `<button class="memCard ${show?'on':''}" onclick="memPick(${i})" aria-label="${t('memoryCard')}">${show?c:'🦉'}</button>`}).join('')}</div>
 <button class="resume" onclick="gState={};render()">${t('newGame')}</button>`}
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
function quizGame(head,kind,lvl){const qs=quizSet(kind,lvl);
 if(gState.q==null){gState={q:0,score:0,msg:'',order:shuffle(qs.map((_,i)=>i)),opts:{},lock:false}}
 if(gState.q>=qs.length){app.innerHTML=head+`<section class="hero center"><h2>${t('finishedGame')}</h2><p>${t('yourScore',{a:gState.score,b:qs.length})}</p><button class="resume" onclick="gState={};render()">${t('playAgain')}</button></section>`;return}
 const qi=gState.order[gState.q];const[q,opts]=qs[qi];if(!gState.opts[qi])gState.opts[qi]=shuffle([...opts]);app.innerHTML=head+`<p class="note">${t('questionOf',{a:gState.q+1,b:qs.length})} • ${t('score')} ${gState.score}</p>
 <section class="panel"><h2>${esc(q)}</h2><button class="chip" onclick="speakQ(this.dataset.q)" data-q="${esc(q)}">${t('listenQ')}</button>
 <div class="collections">${gState.opts[qi].map(o=>`<button class="collection" onclick="answerQ('${kind}',this.dataset.o)" data-o="${esc(o)}"><strong>${esc(o)}</strong></button>`).join('')}</div>
 ${gState.msg?`<p class="note">${esc(gState.msg)}</p>`:''}</section>`}
window.speakQ=(txt,langHint)=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);
 const arN=(txt.match(/[\u0600-\u06FF]/g)||[]).length,ltN=(txt.match(/[A-Za-z\u0600-\u06FF]/g)||[]).length;u.lang=langHint||(ltN&&arN/ltN>.5?'ar-EG':{ar:'ar-EG',sv:'sv-SE',en:'en-GB',bs:'bs-BA'}[uiLang()]||'en-GB');
 u.rate=.9;speechSynthesis.speak(u)}catch(e){}};
window.answerQ=(kind,o)=>{if(gState.lock)return;gState.lock=true;const qs=quizSet(kind,gLevel());
 const right=qs[gState.order[gState.q]][2];
 if(o===right){gState.score++;award(1);gState.msg=t('correctStar')}else gState.msg=t('correctIs',{x:right});
 render();setTimeout(()=>{gState.q++;gState.msg='';gState.lock=false;render()},1400)};
function countGame(head,lvl){const max=lvl==='1-3'?5:lvl==='4-6'?10:20;
 if(gState.score==null)gState={score:0,round:0};if(gState.n==null)gState.n=1+Math.floor(Math.random()*max);
 const n=gState.n;if(!gState.opts)gState.opts=shuffle([...new Set([n,n+1,n+2,Math.max(1,n-1)])].slice(0,3));const opts=gState.opts;const icons=['⭐','🌙','🍎','🕊️'];
 app.innerHTML=head+`<p class="note">${t('countDesc')} • ${t('score')} ${gState.score}</p>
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
/* ترجمات أسئلة الألعاب sv/en/bs — العربية هي الأصل في QUIZ/EXTRA_Q/ORDER.
   أسئلة الحروف/الحركات تُبقي الحرف العربي موضوعاً وتُترجم صياغة السؤال فقط. */
const QUIZ_T={
sv:{letters:{'1-3':[['Vilken bokstav börjar ordet «أسد» (lejon)? 🦁',['أ','ب','م'],'أ'],['Vilken bokstav börjar ordet «باب» (dörr)? 🚪',['س','ب','ن'],'ب']],
 '4-6':[['Ordet «قمر» (måne) börjar med vilken bokstav? 🌙',['ق','ك','ف'],'ق'],['Vilket ord innehåller bokstaven «س»?',['شمس','قمر','باب'],'شمس'],['Ordna: م ـ س ـ ج ـ د',['مسجد','سدمج','جدمس'],'مسجد']],
 '7-10':[['Vad är plural av «كتاب» (bok)? 📖',['كتب','كتابات','كاتب'],'كتب'],['Motsatsen till «كبير» (stor)?',['صغير','طويل','سريع'],'صغير'],['Vilket ord betyder platsen för bön?',['مسجد','سوق','حديقة'],'مسجد']]},
 shapes:{'1-3':[['Var är cirkeln? 🔴',['⚪ Cirkel','⬛ Kvadrat','🔺 Triangel'],'⚪ Cirkel'],['Vilken färg är grön?',['🟢','🔴','🔵'],'🟢']],
 '4-6':[['Hur många sidor har en triangel? 🔺',['3','4','5'],'3'],['Vilken form har 4 lika sidor?',['Kvadrat','Cirkel','Triangel'],'Kvadrat']],
 '7-10':[['Hur många sidor har en sexhörning?',['6','5','8'],'6'],['Hur stor är en rät vinkel?',['90°','45°','180°'],'90°']]},
 listen:{'1-3':[['Lyssna: «Katten säger mjau» 🐱 Vem sa mjau?',['Katten','Hunden','Fågeln'],'Katten']],
 '4-6':[['«Ahmed gick till moskén, bad och kom sedan hem» Vart gick Ahmed först?',['Moskén','Hemmet','Marknaden'],'Moskén'],['«Sara har 3 äpplen och åt ett» Hur många är kvar?',['2','3','1'],'2']],
 '7-10':[['«Yusuf läste en berättelse om tålamod och lärde sig att vänta lugnt» Vad är lärdomen?',['Tålamod','Snabbhet','Sömn'],'Tålamod'],['English: The cat is under the table. Where is the cat?',['Under the table','On the table','In the bag'],'Under the table'],['Svenska: Boken ligger på bordet. Var ligger boken?',['På bordet','Under bordet','I väskan'],'På bordet']]},
 story:{'1-3':[['Vem byggde arken på Allahs befallning? 🚢',['Profeten Nuh','Profeten Yusuf','Profeten Musa'],'Profeten Nuh']],
 '4-6':[['Vem svaldes av valen? 🐋',['Profeten Yunus','Profeten Ibrahim','Profeten Adam'],'Profeten Yunus'],['Vem var den första profeten?',['Profeten Adam','Profeten Nuh','Profeten Isa'],'Profeten Adam'],['Vem hade tålamod i prövning?',['Profeten Ayyub','Profeten Yunus','Profeten Hud'],'Profeten Ayyub']],
 '7-10':[['Vem talade Allah direkt till?',['Profeten Musa','Profeten Ismail','Profeten Zakariyya'],'Profeten Musa'],['Vem reste Husets grund med Ismail?',['Profeten Ibrahim','Profeten Yaqub','Profeten Shuayb'],'Profeten Ibrahim'],['Vem tolkade kungens dröm i Egypten?',['Profeten Yusuf','Profeten Harun','Profeten Lut'],'Profeten Yusuf']]}},
en:{letters:{'1-3':[['Which letter starts the word «أسد» (lion)? 🦁',['أ','ب','م'],'أ'],['Which letter starts the word «باب» (door)? 🚪',['س','ب','ن'],'ب']],
 '4-6':[['The word «قمر» (moon) starts with which letter? 🌙',['ق','ك','ف'],'ق'],['Which word contains the letter «س»?',['شمس','قمر','باب'],'شمس'],['Arrange: م ـ س ـ ج ـ د',['مسجد','سدمج','جدمس'],'مسجد']],
 '7-10':[['What is the plural of «كتاب» (book)? 📖',['كتب','كتابات','كاتب'],'كتب'],['The opposite of «كبير» (big)?',['صغير','طويل','سريع'],'صغير'],['Which word means the place of prayer?',['مسجد','سوق','حديقة'],'مسجد']]},
 shapes:{'1-3':[['Where is the circle? 🔴',['⚪ Circle','⬛ Square','🔺 Triangle'],'⚪ Circle'],['Which colour is green?',['🟢','🔴','🔵'],'🟢']],
 '4-6':[['How many sides does a triangle have? 🔺',['3','4','5'],'3'],['Which shape has 4 equal sides?',['Square','Circle','Triangle'],'Square']],
 '7-10':[['How many sides does a hexagon have?',['6','5','8'],'6'],['How big is a right angle?',['90°','45°','180°'],'90°']]},
 listen:{'1-3':[['Listen: “The cat says meow” 🐱 Who said meow?',['The cat','The dog','The bird'],'The cat']],
 '4-6':[['“Ahmed went to the mosque, prayed, then came home” Where did Ahmed go first?',['The mosque','Home','The market'],'The mosque'],['“Sara has 3 apples and ate one” How many are left?',['2','3','1'],'2']],
 '7-10':[['“Yusuf read a story about patience and learned to wait calmly” What is the lesson?',['Patience','Speed','Sleep'],'Patience'],['English: The cat is under the table. Where is the cat?',['Under the table','On the table','In the bag'],'Under the table'],['Svenska: Boken ligger på bordet. Var ligger boken?',['På bordet','Under bordet','I väskan'],'På bordet']]},
 story:{'1-3':[['Who built the ark by Allah’s command? 🚢',['Prophet Nuh','Prophet Yusuf','Prophet Musa'],'Prophet Nuh']],
 '4-6':[['Who was swallowed by the whale? 🐋',['Prophet Yunus','Prophet Ibrahim','Prophet Adam'],'Prophet Yunus'],['Who was the first prophet?',['Prophet Adam','Prophet Nuh','Prophet Isa'],'Prophet Adam'],['Who was patient in hardship?',['Prophet Ayyub','Prophet Yunus','Prophet Hud'],'Prophet Ayyub']],
 '7-10':[['To whom did Allah speak directly?',['Prophet Musa','Prophet Ismail','Prophet Zakariyya'],'Prophet Musa'],['Who raised the foundations of the House with Ismail?',['Prophet Ibrahim','Prophet Yaqub','Prophet Shuayb'],'Prophet Ibrahim'],['Who interpreted the king’s dream in Egypt?',['Prophet Yusuf','Prophet Harun','Prophet Lut'],'Prophet Yusuf']]}},
bs:{letters:{'1-3':[['Kojim slovom počinje riječ «أسد» (lav)? 🦁',['أ','ب','م'],'أ'],['Kojim slovom počinje riječ «باب» (vrata)? 🚪',['س','ب','ن'],'ب']],
 '4-6':[['Riječ «قمر» (mjesec) počinje kojim slovom? 🌙',['ق','ك','ف'],'ق'],['Koja riječ sadrži slovo «س»?',['شمس','قمر','باب'],'شمس'],['Poredaj: م ـ س ـ ج ـ د',['مسجد','سدمج','جدمس'],'مسجد']],
 '7-10':[['Koja je množina riječi «كتاب» (knjiga)? 📖',['كتب','كتابات','كاتب'],'كتب'],['Suprotnost riječi «كبير» (velik)?',['صغير','طويل','سريع'],'صغير'],['Koja riječ znači mjesto namaza?',['مسجد','سوق','حديقة'],'مسجد']]},
 shapes:{'1-3':[['Gdje je krug? 🔴',['⚪ Krug','⬛ Kvadrat','🔺 Trougao'],'⚪ Krug'],['Koja boja je zelena?',['🟢','🔴','🔵'],'🟢']],
 '4-6':[['Koliko strana ima trougao? 🔺',['3','4','5'],'3'],['Koji oblik ima 4 jednake strane?',['Kvadrat','Krug','Trougao'],'Kvadrat']],
 '7-10':[['Koliko strana ima šestougao?',['6','5','8'],'6'],['Koliki je pravi ugao?',['90°','45°','180°'],'90°']]},
 listen:{'1-3':[['Slušaj: «Mačka kaže mjau» 🐱 Ko je rekao mjau?',['Mačka','Pas','Ptica'],'Mačka']],
 '4-6':[['«Ahmed je otišao u džamiju, klanjao, pa se vratio kući» Gdje je Ahmed prvo otišao?',['U džamiju','Kući','Na pijacu'],'U džamiju'],['«Sara ima 3 jabuke i pojela je jednu» Koliko je ostalo?',['2','3','1'],'2']],
 '7-10':[['«Jusuf je čitao priču o strpljenju i naučio mirno čekati» Koja je pouka?',['Strpljenje','Brzina','San'],'Strpljenje'],['English: The cat is under the table. Where is the cat?',['Under the table','On the table','In the bag'],'Under the table'],['Svenska: Boken ligger på bordet. Var ligger boken?',['På bordet','Under bordet','I väskan'],'På bordet']]},
 story:{'1-3':[['Ko je sagradio lađu po Allahovoj naredbi? 🚢',['Poslanik Nuh','Poslanik Jusuf','Poslanik Musa'],'Poslanik Nuh']],
 '4-6':[['Koga je progutao kit? 🐋',['Poslanika Junusa','Poslanika Ibrahima','Poslanika Adema'],'Poslanika Junusa'],['Ko je bio prvi poslanik?',['Poslanik Adem','Poslanik Nuh','Poslanik Isa'],'Poslanik Adem'],['Ko je bio strpljiv u iskušenju?',['Poslanik Ejjub','Poslanik Junus','Poslanik Hud'],'Poslanik Ejjub']],
 '7-10':[['S kim je Allah direktno govorio?',['Poslanik Musa','Poslanik Ismail','Poslanik Zekerijja'],'Poslanik Musa'],['Ko je s Ismailom podigao temelje Kuće?',['Poslanik Ibrahim','Poslanik Jakub','Poslanik Šuajb'],'Poslanik Ibrahim'],['Ko je protumačio kraljev san u Egiptu?',['Poslanik Jusuf','Poslanik Harun','Poslanik Lut'],'Poslanik Jusuf']]}}};
const EXTRA_T={
sv:{sound:[['Vilket ljud gör katten?',['Mjau 🐱','Voff 🐶','Kuckeliku 🐓'],'Mjau 🐱'],['Vilket ljud gör fågeln?',['Kvitter 🐦','Mjau 🐱','Mu 🐄'],'Kvitter 🐦']],
 harakat:[['Hur läses بَ?',['بَ','بُ','بِ'],'بَ'],['Vilket tecken har مُ i «مُحمد»?',['Damma','Fatha','Kasra'],'Damma'],['Vilket tecken har ب i بِسْمِ?',['Kasra','Damma','Sukun'],'Kasra']],
 pattern:[['🌙 ⭐ 🌙 ⭐ Vad kommer sedan?',['🌙','⭐','☀️'],'🌙'],['🔴 🔵 🔴 🔵 Vad kommer sedan?',['🔴','🔵','🟢'],'🔴']],
 diff:[['🌙⭐🕌🌴  /  🌙⭐🕌🌲 Vad är annorlunda?',['Trädet','Halvmånen','Moskén'],'Trädet']],
 prophets:[['Vem är mänsklighetens fader?',['Profeten Adam','Profeten Nuh','Profeten Ibrahim'],'Profeten Adam'],['Vem hade arken?',['Profeten Nuh','Profeten Yusuf','Profeten Ayyub'],'Profeten Nuh'],['Vem talade med Allah?',['Profeten Musa','Profeten Harun','Profeten Zakariyya'],'Profeten Musa']],
 manners:[['Du möter din vän, vad säger du?',['As-salamu alaykum','Jag säger inget','Jag knuffar honom'],'As-salamu alaykum'],['Före maten säger du?',['Bismillah','Alhamdulillah bara efter maten','Inget'],'Bismillah'],['Du gjorde fel mot mamma, vad gör du?',['Ber om ursäkt och rättar till','Springer iväg','Blir arg'],'Ber om ursäkt och rättar till']],
 langs:[['«سلام» på engelska?',['Peace','Book','Water'],'Peace'],['«ماء» på svenska?',['Vatten','Bok','Sol'],'Vatten'],['«كتاب» på bosniska?',['Knjiga','Voda','Sunce'],'Knjiga'],['«شمس» på engelska?',['Sun','Moon','Star'],'Sun']]},
en:{sound:[['What sound does a cat make?',['Meow 🐱','Woof 🐶','Cock-a-doodle 🐓'],'Meow 🐱'],['What sound does a bird make?',['Chirp 🐦','Meow 🐱','Moo 🐄'],'Chirp 🐦']],
 harakat:[['How is بَ read?',['بَ','بُ','بِ'],'بَ'],['What mark is on مُ in «مُحمد»?',['Damma','Fatha','Kasra'],'Damma'],['What mark is on ب in بِسْمِ?',['Kasra','Damma','Sukun'],'Kasra']],
 pattern:[['🌙 ⭐ 🌙 ⭐ What comes next?',['🌙','⭐','☀️'],'🌙'],['🔴 🔵 🔴 🔵 What comes next?',['🔴','🔵','🟢'],'🔴']],
 diff:[['🌙⭐🕌🌴  /  🌙⭐🕌🌲 What is different?',['The tree','The crescent','The mosque'],'The tree']],
 prophets:[['Who is the father of mankind?',['Prophet Adam','Prophet Nuh','Prophet Ibrahim'],'Prophet Adam'],['Who had the ark?',['Prophet Nuh','Prophet Yusuf','Prophet Ayyub'],'Prophet Nuh'],['Who spoke with Allah?',['Prophet Musa','Prophet Harun','Prophet Zakariyya'],'Prophet Musa']],
 manners:[['You meet your friend, what do you say?',['As-salamu alaykum','I say nothing','I push him'],'As-salamu alaykum'],['Before eating you say?',['Bismillah','Alhamdulillah only after eating','Nothing'],'Bismillah'],['You did wrong to your mother, what do you do?',['Apologise and make it right','Run away','Get angry'],'Apologise and make it right']],
 langs:[['“سلام” in English?',['Peace','Book','Water'],'Peace'],['“ماء” in Swedish?',['Vatten','Bok','Sol'],'Vatten'],['“كتاب” in Bosnian?',['Knjiga','Voda','Sunce'],'Knjiga'],['“شمس” in English?',['Sun','Moon','Star'],'Sun']]},
bs:{sound:[['Koji zvuk pravi mačka?',['Mjau 🐱','Av av 🐶','Kukuriku 🐓'],'Mjau 🐱'],['Koji zvuk pravi ptica?',['Cvrkut 🐦','Mjau 🐱','Muu 🐄'],'Cvrkut 🐦']],
 harakat:[['Kako se čita بَ?',['بَ','بُ','بِ'],'بَ'],['Koji znak ima مُ u «مُحمد»?',['Damma','Fetha','Kesra'],'Damma'],['Koji znak ima ب u بِسْمِ?',['Kesra','Damma','Sukun'],'Kesra']],
 pattern:[['🌙 ⭐ 🌙 ⭐ Šta je sljedeće?',['🌙','⭐','☀️'],'🌙'],['🔴 🔵 🔴 🔵 Šta je sljedeće?',['🔴','🔵','🟢'],'🔴']],
 diff:[['🌙⭐🕌🌴  /  🌙⭐🕌🌲 Šta je drugačije?',['Drvo','Polumjesec','Džamija'],'Drvo']],
 prophets:[['Ko je otac čovječanstva?',['Poslanik Adem','Poslanik Nuh','Poslanik Ibrahim'],'Poslanik Adem'],['Ko je imao lađu?',['Poslanik Nuh','Poslanik Jusuf','Poslanik Ejjub'],'Poslanik Nuh'],['Ko je govorio s Allahom?',['Poslanik Musa','Poslanik Harun','Poslanik Zekerijja'],'Poslanik Musa']],
 manners:[['Sretneš prijatelja, šta kažeš?',['Es-selamu alejkum','Ne kažem ništa','Gurnem ga'],'Es-selamu alejkum'],['Prije jela kažeš?',['Bismillah','Elhamdulillah samo poslije jela','Ništa'],'Bismillah'],['Pogriješio/la si prema majci, šta radiš?',['Izvinim se i ispravim','Pobjegnem','Naljutim se'],'Izvinim se i ispravim']],
 langs:[['«سلام» na engleskom?',['Peace','Book','Water'],'Peace'],['«ماء» na švedskom?',['Vatten','Bok','Sol'],'Vatten'],['«كتاب» na bosanskom?',['Knjiga','Voda','Sunce'],'Knjiga'],['«شمس» na engleskom?',['Sun','Moon','Star'],'Sun']]}};
const ORDER_T={
sv:{order:['Ahmed vaknade','Han tvagade sig','Han bad fajr','Han åt frukost med familjen'],wudu:['Avsikt och bismillah','Tvätta händerna','Skölj mun och näsa','Tvätta ansiktet','Tvätta armarna till armbågarna','Stryk över huvudet och öronen','Tvätta fötterna'],
prayer:['Tvagning','Vända sig mot qibla','Takbir al-ihram','Läsa Al-Fatiha','Ruku (bugning)','Sujud (nedfallande)','Tashahhud och salam']},
en:{order:['Ahmed woke up','He made wudu','He prayed Fajr','He had breakfast with his family'],wudu:['Intention and bismillah','Wash the hands','Rinse mouth and nose','Wash the face','Wash arms to the elbows','Wipe head and ears','Wash the feet'],
prayer:['Wudu','Face the qibla','Takbir al-ihram','Read Al-Fatiha','Ruku (bowing)','Sujud (prostration)','Tashahhud and salam']},
bs:{order:['Ahmed se probudio','Uzeo je abdest','Klanjao je sabah','Doručkovao je s porodicom'],wudu:['Nijet i bismillah','Pranje ruku','Ispiranje usta i nosa','Pranje lica','Pranje ruku do laktova','Potiranje glave i ušiju','Pranje nogu'],
prayer:['Abdest','Okretanje prema kibli','Iftitah tekbir','Učenje Fatihe','Ruku','Sedžda','Tešehhud i selam']}};
const MEM_T={fatiha:{sv:'Sura Al-Fatiha',en:'Surah Al-Fatiha',bs:'Sura El-Fatiha'},ikhlas:{sv:'Sura Al-Ikhlas',en:'Surah Al-Ikhlas',bs:'Sura El-Ihlas'},falaq:{sv:'Sura Al-Falaq',en:'Surah Al-Falaq',bs:'Sura El-Felek'},nas:{sv:'Sura An-Nas',en:'Surah An-Nas',bs:'Sura En-Nas'},'sleep-dua':{sv:'Dua före sömn',en:'Dua before sleep',bs:'Dova prije spavanja'}};
const memTitle=m=>(MEM_T[m.id]&&MEM_T[m.id][uiLang()])||m.title;
const quizSet=(kind,lvl)=>(QUIZ_T[uiLang()]&&QUIZ_T[uiLang()][kind]&&QUIZ_T[uiLang()][kind][lvl])||QUIZ[kind][lvl]||QUIZ[kind]['4-6'];
const extraSet=g=>(EXTRA_T[uiLang()]&&EXTRA_T[uiLang()][g])||EXTRA_Q[g];
const orderSet=g=>(ORDER_T[uiLang()]&&ORDER_T[uiLang()][g])||ORDER[g];
/* ===== سحب وإفلات (HTML5) + بديل اللمس: اضغط العنصر ثم اضغط مكانه ===== */
let dragPayload=null;
window.dndStart=(e,kind,id)=>{dragPayload={kind,id:String(id)};
 try{e.dataTransfer.setData('text/plain',kind+':'+id);e.dataTransfer.effectAllowed='move'}catch(_){}
 e.currentTarget.classList.add('dragging')};
window.dndEnd=()=>{dragPayload=null;
 document.querySelectorAll('.dragging,.dropHot').forEach(el=>el.classList.remove('dragging','dropHot'))};
window.dndOver=e=>{if(!dragPayload)return;e.preventDefault();
 try{e.dataTransfer.dropEffect='move'}catch(_){}e.currentTarget.classList.add('dropHot')};
window.dndLeave=e=>e.currentTarget.classList.remove('dropHot');
const dndAttrs=(kind,id)=>`draggable="true" data-drag-id="${esc(String(id))}" ondragstart="dndStart(event,'${kind}',this.dataset.dragId)" ondragend="dndEnd(event)"`;
const dropAttrs=fn=>`ondragover="dndOver(event)" ondragleave="dndLeave(event)" ondrop="${fn}"`;
const takeDrag=kind=>{const p=dragPayload;dragPayload=null;return p&&p.kind===kind?p.id:null};

function extraGame(head,g,lvl){
 if(ORDER[g]){const ORD=orderSet(g);if(!gState.placed)gState={items:shuffle([...ORD]),placed:Array(ORD.length).fill(null),sel:null,msg:'',awarded:false,checked:false};
  const st=gState,guided=lvl!=='7-10',done=st.placed.every((x,i)=>x===ORD[i]);
  const tray=st.items.filter(x=>!st.placed.includes(x));
  app.innerHTML=head+`<p class="note">${t('pressOrder')}</p>
  <ol class="orderSlots">${st.placed.map((x,i)=>`<li><button class="orderSlot dropZone ${x?'filled':''} ${x&&st.checked&&x!==ORD[i]?'wrong':''}" onclick="placeOrder('${g}',${i})" ${dropAttrs(`dropOrder(event,'${g}',${i})`)} ${x&&!guided?dndAttrs('order',x):''} aria-label="${t('slotLabel',{n:i+1})}${x?': '+esc(x):' '+t('emptyWord')}"><span class="slotNum">${i+1}</span><strong>${x?esc(x):'؟؟؟'}</strong>${x&&!guided?`<small>${t('returnSwap')}</small>`:''}</button></li>`).join('')}</ol>
  ${tray.length?`<p class="trayLabel">${t('stepsLabel')}</p><div class="collections orderTray" ${dropAttrs(`dropOrderTray(event,'${g}')`)}>${tray.map(x=>`<button class="collection draggable ${st.sel===x?'pickedUp':''}" ${dndAttrs('order',x)} onclick="pickOrder('${g}',this.dataset.dragId)" aria-pressed="${st.sel===x}"><strong>${esc(x)}</strong><small>${st.sel===x?t('choosePlace'):t('dragMe')}</small></button>`).join('')}</div>`:''}
  <p class="note">${done?t('orderDone'):esc(st.msg)}</p><button class="resume" onclick="gState={};render()">${t('fromStart')}</button>`;return}
 if(g==='puzzle'){if(!gState.tiles){const target=lvl==='1-3'?['☀️','⭐','🌙','🌴']:['☀️','⭐','🌙','🌴','🕌','🕊️','💧','📖','🍯'];
   let tiles=shuffle([...target]);if(JSON.stringify(tiles)===JSON.stringify(target))[tiles[0],tiles[1]]=[tiles[1],tiles[0]];
   gState={tiles,target,sel:null,moves:0,awarded:false,msg:''}}
  const st=gState,cols=Math.sqrt(st.target.length),done=JSON.stringify(st.tiles)===JSON.stringify(st.target);
  app.innerHTML=head+`<p class="note">${t('puzzleHint')} ${t('moves')} ${st.moves}</p>
  <p class="note targetPreview">${t('targetPic')}: ${st.target.join(' ')}</p>
  <div class="puzzleGrid" style="grid-template-columns:repeat(${cols},1fr)">${st.tiles.map((t,i)=>`<button class="memCard puzzleTile draggable ${st.sel===i?'pickedUp on':''}" ${dndAttrs('puzzle',i)} ${dropAttrs(`dropPuzzle(event,${i})`)} onclick="puzzlePick(${i})" aria-pressed="${st.sel===i}" aria-label="${t('pieceLabel',{x:t})}">${t}</button>`).join('')}</div>
  <p class="note">${done?t('puzzleDone'):esc(st.msg)||t('puzzleArrange')}</p><button class="resume" onclick="gState={};render()">${t('newPic')}</button>`;return}
 if(g==='word'){const words=lvl==='1-3'?['باب','نور']:lvl==='4-6'?['مسجد','قمر','كتاب']:['مدرسة','صلاة','قرآن'];
  if(!gState.word){const word=words[Math.floor(Math.random()*words.length)];let letters=shuffle([...word]);
   for(let k=0;k<8&&letters.join('')===word;k++)letters=shuffle([...word]);
   gState={word,tiles:letters.map((c,id)=>({id,c})),slots:Array([...word].length).fill(null),sel:null,msg:'',awarded:false,checked:false}}
  const st=gState,guided=lvl==='1-3',built=st.slots.map(id=>id==null?'':st.tiles[id].c).join(''),done=built===st.word;
  app.innerHTML=head+`<p class="note">${t('wordHint')}${guided?t('wordGhost'):''}</p>
  <div class="wordSlots">${st.slots.map((id,i)=>{const c=id==null?null:st.tiles[id].c;
   return `<button class="wordSlot dropZone ${c?'filled':''} ${c&&st.checked&&c!==st.word[i]?'wrong':''}" onclick="placeWord(${i})" ${dropAttrs(`dropWord(event,${i})`)} ${id!=null&&!guided?dndAttrs('word',id):''} aria-label="${t('letterPlace',{n:i+1})}${c?': '+esc(c):' '+t('emptyWord')}">${c?esc(c):guided?`<span class="ghost">${esc(st.word[i])}</span>`:'؟'}</button>`}).join('')}</div>
  <div class="letterTray" ${dropAttrs('dropWordTray(event)')}>${st.tiles.map(t=>{const used=st.slots.includes(t.id);
   return `<button class="letterTile draggable ${st.sel===t.id?'pickedUp':''} ${used?'used':''}" ${used?'disabled':dndAttrs('word',t.id)} onclick="wordPick(${t.id})" aria-pressed="${st.sel===t.id}" aria-label="${t('letterLabel',{x:t.c})}">${esc(t.c)}</button>`}).join('')}</div>
  <p class="note">${done?t('wordDone',{w:st.word}):esc(st.msg)||t('wordBuilt',{w:built||'…'})}</p>
  <button class="resume" onclick="gState={};render()">${t('newWord')}</button>`;return}
 if(g==='math'){const max=lvl==='1-3'?5:lvl==='4-6'?10:20;if(gState.a==null){gState.a=1+Math.floor(Math.random()*max);gState.b=1+Math.floor(Math.random()*max);gState.op=Math.random()<.5?'+':'-';if(gState.op==='-'&&gState.b>gState.a)[gState.a,gState.b]=[gState.b,gState.a];gState.score=gState.score||0}
  const ans=gState.op==='+'?gState.a+gState.b:gState.a-gState.b;const opts=shuffle([...new Set([ans,ans+1,Math.max(0,ans-1)])]);
  app.innerHTML=head+`<section class="panel center"><h2>${gState.a} ${gState.op} ${gState.b} = ؟</h2><div class="collections">${opts.map(o=>`<button class="collection" onclick="mathAns(${o},${ans})"><strong>${o}</strong></button>`).join('')}</div><p class="note">${t('scoreLine',{n:gState.score||0})}</p></section>`;return}
 if(g==='maze'){if(!gState.pos)gState={pos:0,msg:''};const path=[0,1,2,5,8];
  app.innerHTML=head+`<p class="note">${t('mazeHint')}</p><div class="memoryGrid">${Array.from({length:9},(_,i)=>`<button class="memCard" onclick="mazePick(${i})">${i===gState.pos?'🦉':i===8?'🕌':[3,4,6,7].includes(i)?'🌴':'·'}</button>`).join('')}</div><p class="note">${esc(gState.msg)}</p>`;return}
 if(g==='vmemory'){if(!gState.seq)gState={seq:shuffle(['🌙','⭐','🕌','📖']).slice(0,lvl==='1-3'?2:3),show:true,picked:[]};
  const st=gState;app.innerHTML=head+(st.show?`<p class="countBox">${st.seq.join(' ')}</p><button class="resume" onclick="gState.show=false;render()">${t('vmemTest')}</button>`
  :`<p class="note">${t('vmemOrder',{x:st.picked.join(' ')})}</p><div class="collections">${['🌙','⭐','🕌','📖'].map(x=>`<button class="collection" onclick="vmemPick('${x}')"><strong>${x}</strong></button>`).join('')}</div>
  <p class="note">${st.picked.length===st.seq.length?(JSON.stringify(st.picked)===JSON.stringify(st.seq)?t('vmemStrong'):t('vmemRetry')) :''}</p><button class="resume" onclick="gState={};render()">${t('newBtn')}</button>`);return}
 const qs=extraSet(g);if(qs){if(gState.q==null)gState={q:0,score:0,msg:'',lock:false,order:shuffle(qs.map((_,i)=>i))};
  if(gState.q>=qs.length){app.innerHTML=head+`<section class="hero center"><h2>${t('yourScore',{a:gState.score,b:qs.length})}</h2><button class="resume" onclick="gState={};render()">${t('playAgain')}</button></section>`;return}
  const[q,opts]=qs[gState.order[gState.q]];
  app.innerHTML=head+`<section class="panel"><h2>${esc(q)}</h2><button class="chip" onclick="speakQ(this.dataset.q)" data-q="${esc(q)}">${t('listenQ')}</button><div class="collections">${shuffle([...opts]).map(o=>`<button class="collection" onclick="extraAns('${g}',this.dataset.o)" data-o="${esc(o)}"><strong>${esc(o)}</strong></button>`).join('')}</div><p class="note">${esc(gState.msg)}</p></section>`;return}}
/* ترتيب الخطوات: سحب أو اضغط-ثم-اضغط. الصغار (حتى 6) لا يقبل إلا المكان الصحيح،
   والأكبر (7-10) يضع بحرية ويُصحَّح عند اكتمال الأماكن. النجمة مرة واحدة فقط. */
function orderPlace(g,x,i){const st=gState;if(!x||st.placed[i]===x){st.sel=null;render();return}
 const guided=gLevel()!=='7-10';
 if(guided&&orderSet(g)[i]!==x){st.msg=t('orderWrong',{n:i+1});render();return}
 const from=st.placed.indexOf(x);
 if(from>-1)st.placed[from]=st.placed[i]; /* تبديل مع الموجود أو نقل لمكان فارغ */
 st.placed[i]=x;st.sel=null;st.checked=st.placed.every(Boolean);
 if(st.placed.every((v,j)=>v===orderSet(g)[j])){st.msg=t('correctContinue');if(!st.awarded){st.awarded=true;award(1)}}
 else st.msg=st.checked?t('orderSwap'):guided?t('correctContinue'):t('orderContinue');
 render()}
window.pickOrder=(g,x)=>{gState.sel=gState.sel===x?null:x;
 gState.msg=gState.sel?t('orderPicked',{x}):'';render()};
window.placeOrder=(g,i)=>{const st=gState;if(st.sel)return orderPlace(g,st.sel,i);
 if(st.placed[i]&&gLevel()==='7-10'){st.placed[i]=null;st.checked=false;st.msg=t('orderReturned');render()}};
window.dropOrder=(e,g,i)=>{e.preventDefault();const x=takeDrag('order');if(x)orderPlace(g,x,i)};
window.dropOrderTray=(e,g)=>{e.preventDefault();const x=takeDrag('order'),st=gState;
 const from=x?st.placed.indexOf(x):-1;
 if(from>-1&&gLevel()==='7-10'){st.placed[from]=null;st.checked=false;st.sel=null;st.msg=t('orderReturned');render()}};
/* تركيب الصور: سحب قطعة فوق أخرى أو اضغط قطعتين للتبديل */
function puzzleSwap(i,j){const st=gState;if(i==null||j==null||i===j){st.sel=null;render();return}
 [st.tiles[i],st.tiles[j]]=[st.tiles[j],st.tiles[i]];st.sel=null;st.moves++;
 if(JSON.stringify(st.tiles)===JSON.stringify(st.target)){st.msg=t('puzzleDone');
  if(!st.awarded){st.awarded=true;award(1)}}else st.msg='';
 render()}
window.puzzlePick=i=>{const st=gState;if(st.sel==null){st.sel=i;render()}else puzzleSwap(st.sel,i)};
window.dropPuzzle=(e,i)=>{e.preventDefault();const id=takeDrag('puzzle');if(id!=null)puzzleSwap(+id,i)};
/* ترتيب الحروف: سحب أو اضغط-ثم-اضغط. 1-3 بإرشاد (حرف باهت + مكان صحيح فقط)،
   والأكبر يضع بحرية ويُصحَّح عند اكتمال الكلمة. النجمة مرة واحدة فقط. */
function wordPlace(id,i){const st=gState;if(id==null||st.slots[i]===id){st.sel=null;render();return}
 const guided=gLevel()==='1-3',c=st.tiles[id].c;
 if(guided&&st.word[i]!==c){st.msg=t('wordWrong',{x:st.word[i]});render();return}
 const from=st.slots.indexOf(id);
 if(from>-1)st.slots[from]=st.slots[i]; /* تبديل مع الموجود أو نقل لمكان فارغ */
 st.slots[i]=id;st.sel=null;st.checked=st.slots.every(v=>v!=null);
 const built=st.slots.map(v=>v==null?'':st.tiles[v].c).join('');
 if(built===st.word){st.msg='🏆';if(!st.awarded){st.awarded=true;award(1)}}
 else st.msg=st.checked?t('wordSwap'):guided?t('correctContinue'):t('wordContinue');
 render()}
window.wordPick=id=>{if(gState.slots.includes(id))return;
 gState.sel=gState.sel===id?null:id;
 gState.msg=gState.sel!=null?t('wordPicked',{x:gState.tiles[id].c}):'';render()};
window.placeWord=i=>{const st=gState;if(st.sel!=null)return wordPlace(st.sel,i);
 if(st.slots[i]!=null&&gLevel()!=='1-3'){st.slots[i]=null;st.checked=false;st.msg=t('wordReturned');render()}};
window.dropWord=(e,i)=>{e.preventDefault();const id=takeDrag('word');if(id!=null)wordPlace(+id,i)};
window.dropWordTray=e=>{e.preventDefault();const id=takeDrag('word'),st=gState;
 const from=id!=null?st.slots.indexOf(+id):-1;
 if(from>-1&&gLevel()!=='1-3'){st.slots[from]=null;st.checked=false;st.sel=null;st.msg=t('wordReturned');render()}};
window.mathAns=(o,ans)=>{if(gState.lock)return;gState.lock=true;if(o===ans){gState.score=(gState.score||0)+1;award(1)}
 setTimeout(()=>{const sc=gState.score;gState={score:sc};render()},800);render()};
window.mazePick=i=>{const p=gState.pos;const adj=[p-3,p+3,p%3?p-1:-1,p%3<2?p+1:-1].includes(i);
 if(adj&&![3,4,6,7].includes(i)){gState.pos=i;gState.msg=i===8?t('mazeDone'):'';if(i===8)award(1)}else gState.msg=t('mazeBlocked');render()};
window.vmemPick=x=>{gState.picked.push(x);if(gState.picked.length===gState.seq.length&&JSON.stringify(gState.picked)===JSON.stringify(gState.seq))award(1);render()};
window.extraAns=(g,o)=>{if(gState.lock)return;gState.lock=true;const qs=extraSet(g);const right=qs[gState.order[gState.q]][2];
 if(o===right){gState.score++;award(1);gState.msg=t('correctStar')}else gState.msg=t('correctIs',{x:right});render();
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
 if(settings.pinHash){m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><h2>${t('parentsOnly')}</h2>
 <p>${t('enterPin')}</p><input id="pin" type="password" inputmode="numeric" autocomplete="off" aria-label="PIN">
 <button class="btn" id="ok">${t('enter')}</button><button class="back wide" onclick="document.getElementById('modal').hidden=true">${t('cancel')}</button></div>`;
 document.getElementById('pin').focus();
 document.getElementById('ok').onclick=async()=>{const lock=+localStorage.getItem('bobo-pin-lock')||0;if(Date.now()<lock){alert(t('wrongPin'));return}if(await hashPin(document.getElementById('pin').value)===settings.pinHash){localStorage.removeItem('bobo-pin-fails');parentPanel()}else{const f=(+localStorage.getItem('bobo-pin-fails')||0)+1;localStorage.setItem('bobo-pin-fails',f);if(f>=5){localStorage.setItem('bobo-pin-lock',Date.now()+60000);localStorage.setItem('bobo-pin-fails',0)}alert(t('wrongPin'))}};return}
 const a=3+Math.floor(Math.random()*7),b=2+Math.floor(Math.random()*8);
 m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><h2>${t('parentsOnly')}</h2>
 <p>${t('mathGate',{a,b})}</p><input id="ans" inputmode="numeric" autocomplete="off">
 <button class="btn" id="ok">${t('enter')}</button><button class="back wide" onclick="document.getElementById('modal').hidden=true">${t('cancel')}</button></div>`;
 document.getElementById('ok').onclick=()=>{if(+document.getElementById('ans').value===a+b)parentPanel();else alert(t('wrongAnswer'))}}
function dashboard(){const pend=VIDS.filter(v=>reviewStatus(v)==='pending').length,appr=VIDS.filter(v=>reviewStatus(v)==='approved').length,rej=VIDS.filter(v=>reviewStatus(v)==='rejected').length,unav=VIDS.filter(v=>reviewStatus(v)==='unavailable').length;
 return `<p class="note">${t('reviewCounts',{a:appr,p:pend,r:rej,u:unav})}</p>
 <p class="note">${t('channelsCounts',{a:(window.BOBO_CHANNELS||[]).filter(c=>c.approved).length,c:(window.BOBO_CHANNELS||[]).filter(c=>!c.approved).length})}</p>
 <table class="dash"><thead><tr><th>${t('dashCat')}</th><th>${t('dashApproved')}</th><th>${t('dashPlanned')}</th></tr></thead>
  <tbody>${CATS.map(c=>`<tr><td>${c.emoji} ${esc(catName(c))}</td>
  <td>${VIDS.filter(v=>!v.placeholder&&v.category===c.id&&reviewStatus(v)==='approved').length}</td>
  <td>${VIDS.filter(v=>v.placeholder&&v.category===c.id).length}</td></tr>`).join('')}</tbody></table>
  <p class="note">${t('dashTotal',{a:totalApproved(),p:VIDS.filter(v=>v.placeholder).length,s:stars,w:Math.floor(todayWatch.seconds/60),d:settings.dailyMinutes})}
  ${t('dashNote')}</p>`}
/* تقرير أسبوعي: آخر 7 أيام من السجل اليومي المحلي */
function weeklyReport(){const loc={ar:'ar-EG',sv:'sv-SE',en:'en-GB',bs:'bs-BA'}[uiLang()];
 const days=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);
  const k=dayKeyOf(d),r=daily[k]||{watchSeconds:0,gamePlays:0,starsEarned:0,videos:[],categories:{}};
  days.push({k,date:d,watch:Math.round((r.watchSeconds||0)/60),videos:(r.videos||[]).length,
   games:r.gamePlays||0,stars:r.starsEarned||0,categories:r.categories||{}})}
 const tot=days.reduce((a,d)=>({watch:a.watch+d.watch,videos:a.videos+d.videos,games:a.games+d.games,stars:a.stars+d.stars}),{watch:0,videos:0,games:0,stars:0});
 const active=days.filter(d=>d.watch||d.videos||d.games||d.stars).length;
 const catTotals={};days.forEach(d=>{for(const c in d.categories)catTotals[c]=(catTotals[c]||0)+d.categories[c]});
 const topCat=Object.entries(catTotals).sort((a,b)=>b[1]-a[1])[0];
 const maxWatch=Math.max(1,...days.map(d=>d.watch));
 return `<p class="note">${t('weeklyDesc')}</p>
 ${active?`<div class="weeklyBars" aria-hidden="true">${days.map(d=>`<div class="weeklyBar"><span style="height:${Math.max(4,Math.round(d.watch/maxWatch*64))}px"></span><small>${d.watch}</small></div>`).join('')}</div>
 <table class="dash weekly"><thead><tr><th>${t('dayCol')}</th><th>${t('watchCol')}</th><th>${t('videosCol')}</th><th>${t('gamesCol')}</th><th>${t('starsCol')}</th></tr></thead>
 <tbody>${days.map((d,i)=>`<tr><td>${d.date.toLocaleDateString(loc,{weekday:'short',day:'numeric',month:'numeric'})}${i===6?' ('+t('todayWord')+')':''}</td><td>${d.watch}</td><td>${d.videos}</td><td>${d.games}</td><td>${d.stars}</td></tr>`).join('')}
 <tr class="weeklyTotal"><td>${t('total7')}</td><td>${tot.watch}</td><td>${tot.videos}</td><td>${tot.games}</td><td>${tot.stars}</td></tr></tbody></table>
 <p class="note">${t('activeDays',{n:active})} • ${t('avgWatch',{n:active?Math.round(tot.watch/active):0})}${topCat?' • '+t('topCategory',{c:esc(catName(catOf(topCat[0]))||topCat[0]),n:topCat[1]}):''}</p>`
 :`<p class="note">${t('noWeekly')}</p>`}`}
/* قائمة المراجعة: فلاتر لغة/قسم/قناة/حالة + بحث + عدّادات + اعتماد جماعي لقناة */
let reviewFilter={lang:'',cat:'',channel:'',status:'pending',q:''};
const pendingVids=()=>VIDS.filter(v=>!v.placeholder&&reviewStatus(v)==='pending');
function reviewFiltered(){const q=reviewFilter.q.trim().toLowerCase();
 return VIDS.filter(v=>{if(v.placeholder)return false;
  if(reviewFilter.status&&reviewStatus(v)!==reviewFilter.status)return false;
  if(reviewFilter.lang&&(v.lang||'ar')!==reviewFilter.lang)return false;
  if(reviewFilter.cat&&v.category!==reviewFilter.cat)return false;
  if(reviewFilter.channel&&v.channel!==reviewFilter.channel)return false;
  if(q&&!(v.title.toLowerCase().includes(q)||(v.channel||'').toLowerCase().includes(q)||
    (catOf(v.category)?.name||'').toLowerCase().includes(q)||catName(catOf(v.category)).toLowerCase().includes(q)||
    (v.tags||[]).some(tg=>tg.toLowerCase().includes(q))||v.id.toLowerCase().includes(q)))return false;
  return true})}
function reviewCountsHtml(shown){const pend=pendingVids();
 const byLang=LANGS.map(l=>`${l.emoji} ${esc(l.native)}: ${pend.filter(v=>(v.lang||'ar')===l.id).length}`).join(' • ');
 const byChannel={};pend.forEach(v=>{byChannel[v.channel]=(byChannel[v.channel]||0)+1});
 const chans=Object.entries(byChannel).sort((a,b)=>b[1]-a[1]);
 return `<p class="note">${t('showingOf',{n:shown,t:pend.length})}<br>${t('pendingByLang')}: ${byLang}</p>
 ${chans.length?`<p class="note">${t('pendingByChannel')}: ${chans.map(([name,n])=>esc(name)+' ('+n+')').join(' • ')}</p>`:''}`}
function reviewListHtml(){const list=reviewFiltered();
 if(!list.length)return `<p class="note">${pendingVids().length?t('noReviewMatch'):t('noPending')}</p>`;
 return list.map(v=>{const st=reviewStatus(v);
  return `<div class="check reviewItem"><span>${esc(v.title)}<small>${esc(v.channel)} • ${esc(langOf(v.lang||'ar')?.native||v.lang||'')} • ${esc(catName(catOf(v.category)))} • ${v.ages.join('، ')}${v.music?' • '+t('withMusic'):''} • ${st==='pending'?t('stPending'):st==='approved'?t('stApproved'):st==='rejected'?t('stRejected'):t('stUnavailable')}</small></span>
  <span class="reviewBtns">${st!=='approved'?`<button type="button" class="chip" onclick="reviewVideo('${esc(v.id)}','approved')">${t('approveBtn')}</button>`:''}
  ${st!=='rejected'?`<button type="button" class="chip" onclick="reviewVideo('${esc(v.id)}','rejected')">${t('rejectBtn')}</button>`:''}
  ${st!=='pending'?`<button type="button" class="chip" onclick="reviewVideo('${esc(v.id)}','pending')">${t('backPendingBtn')}</button>`:''}</span></div>`}).join('')}
function reviewQueueHtml(){const channels=[...new Set(VIDS.filter(v=>!v.placeholder).map(v=>v.channel).filter(Boolean))].sort();
 const opt=(val,label,cur)=>`<option value="${esc(val)}" ${cur===val?'selected':''}>${esc(label)}</option>`;
 return `<div class="reviewControls">
  <label>${t('filterLang')}<select onchange="setReviewFilter('lang',this.value)">${opt('',t('allLangs'),reviewFilter.lang)}${LANGS.map(l=>opt(l.id,l.emoji+' '+l.native,reviewFilter.lang)).join('')}</select></label>
  <label>${t('filterCat')}<select onchange="setReviewFilter('cat',this.value)">${opt('',t('allCats'),reviewFilter.cat)}${CATS.map(c=>opt(c.id,c.emoji+' '+catName(c),reviewFilter.cat)).join('')}</select></label>
  <label>${t('filterChannel')}<select onchange="setReviewFilter('channel',this.value)">${opt('',t('allChannels'),reviewFilter.channel)}${channels.map(c=>opt(c,c,reviewFilter.channel)).join('')}</select></label>
  <label>${t('statusWord')}<select onchange="setReviewFilter('status',this.value)">${opt('pending',t('stPending'),reviewFilter.status)}${opt('',t('allStatuses'),reviewFilter.status)}${opt('approved',t('stApproved'),reviewFilter.status)}${opt('rejected',t('stRejected'),reviewFilter.status)}${opt('unavailable',t('stUnavailable'),reviewFilter.status)}</select></label>
  <label class="reviewSearch">${t('searchReview')}<input type="search" value="${esc(reviewFilter.q)}" placeholder="${t('searchReviewPh')}" oninput="setReviewFilter('q',this.value)"></label>
 </div>
 <div id="reviewCounts">${reviewCountsHtml(reviewFiltered().length)}</div>
 <div class="parentVideos" id="reviewList">${reviewListHtml()}</div>`}
function updateReview(){const list=document.getElementById('reviewList'),
 counts=document.getElementById('reviewCounts'),dash=document.getElementById('dashboardBox');
 if(list)list.innerHTML=reviewListHtml();
 if(counts)counts.innerHTML=reviewCountsHtml(reviewFiltered().length);
 if(dash)dash.innerHTML=dashboard()}
window.setReviewFilter=(k,val)=>{reviewFilter[k]=val;updateReview()};
window.reviewVideo=(id,st)=>{const v=VIDS.find(x=>x.id===id);if(!v)return;
 settings.reviewOverrides[id]=st;
 if(st==='approved')settings.channelOverrides[v.channel]='approved';save();updateReview()};
window.bulkApproveChannel=channel=>{const list=pendingVids().filter(v=>v.channel===channel);
 if(!list.length)return;
 if(!confirm(t('confirmBulk',{channel,n:list.length})))return;
 list.forEach(v=>{settings.reviewOverrides[v.id]='approved'});
 settings.channelOverrides[channel]='approved';save();updateReview()};
function profileData(){return store('bobo-profile-data',{})}
window.switchProfile=id=>{const all=profileData();all[settings.activeProfile]={favourites,history,stars,memorize,daily};
 const d=all[id]||{};favourites=d.favourites||[];history=d.history||[];stars=d.stars||0;memorize=d.memorize||{};daily=d.daily&&typeof d.daily==='object'?d.daily:{};
 settings.activeProfile=id;localStorage.setItem('bobo-profile-data',JSON.stringify(all));save();saveLists();goHome()};
function parentPanel(){const m=document.getElementById('modal');
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-label="${t('parentSettings')}"><h2>${t('parentSettings')}</h2>
  <p class="note">${t('parentIntro')}</p>
  <div id="dashboardBox">${dashboard()}</div>
  <fieldset><legend>${t('weeklyTitle')}</legend>${weeklyReport()}</fieldset>
  <fieldset><legend>${t('reviewTitle')}</legend>${reviewQueueHtml()}</fieldset>
  <fieldset><legend>${t('pinLangHead')}</legend>
  <label>${t('pinLabel')}<input id="newPin" type="password" inputmode="numeric" maxlength="8" autocomplete="new-password"></label>
  <label>${t('uiLangLabel')}<select id="uiLang">${[['ar','العربية'],['sv','Svenska'],['en','English'],['bs','Bosanski']].map(x=>`<option value="${x[0]}" ${settings.uiLang===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></label>
  <label class="check"><input id="motion" type="checkbox" ${settings.motion?'checked':''}> ${t('motionLabel')}</label>
  <label class="check"><input id="sound" type="checkbox" ${settings.sound?'checked':''}> ${t('soundLabel')}</label>
  <label>${t('schedStart')}<input id="schedStart" type="time" value="${esc(settings.scheduleStart)}"></label>
  <label>${t('schedEnd')}<input id="schedEnd" type="time" value="${esc(settings.scheduleEnd)}"></label></fieldset>
  <fieldset><legend>${t('profilesHead')}</legend>
  <p class="note">${t('currentProfile')}: ${esc(settings.activeProfile)} • ${t('profilesWord')}: ${settings.profiles.map(x=>esc(x.name)).join('، ')||t('noExtraProfiles')}</p>
  <label>${t('newProfileName')}<input id="profileName" maxlength="24"></label>
  <button type="button" class="back wide" id="addProfileBtn">${t('addProfile')}</button>
  ${settings.profiles.map(x=>`<button type="button" class="chip" onclick="switchProfile('${esc(x.id)}')">${t('switchTo',{name:esc(x.name)})}</button>`).join('')}
  </fieldset>
  <fieldset><legend>${t('channelsHead')}</legend>
  ${(window.BOBO_CHANNELS||[]).map(c=>{const n=VIDS.filter(v=>!v.placeholder&&v.channel===c.name).length;
    return `<label class="check"><input type="checkbox" class="chanChk" value="${esc(c.name)}" ${settings.blockedChannels.includes(c.name)?'':'checked'}>
    ${c.approved?t('approvedCh'):t('candidateCh')}: ${esc(c.name)} <small>(${esc(langOf(c.lang)?.native||c.lang)} • ${t('videosInPlatform',{n})}${settings.blockedChannels.includes(c.name)?' • '+t('hiddenNow'):''})</small></label>`}).join('')}
  <p class="note">${t('uncheckChannelNote')}</p></fieldset>
  <fieldset><legend>${t('videosHead',{n:totalApproved()})}</legend>
  <div class="parentVideos">${VIDS.filter(v=>!v.placeholder).map(v=>
    `<label class="check"><input type="checkbox" class="vidChk" value="${esc(v.id)}" ${settings.disabledVideos.includes(v.id)?'':'checked'}>
    <span>${esc(v.title)}<small>${esc(v.channel||'')} • ${esc(langOf(v.lang||'ar')?.native||'')} • ${esc(catName(catOf(v.category)))} • ${v.ages.join('، ')}${v.music?' • '+t('withMusic'):''}</small></span></label>`).join('')||`<p class="note">${t('noVideosYet')}</p>`}</div></fieldset>
  <fieldset><legend>${t('childProfileHead')}</legend>
    <label>${t('childNameLabel')}<input id="childName" maxlength="24" value="${esc(settings.childName)}" autocomplete="off"></label>
    <div class="presets" role="group" aria-label="${t('childAvatarLabel')}">${['🦉','🌙','⭐','🕊️','🐣','🦁'].map(e=>
      `<button type="button" class="chip avatar ${settings.childAvatar===e?'on':''}" data-avatar="${e}" aria-pressed="${settings.childAvatar===e}">${e}</button>`).join('')}</div>
  </fieldset>
  <fieldset><legend>${t('watchTimeHead')}</legend>
    <label>${t('sessionMin')}<input id="mins" type="number" min="5" max="180" step="5" value="${settings.minutes}"></label>
    <div class="presets">${[10,15,30,45,60].map(n=>`<button type="button" class="chip" onclick="document.getElementById('mins').value=${n}">${n} ${t('minShort')}</button>`).join('')}</div>
    <label>${t('dailyLimit')}<input id="daily" type="number" min="5" max="300" step="5" value="${settings.dailyMinutes}"></label>
    <label>${t('breakEvery')}<input id="brk" type="number" min="0" max="60" step="5" value="${settings.breakMinutes}"></label>
    <button type="button" class="back wide" id="extendBtn">${t('extendSession')}</button>
  </fieldset>
  <fieldset><legend>${t('agesHead')}</legend>${AGES.map(a=>`<label class="check"><input type="checkbox" class="ageChk" value="${a.id}" ${settings.ages.includes(a.id)?'checked':''}> ${ageLabel(a)}</label>`).join('')}</fieldset>
  <fieldset><legend>${t('catsHead')}</legend>${CATS.map(c=>`<label class="check"><input type="checkbox" class="catChk" value="${c.id}" ${!settings.cats||settings.cats.includes(c.id)?'checked':''}> ${c.emoji} ${esc(catName(c))}</label>`).join('')}</fieldset>
  <fieldset><legend>${t('langsHead')}</legend>${LANGS.map(l=>`<label class="check"><input type="checkbox" class="langChk" value="${l.id}" ${settings.langs.includes(l.id)?'checked':''}> ${l.emoji} ${esc(l.native)} (${esc(l.name)})</label>`).join('')}</fieldset>
  <fieldset><legend>${t('optionsHead')}</legend>
    <label class="check"><input id="calmOnly" type="checkbox" ${settings.calmOnly?'checked':''}> ${t('optCalmOnly')}</label>
    <label class="check"><input id="music" type="checkbox" ${settings.nasheedMusic?'checked':''}> ${t('optMusic')}</label>
    <label class="check"><input id="allowSearch" type="checkbox" ${settings.allowSearch?'checked':''}> ${t('optSearch')}</label>
    <label class="check"><input id="showFav" type="checkbox" ${settings.showFavourites?'checked':''}> ${t('optFav')}</label>
    <label class="check"><input id="showHist" type="checkbox" ${settings.showHistory?'checked':''}> ${t('optHist')}</label>
    <label class="check"><input id="calm" type="checkbox" ${settings.calm?'checked':''}> ${t('optCalm')}</label>
    <label class="check"><input id="gamesEnabled" type="checkbox" ${settings.gamesEnabled?"checked":""}> ${t('optGames')}</label>
    <label class="check"><input id="remember" type="checkbox" ${settings.rememberAge?'checked':''}> ${t('optRemember')}</label>
  </fieldset>
  <fieldset><legend>${t('dataHead')}</legend>
    <button type="button" class="back wide" id="exportBtn">${t('exportBtn')}</button>
    <label>${t('importLabel')}<input id="importFile" type="file" accept="application/json"></label>
    <button type="button" class="back wide" id="clearHistBtn">${t('clearHistBtn')}</button>
    <button type="button" class="back wide" id="clearFavBtn">${t('clearFavBtn')}</button>
  </fieldset>
  <p class="note">${t('embedNote')}</p>
  <p class="note"><a href="privacy.html">${t('privacyPolicy')}</a> — ${t('privacyNote')}</p>
  <button class="btn" id="saveBtn">${t('saveBtn')}</button>
  <button class="back wide" onclick="document.getElementById('modal').hidden=true">${t('closeNoSave')}</button>
  <button class="back wide" id="resetBtn">${t('resetBtn')}</button></div>`;
  let avatar=settings.childAvatar;
  m.querySelectorAll('[data-avatar]').forEach(b=>b.onclick=()=>{avatar=b.dataset.avatar;
    m.querySelectorAll('[data-avatar]').forEach(x=>{x.classList.toggle('on',x===b);
      x.setAttribute('aria-pressed',String(x===b))})});
  document.getElementById('extendBtn').onclick=()=>{rolloverDay();sessionLeft=sessionLeftNow()+600;
    saveSession(sessionLeft,(sessionState.extended||0)+600);if(timer){remain=sessionLeft;timerLabel()}
    alert(t('extendSession'))};
  document.getElementById('exportBtn').onclick=()=>{
    const blob=new Blob([JSON.stringify({settings:{...settings,pinHash:''},favourites,history,stars,daily},null,2)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);
    a.download='bobo-settings.json';a.click();URL.revokeObjectURL(a.href)};
  document.getElementById('importFile').onchange=e=>{const f=e.target.files[0];if(!f)return;
    f.text().then(t=>{try{const d=JSON.parse(t);
      if(d.settings){settings={...DEFAULTS,...d.settings,pinHash:settings.pinHash};const ok=['pending','approved','rejected','unavailable'];settings.reviewOverrides=Object.fromEntries(Object.entries(settings.reviewOverrides||{}).filter(([,v])=>ok.includes(v)));settings.channelOverrides=Object.fromEntries(Object.entries(settings.channelOverrides||{}).filter(([,v])=>ok.includes(v)))}
      if(Array.isArray(d.favourites))favourites=d.favourites;
      if(Array.isArray(d.history))history=d.history.slice(0,60);
      if(typeof d.stars==='number')stars=d.stars;
      if(d.daily&&typeof d.daily==='object')daily=d.daily;
      save();saveLists();applyCalm();applyUiLang();m.hidden=true;goHome();alert('تم الاستيراد بنجاح');
    }catch(err){alert('ملف غير صالح')}})};
  document.getElementById('clearHistBtn').onclick=()=>{if(!confirm(t('confirmClear')))return;history=[];stars=0;daily={};if(todayWatch.seconds>0)dayRec().watchSeconds=todayWatch.seconds;saveLists();parentPanel()};
  document.getElementById('clearFavBtn').onclick=()=>{if(!confirm(t('confirmClear')))return;favourites=[];saveLists();parentPanel()};
  const ap=document.getElementById('addProfileBtn');if(ap)ap.onclick=()=>{const n=document.getElementById('profileName').value.trim();if(!n)return;
   settings.profiles.push({id:'p'+Date.now(),name:n});save();parentPanel()};
  document.getElementById('saveBtn').onclick=async()=>{
    const np=document.getElementById('newPin').value.trim();
    if(np){if(!/^\d{4,8}$/.test(np)){alert('PIN يجب أن يكون 4-8 أرقام');return}settings.pinHash=await hashPin(np)}
    settings.uiLang=document.getElementById('uiLang').value;settings.motion=document.getElementById('motion').checked;
    settings.sound=document.getElementById('sound').checked;settings.scheduleStart=document.getElementById('schedStart').value;
    settings.scheduleEnd=document.getElementById('schedEnd').value;document.body.classList.toggle('calm',!settings.motion||settings.calm);
    const _oldMins=settings.minutes;settings.minutes=Math.min(180,Math.max(5,+document.getElementById('mins').value||30));if(settings.minutes!==_oldMins){sessionLeft=settings.minutes*60;saveSession(sessionLeft,0)}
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
    save();applyUiLang();m.hidden=true;goHome()};
  document.getElementById('resetBtn').onclick=()=>{if(!confirm(t('confirmClear')))return;settings={...DEFAULTS};
    localStorage.removeItem('bobo-age');save();applyCalm();applyUiLang();m.hidden=true;goHome()}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.getElementById('modal').hidden=true});
document.getElementById('modal').addEventListener('click',e=>{if(e.target.id==='modal')e.target.hidden=true});
applyCalm();applyUiLang();render();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
