// منصة بوبو — كتالوج المحتوى
// مهم: لا توجد هنا أي معرّفات يوتيوب حقيقية بعد.
// 2026-12-23: ميرو اعتمد القنوات الثماني المرشحة كلها (انظر BOBO_CHANNELS).
// اعتماد القناة لا يعني نشر فيديوهاتها تلقائياً: كل فيديو يُراجع كاملاً أولاً.
// كل العناصر الحالية خانات محتوى مخططة (placeholder:true) وتظهر كـ«قريباً».
// عند اعتماد ميرو لقناة ثم لفيديو بعينه، يُستبدل العنصر بعنصر حقيقي:
// {id:"معرّف يوتيوب", title:"العنوان", channel:"القناة", ages:["4-6"],
//  category:"quran", music:false, minutes:3, tags:["قصار السور"]}
// راجع channels-approval-ar.md قبل إضافة أي فيديو.

window.BOBO_AGES = [
  {id:"1-3",label:"1 - 3 سنوات",emoji:"👶",cls:"age1",
   desc:"صور كبيرة، أصوات هادئة، وفيديوهات قصيرة جداً",
   goals:["سماع القرآن والأذكار القصيرة","التعرف على الكلمات الأولى","الهدوء قبل النوم"],
   session:"جلسات قصيرة: 5–10 دقائق، ومع الأهل دائماً"},
  {id:"4-6",label:"4 - 6 سنوات",emoji:"🧒",cls:"age2",
   desc:"قصار السور، قصص، وضوء وصلاة، وآداب يومية",
   goals:["حفظ قصار السور","تعلم الوضوء والصلاة بالتقليد","قصص الأنبياء والأخلاق"],
   session:"جلسات: 10–20 دقيقة مع فواصل حركة"},
  {id:"7-10",label:"7 - 10 سنوات",emoji:"👦",cls:"age3",
   desc:"قصص أنبياء وسيرة وحفظ وفهم أعمق",
   goals:["فهم معاني قصار السور","السيرة النبوية وقصص الأنبياء","الأذكار والأدعية اليومية كاملة"],
   session:"جلسات: 20–30 دقيقة مع مناقشة بعد المشاهدة"},
];

window.BOBO_CATEGORIES = [
  {id:"quran",name:"قرآن كريم",emoji:"📖",color:"#2e9e6b",
   desc:"تلاوة وحفظ قصار السور بصوت واضح وهادئ",
   subtopics:["قصار السور","حفظ وتكرار","تلاوة هادئة","معاني مبسطة"]},
  {id:"stories",name:"قصص الأنبياء",emoji:"🌙",color:"#7b5cc9",
   desc:"قصص الأنبياء عليهم السلام بأسلوب يناسب العمر",
   subtopics:["آدم ونوح","إبراهيم","موسى","عيسى","يوسف","يونس"]},
  {id:"seerah",name:"السيرة النبوية",emoji:"✨",color:"#b7791f",
   desc:"مواقف من حياة النبي ﷺ وأخلاقه ورحمته",
   subtopics:["الطفولة","الرحمة","الصدق والأمانة","أصحاب النبي ﷺ"]},
  {id:"prayer",name:"وضوء وصلاة",emoji:"🕌",color:"#1f8ac0",
   desc:"تعليم الوضوء والصلاة خطوة بخطوة بالتقليد",
   subtopics:["الوضوء","أركان الصلاة","الأذان","المسجد"]},
  {id:"adhkar",name:"أذكار وأدعية",emoji:"🤲",color:"#e08a1e",
   desc:"أذكار الصباح والمساء والنوم وأدعية يومية قصيرة",
   subtopics:["الصباح والمساء","قبل النوم","أدعية يومية","أسماء الله الحسنى"]},
  {id:"akhlaq",name:"أخلاق وآداب",emoji:"💚",color:"#3d9970",
   desc:"الصدق، بر الوالدين، النظافة، وحسن التعامل",
   subtopics:["بر الوالدين","الصدق","النظافة","المشاركة","آداب الطعام"]},
  {id:"nasheed",name:"أناشيد بدون موسيقى",emoji:"🎵",color:"#d94f7a",
   desc:"أناشيد أطفال بصوت بشري فقط — الافتراضي بلا آلات",
   subtopics:["أناشيد إيمانية","أسماء الله","حروف وأرقام","قبل النوم"]},
  {id:"arabic",name:"حروف وكلمات عربية",emoji:"🔤",color:"#5b8def",
   desc:"الحروف العربية وكلمات من القرآن والحياة اليومية",
   subtopics:["الحروف","كلمات قرآنية","ألوان وأشكال","أرقام"]},
  {id:"ramadan",name:"رمضان والمناسبات",emoji:"⭐",color:"#6c4ab6",
   desc:"رمضان، العيد، والحج بأسلوب مبسط ومبهج",
   subtopics:["رمضان","العيد","الحج","ليلة القدر"]},
  {id:"learn",name:"تعلّم واكتشف",emoji:"🧠",color:"#2a9d8f",
   desc:"خلق الله في الطبيعة، وأسئلة صغيرة تفتح الفضول",
   subtopics:["خلق الله","الحيوانات","السماء والأرض","أسئلة وأجوبة"]},
];

