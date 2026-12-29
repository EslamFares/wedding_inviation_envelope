/* =====================================================================
   ملف بيانات الدعوة (data.js)
   عدّل أي اسم أو تاريخ أو مكان أو نص عربي/إنجليزي من هنا فقط
   دون الحاجة لتعديل index.html أو app.js
   ===================================================================== */

window.INVITATION_DATA = {
  /* -------------------------------------------------------------------
     1) الإعدادات العامة (التاريخ، الخريطة، الموسيقى، التوقيت)
     ------------------------------------------------------------------- */
  settings: {
    // التاريخ والوقت بصيغة ISO (مثال بتوقيت القاهرة +02:00)
    // يُستخدم تلقائياً في العد التنازلي ورابط Google Calendar
    eventDateISO: "2027-05-22T19:00:00+02:00",
    eventDurationHours: 4,

    // بيانات الخريطة والمكان:
    // mapUrl: رابط مباشر لـ Google Maps يفتح عند الضغط على "افتح الموقع على الخريطة"
    //         لو سبته فاضي "" هيستخدم mapQuery تلقائياً
    mapUrl: "https://www.google.com/maps/search/?api=1&query=New+Cairo,+Egypt",
    // mapQuery: النص/الإحداثيات المستخدمة لعرض الخريطة المدمجة داخل الدعوة
    mapQuery: "New Cairo, Egypt",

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
     2) النسخة العربية (RTL)
     ------------------------------------------------------------------- */
  ar: {
    // عنوان التاب ووصف المشاركة
    pageTitle: "إسلام و مي | دعوة زفاف",
    metaDescription: "يسعدنا دعوتكم لمشاركتنا فرحتنا في حفل زفاف إسلام و مي",
    shareMessage: "يسعدنا دعوتكم لحضور حفل زفاف إسلام و مي 🤍",

    // الأزرار العلوية والمشاركة
    shareWhatsapp: "واتساب",
    shareCopy: "نسخ اللينك",
    copiedToast: "تم نسخ رابط الدعوة ✓",
    shareAria: "مشاركة الدعوة",
    audioAria: "تشغيل أو إيقاف الموسيقى",
    langToggleAria: "تغيير اللغة",

    // زر أسفل الشاشة
    tapSeal: "اضغط على الختم",
    scrollDown: "مرّر للأسفل",
    backToTop: "العودة للبداية",
    sealAria: "اضغط على الختم لفتح الدعوة",

    // الصفحة 1: الواجهة وأسماء العروسين
    heroEyebrow: "بكل الحب نُدعوكم",
    groomName: "إسلام",
    amp: "و",
    brideName: "مي",
    heroSub: "لحضور حفل زفافنا السعيد",
    heroDateLine: "الجمعة · ٢٢ مايو ٢٠٢٧ · ٧:٠٠ مساءً",

    // الصفحة 2: الآية القرآنية
    basmala: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    quranVerse:
      "﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ ﴾",
    verseTranslation: "",
    surahLabel: "سورة الروم · ٢١",

    // الصفحة 3: العد التنازلي والتقويم
    cdEyebrow: "يتبقّى على ليلة العمر",
    cdTitle: "على موعدٍ مع الفرح",
    cdDays: "يوم",
    cdHours: "ساعة",
    cdMins: "دقيقة",
    cdSecs: "ثانية",
    cdDateLine: "الجمعة · ٢٢ مايو ٢٠٢٧",
    addToCal: "أضف الموعد إلى التقويم",
    calendarTitle: "حفل زفاف إسلام و مي",
    calendarDetails:
      "برجاء عدم التصوير والمحافظة على الخصوصية، وعدم استخدام الهاتف في تصوير العروس أثناء الحفل.",

    // الصفحة 4: القصة والعائلات
    storyTitle: "بداية أجمل حكاية",
    storyBody:
      "بالودّ والمحبة والقلوب المليئة بالفرح، نتشرّف بدعوتكم لمشاركتنا لحظة بداية رحلتنا معاً.",
    familiesIntro: "بمباركة أهلهم الكرام",
    groomFamilyRole: "عائلة العريس",
    groomFamilyName: "والد العريس وأسرته الكريمة",
    brideFamilyRole: "عائلة العروسة",
    brideFamilyName: "والد العروسة وأسرتها الكريمة",
    familiesClosing: "وبحضوركم تكتمل فرحتنا",

    // الصفحة 5: مكان الحفل والخريطة
    venueEyebrow: "بانتظاركم في",
    venueTitle: "مكان الحفل",
    venueName: "قاعة الاحتفالات · القاهرة الجديدة",
    venueAddr: "التجمع الخامس، القاهرة، مصر",
    openMap: "افتح الموقع على الخريطة",
    mapIframeTitle: "موقع حفل الزفاف",

    // الصفحة 6: تعليمات الحضور
    guideEyebrow: "فضلاً وليس أمراً",
    guideTitle: "تعليمات الحضور",
    guideMainTitle: "برجاء عدم التصوير والمحافظة على الخصوصية",
    guideMainDesc:
      "نقدّر تفهمكم وحرصكم على خصوصية العروسين والعائلات الكريمة، لنتشارك معاً أجمل اللحظات بهدوء ومودة.",
    guideItem1: "عدم استخدام الهاتف في تصوير العروس أثناء الحفل",
    guideItem2: "نعتذر بلطف عن نشر أي صور أو مقاطع عبر مواقع التواصل",
    signoffNames: "إسلام و مي",
  },

  /* -------------------------------------------------------------------
     3) النسخة الإنجليزية (LTR)
     ------------------------------------------------------------------- */
  en: {
    // Tab title & share description
    pageTitle: "Eslam & Mai | Wedding Invitation",
    metaDescription:
      "We joyfully invite you to celebrate the wedding of Eslam & Mai",
    shareMessage:
      "We joyfully invite you to celebrate the wedding of Eslam & Mai 🤍",

    // Top controls & share menu
    shareWhatsapp: "WhatsApp",
    shareCopy: "Copy link",
    copiedToast: "Invitation link copied ✓",
    shareAria: "Share invitation",
    audioAria: "Play or pause music",
    langToggleAria: "Switch language",

    // Bottom hint pill
    tapSeal: "Tap the seal",
    scrollDown: "Scroll down",
    backToTop: "Back to start",
    sealAria: "Tap the seal to open the invitation",

    // Page 1: Hero & couple names
    heroEyebrow: "With love, we invite you",
    groomName: "Eslam",
    amp: "&",
    brideName: "Mai",
    heroSub: "To celebrate our wedding",
    heroDateLine: "Friday · 22 May 2027 · 7:00 PM",

    // Page 2: Quranic verse (Arabic script + English translation)
    basmala: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    quranVerse:
      "﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ ﴾",
    verseTranslation:
      "“And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.”",
    surahLabel: "Surah Ar-Rum · 30:21",

    // Page 3: Countdown & calendar
    cdEyebrow: "Counting down to the night of a lifetime",
    cdTitle: "Save the Date",
    cdDays: "Days",
    cdHours: "Hours",
    cdMins: "Minutes",
    cdSecs: "Seconds",
    cdDateLine: "Friday · 22 May 2027",
    addToCal: "Add to calendar",
    calendarTitle: "Eslam & Mai Wedding",
    calendarDetails:
      "Please refrain from photography and respect privacy. Do not use phones to photograph the bride during the celebration.",

    // Page 4: Story & families
    storyTitle: "Our Story Begins",
    storyBody:
      "With love, gratitude, and joyful hearts, we invite you to share in the beginning of our forever together.",
    familiesIntro: "With the blessing of their families",
    groomFamilyRole: "Family of the Groom",
    groomFamilyName: "The Groom's Family",
    brideFamilyRole: "Family of the Bride",
    brideFamilyName: "The Bride's Family",
    familiesClosing: "Your presence completes our joy",

    // Page 5: Venue & map
    venueEyebrow: "We look forward to seeing you at",
    venueTitle: "The Venue",
    venueName: "Grand Celebration Hall · New Cairo",
    venueAddr: "Fifth Settlement, Cairo, Egypt",
    openMap: "Open in Google Maps",
    mapIframeTitle: "Wedding venue map",

    // Page 6: Attendance guidelines
    guideEyebrow: "Kindly note",
    guideTitle: "Attendance Guidelines",
    guideMainTitle: "Please refrain from photography and respect privacy",
    guideMainDesc:
      "We kindly appreciate your understanding in safeguarding the privacy of the couple and their families so we may share this evening in peace and warmth.",
    guideItem1:
      "Please do not use mobile phones to photograph the bride during the celebration",
    guideItem2:
      "We gently request not posting photos or videos on social media",
    signoffNames: "Eslam & Mai",
  },
};
