// Original creators credited on videos made from their footage (shown as a link next to the title)
const CREDITS = {
  handandsalt: { handle:"@handandsalt", url:"https://www.youtube.com/@handandsalt" },
};

const portfolioData = {
  // Videos the player can open that aren't cards in the grid (same folder layout as projects)
  extras: [
    { slug:"showreel", cat:"showreel", v:false, dur:67,
      en:{ title:"Showreel 2026", client:"ABUALHAMD EDITS" }, ar:{ title:"الشوريل 2026", client:"ABUALHAMD EDITS" } },
  ],

  // Each project lives in assets/work/<slug>/ with poster.jpg, preview.mp4 (hover loop) and 1080/720/480.mp4.
  // cat = reels | podcast | youtube | story | color   ·   v = vertical (9:16)   ·   dur = seconds
  // maxQ = highest rendition that exists (default 1080) — long reels stop at 720 to stay under GitHub's file-size limit
  // The order here is the order on the site — strongest work first.
  projects: [
    { slug:"italy-sound-design",  cat:"story",   v:false, dur:34,
      en:{ title:"Italy", client:"Sound-designed intro" },               ar:{ title:"إيطاليا", client:"إنترو بساوند ديزاين" } },
    { slug:"aguero-intro",        cat:"youtube", v:false, dur:43,
      en:{ title:"Agüero — Channel Intro", client:"YouTube football intro" }, ar:{ title:"أجويرو — إنترو قناة", client:"إنترو يوتيوب كورة" } },
    { slug:"vox-style",           cat:"story",   v:true,  dur:29,
      en:{ title:"Explainer Story", client:"Vox-style documentary" },     ar:{ title:"حكاية وثائقية", client:"ستايل Vox وثائقي" } },
    { slug:"combat-club-podcast", cat:"podcast", v:true,  dur:61,
      en:{ title:"Combat Sports Podcast", client:"Podcast clip · dynamic captions" }, ar:{ title:"بودكاست رياضات قتالية", client:"كليب بودكاست · كابشن ديناميك" } },
    { slug:"real-estate-reel",    cat:"reels",   v:true,  dur:49,
      en:{ title:"Real Estate Showcase", client:"Property reel" },        ar:{ title:"عرض عقاري", client:"ريل عقارات" } },
    { slug:"gaming-intro",        cat:"youtube", v:false, dur:16,
      en:{ title:"Gaming Intro", client:"YouTube gaming preview" },       ar:{ title:"إنترو جيمنج", client:"بريفيو يوتيوب جيمنج" } },
    { slug:"saba-travel-vlog",    cat:"youtube", v:false, dur:38,
      en:{ title:"Saba City", client:"Travel vlog" },                     ar:{ title:"مدينة صبا", client:"فلوج سفر" } },
    { slug:"chicken-wings",       cat:"reels",   v:true,  dur:134, maxQ:720, credit:CREDITS.handandsalt,
      en:{ title:"Chicken Wings", client:"Cooking reel" },                ar:{ title:"تشيكن وينجز", client:"ريل طبخ" } },
    { slug:"football-intro",      cat:"youtube", v:false, dur:40,
      en:{ title:"Football Story Intro", client:"YouTube intro" },        ar:{ title:"إنترو حكاية كروية", client:"إنترو يوتيوب" } },
    { slug:"minimalist-reel",     cat:"reels",   v:true,  dur:11,
      en:{ title:"Minimalist Reel", client:"Motion graphics" },           ar:{ title:"ريل مينيمال", client:"موشن جرافيك" } },
    { slug:"islamic-quotes",      cat:"story",   v:false, dur:42,
      en:{ title:"Calm Reflections", client:"Quotes video" },             ar:{ title:"تأملات هادئة", client:"فيديو اقتباسات" } },
    { slug:"podcast-clip",        cat:"podcast", v:true,  dur:16,
      en:{ title:"Podcast Clip", client:"Talk-show short" },              ar:{ title:"كليب بودكاست", client:"شورت توك شو" } },
    { slug:"magret-de-canard",    cat:"reels",   v:true,  dur:108, maxQ:720, credit:CREDITS.handandsalt,
      en:{ title:"Magret de Canard", client:"Cooking reel" },             ar:{ title:"ماجريه دي كانار", client:"ريل طبخ" } },
    { slug:"football-reel",       cat:"reels",   v:true,  dur:42,
      en:{ title:"Football Reel", client:"Sports short-form" },           ar:{ title:"ريل كورة", client:"شورت فورم رياضي" } },
    { slug:"raw-color-grading",   cat:"color",   v:false, dur:15,
      en:{ title:"Raw → Graded", client:"Color grading" },                ar:{ title:"من الخام للتلوين", client:"تلوين" } },
    { slug:"t-bone-steak",        cat:"reels",   v:true,  dur:167, maxQ:720, credit:CREDITS.handandsalt,
      en:{ title:"T-Bone Steak", client:"Cooking reel" },                 ar:{ title:"ستيك تي بون", client:"ريل طبخ" } },
    { slug:"color-before-after",  cat:"color",   v:false, dur:4,
      en:{ title:"Grade: Before / After", client:"Color grading" },       ar:{ title:"التلوين: قبل / بعد", client:"تلوين" } },
  ],

  services: [
    { en:{ title:"Reels & Short-Form", desc:"Hooks in the first second, kinetic captions in Arabic & English, beat-synced cuts — built to stop the scroll." },
      ar:{ title:"ريلز وشورت فورم", desc:"هوك من أول ثانية، كابشن متحرك عربي وإنجليزي، وقطعات على البيت — معمول عشان يوقف التمرير." } },
    { en:{ title:"Podcast & Talk-Show Clips", desc:"Dynamic captions, B-roll and motion graphics, delivered in vertical and horizontal versions." },
      ar:{ title:"كليبات بودكاست وتوك شو", desc:"كابشن ديناميك وB-roll وموشن جرافيك، بنسخ طولية وعرضية." } },
    { en:{ title:"YouTube Videos & Intros", desc:"Gaming, vlogs and channel intros with animated titles and pacing that keeps people watching." },
      ar:{ title:"فيديوهات وإنترو يوتيوب", desc:"جيمنج وفلوجز وإنترو قنوات بتايتلز متحركة وإيقاع بيخلي الناس تكمل." } },
    { en:{ title:"Long-Form & Documentary", desc:"Historical and explainer storytelling — maps, archive photos, paper textures and timelines." },
      ar:{ title:"وثائقي ومحتوى طويل", desc:"حكي تاريخي وشرح — خرايط وصور أرشيف وتكستشر ورق وتايملاين." } },
    { en:{ title:"Sound Design", desc:"Layered SFX — whooshes, impacts, risers, ambience — plus music editing and mixing that drives the edit." },
      ar:{ title:"ساوند ديزاين", desc:"مؤثرات متطبقة — ووشز وإمباكتس ورايزرز وأمبيانس — ومونتاج وميكس للموسيقى بيقود المونتاج." } },
    { en:{ title:"Color Grading", desc:"Cinematic looks, shot matching and correction that give your footage a consistent, premium feel." },
      ar:{ title:"تلوين (Color Grading)", desc:"لوكات سينمائية وماتشينج وتصحيح بيدوا لقطاتك إحساس فخم ومتناسق." } },
    { en:{ title:"Motion Graphics & VFX", desc:"Kinetic typography, 3D camera moves, text tracking, text behind subjects, keying and sky replacement." },
      ar:{ title:"موشن جرافيك وVFX", desc:"كاينتك تايبو، حركات كاميرا 3D، تراكينج، نص ورا الشخص، كيينج وتغيير سما." } },
    { en:{ title:"2D Character Animation", desc:"Character animation and character intros that give your channel or brand a personality." },
      ar:{ title:"أنيميشن شخصيات 2D", desc:"تحريك شخصيات وإنترو كاراكتر بيدوا قناتك أو براندك شخصية." } },
  ],

  process: [
    { step:"01", en:{ title:"Brief & Footage", desc:"You share your goals, references and raw clips via Google Drive, WeTransfer or any platform." },
                 ar:{ title:"البريف واللقطات", desc:"بتبعتلي أهدافك والريفرنسات واللقطات الخام على جوجل درايف أو WeTransfer أو أي منصة." } },
    { step:"02", en:{ title:"Story & Rough Cut", desc:"I build the hook, structure and pacing — the story arc comes first." },
                 ar:{ title:"القصة والرف كت", desc:"ببني الهوك والهيكل والإيقاع — القصة الأول." } },
    { step:"03", en:{ title:"Motion & VFX", desc:"B-roll, transitions, kinetic captions and motion graphics layered in." },
                 ar:{ title:"موشن وVFX", desc:"B-roll وترانزيشنز وكابشن متحرك وموشن جرافيك." } },
    { step:"04", en:{ title:"Color Grading", desc:"Correction, shot matching and a cinematic look." },
                 ar:{ title:"التلوين", desc:"تصحيح وماتشينج للقطات ولوك سينمائي." } },
    { step:"05", en:{ title:"Sound Design", desc:"Music editing, SFX layering, voice cleanup and the final mix." },
                 ar:{ title:"الساوند ديزاين", desc:"مونتاج الموسيقى، طبقات المؤثرات، تنضيف الصوت، والميكس النهائي." } },
    { step:"06", en:{ title:"Delivery & Revisions", desc:"Exported in every format you need, with revision rounds included." },
                 ar:{ title:"التسليم والتعديلات", desc:"تصدير بكل المقاسات اللي محتاجها، والتعديلات مشمولة." } },
  ],

  pricing: [
    { type:"Reels", price:"$20", unit:"per video", features:["Subtitles included","Music & SFX","1 revision round","24h delivery"] },
    { type:"UGC Ads", price:"$40", unit:"per video", features:["Hook variations","B-roll integration","2 revision rounds","48h delivery"], featured:true },
    { type:"YouTube", price:"$80", unit:"per video", features:["Long-form editing","Chapters & cards","Thumbnail guide","5 day delivery"] },
  ],

  // Reviews — Arabic originals as written by clients, with English translations.
  // shot = screenshot opened by "View original"; stars = the client's average on Mostaql
  reviews: {
    mostaqlUrl: "",   // paste your Mostaql profile link here to add a "See all on Mostaql" button
    mostaql: [
      { name:"Hazm A.", avatar:"HA", stars:5, featured:true, shot:"assets/reviews/mostaql-hazm.webp",
        project:{ en:"Video editor for a political analysis show", ar:"مونتير فيديو محترف لبرنامج تحليل سياسي" },
        ar:"كانت هذه أول تجربة لي مع الأستاذ أحمد، وكانت تجربة ممتازة بكل المقاييس. يتمتع بعقلية احترافية، وهو شخص مؤدب ومحترم ومبدع. كان التواصل والمتابعة معه واضحين وسلسين منذ البداية، وأظهر خبرة وإبداعًا في فهم المشروع وتحويل الفكرة إلى عمل احترافي. سلّم العمل قبل الموعد المحدد بجودة عالية واهتمام واضح بالتفاصيل. أوصي به بكل ثقة لمن يبحث عن شخص محترف، ملتزم، مبدع وسهل التعامل.",
        en:"My first time working with Ahmed, and it was excellent by every measure. He has a professional mindset — polite, respectful and creative. Communication was clear and smooth from day one, and he showed real expertise in understanding the project and turning the idea into professional work. He delivered before the deadline, with high quality and clear attention to detail. I recommend him with full confidence to anyone looking for someone professional, committed, creative and easy to work with." },
      { name:"Mahmoud S.", avatar:"MS", stars:5, shot:"assets/reviews/mostaql-mahmoud.webp",
        project:{ en:"AI-powered foreign-language videos", ar:"فيديوهات أجنبية بالذكاء الاصطناعي" },
        ar:"ممتاز ومتعاون وهتعامل معاه مرة أخرى إن شاء الله",
        en:"Excellent and cooperative — I'll definitely work with him again." },
      { name:"وسيم م.", avatar:"وم", stars:5, shot:"assets/reviews/mostaql-wasim.webp",
        project:{ en:"Real estate apartment videos", ar:"مونتاج فيديوهات لشقق سكنية" },
        ar:"إنسان متفهم وباله طويل ومستمرين بالعمل معاه إن شاء الله",
        en:"Understanding and patient — we're continuing to work with him." },
      { name:"قبة ا.", avatar:"قا", stars:4.8, shot:"assets/reviews/mostaql-qubba.webp",
        project:{ en:"Educational lesson videos", ar:"مونتاج فيديوهات دروس" },
        ar:"لديه القدرة على تلبية كل متطلبات العمل، يسرنا العمل معاً في مشروعات قادمة مستقبلاً",
        en:"He can meet every requirement of the job. We'd be glad to work together on future projects." },
      { name:"Thaer A.", avatar:"TA", stars:5, shot:"",
        project:{ en:"App developer", ar:"مطوّر تطبيقات" },
        ar:"مصمم جيد في التعامل، تنفيذ المطلوب بكل احترافية، أنصح بالتعامل معه",
        en:"Great to deal with and delivers exactly what's needed with full professionalism. Recommended." },
    ],
    voices: [
      { src:"assets/reviews/voice-1.mp4", poster:"assets/reviews/voice-1.jpg", dur:11 },
      { src:"assets/reviews/voice-2.mp4", poster:"assets/reviews/voice-2.jpg", dur:10 },
      { src:"assets/reviews/voice-3.mp4", poster:"assets/reviews/voice-3.jpg", dur:8 },
    ],
    whatsapp: [
      // pos = which part of the screenshot the thumbnail shows (CSS object-position)
      { shot:"assets/reviews/wa-best-video.webp", pos:"50% 62%", ar:"أفضل مقطع فيديو وعمل مميز جداً جداً… وشكراً جداً على التطور العظيم", en:"Best video yet — truly outstanding work. Thank you for the huge improvement." },
      { shot:"assets/reviews/wa-amazing.webp",    pos:"50% 88%", ar:"ما شاء الله الفيديو كثير بجنن… والجودة ١٠٠٪ يعطيك العافية", en:"The video is amazing — after adding the text it got even better, and the quality is 100%." },
      { shot:"assets/reviews/wa-creative.webp",   pos:"50% 72%", ar:"صراحة إبداع، تسلم يدك", en:"Honestly — pure creativity. Great job." },
      { shot:"assets/reviews/wa-the-best.webp",   pos:"50% 76%", ar:"الأفضل، وعملك في تطور 💯", en:"The best — your work keeps getting better 💯" },
      { shot:"assets/reviews/wa-trust.webp",      pos:"50% 70%", ar:"كذا بنينا الثقة إن شاء الله ويكون بينا شغل مستقبلي 🤝", en:"Trust built — looking forward to more work together 🤝" },
    ],
  },
};