// خانات محتوى مخططة: [العنوان، الأعمار، الدقائق المستهدفة، وسوم]
const PLANNED = {
  quran:[
    ["سورة الفاتحة — تلاوة وتكرار",["1-3","4-6","7-10"],3,["قصار السور","حفظ وتكرار"]],
    ["سورة الإخلاص للأطفال",["4-6","7-10"],2,["قصار السور","حفظ وتكرار"]],
    ["سورة الفلق والناس",["4-6","7-10"],3,["قصار السور","قبل النوم"]],
    ["سورة الكوثر والعصر",["4-6","7-10"],3,["قصار السور"]],
    ["تلاوة هادئة قبل النوم",["1-3","4-6"],5,["تلاوة هادئة"]],
    ["معاني سورة الفيل مبسطة",["7-10"],5,["معاني مبسطة"]],
  ],
  stories:[
    ["قصة سيدنا آدم عليه السلام",["4-6","7-10"],6,["آدم ونوح"]],
    ["قصة سيدنا نوح والسفينة",["4-6","7-10"],6,["آدم ونوح"]],
    ["قصة سيدنا إبراهيم عليه السلام",["7-10"],7,["إبراهيم"]],
    ["قصة سيدنا يوسف عليه السلام",["7-10"],8,["يوسف"]],
    ["قصة سيدنا موسى عليه السلام",["7-10"],8,["موسى"]],
    ["قصة سيدنا يونس والحوت",["4-6","7-10"],5,["يونس"]],
  ],
  seerah:[
    ["النبي ﷺ طفلاً",["4-6","7-10"],5,["الطفولة"]],
    ["رحمة النبي ﷺ بالأطفال",["4-6","7-10"],4,["الرحمة"]],
    ["الصادق الأمين",["7-10"],5,["الصدق والأمانة"]],
    ["النبي ﷺ والجيران",["4-6","7-10"],4,["الرحمة"]],
    ["أبو بكر الصديق رضي الله عنه",["7-10"],6,["أصحاب النبي ﷺ"]],
    ["حب النبي ﷺ",["1-3","4-6"],3,["الرحمة"]],
  ],
  prayer:[
    ["أتعلم الوضوء خطوة بخطوة",["4-6","7-10"],5,["الوضوء"]],
    ["كيف أصلي؟ ركعتان بالتقليد",["4-6","7-10"],6,["أركان الصلاة"]],
    ["ماذا نقول في الصلاة؟",["7-10"],5,["أركان الصلاة"]],
    ["الأذان — ماذا يعني؟",["4-6","7-10"],3,["الأذان"]],
    ["آداب المسجد للأطفال",["4-6","7-10"],4,["المسجد"]],
    ["أحب الصلاة",["1-3","4-6"],3,["أركان الصلاة"]],
  ],
  adhkar:[
    ["أذكار الصباح للأطفال",["4-6","7-10"],4,["الصباح والمساء"]],
    ["أذكار المساء للأطفال",["4-6","7-10"],4,["الصباح والمساء"]],
    ["دعاء قبل النوم",["1-3","4-6","7-10"],2,["قبل النوم"]],
    ["دعاء الطعام والشراب",["1-3","4-6"],2,["أدعية يومية"]],
    ["أسماء الله الحسنى — الجزء الأول",["4-6","7-10"],5,["أسماء الله الحسنى"]],
    ["أستغفر الله وأحمده",["4-6","7-10"],3,["أدعية يومية"]],
  ],
  akhlaq:[
    ["أحب أمي وأبي — بر الوالدين",["4-6","7-10"],4,["بر الوالدين"]],
    ["أقول الصدق دائماً",["4-6","7-10"],4,["الصدق"]],
    ["النظافة من الإيمان",["1-3","4-6"],3,["النظافة"]],
    ["أشارك ألعابي مع أصدقائي",["1-3","4-6"],3,["المشاركة"]],
    ["آداب الطعام",["4-6","7-10"],3,["آداب الطعام"]],
    ["أستأذن وأطرق الباب",["4-6","7-10"],3,["المشاركة"]],
  ],
  nasheed:[
    ["نشيد: الله ربي (بدون موسيقى)",["1-3","4-6"],3,["أناشيد إيمانية"]],
    ["نشيد أسماء الله الحسنى (صوت فقط)",["4-6","7-10"],4,["أسماء الله"]],
    ["نشيد الحروف العربية (بدون آلات)",["1-3","4-6"],3,["حروف وأرقام"]],
    ["نشيد قبل النوم الهادئ",["1-3","4-6"],3,["قبل النوم"]],
    ["نشيد: أنا مسلم صغير",["4-6","7-10"],3,["أناشيد إيمانية"]],
    ["نشيد الأرقام (صوت فقط)",["1-3","4-6"],3,["حروف وأرقام"]],
  ],
  arabic:[
    ["الحروف العربية: أ ب ت",["1-3","4-6"],4,["الحروف"]],
    ["الحروف العربية: ث ج ح خ",["4-6"],4,["الحروف"]],
    ["كلمات من القرآن",["7-10"],5,["كلمات قرآنية"]],
    ["الألوان بالعربية",["1-3","4-6"],3,["ألوان وأشكال"]],
    ["الأشكال والأرقام 1-10",["1-3","4-6"],4,["أرقام","ألوان وأشكال"]],
    ["كلماتي اليومية: بسم الله والحمد لله",["1-3","4-6"],3,["كلمات قرآنية"]],
  ],
  ramadan:[
    ["ما هو رمضان؟ للأطفال",["4-6","7-10"],5,["رمضان"]],
    ["أصوم مثل الكبار — يومي في رمضان",["4-6","7-10"],4,["رمضان"]],
    ["ليلة القدر",["7-10"],4,["ليلة القدر"]],
    ["فرحة العيد",["1-3","4-6","7-10"],3,["العيد"]],
    ["رحلة الحج للأطفال",["7-10"],6,["الحج"]],
    ["زكاة الفطر والعطاء",["7-10"],4,["رمضان","العيد"]],
  ],
  learn:[
    ["خلق الله: الشمس والقمر",["4-6","7-10"],4,["خلق الله","السماء والأرض"]],
    ["حيوانات ذُكرت في القرآن",["4-6","7-10"],5,["الحيوانات"]],
    ["لماذا نصلي؟ أسئلة صغيرة",["7-10"],5,["أسئلة وأجوبة"]],
    ["الماء نعمة من الله",["4-6","7-10"],4,["خلق الله"]],
    ["أصوات الطبيعة وألوانها",["1-3","4-6"],3,["السماء والأرض"]],
    ["من خلقني؟",["4-6","7-10"],3,["أسئلة وأجوبة"]],
  ],
};

