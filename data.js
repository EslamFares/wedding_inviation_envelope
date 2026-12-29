/* =====================================================================
   ملف بيانات الدعوة (data.js)
   كل نص موجود تحته العربي (ar) والإنجليزي (en) مباشرةً لتسهيل التعديل
   عدّل هنا فقط دون الحاجة لتعديل index.html أو app.js
   ===================================================================== */

window.INVITATION_DATA = {
  /* -------------------------------------------------------------------
     1) الإعدادات العامة (التاريخ، الخريطة، الموسيقى، التوقيت)
     ------------------------------------------------------------------- */
  settings: {
    // التاريخ والوقت بصيغة ISO (توقيت القاهرة +02:00)
    // يُستخدم تلقائياً في العد التنازلي ورابط Google Calendar
    eventDateISO: "2027-01-07T19:00:00+02:00",
    eventDurationHours: 4,

    // بيانات الخريطة والمكان:
    // mapUrl: رابط مباشر لـ Google Maps يفتح عند الضغط على "افتح الموقع على الخريطة"
    mapUrl: "https://maps.app.goo.gl/33zRifVcjsPq6Qo57",
    // mapQuery: النص أو الإحداثيات المستخدمة لعرض الخريطة المدمجة داخل الدعوة
    mapQuery: "قاعة الوادي أجا الدقهلية مصر",

    // ملف الموسيقى (بدّله بأي ملف MP3 وضعه داخل فولدر assets)
    musicUrl: "assets/music.m4a",
    musicVolume: 0.55,

    // مدة عرض كل صفحة تلقائياً قبل الانتقال للتالية (بالملّي ثانية)
    // اجعلها 0 لإيقاف الانتقال التلقائي
    autoAdvanceMs: 14000,

    // اللغة الافتراضية عند فتح الدعوة ("ar" أو "en")
    defaultLang: "ar",
  },

  /* -------------------------------------------------------------------
     2) النصوص والبيانات (العربي وتحته الإنجليزي مباشرةً)
     ------------------------------------------------------------------- */
  texts: {
    // --- عنوان التاب والمشاركة ---
    pageTitle: {
      ar: "إسلام و مي | دعوة زفاف",
      en: "Eslam & Mai | Wedding Invitation",
    },
    metaDescription: {
      ar: "يسعدنا دعوتكم لمشاركتنا فرحتنا في حفل زفاف إسلام و مي",
      en: "We joyfully invite you to celebrate the wedding of Eslam & Mai",
    },
    shareMessage: {
      ar: "يسعدنا دعوتكم لحضور حفل زفاف إسلام و مي 🤍",
      en: "We joyfully invite you to celebrate the wedding of Eslam & Mai 🤍",
    },

    // --- الأزرار العلوية والمشاركة ---
    shareWhatsapp: {
      ar: "واتساب",
      en: "WhatsApp",
    },
    shareCopy: {
      ar: "نسخ اللينك",
      en: "Copy link",
    },
    copiedToast: {
      ar: "تم نسخ رابط الدعوة ✓",
      en: "Invitation link copied ✓",
    },
    shareAria: {
      ar: "مشاركة الدعوة",
      en: "Share invitation",
    },
    audioAria: {
      ar: "تشغيل أو إيقاف الموسيقى",
      en: "Play or pause music",
    },
    langToggleAria: {
      ar: "تغيير اللغة",
      en: "Switch language",
    },

    // --- زر أسفل الشاشة والختم ---
    tapSeal: {
      ar: "اضغط على الختم",
      en: "Tap the seal",
    },
    scrollDown: {
      ar: "مرّر للأسفل",
      en: "Scroll down",
    },
    backToTop: {
      ar: "العودة للبداية",
      en: "Back to start",
    },
    sealAria: {
      ar: "اضغط على الختم لفتح الدعوة",
      en: "Tap the seal to open the invitation",
    },

    // --- الصفحة 1: الواجهة وأسماء العروسين ---
    heroEyebrow: {
      ar: "بكل الحب نُدعوكم",
      en: "With love, we invite you",
    },
    groomName: {
      ar: "إسلام",
      en: "Eslam",
    },
    amp: {
      ar: "و",
      en: "&",
    },
    brideName: {
      ar: "مي",
      en: "Mai",
    },
    heroSub: {
      ar: "لحضور حفل زفافنا السعيد",
      en: "To celebrate our wedding",
    },
    heroDateLine: {
      ar: "الخميس · 7 يناير 2027 · 7:00 مساءً",
      en: "Thursday · 7 January 2027 · 7:00 PM",
    },

    // --- الصفحة 2: الآية القرآنية ---
    basmala: {
      ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      en: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    },
    quranVerse: {
      ar: "﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ ﴾",
      en: "﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ ﴾",
    },
    verseTranslation: {
      ar: "",
      en: "“And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.”",
    },
    surahLabel: {
      ar: "سورة الروم · 21",
      en: "Surah Ar-Rum · 30:21",
    },

    // --- الصفحة 3: العد التنازلي / الفرح الآن / عدّاد بعد الفرح ---
    cdEyebrow: {
      ar: "يتبقّى على ليلة العمر",
      en: "Counting down to the night of a lifetime",
    },
    cdTitle: {
      ar: "على موعدٍ مع الفرح",
      en: "Save the Date",
    },
    // أثناء وقت الفرح (لمدة eventDurationHours ساعة)
    cdLiveEyebrow: {
      ar: "الليلة ليلتنا",
      en: "Tonight is the night",
    },
    cdLiveTitle: {
      ar: "الفرح حالياً",
      en: "Happening Now",
    },
    cdLiveBadge: {
      ar: "الفرح يُقام حالياً · شرّفونا بالحضور",
      en: "Our celebration is live now · Join us!",
    },
    // بعد انتهاء الفرح (يعد كم مرّ منذ الفرح)
    cdPastEyebrow: {
      ar: "مرّ على أجمل ليلة في العمر",
      en: "Since our happiest day",
    },
    cdPastTitle: {
      ar: "بداية عمرٍ جديد معاً",
      en: "Happily Ever After",
    },
    cdPastNote: {
      ar: "شكراً من القلب لكل من شاركنا فرحتنا 🤍",
      en: "Thank you from the heart to everyone who celebrated with us 🤍",
    },
    cdDays: {
      ar: "يوم",
      en: "Days",
    },
    cdHours: {
      ar: "ساعة",
      en: "Hours",
    },
    cdMins: {
      ar: "دقيقة",
      en: "Minutes",
    },
    cdSecs: {
      ar: "ثانية",
      en: "Seconds",
    },
    cdDateLine: {
      ar: "الخميس · 7 يناير 2027 · 7:00 مساءً",
      en: "Thursday · 7 January 2027 · 7:00 PM",
    },
    addToCal: {
      ar: "أضف الموعد إلى التقويم",
      en: "Add to calendar",
    },
    calendarTitle: {
      ar: "حفل زفاف إسلام و مي",
      en: "Eslam & Mai Wedding",
    },
    calendarDetails: {
      ar: "برجاء عدم التصوير والمحافظة على الخصوصية، وعدم استخدام الهاتف في تصوير العروس أثناء الحفل.",
      en: "Please refrain from photography and respect privacy. Do not use phones to photograph the bride during the celebration.",
    },

    // --- الصفحة 4: القصة والعائلات ---
    storyTitle: {
      ar: "بداية أجمل حكاية",
      en: "Our Story Begins",
    },
    storyBody: {
      ar: "بالودّ والمحبة والقلوب المليئة بالفرح، نتشرّف بدعوتكم لمشاركتنا لحظة بداية رحلتنا معاً.",
      en: "With love, gratitude, and joyful hearts, we invite you to share in the beginning of our forever together.",
    },
    familiesIntro: {
      ar: "بمباركة أهلهم الكرام",
      en: "With the blessing of their families",
    },
    groomFamilyRole: {
      ar: "عائلة العريس",
      en: "Family of the Groom",
    },
    groomFamilyName: {
      ar: "والد العريس وأسرته الكريمة",
      en: "The Groom's Family",
    },
    brideFamilyRole: {
      ar: "عائلة العروسة",
      en: "Family of the Bride",
    },
    brideFamilyName: {
      ar: "والد العروسة وأسرتها الكريمة",
      en: "The Bride's Family",
    },
    familiesClosing: {
      ar: "وبحضوركم تكتمل فرحتنا",
      en: "Your presence completes our joy",
    },

    // --- الصفحة 5: مكان الحفل والخريطة ---
    venueEyebrow: {
      ar: "بانتظاركم في",
      en: "We look forward to seeing you at",
    },
    venueTitle: {
      ar: "مكان الحفل",
      en: "The Venue",
    },
    venueName: {
      ar: "قاعة الوادي · أجا",
      en: "Al Wadi Hall · Aga",
    },
    venueAddr: {
      ar: "أجا، الدقهلية، مصر",
      en: "Aga, Dakahlia, Egypt",
    },
    openMap: {
      ar: "افتح الموقع على الخريطة",
      en: "Open in Google Maps",
    },
    mapIframeTitle: {
      ar: "موقع حفل الزفاف",
      en: "Wedding venue map",
    },

    // --- الصفحة 6: تعليمات الحضور ---
    guideEyebrow: {
      ar: "فضلاً وليس أمراً",
      en: "Kindly note",
    },
    guideTitle: {
      ar: "تعليمات الحضور",
      en: "Attendance Guidelines",
    },
    guideMainTitle: {
      ar: "برجاء عدم التصوير والمحافظة على الخصوصية",
      en: "Please refrain from photography and respect privacy",
    },
    guideMainDesc: {
      ar: "نقدّر تفهمكم وحرصكم على خصوصية العروسين والعائلات الكريمة، لنتشارك معاً أجمل اللحظات بهدوء ومودة.",
      en: "We kindly appreciate your understanding in safeguarding the privacy of the couple and their families so we may share this evening in peace and warmth.",
    },
    guideItem1: {
      ar: "عدم استخدام الهاتف في تصوير العروس أثناء الحفل",
      en: "Please do not use mobile phones to photograph the bride during the celebration",
    },
    guideItem2: {
      ar: "نعتذر بلطف عن نشر أي صور أو مقاطع عبر مواقع التواصل",
      en: "We gently request not posting photos or videos on social media",
    },
    signoffNames: {
      ar: "إسلام و مي",
      en: "Eslam & Mai",
    },
  },
};
