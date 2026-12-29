// منصة بوبو — كتالوج المحتوى v8
// فيديوهات حقيقية من القنوات المعتمدة من ميرو (2026-12-23)، كل معرّف متأكد منه عبر YouTube oEmbed
// (العنوان + القناة) وتشغيلها بالتضمين الرسمي youtube-nocookie فقط، بلا تنزيل ولا إعادة رفع.
// v7: +29 عربي (قرآن/صلاة/أذكار/سيرة/قصص/أخلاق) +13 سويدي +12 بوسني = 123 فيديو. القنوات الجديدة مرشحة (candidate:true) بانتظار اعتماد ميرو — الأهل يقدروا يخفوها من منطقة الأهل.

// v10 مدة/إيقاع (2026-12-23): الـ70 فيديو اللي كانت بلا minutes اتملت من بيانات صفحة مشاهدة يوتيوب العامة
// (itemprop duration بصيغة ISO متقاطعة مع lengthSeconds وcanonical id) — minutes تقريب لأقرب دقيقة (المعروض «حوالي»)،
// وdurationSeconds هي القيمة الدقيقة، وminutesSource يوثق المصدر. oEmbed لا يحتوي مدة فلم يُستخدم لها.
// pace لكل الـ158 تقديري صريح (paceEstimated:true + paceSource): calm=قرآن/أذكار أو صلاة بلا موسيقى أو عنوان نوم،
// fast=نشيد بموسيقى أو عنوان رقص، medium=الباقي. ليس قياساً للمشاهدة الفعلية — يُراجع يدوياً عند الشك.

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
window.BOBO_VIDEOS = [
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "quran",
  "channel": "One4Kids / Zaky & Friends",
  "id": "D3SPvJ8QLhc",
  "lang": "en",
  "minutes": 6,
  "music": false,
  "tags": [
   "surah-al-asr"
  ],
  "title": "Learn Suratul Asr with Zaky! Quran for Kids",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "quran",
  "channel": "One4Kids / Zaky & Friends",
  "id": "3wiB3i6rrEc",
  "lang": "en",
  "minutes": 6,
  "music": false,
  "tags": [
   "surah-al-humazah"
  ],
  "title": "Learn Surah Al-Humazah with Zaky! Quran for Kids",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "quran",
  "channel": "One4Kids / Zaky & Friends",
  "id": "BcCLLPZNPHk",
  "lang": "en",
  "minutes": 5,
  "music": false,
  "tags": [
   "surah-al-ikhlas",
   "memorisation"
  ],
  "title": "Surah Al-Ikhlas Repeats with ZAKY - Let's Memorise Quran!",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "nasheed",
  "channel": "One4Kids / Zaky & Friends",
  "id": "ltknSHEkke4",
  "lang": "en",
  "minutes": 3,
  "music": false,
  "tags": [
   "quran"
  ],
  "title": "I love the Quran - Zaky Song",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+no-music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "ramadan",
  "channel": "One4Kids / Zaky & Friends",
  "id": "M9CdNuO3MaI",
  "lang": "en",
  "minutes": 3,
  "music": false,
  "tags": [
   "dua",
   "ramadan"
  ],
  "title": "Ramadan Is Coming! Learn the Ramadan Dua with Zaky",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-ramadan+no-music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "learn",
  "channel": "One4Kids / Zaky & Friends",
  "id": "oc0rBEi3zzc",
  "lang": "en",
  "minutes": 45,
  "music": false,
  "tags": [
   "prayer",
   "wudu",
   "arabic-alphabet"
  ],
  "title": "Learn & Sing Along with Zaky - Full Animated Movie",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-learn+no-music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "adhkar",
  "channel": "Muslim Reminder Kids",
  "id": "8HCuTdoQITI",
  "lang": "en",
  "minutes": 5,
  "music": false,
  "tags": [
   "eating-dua"
  ],
  "title": "Before Eating Dua & Dua After Eating Song Compilation",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "adhkar",
  "channel": "Muslim Reminder Kids",
  "id": "LqlbE3mgexw",
  "lang": "en",
  "minutes": 10,
  "music": false,
  "tags": [
   "kalima",
   "bismillah"
  ],
  "title": "First Kalima and Bismillah Song - 10 Minute Compilation",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "prayer",
  "channel": "Muslim Reminder Kids",
  "id": "3k3jM0If5Vo",
  "lang": "en",
  "minutes": 4,
  "music": false,
  "tags": [
   "tashahhud",
   "salah"
  ],
  "title": "Tashahhud Dua Song",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-prayer+no-music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "prayer",
  "channel": "Muslim Reminder Kids",
  "id": "5fgJ-YNUJoI",
  "lang": "en",
  "minutes": 6,
  "music": false,
  "tags": [
   "wudu"
  ],
  "title": "How to Make Wudu in Islam with Animation",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-prayer+no-music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "adhkar",
  "channel": "Muslim Reminder Kids",
  "id": "3I9XMmnUvag",
  "lang": "en",
  "minutes": 5,
  "music": false,
  "tags": [
   "asma-ul-husna"
  ],
  "title": "99 Beautiful Names of Allah Song (Asma ul Husna)",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "learn",
  "channel": "Muslim Reminder Kids",
  "id": "vLcJMXSXZY8",
  "lang": "en",
  "minutes": 10,
  "music": false,
  "tags": [
   "arabic-alphabet"
  ],
  "title": "The Best Arabic Alphabet Song Compilation",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-learn+no-music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "ramadan",
  "channel": "Muslim Reminder Kids",
  "id": "YUaglURbT5w",
  "lang": "en",
  "minutes": 4,
  "music": false,
  "tags": [
   "ramadan-dua"
  ],
  "title": "Ramadan Dua Song",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-ramadan+no-music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "prayer",
  "channel": "Omar & Hana — No Instruments فقط",
  "id": "F9Q6d54VX0Y",
  "lang": "en",
  "minutes": 3,
  "music": false,
  "tags": [
   "masjid"
  ],
  "title": "Omar & Hana | Let's Go To The Masjid [No Instruments]",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-prayer+no-music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "akhlaq",
  "channel": "Omar & Hana — No Instruments فقط",
  "id": "DXymUoDEdIc",
  "lang": "en",
  "minutes": 3,
  "music": false,
  "tags": [
   "orphans",
   "kindness"
  ],
  "title": "Omar & Hana x Zaky | Loving Orphans [No Instruments]",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-akhlaq+no-music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "adhkar",
  "channel": "Omar & Hana — No Instruments فقط",
  "id": "ylS49oaDarQ",
  "lang": "en",
  "minutes": 3,
  "music": false,
  "tags": [
   "dhikr"
  ],
  "title": "Omar & Hana x Zaky | We Remember Allah [No Instruments]",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "nasheed",
  "channel": "Omar & Hana — No Instruments فقط",
  "id": "w4q0umKolfQ",
  "lang": "en",
  "minutes": 3,
  "music": false,
  "tags": [
   "creation"
  ],
  "title": "Omar & Hana x Zaky | Allah Created Everything [No Instruments]",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+no-music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "seerah",
  "channel": "Omar & Hana — No Instruments فقط",
  "id": "ql8tKQ0sCIM",
  "lang": "en",
  "minutes": 3,
  "music": false,
  "tags": [
   "prophet-muhammad"
  ],
  "title": "Omar & Hana x Zaky | I Love Muhammad [No Instruments]",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+no-music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "ramadan",
  "channel": "Omar & Hana — No Instruments فقط",
  "id": "7ZP9Igza1Mo",
  "lang": "en",
  "minutes": 3,
  "music": false,
  "tags": [
   "fasting"
  ],
  "title": "I'm Fasting | No Instruments | Omar & Hana",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-ramadan+no-music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "adhkar",
  "channel": "Omar & Hana — No Instruments فقط",
  "id": "dJkXo-yGVQI",
  "lang": "en",
  "minutes": 14,
  "music": false,
  "tags": [
   "dua-before-sleeping"
  ],
  "title": "Omar & Hana Compilation 14 mins [No Instruments]",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "prayer",
  "channel": "Zain Bhikha Kids — Voice Only فقط",
  "id": "_cappeT2Ef8",
  "lang": "en",
  "minutes": 4,
  "music": false,
  "tags": [
   "salah"
  ],
  "title": "The Salaah Song (Voice Only) | Zain Bhikha Kids",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-prayer+no-music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "learn",
  "channel": "Zain Bhikha Kids — Voice Only فقط",
  "id": "5bCqAit0fYM",
  "lang": "en",
  "minutes": 4,
  "music": false,
  "tags": [
   "body",
   "gratitude"
  ],
  "title": "The Body Song (Voice Only) | Zain Bhikha Kids",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-learn+no-music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "akhlaq",
  "channel": "Zain Bhikha Kids — Voice Only فقط",
  "id": "0e1_Cw5PjeE",
  "lang": "en",
  "minutes": 3,
  "music": false,
  "tags": [
   "caring"
  ],
  "title": "The Caring and Consideration Song (Voice Only)",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-akhlaq+no-music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "nasheed",
  "channel": "Zain Bhikha Kids — Voice Only فقط",
  "id": "RWn5WxIcp4Y",
  "lang": "en",
  "minutes": 3,
  "music": false,
  "tags": [
   "creation"
  ],
  "title": "Allah Made Everything | Voice-Only | Zain Bhikha Kids",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+no-music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "akhlaq",
  "channel": "Zain Bhikha Kids — Voice Only فقط",
  "id": "XK0nNbZ01n4",
  "lang": "en",
  "minutes": 33,
  "music": false,
  "tags": [
   "compilation",
   "salah"
  ],
  "title": "Dada and Me Song Compilation 33 Minutes Voice-Only",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-akhlaq+no-music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "stories",
  "channel": "IQRA Cartoon",
  "id": "fzOBRSvmSC8",
  "lang": "en",
  "minutes": 15,
  "music": true,
  "tags": [
   "prophet-adam"
  ],
  "title": "Prophet Stories: Adam (AS) Ep 01 | IQRA Cartoon",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "stories",
  "channel": "IQRA Cartoon",
  "id": "W45DrRGECQE",
  "lang": "en",
  "minutes": 15,
  "music": true,
  "tags": [
   "prophet-ibrahim"
  ],
  "title": "Prophet Stories: Ibrahim (AS) Ep 06 | IQRA Cartoon",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "stories",
  "channel": "IQRA Cartoon",
  "id": "_nKqgSky4Sg",
  "lang": "en",
  "minutes": 12,
  "music": false,
  "tags": [
   "prophet-ismail"
  ],
  "title": "Prophet Stories: Ismail (AS) Ep 08 | IQRA Cartoon",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+no-music"
 },
 {
  "ages": [
   "7-10"
  ],
  "category": "stories",
  "channel": "IQRA Cartoon",
  "id": "l7s8R9ugb98",
  "lang": "en",
  "minutes": 20,
  "music": true,
  "tags": [
   "prophet-isa"
  ],
  "title": "Prophet Stories: Isa / Jesus (AS) Ep 31 | IQRA Cartoon",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
 {
  "ages": [
   "7-10"
  ],
  "category": "seerah",
  "channel": "IQRA Cartoon",
  "id": "Km8L3zODZyc",
  "lang": "en",
  "minutes": 12,
  "music": false,
  "tags": [
   "prophet-muhammad"
  ],
  "title": "Prophet Muhammad (s) Family Background - No Music | IQRA",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+no-music"
 },
 {
  "ages": [
   "7-10"
  ],
  "category": "quran",
  "channel": "IQRA Cartoon",
  "id": "AcsO5ZsGZ0I",
  "lang": "en",
  "minutes": 8,
  "music": true,
  "tags": [
   "surah-al-masad",
   "tafsir"
  ],
  "title": "Surah Lahab #111 | Kids Quran Tafsir | IQRA Cartoon",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
 {
  "ages": [
   "7-10"
  ],
  "category": "adhkar",
  "channel": "IQRA Cartoon",
  "id": "5SPYPf24wWs",
  "lang": "en",
  "minutes": 5,
  "music": true,
  "tags": [
   "dua"
  ],
  "title": "Kids Dua: Removing Sin | Quranic Dua Series #3 | IQRA",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "adhkar",
  "channel": "Muslim Kids TV",
  "id": "NZxNII3hywY",
  "lang": "en",
  "minutes": 3,
  "music": true,
  "tags": [
   "bismillah"
  ],
  "title": "Islamic Songs For Kids | Bismillah | Muslim Kids TV",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "category": "prayer",
  "channel": "Muslim Kids TV",
  "id": "oUHFWTka3HE",
  "lang": "en",
  "minutes": 3,
  "music": true,
  "tags": [
   "adhan"
  ],
  "title": "Let's Learn About Athan | Muslim Kids TV",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-prayer+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "learn",
  "channel": "Muslim Kids TV",
  "id": "CzBlql8cXjY",
  "lang": "en",
  "minutes": 30,
  "music": true,
  "tags": [
   "compilation"
  ],
  "title": "30 Minutes Compilation of Islamic Cartoons and Songs",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-learn+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "nasheed",
  "channel": "Muslim Kids TV",
  "id": "3V_76cWwKHE",
  "lang": "en",
  "minutes": 30,
  "music": true,
  "tags": [
   "compilation"
  ],
  "title": "Islamic Cartoons and Songs Compilation | Muslim Kids TV",
  "pace": "fast",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "ramadan",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "26AEvKeYdUs",
  "lang": "ar",
  "minutes": 33,
  "music": true,
  "tags": [
   "رمضان",
   "قصة"
  ],
  "title": "قصص رمضان مع كابريتا | الفانوس الصغير الذي وجد نوره | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-ramadan+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "ramadan",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "mi_kOQADkjU",
  "lang": "ar",
  "minutes": 25,
  "music": true,
  "tags": [
   "رمضان",
   "قصة"
  ],
  "title": "قصة رمضان: همسة رمضانية مع كابريتا | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-ramadan+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "ramadan",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "xd43LPHUzCo",
  "lang": "ar",
  "minutes": 28,
  "music": true,
  "tags": [
   "رمضان",
   "مشاركة"
  ],
  "title": "قصة رمضان: تمرات المشاركة مع كابريتا | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-ramadan+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "akhlaq",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "G_sZxUgFqwQ",
  "lang": "ar",
  "minutes": 20,
  "music": true,
  "tags": [
   "قيم",
   "مشاركة"
  ],
  "title": "حلقات قيم حسنة للأطفال | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-akhlaq+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "akhlaq",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "NVz5xRghWHs",
  "lang": "ar",
  "minutes": 1,
  "music": true,
  "tags": [
   "شكرا",
   "أدب"
  ],
  "title": "أغنية شكراً عفواً للأطفال | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-akhlaq+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "akhlaq",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "Ae4HVWr7ysE",
  "lang": "ar",
  "minutes": 10,
  "music": true,
  "tags": [
   "عائلة"
  ],
  "title": "أحب عائلتي - مجموعة العائلة | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-akhlaq+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "akhlaq",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "CthHPhW0hG8",
  "lang": "ar",
  "minutes": 60,
  "music": true,
  "tags": [
   "ماما",
   "عائلة"
  ],
  "title": "أغنية ماما والمزيد 60 دقيقة | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-akhlaq+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "learn",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "iYqUH5cFSAg",
  "reviewNote": "2026-12-29 Codex review: sea story, not a prophet story; moved stories->learn, approval status unchanged",
  "lang": "ar",
  "minutes": 22,
  "music": true,
  "tags": [
   "قصة",
   "بحر"
  ],
  "title": "تحت البحار - قصة محكية للأطفال | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-learn+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "arabic",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "etAPDF2i9s0",
  "lang": "ar",
  "minutes": 40,
  "music": true,
  "tags": [
   "حروف",
   "حيوانات"
  ],
  "title": "أغنية الحروف العربية مع الحيوانات 40 دقيقة | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-arabic+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "arabic",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "n0bnMUKYLqg",
  "lang": "ar",
  "minutes": 42,
  "music": true,
  "tags": [
   "حروف",
   "أرقام"
  ],
  "title": "أساسيات اللغة العربية للأطفال 42 دقيقة | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-arabic+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "arabic",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "Sp85Q-qiqQw",
  "lang": "ar",
  "minutes": 60,
  "music": true,
  "tags": [
   "حروف",
   "أرقام"
  ],
  "title": "أغاني عربية للأطفال 60 دقيقة | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-arabic+music"
 },
 {
  "ages": [
   "4-6"
  ],
  "category": "arabic",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "XKsJ-n-hiOs",
  "lang": "ar",
  "minutes": 80,
  "music": true,
  "tags": [
   "تعليمي"
  ],
  "title": "أغاني أطفال تعليمية عربية 80 دقيقة | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-arabic+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "arabic",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "RMTnNyVb_3g",
  "lang": "ar",
  "minutes": 57,
  "music": true,
  "tags": [
   "ألوان",
   "أشكال"
  ],
  "title": "تعلم الألوان للأطفال 57 دقيقة | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-arabic+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "arabic",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "eZmQ-SnSD8Y",
  "lang": "ar",
  "minutes": 2,
  "music": true,
  "tags": [
   "أرقام"
  ],
  "title": "العد من 1 إلى 10 للأطفال | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-arabic+music"
 },
 {
  "ages": [
   "1-3"
  ],
  "category": "arabic",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "kyvt4o_PsZo",
  "lang": "ar",
  "minutes": 20,
  "music": true,
  "tags": [
   "حروف",
   "نوم"
  ],
  "title": "أغاني للأطفال من 0 إلى 2 - 20 دقيقة | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-arabic+music"
 },
 {
  "ages": [
   "1-3"
  ],
  "category": "arabic",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "-DtOGNDF_-k",
  "lang": "ar",
  "minutes": 40,
  "music": true,
  "tags": [
   "أصوات"
  ],
  "title": "أغنية أصوات الأطفال الأولى | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-arabic+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "nasheed",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "DwZ5ZX7OYaI",
  "lang": "ar",
  "minutes": 50,
  "music": true,
  "tags": [
   "أغاني"
  ],
  "title": "أفضل أغاني الأطفال العربية 50 دقيقة | آدم ومشمش",
  "pace": "fast",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "nasheed",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "ZkF_A4DBlN8",
  "lang": "ar",
  "minutes": 35,
  "music": true,
  "tags": [
   "حركة"
  ],
  "title": "أغنية الحركات وأغاني الرقص | آدم ومشمش",
  "pace": "fast",
  "paceEstimated": true,
  "paceSource": "estimated:title-dance"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "nasheed",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "8yt8Skbrk7I",
  "lang": "ar",
  "minutes": 2,
  "music": true,
  "tags": [
   "روضة"
  ],
  "title": "هيا نجلس على الأرض | أغنية وقت الحلقة | آدم ومشمش",
  "pace": "fast",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "nasheed",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "y_x8ZvQQ3U0",
  "lang": "ar",
  "minutes": 2,
  "music": true,
  "tags": [
   "نوم"
  ],
  "title": "أغنية روتين ما قبل النوم | آدم ومشمش",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:title-sleep"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "arabic",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "b35ITFU1ZWI",
  "lang": "ar",
  "minutes": 67,
  "music": true,
  "tags": [
   "صيف",
   "سفر"
  ],
  "title": "أغاني الصيف والسفر للأطفال | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-arabic+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "arabic",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "wHRBVvlnaCY",
  "lang": "ar",
  "minutes": 15,
  "music": true,
  "tags": [
   "فصول"
  ],
  "title": "مجموعة أغاني موسمية | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-arabic+music"
 },
 {
  "ages": [
   "1-3",
   "4-6"
  ],
  "category": "arabic",
  "channel": "Adam Wa Mishmish (آدم ومشمش)",
  "id": "UbF30d6izo4",
  "lang": "ar",
  "minutes": 16,
  "music": true,
  "tags": [
   "بحر",
   "نظافة"
  ],
  "title": "حلقات الموسم الرابع | آدم ومشمش",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-arabic+music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "candidate": true,
  "category": "seerah",
  "channel": "Mini Muslimer",
  "id": "DGVER976mck",
  "lang": "sv",
  "music": true,
  "tags": [
   "seerah"
  ],
  "title": "Profeten Muhammed - Avsnitt 1 | Mini Muslimer",
  "minutes": 8,
  "durationSeconds": 483,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "candidate": true,
  "category": "seerah",
  "channel": "Mini Muslimer",
  "id": "C50fKhVRLoc",
  "lang": "sv",
  "music": true,
  "tags": [
   "seerah"
  ],
  "title": "Profeten Muhammed - Avsnitt 5 (Mötet med munken Bahira)",
  "minutes": 9,
  "durationSeconds": 544,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "candidate": true,
  "category": "stories",
  "channel": "Mini Muslimer",
  "id": "eMjef0-OdDY",
  "lang": "sv",
  "music": true,
  "tags": [
   "isa"
  ],
  "title": "Profeten Jesus, frid vare med honom (Del 1)",
  "minutes": 15,
  "durationSeconds": 910,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "candidate": true,
  "category": "ramadan",
  "channel": "Mini Muslimer",
  "id": "RY0NN2dAfL0",
  "lang": "sv",
  "music": true,
  "tags": [
   "ramadan"
  ],
  "title": "Äntligen Ramadan!! del 2 | Mini Muslimer",
  "minutes": 16,
  "durationSeconds": 962,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-ramadan+music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "candidate": true,
  "category": "adhkar",
  "channel": "Mini Muslimer",
  "id": "86hG2Dqk36c",
  "lang": "sv",
  "music": true,
  "tags": [
   "names-of-allah"
  ],
  "title": "Al-Ghani (Den Rike) | Mini Muslimer",
  "minutes": 7,
  "durationSeconds": 394,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "candidate": true,
  "category": "adhkar",
  "channel": "Bissan ElBaz",
  "id": "0UFQwvSvLJI",
  "lang": "sv",
  "music": true,
  "tags": [
   "names-of-allah"
  ],
  "title": "Al-Latif (Den Välvillige)",
  "minutes": 5,
  "durationSeconds": 274,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "candidate": true,
  "category": "adhkar",
  "channel": "Bissan ElBaz",
  "id": "ySwAB2Szuqk",
  "lang": "sv",
  "music": true,
  "tags": [
   "names-of-allah"
  ],
  "title": "Avsnitt 3 Al-Shakur",
  "minutes": 7,
  "durationSeconds": 414,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "candidate": true,
  "category": "stories",
  "channel": "Amar i Lejla / Ramazan Kids",
  "id": "4CqrOdNXJcw",
  "lang": "bs",
  "music": true,
  "tags": [
   "junus"
  ],
  "title": "Amar i Lejla – Morska avantura | Priča o Junusu a.s",
  "minutes": 9,
  "durationSeconds": 543,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
 {
  "ages": [
   "4-6",
   "7-10"
  ],
  "candidate": true,
  "category": "adhkar",
  "channel": "Amar i Lejla / Ramazan Kids",
  "id": "d8U044jKCxw",
  "lang": "bs",
  "music": true,
  "tags": [
   "dua"
  ],
  "title": "Crtani za Djecu o Dovi | Amar i Lejla",
  "minutes": 4,
  "durationSeconds": 214,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
 {
  "ages": [
   "4-6"
  ],
  "candidate": true,
  "category": "akhlaq",
  "channel": "Selimova šuma",
  "id": "0dCgxm7GYVQ",
  "lang": "bs",
  "music": true,
  "tags": [
   "bismillah"
  ],
  "title": "Bismillah prije kolača – Selimova šuma (Ep. 1)",
  "minutes": 6,
  "durationSeconds": 341,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-akhlaq+music"
 },
{
 "id": "PDgi0UJBy0E",
 "title": "حفظ سورة الفاتحة بطريقة جديدة - أحلى طريقة لحفظ القرآن للأطفال",
 "channel": "قناة داوود للأطفال - Dawood Kids TV",
 "lang": "ar",
 "category": "quran",
 "ages": [
  "1-3",
  "4-6"
 ],
 "minutes": 6,
 "music": false,
 "tags": [
  "قصار السور",
  "حفظ وتكرار"
 ],
 "candidate": true,
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
{
 "id": "rJIsyMuk5rU",
 "title": "سورة الفاتحة - تعليم القرآن للأطفال",
 "channel": "قناة داوود للأطفال - Dawood Kids TV",
 "lang": "ar",
 "category": "quran",
 "ages": [
  "1-3",
  "4-6"
 ],
 "minutes": 3,
 "music": false,
 "tags": [
  "قصار السور",
  "تلاوة هادئة"
 ],
 "candidate": true,
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
{
 "id": "7CLccP_tElk",
 "title": "١٠ من قصار السور (١) - أحلى طريقة لتعليم القرآن للأطفال",
 "channel": "قناة داوود للأطفال - Dawood Kids TV",
 "lang": "ar",
 "category": "quran",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 21,
 "music": false,
 "tags": [
  "قصار السور",
  "حفظ وتكرار"
 ],
 "candidate": true,
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
{
 "id": "pC1RvXbnnXI",
 "title": "سورة الفاتحة للأطفال | Quran for Kids: Learn Surat Al-Fatiha",
 "channel": "Musk Channel",
 "lang": "ar",
 "category": "quran",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 5,
 "music": false,
 "tags": [
  "قصار السور",
  "حفظ وتكرار"
 ],
 "candidate": true,
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
{
 "id": "aMKnCveaoD0",
 "title": "تعلّم سورة الفاتحة | القرآن للأطفال",
 "channel": "Osratouna tv - قناة أسرتنا",
 "lang": "ar",
 "category": "quran",
 "ages": [
  "1-3",
  "4-6"
 ],
 "minutes": 4,
 "music": false,
 "tags": [
  "قصار السور"
 ],
 "candidate": true,
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
{
 "id": "y3Hd5srW_ak",
 "title": "تعلم كيفية الوضوء للأطفال - كارتون تعليم الوضوء مع زكريا",
 "channel": "Learn with Zakaria - تعلم مع زكريا",
 "lang": "ar",
 "category": "prayer",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 2,
 "music": true,
 "tags": [
  "الوضوء"
 ],
 "candidate": true,
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-prayer+music"
 },
{
 "id": "edL3W38ODd4",
 "title": "تعلم كيفية الصلاة مع زكريا - تعليم الصلاة للأطفال",
 "channel": "Learn with Zakaria - تعلم مع زكريا",
 "lang": "ar",
 "category": "prayer",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 7,
 "music": true,
 "tags": [
  "أركان الصلاة"
 ],
 "candidate": true,
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-prayer+music"
 },
{
 "id": "7Cpyd0diIL4",
 "title": "الوضوء - أنشودة تعليم الوضوء للأطفال بدون إيقاع",
 "channel": "نون تون - Noon Toon",
 "lang": "ar",
 "category": "prayer",
 "ages": [
  "1-3",
  "4-6"
 ],
 "minutes": 2,
 "music": false,
 "tags": [
  "الوضوء",
  "بدون إيقاع"
 ],
 "candidate": true,
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-prayer+no-music"
 },
{
 "id": "ywkwcUn0kxA",
 "title": "الوضوء (بدون إيقاع) - جاد وإياد مقداد | طيور الجنة",
 "channel": "قناة طيور الجنة | toyoraljanahtv",
 "lang": "ar",
 "category": "prayer",
 "ages": [
  "1-3",
  "4-6"
 ],
 "minutes": 4,
 "music": false,
 "tags": [
  "الوضوء",
  "بدون إيقاع"
 ],
 "candidate": true,
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-prayer+no-music"
 },
{
 "id": "DCFYTpVZCJk",
 "title": "أغنية الوضوء بدون موسيقى | قناة هدهد",
 "channel": "HudHud",
 "lang": "ar",
 "category": "prayer",
 "ages": [
  "1-3",
  "4-6"
 ],
 "minutes": 2,
 "music": false,
 "tags": [
  "الوضوء",
  "بدون موسيقى"
 ],
 "candidate": true,
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-prayer+no-music"
 },
{
 "id": "Fm2RFyK3TEw",
 "title": "تعلم كيفية الصلاة مع رامي | تعليم الصلاة للأطفال",
 "channel": "Osratouna tv - قناة أسرتنا",
 "lang": "ar",
 "category": "prayer",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 10,
 "music": true,
 "tags": [
  "أركان الصلاة"
 ],
 "candidate": true,
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-prayer+music"
 },
{
 "id": "pyJ1nDj9Jg8",
 "title": "أذكار الصباح والمساء للأطفال | Quran Buds",
 "channel": "Quran Buds | براعم القرآن",
 "lang": "ar",
 "category": "adhkar",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 2,
 "music": false,
 "tags": [
  "الصباح والمساء",
  "بدون موسيقى"
 ],
 "candidate": true,
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
{
 "id": "Z9NnZ7LRYH0",
 "title": "أذكار الصباح والمساء للأطفال: الإخلاص والفلق والناس",
 "channel": "Quran Buds | براعم القرآن",
 "lang": "ar",
 "category": "adhkar",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 3,
 "music": false,
 "tags": [
  "الصباح والمساء",
  "المعوذات"
 ],
 "candidate": true,
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
{
 "id": "5sdp84Zab1w",
 "title": "أسماء الله الحسنى | أناشيد إسلامية للأطفال | بدون إيقاع",
 "channel": "Rayhana Kids TV - قناة ريحانة للأطفال",
 "lang": "ar",
 "category": "adhkar",
 "ages": [
  "1-3",
  "4-6",
  "7-10"
 ],
 "minutes": 4,
 "music": false,
 "tags": [
  "أسماء الله الحسنى",
  "بدون إيقاع"
 ],
 "candidate": true,
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
{
 "id": "SPonZeJyDl0",
 "title": "سبحان الله والحمد لله | أغنية الأذكار بدون موسيقى للأطفال",
 "channel": "HudHud",
 "lang": "ar",
 "category": "adhkar",
 "ages": [
  "1-3",
  "4-6"
 ],
 "minutes": 3,
 "music": false,
 "tags": [
  "أدعية يومية",
  "بدون موسيقى"
 ],
 "candidate": true,
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
{
 "id": "jXT6PyyRLcI",
 "title": "دعاء النوم | طيور الجنة",
 "channel": "قناة طيور الجنة | toyoraljanahtv",
 "lang": "ar",
 "category": "adhkar",
 "ages": [
  "1-3",
  "4-6"
 ],
 "minutes": 2,
 "music": true,
 "tags": [
  "قبل النوم"
 ],
 "candidate": true,
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:title-sleep"
 },
{
 "id": "a7dMWTz_2p8",
 "title": "أغنية محمد نبينا ﷺ بدون موسيقى | قناة هدهد",
 "channel": "HudHud",
 "lang": "ar",
 "category": "seerah",
 "ages": [
  "1-3",
  "4-6"
 ],
 "minutes": 2,
 "music": false,
 "tags": [
  "الرحمة",
  "بدون موسيقى"
 ],
 "candidate": true,
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+no-music"
 },
{
 "id": "ECJ_PzG2MAw",
 "title": "هل تعلم؟ | السيرة النبوية - أسئلة وأجوبة عن حياة الرسول ﷺ للأطفال",
 "channel": "Learn with Zakaria - تعلم مع زكريا",
 "lang": "ar",
 "category": "seerah",
 "ages": [
  "7-10"
 ],
 "minutes": 10,
 "music": true,
 "tags": [
  "الصدق والأمانة"
 ],
 "candidate": true,
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+music"
 },
{
 "id": "67VgFvJ18Hk",
 "title": "السيرة النبوية للأطفال الحلقة 1",
 "channel": "sameh Algazar - سامح الجزار",
 "lang": "ar",
 "category": "seerah",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 12,
 "music": true,
 "tags": [
  "الطفولة"
 ],
 "candidate": true,
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+music"
 },
{
 "id": "nXbHD5HHoTQ",
 "title": "أغنية السيرة النبوية للأطفال بدون موسيقى - المولد والهجرة وفتح مكة",
 "channel": "أطفالنا",
 "lang": "ar",
 "category": "seerah",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 1,
 "music": false,
 "tags": [
  "الطفولة",
  "بدون موسيقى"
 ],
 "candidate": true,
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+no-music"
 },
{
 "id": "RnWCeMYiciU",
 "title": "الحلقة الأولى | قبل الوحي — سيرة النبي من المولد إلى الصادق الأمين",
 "channel": "سيرة النبي",
 "lang": "ar",
 "category": "seerah",
 "ages": [
  "7-10"
 ],
 "minutes": 11,
 "music": false,
 "tags": [
  "الطفولة",
  "الصدق والأمانة"
 ],
 "candidate": true,
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+no-music"
 },
{
 "id": "-fvcKFKt1qQ",
 "title": "قصة يونس عليه السلام - قصص الأنبياء للأطفال",
 "channel": "أكاديمية أسماء للقرآن",
 "lang": "ar",
 "category": "stories",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 5,
 "music": true,
 "tags": [
  "يونس"
 ],
 "candidate": true,
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
{
 "id": "lKpuxb6Xh7E",
 "title": "قصة آدم عليه السلام - قصص الأنبياء للأطفال",
 "channel": "أكاديمية أسماء للقرآن",
 "lang": "ar",
 "category": "stories",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 5,
 "music": true,
 "tags": [
  "آدم ونوح"
 ],
 "candidate": true,
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
{
 "id": "Fz4Jnh_MfQ0",
 "title": "قصة سيدنا يوسف عليه السلام كاملة للأطفال | يلا نحكي",
 "channel": "يلا نحكي مع مروة ياسر",
 "lang": "ar",
 "category": "stories",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 10,
 "music": true,
 "tags": [
  "يوسف"
 ],
 "candidate": true,
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
{
 "id": "KjoBa8rDooc",
 "title": "قصة النبي نوح للأطفال | الحلقة ٣ | قصص الأنبياء للبراعم",
 "channel": "قصص الأنبياء للبراعم",
 "lang": "ar",
 "category": "stories",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 6,
 "music": true,
 "tags": [
  "آدم ونوح"
 ],
 "candidate": true,
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
{
 "id": "ScqtKErTYIQ",
 "title": "الأنبياء هم الأمناء | أناشيد إسلامية للأطفال | بدون إيقاع",
 "channel": "Rayhana Kids TV - قناة ريحانة للأطفال",
 "lang": "ar",
 "category": "stories",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 6,
 "music": false,
 "tags": [
  "إبراهيم",
  "بدون إيقاع"
 ],
 "candidate": true,
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+no-music"
 },
{
 "id": "_8JqgMsr0t4",
 "title": "سلسلة ونيس | بر الوالدين | كرتون إسلامي (بدون موسيقى)",
 "channel": "Wanees - كرتون إسلامي",
 "lang": "ar",
 "category": "akhlaq",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 8,
 "music": false,
 "tags": [
  "بر الوالدين",
  "بدون موسيقى"
 ],
 "candidate": true,
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-akhlaq+no-music"
 },
{
 "id": "47H0Radk6cY",
 "title": "هل ستختار الصدق أم الكذب؟ سلسلة ونيس (بدون موسيقى)",
 "channel": "Wanees - كرتون إسلامي",
 "lang": "ar",
 "category": "akhlaq",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 9,
 "music": false,
 "tags": [
  "الصدق",
  "بدون موسيقى"
 ],
 "candidate": true,
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-akhlaq+no-music"
 },
{
 "id": "X2NciUbsEvQ",
 "title": "سلسلة ونيس | الإحسان | كرتون إسلامي (بدون موسيقى)",
 "channel": "Wanees - كرتون إسلامي",
 "lang": "ar",
 "category": "akhlaq",
 "ages": [
  "4-6",
  "7-10"
 ],
 "minutes": 8,
 "music": false,
 "tags": [
  "المشاركة",
  "بدون موسيقى"
 ],
 "candidate": true,
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-akhlaq+no-music"
 },
{
 "id": "yddbz5M8aw8",
 "title": "Profeten Muhammed - Avsnitt 2 (De första åren hos Halima)",
 "channel": "Mini Muslimer",
 "lang": "sv",
 "category": "seerah",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "الطفولة"
 ],
  "minutes": 8,
  "durationSeconds": 482,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+music"
 },
{
 "id": "iye-8bbsOj8",
 "title": "Profeten Muhammed - Avsnitt 3 (Hem till mamma Aaminah)",
 "channel": "Mini Muslimer",
 "lang": "sv",
 "category": "seerah",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "الطفولة"
 ],
  "minutes": 7,
  "durationSeconds": 428,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+music"
 },
{
 "id": "KalYf1F_XxE",
 "title": "Profeten Muhammed - Avsnitt 4 (En oförglömlig resa)",
 "channel": "Mini Muslimer",
 "lang": "sv",
 "category": "seerah",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "الطفولة"
 ],
  "minutes": 7,
  "durationSeconds": 436,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+music"
 },
{
 "id": "_4mn_B1RJKA",
 "title": "Profeten Muhammed - Avsnitt 7 (Uppenbarelsen)",
 "channel": "Mini Muslimer",
 "lang": "sv",
 "category": "seerah",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "الصدق والأمانة"
 ],
  "minutes": 8,
  "durationSeconds": 505,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+music"
 },
{
 "id": "UxbGzNgKUTQ",
 "title": "Profeten Muhammed - Avsnitt 10 (Den rättvise kungen)",
 "channel": "Mini Muslimer",
 "lang": "sv",
 "category": "seerah",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "أصحاب النبي ﷺ"
 ],
  "minutes": 16,
  "durationSeconds": 932,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+music"
 },
{
 "id": "A-9uvoyDR7g",
 "title": "Profeten Muhammed - Avsnitt 13",
 "channel": "Mini Muslimer",
 "lang": "sv",
 "category": "seerah",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "الرحمة"
 ],
  "minutes": 19,
  "durationSeconds": 1113,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+music"
 },
{
 "id": "Gt9xREhb5ec",
 "title": "Äntligen Ramadan!! del 1 | Mini Muslimer",
 "channel": "Mini Muslimer",
 "lang": "sv",
 "category": "ramadan",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "رمضان"
 ],
  "minutes": 8,
  "durationSeconds": 450,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-ramadan+music"
 },
{
 "id": "0Ei083oVXjc",
 "title": "Profeten Jesus, frid vare med honom (del 2)",
 "channel": "Mini Muslimer",
 "lang": "sv",
 "category": "stories",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "عيسى"
 ],
  "minutes": 15,
  "durationSeconds": 903,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
{
 "id": "ADXqDW03HjM",
 "title": "Avsnitt 2 Al-Salam (Fredens källa)",
 "channel": "Mini Muslimer",
 "lang": "sv",
 "category": "adhkar",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "أسماء الله الحسنى"
 ],
  "minutes": 6,
  "durationSeconds": 381,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
{
 "id": "zqwubpuDoUU",
 "title": "Avsnitt 5 Al-Sami (Den som hör allt)",
 "channel": "Mini Muslimer",
 "lang": "sv",
 "category": "adhkar",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "أسماء الله الحسنى"
 ],
  "minutes": 5,
  "durationSeconds": 310,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
{
 "id": "n429G6VHSTU",
 "title": "Al-Hadi (Den som ger vägledning)",
 "channel": "Mini Muslimer",
 "lang": "sv",
 "category": "adhkar",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "أسماء الله الحسنى"
 ],
  "minutes": 6,
  "durationSeconds": 374,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
{
 "id": "D1tnvoemAVQ",
 "title": "Al-Wadud (Den mest kärleksfulle)",
 "channel": "Mini Muslimer",
 "lang": "sv",
 "category": "adhkar",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "أسماء الله الحسنى"
 ],
  "minutes": 9,
  "durationSeconds": 554,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
{
 "id": "RLCnSB26VfQ",
 "title": "Al-Khaliq (Skaparen)",
 "channel": "Mini Muslimer",
 "lang": "sv",
 "category": "adhkar",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "أسماء الله الحسنى"
 ],
  "minutes": 9,
  "durationSeconds": 534,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
{
 "id": "42UapkDuw2Y",
 "title": "Zec i kornjača | Pouke našeg Poslanika ﷺ | Amar i Lejla",
 "channel": "Amar i Lejla Crtani",
 "lang": "bs",
 "category": "akhlaq",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "الصدق"
 ],
  "minutes": 9,
  "durationSeconds": 560,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-akhlaq+music"
 },
{
 "id": "EfsBQd9pzpQ",
 "title": "Operacija Mrvica | Amar i Lejla – Sulejman a.s.",
 "channel": "Amar i Lejla Crtani",
 "lang": "bs",
 "category": "stories",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "يونس"
 ],
  "minutes": 10,
  "durationSeconds": 591,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
{
 "id": "SdfnBQODC3g",
 "title": "Tajna čarobnog kompasa | Bajramski crtani | Amar i Lejla",
 "channel": "Amar i Lejla Crtani",
 "lang": "bs",
 "category": "ramadan",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "العيد"
 ],
  "minutes": 18,
  "durationSeconds": 1056,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-ramadan+music"
 },
{
 "id": "L4mv5EU0_Gs",
 "title": "Šta ako ogladnim? Ramazanska pustolovina Ep. 1",
 "channel": "Amar i Lejla Crtani",
 "lang": "bs",
 "category": "ramadan",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "رمضان"
 ],
  "minutes": 10,
  "durationSeconds": 589,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-ramadan+music"
 },
{
 "id": "FWIPtmDrIm0",
 "title": "Prvi dan posta! Ramazanska pustolovina Ep. 2",
 "channel": "Amar i Lejla Crtani",
 "lang": "bs",
 "category": "ramadan",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "رمضان"
 ],
  "minutes": 10,
  "durationSeconds": 599,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-ramadan+music"
 },
{
 "id": "wBOMeUwVkyc",
 "title": "Od siročeta do milosti svijetu | Muhammed s.a.v.s.",
 "channel": "Amar i Lejla Crtani",
 "lang": "bs",
 "category": "seerah",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "الرحمة"
 ],
  "minutes": 9,
  "durationSeconds": 520,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+music"
 },
{
 "id": "gL7et2ZVbPA",
 "title": "El-Fatiha s hafizom Aminom | Kratke sure za djecu",
 "channel": "Djeca i ja",
 "lang": "bs",
 "category": "quran",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "قصار السور"
 ],
  "minutes": 2,
  "durationSeconds": 144,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
{
 "id": "ixOJgRgjDYQ",
 "title": "Učimo suru En-Nas s hafizom Aminom | Kratke sure za djecu",
 "channel": "Djeca i ja",
 "lang": "bs",
 "category": "quran",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "قصار السور"
 ],
  "minutes": 3,
  "durationSeconds": 159,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
{
 "id": "2nthgk_JcqA",
 "title": "Sura El-Kevser s hafizom Aminom | Kratke sure za djecu",
 "channel": "Djeca i ja",
 "lang": "bs",
 "category": "quran",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "قصار السور"
 ],
  "minutes": 2,
  "durationSeconds": 105,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
{
 "id": "_-iGJiupbqk",
 "title": "Kako se abdestimo | Dr. Haytham Sarhan",
 "channel": "Dr. Haytham Sarhan (bosanski)",
 "lang": "bs",
 "category": "prayer",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "الوضوء"
 ],
  "minutes": 2,
  "durationSeconds": 110,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-prayer+music"
 },
{
 "id": "rvBtcl_KMVI",
 "title": "Kako klanjamo | Dr. Haytham Sarhan",
 "channel": "Dr. Haytham Sarhan (bosanski)",
 "lang": "bs",
 "category": "prayer",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "أركان الصلاة"
 ],
  "minutes": 3,
  "durationSeconds": 157,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-prayer+music"
 },
{
 "id": "zcMYlHeILuY",
 "title": "Bajram dođje - Ilahija (bez muzike)",
 "channel": "Televizija 5",
 "lang": "bs",
 "category": "nasheed",
 "ages": [
  "7-10"
 ],
 "music": false,
 "candidate": true,
 "tags": [
  "أناشيد إيمانية",
  "العيد"
 ],
  "minutes": 5,
  "durationSeconds": 319,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+no-music"
 }
,
{
 "id": "Fqlh4L9nvVc",
 "title": "أجمل أناشيد الحج من قناة ريحانة | بدون إيقاع",
 "channel": "Rayhana Kids TV - قناة ريحانة للأطفال",
 "lang": "ar",
 "category": "nasheed",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": false,
 "candidate": true,
 "tags": [
  "أناشيد إيمانية",
  "الحج"
 ],
  "minutes": 13,
  "durationSeconds": 799,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+no-music"
 },
{
 "id": "mg--BNYhKr4",
 "title": "أغنية مين بعرف الخباز - المهن بدون موسيقى | هدهد",
 "channel": "HudHud",
 "lang": "ar",
 "category": "nasheed",
 "ages": [
  "1-3",
  "4-6"
 ],
 "music": false,
 "candidate": true,
 "tags": [
  "أناشيد إيمانية"
 ],
  "minutes": 2,
  "durationSeconds": 129,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+no-music"
 },
{
 "id": "MKDY1d10XhA",
 "title": "أغنية خروفي بدون موسيقى | هدهد",
 "channel": "HudHud",
 "lang": "ar",
 "category": "nasheed",
 "ages": [
  "1-3",
  "4-6"
 ],
 "music": false,
 "candidate": true,
 "tags": [
  "أناشيد إيمانية"
 ],
  "minutes": 2,
  "durationSeconds": 103,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+no-music"
 },
{
 "id": "7aw-OdkeiSA",
 "title": "أغنية يا عصفوري وين بيتك؟ بدون موسيقى | هدهد",
 "channel": "HudHud",
 "lang": "ar",
 "category": "nasheed",
 "ages": [
  "1-3",
  "4-6"
 ],
 "music": false,
 "candidate": true,
 "tags": [
  "أناشيد إيمانية"
 ],
  "minutes": 2,
  "durationSeconds": 144,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+no-music"
 },
{
 "id": "gQaYrRVKWn0",
 "title": "سنود مصحصح (بدون إيقاع) - سند مقداد | طيور الجنة",
 "channel": "قناة طيور الجنة | toyoraljanahtv",
 "lang": "ar",
 "category": "nasheed",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": false,
 "candidate": true,
 "tags": [
  "أناشيد إيمانية"
 ],
  "minutes": 3,
  "durationSeconds": 209,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+no-music"
 },
{
 "id": "3mBcIPhMeB4",
 "title": "أنشودة أسامة بن زيد (بدون إيقاع) - جنى مقداد",
 "channel": "قناة طيور الجنة | toyoraljanahtv",
 "lang": "ar",
 "category": "nasheed",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": false,
 "candidate": true,
 "tags": [
  "أناشيد إيمانية"
 ],
  "minutes": 2,
  "durationSeconds": 120,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+no-music"
 },
{
 "id": "PsniXfDqh-Y",
 "title": "يا هلا بالضيف (بدون إيقاع) - جنى ومراد",
 "channel": "قناة طيور الجنة | toyoraljanahtv",
 "lang": "ar",
 "category": "nasheed",
 "ages": [
  "1-3",
  "4-6"
 ],
 "music": false,
 "candidate": true,
 "tags": [
  "أناشيد إيمانية"
 ],
  "minutes": 3,
  "durationSeconds": 180,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+no-music"
 },
{
 "id": "03Yd02UzVZ8",
 "title": "الأمورة جنى (بدون إيقاع) - المقاديد",
 "channel": "قناة طيور الجنة | toyoraljanahtv",
 "lang": "ar",
 "category": "nasheed",
 "ages": [
  "1-3",
  "4-6"
 ],
 "music": false,
 "candidate": true,
 "tags": [
  "أناشيد إيمانية"
 ],
  "minutes": 3,
  "durationSeconds": 188,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+no-music"
 },
{
 "id": "BjcTvKcP21w",
 "title": "هيلا يا أرنوبة (بدون إيقاع) - طيور بيبي",
 "channel": "toyorbabytv",
 "lang": "ar",
 "category": "nasheed",
 "ages": [
  "1-3",
  "4-6"
 ],
 "music": false,
 "candidate": true,
 "tags": [
  "أناشيد إيمانية"
 ],
  "minutes": 2,
  "durationSeconds": 147,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+no-music"
 },
{
 "id": "YX4hRDcoE3E",
 "title": "حدوتة نبي | سيدنا موسى عليه السلام والخروج من مصر",
 "channel": "حدوتة نبي",
 "lang": "ar",
 "category": "stories",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "موسى"
 ],
  "minutes": 9,
  "durationSeconds": 556,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
{
 "id": "w2ZWyam3Mks",
 "title": "حدوتة نبي | سيدنا يوشع عليه السلام",
 "channel": "حدوتة نبي",
 "lang": "ar",
 "category": "stories",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "موسى"
 ],
  "minutes": 10,
  "durationSeconds": 605,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
{
 "id": "smw_tc-UGco",
 "title": "حفظ ١٠ من قصار السور (٢) - أحلى طريقة لحفظ القرآن للأطفال",
 "channel": "قناة داوود للأطفال - Dawood Kids TV",
 "lang": "ar",
 "category": "quran",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": false,
 "candidate": true,
 "tags": [
  "قصار السور",
  "حفظ وتكرار"
 ],
  "minutes": 75,
  "durationSeconds": 4491,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
{
 "id": "nwN4aAYhVng",
 "title": "Dova koju je Poslanik ﷺ učio za zaštitu djece",
 "channel": "NurRiječi",
 "lang": "bs",
 "category": "adhkar",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "أدعية يومية"
 ],
  "minutes": 1,
  "durationSeconds": 43,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-adhkar"
 },
{
 "id": "jjrkFX_Hyf0",
 "title": "Sura el-bejjine s hafizom Aminom | Kratke sure za djecu",
 "channel": "Djeca i ja",
 "lang": "bs",
 "category": "quran",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "قصار السور"
 ],
  "minutes": 5,
  "durationSeconds": 289,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
{
 "id": "U81WMUEpe18",
 "title": "Život poslanika Muhammeda ﷺ | Kompletna priča",
 "channel": "MI.SMO.MUSLIMANI",
 "lang": "bs",
 "category": "seerah",
 "ages": [
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "الرحمة"
 ],
  "minutes": 9,
  "durationSeconds": 520,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+music"
 },
{
 "id": "ulYB1tOcFog",
 "title": "Trojica u pećini - govor Muhammeda a.s.",
 "channel": "Televizija 5",
 "lang": "bs",
 "category": "seerah",
 "ages": [
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "أصحاب النبي ﷺ"
 ],
  "minutes": 34,
  "durationSeconds": 2040,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+music"
 },
{
 "id": "SrAK1ySPEt0",
 "title": "Vatra koja nije pekla – priča o Ibrahimu a.s.",
 "channel": "Grandpa's story",
 "lang": "bs",
 "category": "stories",
 "ages": [
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "إبراهيم"
 ],
  "minutes": 15,
  "durationSeconds": 871,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
{
 "id": "fgBw24q5_Ew",
 "title": "Sulejman a.s. i hudhud | Priče iz Kur'ana",
 "channel": "Grandpa's story",
 "lang": "bs",
 "category": "stories",
 "ages": [
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "يونس"
 ],
  "minutes": 15,
  "durationSeconds": 901,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
{
 "id": "2o0chpD9CAs",
 "title": "Ejubovo strpljenje – Dedo Priča",
 "channel": "Grandpa's story",
 "lang": "bs",
 "category": "stories",
 "ages": [
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "يونس"
 ],
  "minutes": 15,
  "durationSeconds": 886,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
{
 "id": "GeMwAn_D1fU",
 "title": "Mekka i Medina - Ilahija bez muzike",
 "channel": "Televizija 5",
 "lang": "bs",
 "category": "nasheed",
 "ages": [
  "7-10"
 ],
 "music": false,
 "candidate": true,
 "tags": [
  "أناشيد إيمانية"
 ],
  "minutes": 2,
  "durationSeconds": 126,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+no-music"
 },
{
 "id": "vRS8W2yWW8E",
 "title": "Kad bi došao Resule | Ilahija bez muzike",
 "channel": "Iman Muslim TV",
 "lang": "bs",
 "category": "nasheed",
 "ages": [
  "7-10"
 ],
 "music": false,
 "candidate": true,
 "tags": [
  "أناشيد إيمانية"
 ],
  "minutes": 4,
  "durationSeconds": 227,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+no-music"
 },
{
 "id": "jU1UDrzi9GM",
 "title": "Zajedno učimo ilahije | Domovina i Merhaba",
 "channel": "Emina Čehić",
 "lang": "bs",
 "category": "nasheed",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "أناشيد إيمانية"
 ],
  "minutes": 1,
  "durationSeconds": 75,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "fast",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+music"
 },
{
 "id": "L-I7wYa_BBo",
 "title": "Koranen för memorering - Surah Al-Fatiha",
 "channel": "Islam.nu",
 "lang": "sv",
 "category": "quran",
 "ages": [
  "1-3",
  "4-6"
 ],
 "music": false,
 "candidate": true,
 "tags": [
  "قصار السور",
  "حفظ وتكرار"
 ],
  "minutes": 2,
  "durationSeconds": 111,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
{
 "id": "eph35Wzucyo",
 "title": "Koranen för memorering - Surah Al-Ikhlas",
 "channel": "Islam.nu",
 "lang": "sv",
 "category": "quran",
 "ages": [
  "1-3",
  "4-6"
 ],
 "music": false,
 "candidate": true,
 "tags": [
  "قصار السور",
  "حفظ وتكرار"
 ],
  "minutes": 1,
  "durationSeconds": 50,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
{
 "id": "-rvf-OK740I",
 "title": "Koranen för memorering - Surah An-Nas",
 "channel": "Islam.nu",
 "lang": "sv",
 "category": "quran",
 "ages": [
  "1-3",
  "4-6"
 ],
 "music": false,
 "candidate": true,
 "tags": [
  "قصار السور",
  "حفظ وتكرار"
 ],
  "minutes": 2,
  "durationSeconds": 94,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
{
 "id": "Q0wDhthM0P0",
 "title": "Al-Fātiḥa | Tafsir för barn – Lektion 1",
 "channel": "Bustan Svenska",
 "lang": "sv",
 "category": "quran",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "معاني مبسطة",
  "قصار السور"
 ],
  "minutes": 7,
  "durationSeconds": 441,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "calm",
  "paceEstimated": true,
  "paceSource": "estimated:category-quran"
 },
{
 "id": "wDV-oQCzojw",
 "title": "99 Allahs namn på svenska | Barn-nasheed",
 "channel": "Al-Nejashi Kids",
 "lang": "sv",
 "category": "nasheed",
 "ages": [
  "1-3",
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "أسماء الله",
  "أناشيد إيمانية"
 ],
  "minutes": 4,
  "durationSeconds": 268,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "fast",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+music"
 },
{
 "id": "9sas55hCCns",
 "title": "Bismillah sång för barn",
 "channel": "Tro Och Sanning Barn",
 "lang": "sv",
 "category": "nasheed",
 "ages": [
  "1-3",
  "4-6"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "أناشيد إيمانية"
 ],
  "minutes": 3,
  "durationSeconds": 151,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "fast",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+music"
 },
{
 "id": "pjubtp-bb9A",
 "title": "Namnet Allah - Nasheed | Svensk översättning",
 "channel": "Swe Islam",
 "lang": "sv",
 "category": "nasheed",
 "ages": [
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "أناشيد إيمانية"
 ],
  "minutes": 4,
  "durationSeconds": 222,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "fast",
  "paceEstimated": true,
  "paceSource": "estimated:category-nasheed+music"
 },
{
 "id": "pevCCiRXbmo",
 "title": "Hur vi gör wudu och ber i islam på svenska",
 "channel": "Lilla Tro",
 "lang": "sv",
 "category": "prayer",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "الوضوء",
  "أركان الصلاة"
 ],
  "minutes": 7,
  "durationSeconds": 418,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-prayer+music"
 },
{
 "id": "a_GgTTwO4SY",
 "title": "Lär dig wudu steg för steg | För barn | Nur Unga",
 "channel": "Nur Unga",
 "lang": "sv",
 "category": "prayer",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "الوضوء"
 ],
  "minutes": 3,
  "durationSeconds": 153,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-prayer+music"
 },
{
 "id": "Ek0nzFG4BMk",
 "title": "Lär dig utföra bönen – enkel guide",
 "channel": "Islam.nu",
 "lang": "sv",
 "category": "prayer",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "أركان الصلاة"
 ],
  "minutes": 5,
  "durationSeconds": 295,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-prayer+music"
 },
{
 "id": "53_4UXuzx1w",
 "title": "Profeten Nuh, Arken",
 "channel": "Lilla Ummah",
 "lang": "sv",
 "category": "stories",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "آدم ونوح"
 ],
  "minutes": 4,
  "durationSeconds": 220,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
{
 "id": "FXFGZ4ucPYw",
 "title": "Profeten Adam (frid vare över honom)",
 "channel": "Lilla Tro",
 "lang": "sv",
 "category": "stories",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "آدم ونوح"
 ],
  "minutes": 3,
  "durationSeconds": 190,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-stories+music"
 },
{
 "id": "3Rtwq4qsIso",
 "title": "Elefantens år och Profetens ﷺ födelse | Seerah för barn",
 "channel": "Bustan Svenska",
 "lang": "sv",
 "category": "seerah",
 "ages": [
  "4-6",
  "7-10"
 ],
 "music": true,
 "candidate": true,
 "tags": [
  "الطفولة"
 ],
  "minutes": 8,
  "durationSeconds": 486,
  "minutesSource": "youtube-watch-metadata-2026-12-23",
  "pace": "medium",
  "paceEstimated": true,
  "paceSource": "estimated:category-seerah+music"
 }

];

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
// فيديوهاتها المضافة في v6 متأكد من معرّفاتها وعناوينها وقنواتها عبر oEmbed.
window.BOBO_CHANNELS = [
  {name:"One4Kids / Zaky & Friends",lang:"en",approved:true,note:"أصوات بشرية بلا آلات حسب المصادر"},
  {name:"Muslim Reminder Kids",lang:"en",approved:true,note:"بلا موسيقى حسب وصف القناة"},
  {name:"Omar & Hana — No Instruments فقط",lang:"en",approved:true,note:"النسخ بلا آلات حصراً"},
  {name:"Zain Bhikha Kids — Voice Only فقط",lang:"en",approved:true,note:"نسخ الصوت فقط حصراً"},
  {name:"IQRA Cartoon",lang:"en",approved:true,note:"قصص أنبياء وقرآن قصيرة"},
  {name:"Muslim Kids TV",lang:"en",approved:true,note:"قصص وقيم وأدعية"},
  {name:"قصص الأنبياء - قصص القرآن",lang:"ar",approved:true,note:"لسه محتاجة تحديد القناة الرسمية بالضبط — مفيش فيديوهات منها في v6"},
  {name:"Adam Wa Mishmish (آدم ومشمش)",lang:"ar",approved:true,note:"عربي للصغار"},
  // مرشحات سويدية/بوسنية للمراجعة — ليست معتمدة بعد
  {name:"Mini Muslimer",lang:"sv",approved:false,note:"تعليم الإسلام للأطفال بالسويدية — للمراجعة"},
  {name:"Learn Islam For Kids (Svenska)",lang:"sv",approved:false,note:"دروس أطفال بالسويدية — للمراجعة"},
  {name:"Learn Islam For Kids (Bosanski)",lang:"bs",approved:false,note:"دروس أطفال بالبوسنية — للمراجعة"},
  {name:"Amar i Lejla / Ramazan Kids",lang:"bs",approved:false,note:"كرتون رمضان بالبوسنية — مراجعة الموسيقى والذكاء الاصطناعي"},
  {name:"Bissan ElBaz",lang:"sv",approved:false,note:"أسماء الله الحسنى بالسويدية — للمراجعة"},
  {name:"Selimova šuma",lang:"bs",approved:false,note:"كرتون بوسني 3-7 — مراجعة الموسيقى"},
  {name:"ILMBUDS",lang:"bs",approved:false,note:"منصة أطفال بالبوسنية — للمراجعة"},
  {name:"قناة داوود للأطفال - Dawood Kids TV",lang:"ar",approved:false,note:"قرآن للأطفال — مرشحة v7 للاعتماد"},
  {name:"Learn with Zakaria - تعلم مع زكريا",lang:"ar",approved:false,note:"وضوء/صلاة/سيرة — مرشحة v7، موسيقى موسومة"},
  {name:"Osratouna tv - قناة أسرتنا",lang:"ar",approved:false,note:"قرآن وصلاة — مرشحة v7"},
  {name:"Musk Channel",lang:"ar",approved:false,note:"سلسلة سور للأطفال — مرشحة v7"},
  {name:"نون تون - Noon Toon",lang:"ar",approved:false,note:"فيديو وضوء بدون إيقاع فقط — اعتماد للفيديو لا القناة"},
  {name:"قناة طيور الجنة | toyoraljanahtv",lang:"ar",approved:false,note:"وضوء بدون إيقاع ودعاء نوم — مرشحة v7"},
  {name:"HudHud",lang:"ar",approved:false,note:"هدهد: بدون موسيقى صريح — مرشحة v7"},
  {name:"Quran Buds | براعم القرآن",lang:"ar",approved:false,note:"أذكار بدون موسيقى — قناة جديدة، مرشحة بحذر"},
  {name:"Rayhana Kids TV - قناة ريحانة للأطفال",lang:"ar",approved:false,note:"أناشيد بدون إيقاع — مرشحة v7"},
  {name:"sameh Algazar - سامح الجزار",lang:"ar",approved:false,note:"سيرة أطفال — مرشحة v7، مراجعة تصوير"},
  {name:"أطفالنا",lang:"ar",approved:false,note:"أغنية سيرة بدون موسيقى — مرشحة v7"},
  {name:"سيرة النبي",lang:"ar",approved:false,note:"سيرة بلا موسيقى وبلا تجسيد حسب الوصف — مرشحة بحذر"},
  {name:"أكاديمية أسماء للقرآن",lang:"ar",approved:false,note:"قصص أنبياء — مرشحة v7، مراجعة تصوير"},
  {name:"يلا نحكي مع مروة ياسر",lang:"ar",approved:false,note:"قصص قرآن بلا ملامح حسب الوصف — مرشحة بحذر"},
  {name:"قصص الأنبياء للبراعم",lang:"ar",approved:false,note:"لا وجه نبي حسب الوصف — مرشحة بحذر"},
  {name:"Wanees - كرتون إسلامي",lang:"ar",approved:false,note:"كرتون أخلاق بدون موسيقى — مرشحة v7"},
  {name:"Amar i Lejla Crtani",lang:"bs",approved:false,note:"كرتون بوسني — مرشحة، موسيقى موسومة"},
  {name:"Djeca i ja",lang:"bs",approved:false,note:"قصار سور بالبوسنية — مرشحة v7"},
  {name:"Dr. Haytham Sarhan (bosanski)",lang:"bs",approved:false,note:"وضوء وصلاة بالبوسنية — مرشحة v7"},
  {name:"Televizija 5",lang:"bs",approved:false,note:"إلهيات بلا موسيقى — مرشحة v7، عمر 7-10"},
  {name:"toyorbabytv",lang:"ar",approved:false,note:"مرشحة v8 للاعتماد"},
  {name:"حدوتة نبي",lang:"ar",approved:false,note:"مرشحة v8 للاعتماد"},
  {name:"NurRiječi",lang:"bs",approved:false,note:"مرشحة v8 للاعتماد"},
  {name:"MI.SMO.MUSLIMANI",lang:"bs",approved:false,note:"مرشحة v8 للاعتماد"},
  {name:"Grandpa's story",lang:"bs",approved:false,note:"مرشحة v8 للاعتماد"},
  {name:"Iman Muslim TV",lang:"bs",approved:false,note:"مرشحة v8 للاعتماد"},
  {name:"Emina Čehić",lang:"bs",approved:false,note:"مرشحة v8 للاعتماد"},
  {name:"Islam.nu",lang:"sv",approved:false,note:"مرشحة v8 للاعتماد"},
  {name:"Bustan Svenska",lang:"sv",approved:false,note:"مرشحة v8 للاعتماد"},
  {name:"Al-Nejashi Kids",lang:"sv",approved:false,note:"مرشحة v8 للاعتماد"},
  {name:"Tro Och Sanning Barn",lang:"sv",approved:false,note:"مرشحة v8 للاعتماد"},
  {name:"Swe Islam",lang:"sv",approved:false,note:"مرشحة v8 للاعتماد"},
  {name:"Lilla Tro",lang:"sv",approved:false,note:"مرشحة v8 للاعتماد"},
  {name:"Nur Unga",lang:"sv",approved:false,note:"مرشحة v8 للاعتماد"},
  {name:"Lilla Ummah",lang:"sv",approved:false,note:"مرشحة v8 للاعتماد"},
];

// «احفظ مع بوبو» — حفظ السور والأدعية بالتكرار (أصلي، مستوحى من فكرة الحفظ التفاعلي)
window.BOBO_MEMORIZE = [
  {id:"fatiha",title:"سورة الفاتحة",emoji:"📖",target:7,ages:["4-6","7-10"]},
  {id:"ikhlas",title:"سورة الإخلاص",emoji:"✨",target:7,ages:["4-6","7-10"]},
  {id:"falaq",title:"سورة الفلق",emoji:"🌙",target:7,ages:["4-6","7-10"]},
  {id:"nas",title:"سورة الناس",emoji:"🛡️",target:7,ages:["4-6","7-10"]},
  {id:"sleep-dua",title:"دعاء النوم",emoji:"😴",target:5,ages:["1-3","4-6","7-10"]},
  {id:"food-dua",title:"دعاء الطعام",emoji:"🍽️",target:5,ages:["1-3","4-6"]},
];