window.BOBO_VIDEOS = Object.entries(PLANNED).flatMap(([category,items]) =>
  items.map(([title,ages,minutes,tags],i)=>({
    placeholder:true, lang:"ar", pace:"calm", slotId:category+"-"+(i+1),
    title:"قريباً: "+title, ages, category, music:false, minutes, tags
  }))
);

// مجموعات جاهزة (قوائم تشغيل) — تُملأ تلقائياً من الفيديوهات المعتمدة لاحقاً
window.BOBO_COLLECTIONS = [
  {id:"morning",name:"صباحي مع بوبو",emoji:"🌅",desc:"أذكار وتلاوة قصيرة لبداية اليوم",ages:["1-3","4-6","7-10"],categories:["adhkar","quran"]},
  {id:"bedtime",name:"قبل النوم",emoji:"🌙",desc:"تلاوة هادئة وأذكار ونشيد هادئ",ages:["1-3","4-6"],categories:["quran","adhkar","nasheed"]},
  {id:"first-surahs",name:"أول سور أحفظها",emoji:"📖",desc:"قصار السور بالتكرار الهادئ",ages:["4-6","7-10"],categories:["quran"]},
  {id:"prophets",name:"قصص الأنبياء",emoji:"🕊️",desc:"حلقة جديدة كل مرة من قصص الأنبياء",ages:["4-6","7-10"],categories:["stories","seerah"]},
  {id:"prayer-steps",name:"أتعلم الصلاة",emoji:"🕌",desc:"وضوء وصلاة خطوة بخطوة",ages:["4-6","7-10"],categories:["prayer"]},
  {id:"manners",name:"أخلاقي الجميلة",emoji:"💚",desc:"صدق وبر ونظافة ومشاركة",ages:["1-3","4-6","7-10"],categories:["akhlaq"]},
  {id:"little",name:"الصغار أولاً",emoji:"👶",desc:"قصير وهادئ لأصغر أصدقائنا",ages:["1-3"],categories:["quran","adhkar","nasheed","arabic"]},
  {id:"ramadan-pack",name:"رمضان مع بوبو",emoji:"⭐",desc:"رمضان والعيد والحج للأطفال",ages:["4-6","7-10"],categories:["ramadan","adhkar","quran"]},
];


// ---- v5: اللغات الأربع — كل لغة قسمها المستقل ----
window.BOBO_LANGUAGES = [
  {id:"ar",name:"العربية",native:"العربية",emoji:"🇪🇬",cls:"lang-ar",dir:"rtl",
   desc:"قرآن وقصص وأناشيد بالعربية",hello:"أهلاً بك في منصة بوبو!"},
  {id:"sv",name:"السويدية",native:"Svenska",emoji:"🇸🇪",cls:"lang-sv",dir:"ltr",
   desc:"Islam för barn på svenska",hello:"Välkommen till Bobo!"},
  {id:"en",name:"الإنجليزية",native:"English",emoji:"🇬🇧",cls:"lang-en",dir:"ltr",
   desc:"Islamic videos for kids in English",hello:"Welcome to Bobo!"},
  {id:"bs",name:"البوسنية",native:"Bosanski",emoji:"🇧🇦",cls:"lang-bs",dir:"ltr",
   desc:"Islamski sadržaj za djecu na bosanskom",hello:"Dobrodošli u Bobo!"},
];

// القنوات المعتمدة من ميرو 2026-12-23 (كل المرشحات الثماني).
// كل فيديو منها ما زال يحتاج مراجعة كاملة قبل إضافته.
window.BOBO_CHANNELS = [
  {name:"One4Kids / Zaky & Friends",lang:"en",approved:true,note:"أصوات بشرية بلا آلات حسب المصادر"},
  {name:"Muslim Reminder Kids",lang:"en",approved:true,note:"بلا موسيقى حسب وصف القناة"},
  {name:"Omar & Hana — No Instruments فقط",lang:"en",approved:true,note:"النسخ بلا آلات حصراً"},
  {name:"Zain Bhikha Kids — Voice Only فقط",lang:"en",approved:true,note:"نسخ الصوت فقط حصراً"},
  {name:"IQRA Cartoon",lang:"en",approved:true,note:"قصص أنبياء وقرآن قصيرة"},
  {name:"Muslim Kids TV",lang:"en",approved:true,note:"قصص وقيم وأدعية"},
  {name:"قصص الأنبياء - قصص القرآن",lang:"ar",approved:true,note:"بعد تحديد القناة الرسمية بالضبط"},
  {name:"Adam Wa Mishmish (آدم ومشمش)",lang:"ar",approved:true,note:"عربي للصغار"},
  // مرشحات سويدية/بوسنية للمراجعة — ليست معتمدة بعد
  {name:"Mini Muslimer",lang:"sv",approved:false,note:"تعليم الإسلام للأطفال بالسويدية — للمراجعة"},
  {name:"Learn Islam For Kids (Svenska)",lang:"sv",approved:false,note:"دروس أطفال بالسويدية — للمراجعة"},
  {name:"Learn Islam For Kids (Bosanski)",lang:"bs",approved:false,note:"دروس أطفال بالبوسنية — للمراجعة"},
  {name:"Amar i Lejla / Ramazan Kids",lang:"bs",approved:false,note:"كرتون رمضان بالبوسنية — مراجعة الموسيقى والذكاء الاصطناعي"},
  {name:"Selimova šuma",lang:"bs",approved:false,note:"كرتون بوسني 3-7 — مراجعة الموسيقى"},
  {name:"ILMBUDS",lang:"bs",approved:false,note:"منصة أطفال بالبوسنية — للمراجعة"},
];

// خانات مخططة لكل لغة (عناوين بلغتها) — تُستبدل بفيديوهات معتمدة بعد مراجعتها
const LANG_PLANNED = {
  sv:{quran:["Al-Fatiha för barn","Korta suror att lära sig","Lugn koranläsning före läggdags"],
      stories:["Berättelsen om profeten Adam","Berättelsen om profeten Nuh och arken","Berättelsen om profeten Yunus"],
      prayer:["Lär dig wudu steg för steg","Så ber jag — för barn","Vad betyder adhan?"],
      adhkar:["Morgonduas för barn","Dua före sömn","Allahums vackra namn"],
      akhlaq:["Att vara snäll mot mamma och pappa","Att säga sanningen","Att dela med vänner"],
      nasheed:["Nasheed utan musik: Allah är min Herre","Siffror och bokstäver på svenska"]},
  en:{quran:["Surah Al-Fatiha for Kids","Short Surahs to Memorize","Calm Qur'an Before Bed"],
      stories:["Prophet Adam (AS) Story","Prophet Nuh (AS) and the Ark","Prophet Yunus (AS) and the Whale"],
      seerah:["The Prophet ﷺ as a Child","The Prophet's ﷺ Kindness to Children"],
      prayer:["Learn Wudu Step by Step","How to Pray for Kids","What Is the Adhan?"],
      adhkar:["Morning Adhkar for Kids","Dua Before Sleeping","Names of Allah for Kids"],
      akhlaq:["Kindness to Parents","Always Tell the Truth","Sharing with Friends"],
      nasheed:["Vocal-Only Nasheed: Allah Is My Lord","Arabic Letters Song (No Instruments)"]},
  bs:{quran:["Sura El-Fatiha za djecu","Kratke sure za učenje","Učenje Kur'ana prije spavanja"],
      stories:["Priča o poslaniku Ademu a.s.","Priča o poslaniku Nuhu a.s. i lađi","Priča o poslaniku Junusu a.s."],
      prayer:["Učimo abdest korak po korak","Kako klanjati — za djecu","Šta je ezan?"],
      adhkar:["Jutarnji zikr za djecu","Dova prije spavanja","Allahova lijepa imena"],
      akhlaq:["Dobrota prema roditeljima","Uvijek govori istinu","Dijeljenje s prijateljima"],
      nasheed:["Ilahija bez muzike: Allah je moj Gospodar","Brojevi i slova na bosanskom"]},
};
for(const [lang,cats] of Object.entries(LANG_PLANNED))
  for(const [category,titles] of Object.entries(cats))
    titles.forEach((title,i)=>window.BOBO_VIDEOS.push({
      placeholder:true, lang, pace:"calm", slotId:lang+"-"+category+"-"+(i+1),
      title:"قريباً: "+title, ages:["4-6","7-10"], category,
      music:false, minutes:4, tags:[]}));

// «احفظ مع بوبو» — حفظ السور والأدعية بالتكرار (أصلي، مستوحى من فكرة الحفظ التفاعلي)
window.BOBO_MEMORIZE = [
  {id:"fatiha",title:"سورة الفاتحة",emoji:"📖",target:7,ages:["4-6","7-10"]},
  {id:"ikhlas",title:"سورة الإخلاص",emoji:"✨",target:7,ages:["4-6","7-10"]},
  {id:"falaq",title:"سورة الفلق",emoji:"🌙",target:7,ages:["4-6","7-10"]},
  {id:"nas",title:"سورة الناس",emoji:"🛡️",target:7,ages:["4-6","7-10"]},
  {id:"sleep-dua",title:"دعاء النوم",emoji:"😴",target:5,ages:["1-3","4-6","7-10"]},
  {id:"food-dua",title:"دعاء الطعام",emoji:"🍽️",target:5,ages:["1-3","4-6"]},
];
