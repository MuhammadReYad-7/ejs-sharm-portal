const portals = {
  student: {
    role: "الطالب",
    name: "مريم أحمد",
    avatar: "م",
    context: "الصف الخامس · فصل ٢",
    greeting: "صباح الخير، مريم",
    welcome: "يوم جديد لنتعلم ونتعاون ونكتشف شيئًا جديدًا.",
    stats: [
      { icon: "◷", label: "الحضور هذا الشهر", value: "٩٦٪", note: "مواظبة رائعة" },
      { icon: "✓", label: "مهام قادمة", value: "٣", note: "واجبان ومشروع" },
      { icon: "✳", label: "إنجازاتك", value: "١٢", note: "واصل التقدم" }
    ],
    views: {
      home: {
        title: "جدول اليوم",
        description: "الأربعاء · حصصك وأنشطتك القادمة",
        entries: [
          { time: "٠٨:٠٠", title: "الرياضيات", detail: "الحصة الأولى · أ. سارة", tag: "بدأ اليوم", state: "neutral" },
          { time: "٠٩:٠٠", title: "اللغة العربية", detail: "الحصة الثانية · أ. منى", tag: "قريبًا" },
          { time: "١٠:٣٠", title: "نشاط توكّاتسو", detail: "عمل جماعي · قاعة الأنشطة", tag: "نشاط", state: "neutral" },
          { time: "١١:٣٠", title: "العلوم", detail: "الحصة الرابعة · أ. أحمد", tag: "لاحقًا", state: "neutral" }
        ],
        sideTitle: "تذكيراتك",
        side: [
          { icon: "✎", title: "واجب الرياضيات", detail: "التسليم غدًا" },
          { icon: "▣", title: "مشروع العلوم", detail: "اعمل مع فريقك" },
          { icon: "◉", title: "رسالة من المعلم", detail: "ملاحظات الأسبوع" }
        ]
      },
      schedule: {
        title: "الجدول الدراسي",
        description: "جدولك الأسبوعي · الصف الخامس · فصل ٢",
        entries: [
          { time: "الأحد", title: "لغة عربية · رياضيات · علوم", detail: "نشاط قراءة بعد الفسحة", tag: "٦ حصص" },
          { time: "الاثنين", title: "لغة إنجليزية · دراسات · فنون", detail: "أحضر أدوات الرسم", tag: "٦ حصص" },
          { time: "الثلاثاء", title: "رياضيات · علوم · توكّاتسو", detail: "نشاط تعاوني للفصل", tag: "٦ حصص" },
          { time: "الأربعاء", title: "لغة عربية · رياضيات · علوم", detail: "اليوم الدراسي الحالي", tag: "اليوم" },
          { time: "الخميس", title: "لغة إنجليزية · رياضة · مراجعة", detail: "مراجعة نهاية الأسبوع", tag: "٥ حصص" }
        ],
        sideTitle: "ملاحظات الجدول",
        side: [
          { icon: "◷", title: "بداية اليوم", detail: "الاصطفاف الصباحي ٧:٤٥" },
          { icon: "⚑", title: "النشاط القادم", detail: "توكّاتسو · قاعة الأنشطة" }
        ]
      },
      attendance: {
        title: "الحضور والغياب",
        description: "ملخص حضورك المسجل في النموذج التجريبي",
        entries: [
          { time: "اليوم", title: "حاضر", detail: "تم تسجيل الحضور صباحًا", tag: "حاضر" },
          { time: "الثلاثاء", title: "حاضر", detail: "يوم دراسي كامل", tag: "حاضر" },
          { time: "الاثنين", title: "حاضر", detail: "يوم دراسي كامل", tag: "حاضر" },
          { time: "الأحد", title: "إذن مسبق", detail: "مسجل من ولي الأمر", tag: "إذن", state: "warning" }
        ],
        sideTitle: "ملخص الشهر",
        side: [
          { icon: "✓", title: "نسبة الحضور", detail: "٩٦٪ من أيام الدراسة" },
          { icon: "◷", title: "التأخر", detail: "مرة واحدة هذا الشهر" }
        ]
      },
      work: {
        title: "الواجبات والمهام",
        description: "تابع المطلوب منك ومواعيد التسليم",
        entries: [
          { time: "غدًا", title: "تدريبات الرياضيات", detail: "حل صفحة ٣٢ · أ. سارة", tag: "قيد الحل", state: "warning" },
          { time: "الخميس", title: "قراءة قصة قصيرة", detail: "اكتب فكرتك المفضلة", tag: "لم يبدأ", state: "neutral" },
          { time: "الأسبوع القادم", title: "مشروع العلوم", detail: "اعمل ضمن فريق الفصل", tag: "مشروع" }
        ],
        sideTitle: "نصائح للتنظيم",
        side: [
          { icon: "١", title: "ابدأ بالأقرب", detail: "رتّب مهامك حسب موعد التسليم" },
          { icon: "✓", title: "راجع عملك", detail: "تأكد من إجابتك قبل التسليم" }
        ]
      },
      news: {
        title: "إعلانات المدرسة",
        description: "آخر الأخبار والتنبيهات للطلاب",
        entries: [
          { time: "اليوم", title: "أسبوع القراءة", detail: "أحضر كتابك المفضل للمشاركة", tag: "نشاط" },
          { time: "أمس", title: "تذكير بالزي المدرسي", detail: "يرجى الالتزام بالزي المعتمد", tag: "تنبيه", state: "warning" },
          { time: "الأحد", title: "معرض العلوم الصغير", detail: "التسجيل متاح من خلال معلم الفصل", tag: "فعالية" }
        ],
        sideTitle: "قنوات المتابعة",
        side: [
          { icon: "▤", title: "إعلانات الفصل", detail: "تصل من معلم الفصل" },
          { icon: "◉", title: "إعلانات المدرسة", detail: "تظهر هنا فور نشرها" }
        ]
      }
    }
  },
  parent: {
    role: "ولي الأمر",
    name: "سارة أحمد",
    avatar: "س",
    context: "ولي أمر · الطالبة مريم أحمد",
    greeting: "أهلًا أ. سارة",
    welcome: "تابعي يوم مريم الدراسي وحافظي على تواصل مستمر مع المدرسة.",
    stats: [
      { icon: "◷", label: "حضور مريم", value: "٩٦٪", note: "خلال هذا الشهر" },
      { icon: "✉", label: "رسائل جديدة", value: "٢", note: "من معلمة الفصل" },
      { icon: "▤", label: "إعلانات مهمة", value: "٣", note: "آخر تحديث اليوم" }
    ],
    views: {
      home: {
        title: "ملخص مريم اليوم",
        description: "متابعة تجريبية لليوم الدراسي · الصف الخامس",
        entries: [
          { time: "الحضور", title: "تم تسجيل الحضور", detail: "وصلت مريم إلى المدرسة صباحًا", tag: "حاضرة" },
          { time: "الجدول", title: "٤ حصص وأنشطة اليوم", detail: "رياضيات · عربي · توكّاتسو · علوم", tag: "اليوم" },
          { time: "واجب", title: "تدريبات الرياضيات", detail: "موعد التسليم غدًا", tag: "للمتابعة", state: "warning" }
        ],
        sideTitle: "تواصل ومتابعة",
        side: [
          { icon: "✉", title: "رسالة من أ. سارة", detail: "ملاحظات الأسبوع · اليوم" },
          { icon: "▤", title: "أسبوع القراءة", detail: "فعالية مدرسية · هذا الأسبوع" },
          { icon: "◷", title: "تحديث الحضور", detail: "آخر تسجيل · ٧:٥٢ صباحًا" }
        ]
      },
      schedule: {
        title: "جدول مريم",
        description: "الصف الخامس · فصل ٢",
        entries: [
          { time: "الأحد", title: "لغة عربية · رياضيات · علوم", detail: "نشاط قراءة بعد الفسحة", tag: "٦ حصص" },
          { time: "الاثنين", title: "لغة إنجليزية · دراسات · فنون", detail: "أدوات الرسم مطلوبة", tag: "٦ حصص" },
          { time: "الثلاثاء", title: "رياضيات · علوم · توكّاتسو", detail: "نشاط تعاوني للفصل", tag: "٦ حصص" },
          { time: "الأربعاء", title: "لغة عربية · رياضيات · علوم", detail: "اليوم الدراسي الحالي", tag: "اليوم" },
          { time: "الخميس", title: "لغة إنجليزية · رياضة · مراجعة", detail: "مراجعة نهاية الأسبوع", tag: "٥ حصص" }
        ],
        sideTitle: "مواعيد تهمك",
        side: [
          { icon: "◷", title: "الاصطفاف", detail: "٧:٤٥ صباحًا" },
          { icon: "⚑", title: "معرض العلوم", detail: "التفاصيل في الإعلانات" }
        ]
      },
      attendance: {
        title: "حضور مريم",
        description: "ملخص تجريبي لمتابعة الحضور والغياب",
        entries: [
          { time: "اليوم", title: "حضور مسجل", detail: "تسجيل الوصول ٧:٥٢ صباحًا", tag: "حاضرة" },
          { time: "الثلاثاء", title: "حضور كامل", detail: "لا توجد ملاحظات", tag: "حاضرة" },
          { time: "الاثنين", title: "حضور كامل", detail: "لا توجد ملاحظات", tag: "حاضرة" },
          { time: "الأحد", title: "إذن مسبق", detail: "مسجل من ولي الأمر", tag: "إذن", state: "warning" }
        ],
        sideTitle: "إرسال استفسار",
        side: [
          { icon: "✉", title: "التواصل مع المدرسة", detail: "تظهر قنوات التواصل المعتمدة هنا" },
          { icon: "ⓘ", title: "سجل الحضور", detail: "هذه البيانات للتوضيح فقط" }
        ]
      },
      work: {
        title: "متابعة المهام",
        description: "المهام والمشروعات الخاصة بمريم",
        entries: [
          { time: "غدًا", title: "تدريبات الرياضيات", detail: "حل صفحة ٣٢ · أ. سارة", tag: "مطلوب", state: "warning" },
          { time: "الخميس", title: "قراءة قصة قصيرة", detail: "كتابة الفكرة المفضلة", tag: "قريبًا", state: "neutral" },
          { time: "الأسبوع القادم", title: "مشروع العلوم", detail: "نشاط جماعي للفصل", tag: "مشروع" }
        ],
        sideTitle: "متابعة الأسرة",
        side: [
          { icon: "✓", title: "شجّعي الاستقلالية", detail: "ساعديها على تنظيم وقتها" },
          { icon: "✉", title: "تواصلي مع المعلمة", detail: "لأي استفسار عن المهام" }
        ]
      },
      news: {
        title: "إعلانات المدرسة",
        description: "أخبار وأنشطة تهم الأسرة",
        entries: [
          { time: "اليوم", title: "أسبوع القراءة", detail: "مشاركة الطلاب بكتابهم المفضل", tag: "نشاط" },
          { time: "أمس", title: "تذكير بالزي المدرسي", detail: "يرجى الالتزام بالزي المعتمد", tag: "تنبيه", state: "warning" },
          { time: "الأحد", title: "معرض العلوم الصغير", detail: "موعد وتفاصيل الفعالية عبر المدرسة", tag: "فعالية" }
        ],
        sideTitle: "التنبيهات",
        side: [
          { icon: "✉", title: "رسائل الفصل", detail: "تحديثات من معلمة الفصل" },
          { icon: "▤", title: "أخبار المدرسة", detail: "الأنشطة والمواعيد القادمة" }
        ]
      }
    }
  },
  teacher: {
    role: "المعلم",
    name: "أحمد محمود",
    avatar: "أ",
    context: "معلم علوم · الصف الخامس",
    greeting: "صباح الخير، أ. أحمد",
    welcome: "تابع حصصك ومهام فصولك من مساحة واحدة.",
    stats: [
      { icon: "▦", label: "حصص اليوم", value: "٥", note: "أول حصة ٨:٠٠" },
      { icon: "◉", label: "طلاب الفصل", value: "٢٨", note: "الصف الخامس · فصل ٢" },
      { icon: "✓", label: "مهام تحتاج متابعة", value: "٤", note: "واجبات ومشاركات" }
    ],
    views: {
      home: {
        title: "حصصي اليوم",
        description: "الأربعاء · خطة اليوم للمعلم",
        entries: [
          { time: "٠٨:٠٠", title: "علوم · الصف الخامس / ٢", detail: "موضوع: المادة وتغيراتها", tag: "الحصة ١", state: "neutral" },
          { time: "٠٩:٠٠", title: "علوم · الصف الخامس / ١", detail: "موضوع: المادة وتغيراتها", tag: "الحصة ٢", state: "neutral" },
          { time: "١٠:٣٠", title: "متابعة نشاط الفصل", detail: "مجموعات مشروع العلوم", tag: "نشاط" },
          { time: "١١:٣٠", title: "علوم · الصف الرابع / ٢", detail: "موضوع: الكائنات الحية", tag: "الحصة ٤", state: "neutral" }
        ],
        sideTitle: "مهام سريعة",
        side: [
          { icon: "◉", title: "تسجيل الحضور", detail: "الصف الخامس · فصل ٢", action: "attendance" },
          { icon: "✎", title: "مراجعة الواجبات", detail: "٤ مشاركات بانتظار المراجعة", action: "work" },
          { icon: "▤", title: "إعلان الفصل", detail: "أرسل تحديثًا لطلابك", action: "news" }
        ]
      },
      schedule: {
        title: "جدول الحصص",
        description: "الأربعاء · الحصص والفصول",
        entries: [
          { time: "٠٨:٠٠", title: "علوم · خامس / ٢", detail: "المادة وتغيراتها · فصل ٢", tag: "مجدولة" },
          { time: "٠٩:٠٠", title: "علوم · خامس / ١", detail: "المادة وتغيراتها · فصل ١", tag: "مجدولة" },
          { time: "١٠:٣٠", title: "نشاط توكّاتسو", detail: "متابعة مجموعات الصف الخامس", tag: "نشاط" },
          { time: "١١:٣٠", title: "علوم · رابع / ٢", detail: "الكائنات الحية · فصل ٢", tag: "مجدولة" }
        ],
        sideTitle: "الفصول",
        side: [
          { icon: "٢", title: "الصف الخامس", detail: "فصلان دراسيان" },
          { icon: "٤", title: "الصف الرابع", detail: "فصلان دراسيان" }
        ]
      },
      attendance: {
        title: "حضور الفصول",
        description: "سجل الحضور اليومي · بيانات تجريبية",
        entries: [
          { time: "خامس / ٢", title: "٢٦ حاضرًا من ٢٨", detail: "طالبان بإذن مسبق", tag: "٩٣٪" },
          { time: "خامس / ١", title: "٢٧ حاضرًا من ٢٨", detail: "طالب واحد غائب", tag: "٩٦٪" },
          { time: "رابع / ٢", title: "٢٥ حاضرًا من ٢٧", detail: "طالبان غائبان", tag: "٩٢٪" }
        ],
        sideTitle: "إجراء سريع",
        side: [
          { icon: "✓", title: "تسجيل الحضور", detail: "حدد الفصل من لوحة المعلم" },
          { icon: "ⓘ", title: "تنبيه", detail: "الأعداد المعروضة للعرض فقط" }
        ]
      },
      work: {
        title: "الواجبات ومشاركات الطلاب",
        description: "المهام التي تحتاج إلى متابعة",
        entries: [
          { time: "اليوم", title: "تدريبات وحدة العلوم", detail: "الصف الخامس / ٢ · ٤ مشاركات جديدة", tag: "للمراجعة", state: "warning" },
          { time: "غدًا", title: "نشاط الملاحظة", detail: "الصف الخامس / ١ · موعد التسليم", tag: "مفتوح" },
          { time: "الخميس", title: "مشروع مجموعات العلوم", detail: "متابعة تقدم الفرق", tag: "مشروع" }
        ],
        sideTitle: "تنظيم العمل",
        side: [
          { icon: "✎", title: "إضافة مهمة", detail: "أنشئ واجبًا أو نشاطًا" },
          { icon: "✓", title: "مراجعة المشاركات", detail: "قدّم ملاحظات للطلاب" }
        ]
      },
      news: {
        title: "إعلانات الفصل",
        description: "رسائل المعلم والتنبيهات",
        entries: [
          { time: "اليوم", title: "تذكير بمشروع العلوم", detail: "إحضار نتائج الملاحظة للحصة القادمة", tag: "فصل ٥ / ٢" },
          { time: "أمس", title: "تحديث موعد النشاط", detail: "تم تنسيق وقت العمل الجماعي", tag: "تحديث" },
          { time: "الأحد", title: "خطة الأسبوع", detail: "موضوعات العلوم لهذا الأسبوع", tag: "خطة" }
        ],
        sideTitle: "إدارة التواصل",
        side: [
          { icon: "▤", title: "إعلان جديد", detail: "شارك التحديث مع الفصل" },
          { icon: "✉", title: "رسائل أولياء الأمور", detail: "تابع الاستفسارات الواردة" }
        ]
      }
    }
  },
  admin: {
    role: "إدارة المدرسة",
    name: "إدارة المدرسة",
    avatar: "إ",
    context: "لوحة متابعة المدرسة",
    greeting: "أهلًا بكم في لوحة المدرسة",
    welcome: "نظرة عامة تساعد فريق الإدارة على متابعة سير اليوم الدراسي.",
    stats: [
      { icon: "♙", label: "طلاب اليوم", value: "٦٨٤", note: "بيانات تجريبية" },
      { icon: "◉", label: "نسبة الحضور", value: "٩٤٪", note: "تحديث صباحي" },
      { icon: "▦", label: "الفصول النشطة", value: "٢٤", note: "في جميع المراحل" }
    ],
    views: {
      home: {
        title: "مؤشرات اليوم",
        description: "ملخص تشغيل المدرسة · أرقام توضيحية",
        entries: [
          { time: "الحضور", title: "انتظام الحضور في المراحل", detail: "الابتدائي ٩٥٪ · الإعدادي ٩٣٪", tag: "مستقر" },
          { time: "المتابعة", title: "طلبات تحتاج مراجعة", detail: "٣ طلبات إدارية قيد المتابعة", tag: "٣", state: "warning" },
          { time: "الأنشطة", title: "أنشطة اليوم", detail: "نشاطان مجدولان بعد الحصص", tag: "٢" },
          { time: "التواصل", title: "إعلانات هذا الأسبوع", detail: "٤ رسائل منشورة للمجتمع المدرسي", tag: "٤" }
        ],
        sideTitle: "إجراءات الإدارة",
        side: [
          { icon: "▤", title: "إدارة الإعلانات", detail: "مراجعة الرسائل المنشورة", action: "news" },
          { icon: "◉", title: "متابعة الحضور", detail: "عرض ملخص الفصول", action: "attendance" },
          { icon: "▦", title: "تنظيم الجداول", detail: "عرض جداول المدرسة", action: "schedule" }
        ]
      },
      schedule: {
        title: "جداول المدرسة",
        description: "نظرة إدارية على سير اليوم الدراسي",
        entries: [
          { time: "الصباح", title: "الاصطفاف المدرسي", detail: "متابعة انتظام بداية اليوم", tag: "يومي" },
          { time: "الحصص", title: "الفصول الدراسية", detail: "٢٤ فصلًا ضمن الجدول التجريبي", tag: "نشط" },
          { time: "الأنشطة", title: "أنشطة ومجموعات", detail: "أنشطة صفية ولاصفية مجدولة", tag: "٢ اليوم" }
        ],
        sideTitle: "تنسيق اليوم",
        side: [
          { icon: "◷", title: "تعارضات الجدول", detail: "لا توجد تنبيهات في النموذج" },
          { icon: "▦", title: "تحديث الفصول", detail: "تظهر التغييرات بعد اعتمادها" }
        ]
      },
      attendance: {
        title: "الحضور على مستوى المدرسة",
        description: "مؤشرات متابعة إدارية · بيانات توضيحية",
        entries: [
          { time: "ابتدائي", title: "نسبة الحضور ٩٥٪", detail: "تسجيلات الصباح مكتملة", tag: "مستقر" },
          { time: "إعدادي", title: "نسبة الحضور ٩٣٪", detail: "فصلان بانتظار التحديث", tag: "متابعة", state: "warning" },
          { time: "إجمالي", title: "٦٤٣ طالبًا حاضرًا", detail: "من إجمالي ٦٨٤ طالبًا", tag: "اليوم" }
        ],
        sideTitle: "متابعة إدارية",
        side: [
          { icon: "◉", title: "تحديث الفصول", detail: "آخر تحديث ٨:١٥ صباحًا" },
          { icon: "ⓘ", title: "بيانات العرض", detail: "الأرقام غير مرتبطة بسجل فعلي" }
        ]
      },
      work: {
        title: "المهام الإدارية",
        description: "قائمة متابعة تجريبية لفريق الإدارة",
        entries: [
          { time: "اليوم", title: "مراجعة طلبات أولياء الأمور", detail: "٣ طلبات واردة في النموذج", tag: "للمراجعة", state: "warning" },
          { time: "غدًا", title: "اعتماد جدول الأنشطة", detail: "التنسيق مع مسؤولي المراحل", tag: "مجدول" },
          { time: "الأسبوع", title: "تقرير الحضور الأسبوعي", detail: "ملخص الفصول والمراحل", tag: "قادم" }
        ],
        sideTitle: "أدوات الإدارة",
        side: [
          { icon: "✓", title: "قائمة المتابعة", detail: "رتب الإجراءات حسب الأولوية" },
          { icon: "✉", title: "رسائل المجتمع", detail: "تابع تواصل الأسرة والمعلمين" }
        ]
      },
      news: {
        title: "إعلانات المدرسة",
        description: "متابعة التواصل مع الطلاب والأسر والمعلمين",
        entries: [
          { time: "اليوم", title: "أسبوع القراءة", detail: "إعلان عام · الطلاب وأولياء الأمور", tag: "منشور" },
          { time: "أمس", title: "تذكير بالزي المدرسي", detail: "إعلان عام · جميع المراحل", tag: "منشور" },
          { time: "الأحد", title: "معرض العلوم الصغير", detail: "إعلان فعالية · الأسبوع القادم", tag: "مجدول" }
        ],
        sideTitle: "النشر والتواصل",
        side: [
          { icon: "▤", title: "إنشاء إعلان", detail: "واجهة تجريبية للنشر" },
          { icon: "✉", title: "رسائل أولياء الأمور", detail: "متابعة الاستفسارات" }
        ]
      }
    }
  }
};

const sharedViews = {
  activities: {
    title: "الأنشطة والنوادي",
    description: "مساحات للإبداع والتعاون واكتشاف المواهب",
    entries: [
      { time: "الأحد", title: "نادي العلوم والابتكار", detail: "تجارب ومشروعات عملية · معمل العلوم", tag: "تسجيل مفتوح" },
      { time: "الاثنين", title: "نادي القراءة والحكايات", detail: "قراءة جماعية ومشاركة القصص · المكتبة", tag: "نشاط أسبوعي", state: "neutral" },
      { time: "الأربعاء", title: "فنون من حول العالم", detail: "ورشة رسم وأشغال يدوية · قاعة الأنشطة", tag: "مقاعد محدودة", state: "warning" },
      { time: "الخميس", title: "رياضة وتعاون", detail: "ألعاب جماعية وأنشطة حركية · الملعب", tag: "كل المراحل" }
    ],
    sideTitle: "شارك في مجتمعك",
    side: [
      { icon: "✳", title: "اكتشف موهبتك", detail: "اختر نشاطًا يناسب اهتماماتك" },
      { icon: "✓", title: "اعمل مع فريق", detail: "التعاون جزء من كل نشاط" },
      { icon: "ⓘ", title: "مواعيد التسجيل", detail: "تواصل مع مشرف النشاط للتفاصيل" }
    ]
  },
  library: {
    title: "المكتبة الرقمية",
    description: "موارد مقترحة للقراءة والبحث والتعلّم",
    entries: [
      { time: "قراءة", title: "حكايات من مصر", detail: "قصص قصيرة عن الأماكن والتراث المصري", tag: "قصص" },
      { time: "علوم", title: "مختبر الفضول", detail: "أسئلة وتجارب آمنة لاستكشاف العلوم", tag: "استكشف", state: "neutral" },
      { time: "لغات", title: "كلمات من العالم", detail: "مفردات وأنشطة باللغة العربية والإنجليزية واليابانية", tag: "تعلّم" },
      { time: "بحث", title: "دليل المشروع المدرسي", detail: "خطوات مبسطة للبحث والعمل الجماعي", tag: "مورد" }
    ],
    sideTitle: "كيف تستخدم المكتبة؟",
    side: [
      { icon: "⌕", title: "ابحث عن موضوع", detail: "استخدم البحث أعلى الصفحة" },
      { icon: "▣", title: "اختر ما يناسبك", detail: "موارد للقراءة والمشروعات" },
      { icon: "ⓘ", title: "الوصول للموارد", detail: "روابط المحتوى الفعلي تضاف من المدرسة" }
    ]
  },
  services: {
    title: "خدمات المدرسة",
    description: "دليل سريع للخدمات وقنوات التواصل المدرسية",
    entries: [
      { time: "الأسرة", title: "التواصل مع إدارة المدرسة", detail: "للاستفسارات العامة ومواعيد الزيارة", tag: "دليل" },
      { time: "الطلاب", title: "الدعم الأكاديمي", detail: "اسأل معلم الفصل عن أوقات المراجعة", tag: "تعلم" },
      { time: "اليوم الدراسي", title: "النقل والوصول", detail: "راجع تعليمات المدرسة ومشرف النقل", tag: "معلومات" },
      { time: "الرعاية", title: "الصحة والسلامة", detail: "تواصل مع الإدارة في الحالات التي تحتاج متابعة", tag: "إرشادات" }
    ],
    sideTitle: "قنوات مهمة",
    side: [
      { icon: "✉", title: "رسائل المدرسة", detail: "تابع الإعلانات الرسمية في البوابة" },
      { icon: "◷", title: "مواعيد العمل", detail: "تحقق من مواعيد استقبال أولياء الأمور" },
      { icon: "ⓘ", title: "ملاحظة", detail: "بيانات التواصل الفعلية توفرها إدارة المدرسة" }
    ]
  },
  calendar: {
    title: "التقويم المدرسي",
    description: "مواعيد وأنشطة مقترحة للمتابعة · بيانات توضيحية",
    entries: [
      { time: "هذا الأسبوع", title: "أسبوع القراءة", detail: "مشاركة كتاب أو قصة مفضلة في الفصل", tag: "فعالية" },
      { time: "الأسبوع القادم", title: "معرض العلوم الصغير", detail: "عرض مشروعات الطلاب وملاحظاتهم", tag: "مدرسي", state: "warning" },
      { time: "قريبًا", title: "لقاء الأسرة والمعلمين", detail: "تُعلن المواعيد المعتمدة عبر المدرسة", tag: "موعد" },
      { time: "كل خميس", title: "مراجعة الأسبوع", detail: "وقت لتنظيم المهام والاستعداد للأسبوع التالي", tag: "تذكير", state: "neutral" }
    ],
    sideTitle: "تذكيرات التقويم",
    side: [
      { icon: "▦", title: "تابع الإعلانات", detail: "المواعيد الرسمية تنشرها المدرسة" },
      { icon: "✓", title: "خطط مسبقًا", detail: "أضف مواعيدك المهمة إلى تقويمك" },
      { icon: "ⓘ", title: "مواعيد تجريبية", detail: "تحقق من التفاصيل قبل ترتيب الحضور" }
    ]
  }
};

function localizedView(title, description, sideTitle, entries, side) {
  return {
    title,
    description,
    entries: entries.map(([time, entryTitle, detail, tag, state]) => ({ time, title: entryTitle, detail, tag, state })),
    sideTitle,
    side: side.map(([icon, itemTitle, detail]) => ({ icon, title: itemTitle, detail }))
  };
}

function localizedRole(role, name, avatar, context, greeting, welcome, stats) {
  return { role, name, avatar, context, greeting, welcome, stats };
}

const locales = {
  en: {
    dir: "ltr",
    ui: {
      documentTitle: "School Portal | Egyptian Japanese School, Sharm El Sheikh",
      metaDescription: "The Egyptian Japanese School, Sharm El Sheikh portal for learning, activities, communication and school services.",
      brandAria: "Egyptian Japanese School portal, Sharm El Sheikh",
      schoolName: "Egyptian Japanese School",
      brandSubtitle: "Sharm El Sheikh · School community portal",
      searchLabel: "Search the portal",
      searchPlaceholder: "Search the portal...",
      searchButton: "Search",
      demoRole: "Preview as",
      roleSelect: "Choose a user view",
      student: "Student",
      parent: "Parent",
      teacher: "Teacher",
      admin: "School administration",
      languageLabel: "Site language",
      themeToDark: "Switch to dark mode",
      themeToLight: "Switch to light mode",
      notifications: "View announcements",
      mainMenu: "Main menu",
      schoolSpace: "School space",
      demoPlatform: "Demo learning platform",
      portalSections: "Portal sections",
      statsSummary: "Quick summary",
      navHome: "Home",
      navSchedule: "Class schedule",
      navAttendance: "Attendance",
      navWork: "Assignments",
      navNews: "Announcements",
      navActivities: "Activities & clubs",
      navLibrary: "Digital library",
      navServices: "School services",
      navCalendar: "School calendar",
      community: "Learning together",
      values: "Respect · Responsibility · Cooperation",
      portal: "School portal",
      demoNotice: "Demo project — displayed information is illustrative, not actual school records.",
      toolKicker: "Everything you need in one place",
      toolNote: "Learn · Participate · Discover",
      toolActivities: "Explore events and your interests",
      toolLibrary: "Stories and learning resources",
      toolServices: "Service and contact guide",
      toolCalendar: "Upcoming dates and events",
      footerTitle: "Egyptian Japanese School community · Sharm El Sheikh",
      footerSubtitle: "Learning and growing together",
      operatorLabel: "Operated by the school group",
      operatorLogoAlt: "Logo of the company operating the Egyptian Japanese Schools",
      location: "South Sinai, Egypt",
      roleBadge: "{role} view",
      workStudent: "Assignments",
      workTeacher: "Class tasks",
      workAdmin: "Admin tasks",
      exploreToday: "Explore your day",
      viewSection: "View {section}",
      sideDescription: "Shortcuts and updates",
      empty: "Nothing to show right now.",
      planToday: "View today's plan",
      roleChanged: "Opened the {role} demo view. All data is illustrative.",
      searchEmpty: "Enter a word to search the portal.",
      searchNoResults: "No results found. Try another word.",
      notificationOpened: "Announcements opened.",
      demoAction: "This action is only a demo.",
      section: "Section",
      themeChanged: "Dark mode enabled.",
      lightThemeChanged: "Light mode enabled."
    },
    views: {
      home: localizedView("Today's schedule", "Your classes and activities for Wednesday", "Quick reminders", [
        ["8:00", "Mathematics", "Period 1 · Ms. Sara", "Today", "neutral"],
        ["9:00", "Arabic language", "Period 2 · Ms. Mona", "Next"],
        ["10:30", "Tokkatsu activity", "Teamwork · Activities room", "Activity", "neutral"],
        ["11:30", "Science", "Period 4 · Mr. Ahmed", "Later", "neutral"]
      ], [
        ["✎", "Math homework", "Due tomorrow"],
        ["▣", "Science project", "Work with your team"],
        ["◉", "Teacher message", "Weekly notes"]
      ]),
      schedule: localizedView("Class schedule", "Weekly timetable · Grade 5 · Class 2", "Schedule notes", [
        ["Sunday", "Arabic · Math · Science", "Reading activity after break", "6 periods"],
        ["Monday", "English · Social studies · Arts", "Bring your drawing supplies", "6 periods"],
        ["Tuesday", "Math · Science · Tokkatsu", "Class teamwork activity", "6 periods"],
        ["Wednesday", "Arabic · Math · Science", "Current school day", "Today"],
        ["Thursday", "English · PE · Review", "End-of-week review", "5 periods"]
      ], [
        ["◷", "Start of day", "Morning assembly · 7:45 AM"],
        ["⚑", "Next activity", "Tokkatsu · Activities room"]
      ]),
      attendance: localizedView("Attendance", "Illustrative attendance records", "Monthly summary", [
        ["Today", "Present", "Attendance recorded this morning", "Present"],
        ["Tuesday", "Present", "Full school day", "Present"],
        ["Monday", "Present", "Full school day", "Present"],
        ["Sunday", "Approved leave", "Recorded by a parent", "Excused", "warning"]
      ], [
        ["✓", "Attendance rate", "96% of school days"],
        ["◷", "Late arrivals", "Once this month"]
      ]),
      work: localizedView("Assignments & tasks", "Track your work and due dates", "Tips for staying organized", [
        ["Tomorrow", "Math exercises", "Complete page 32 · Ms. Sara", "In progress", "warning"],
        ["Thursday", "Short story reading", "Write about your favorite idea", "Not started", "neutral"],
        ["Next week", "Science project", "Work with your class team", "Project"]
      ], [
        ["1", "Start with the nearest due date", "Sort tasks by when they are due"],
        ["✓", "Review your work", "Check your answers before submitting"]
      ]),
      news: localizedView("School announcements", "Latest news and updates for students", "Stay informed", [
        ["Today", "Reading Week", "Bring a favorite book to share", "Activity"],
        ["Yesterday", "School uniform reminder", "Please follow the school uniform policy", "Reminder", "warning"],
        ["Sunday", "Mini science fair", "Sign up with your class teacher", "Event"]
      ], [
        ["▤", "Class announcements", "Updates from your class teacher"],
        ["◉", "School news", "School-wide updates appear here"]
      ]),
      activities: localizedView("Activities & clubs", "Spaces to create, collaborate and discover your interests", "Join the community", [
        ["Sunday", "Science & Innovation Club", "Hands-on experiments · Science lab", "Registration open"],
        ["Monday", "Reading & Story Club", "Group reading · Library", "Weekly activity", "neutral"],
        ["Wednesday", "Art Around the World", "Drawing workshop · Activities room", "Limited places", "warning"],
        ["Thursday", "Sports & Teamwork", "Group games · School yard", "All grades"]
      ], [
        ["✳", "Explore your interests", "Choose an activity that inspires you"],
        ["✓", "Work as a team", "Cooperation is part of every activity"],
        ["ⓘ", "Registration dates", "Ask the activity coordinator"]
      ]),
      library: localizedView("Digital library", "Suggested resources for reading, research and learning", "Using the library", [
        ["Reading", "Stories from Egypt", "Short stories about Egyptian places and heritage", "Stories"],
        ["Science", "Curiosity Lab", "Questions and safe experiments to explore science", "Explore", "neutral"],
        ["Languages", "Words Around the World", "Arabic, English and Japanese vocabulary activities", "Learn"],
        ["Research", "School Project Guide", "Simple steps for research and teamwork", "Resource"]
      ], [
        ["⌕", "Search for a topic", "Use the search at the top of the page"],
        ["▣", "Choose a resource", "Explore reading and project materials"],
        ["ⓘ", "Access to resources", "The school will add links to learning materials"]
      ]),
      services: localizedView("School services", "A quick guide to services and school contact channels", "Useful contacts", [
        ["Families", "Contact school administration", "General questions and visit information", "Guide"],
        ["Students", "Academic support", "Ask your teacher about review sessions", "Learning"],
        ["School day", "Transport & arrival", "Check school guidance and transport updates", "Information"],
        ["Wellbeing", "Health & safety", "Contact the school when follow-up is needed", "Guidance"]
      ], [
        ["✉", "School messages", "Check official portal announcements"],
        ["◷", "Office hours", "Check family meeting availability"],
        ["ⓘ", "Please note", "The school administration provides official contacts"]
      ]),
      calendar: localizedView("School calendar", "Upcoming dates and activities · Illustrative schedule", "Calendar reminders", [
        ["This week", "Reading Week", "Share a favorite book or story with your class", "Event"],
        ["Next week", "Mini science fair", "Students share projects and observations", "School event", "warning"],
        ["Coming soon", "Family-teacher meeting", "Official dates will be shared by the school", "Meeting"],
        ["Every Thursday", "Weekly review", "Organize tasks and prepare for next week", "Reminder", "neutral"]
      ], [
        ["▦", "Check announcements", "Official dates are shared by the school"],
        ["✓", "Plan ahead", "Add important dates to your calendar"],
        ["ⓘ", "Illustrative dates", "Confirm details before making arrangements"]
      ])
    },
    roles: {
      student: localizedRole("Student", "Mariam Ahmed", "M", "Grade 5 · Class 2", "Good morning, Mariam", "A new day to learn, work together and discover something new.", [
        { icon: "◷", label: "Attendance this month", value: "96%", note: "Great consistency" },
        { icon: "✓", label: "Upcoming tasks", value: "3", note: "Two assignments and a project" },
        { icon: "✳", label: "Achievements", value: "12", note: "Keep it up" }
      ]),
      parent: localizedRole("Parent", "Sara Ahmed", "S", "Parent · Mariam Ahmed", "Welcome, Ms. Sara", "Follow Mariam's school day and stay connected with the school.", [
        { icon: "◷", label: "Mariam's attendance", value: "96%", note: "This month" },
        { icon: "✉", label: "New messages", value: "2", note: "From the class teacher" },
        { icon: "▤", label: "Important notices", value: "3", note: "Updated today" }
      ]),
      teacher: localizedRole("Teacher", "Ahmed Mahmoud", "A", "Science teacher · Grade 5", "Good morning, Mr. Ahmed", "Keep track of your classes and class tasks in one place.", [
        { icon: "▦", label: "Classes today", value: "5", note: "First class at 8:00" },
        { icon: "◉", label: "Students", value: "28", note: "Grade 5 · Class 2" },
        { icon: "✓", label: "Tasks to review", value: "4", note: "Assignments and submissions" }
      ]),
      admin: localizedRole("School administration", "School Admin", "A", "School overview dashboard", "Welcome to the school dashboard", "An overview to help the school team follow the school day.", [
        { icon: "♙", label: "Students today", value: "684", note: "Illustrative data" },
        { icon: "◉", label: "Attendance rate", value: "94%", note: "Morning update" },
        { icon: "▦", label: "Active classes", value: "24", note: "Across all grades" }
      ])
    }
  },
  ja: {
    dir: "ltr",
    ui: {
      documentTitle: "スクールポータル | エジプト日本学校 シャルム・エル・シェイク校",
      metaDescription: "学習、活動、連絡、学校サービスのためのエジプト日本学校シャルム・エル・シェイク校ポータル。",
      brandAria: "エジプト日本学校 シャルム・エル・シェイク校ポータル",
      schoolName: "エジプト日本学校",
      brandSubtitle: "シャルム・エル・シェイク · 学校コミュニティ",
      searchLabel: "ポータルを検索",
      searchPlaceholder: "ポータルを検索...",
      searchButton: "検索",
      demoRole: "表示モード",
      roleSelect: "ユーザー表示を選択",
      student: "生徒",
      parent: "保護者",
      teacher: "教師",
      admin: "学校管理者",
      languageLabel: "サイトの言語",
      themeToDark: "ダークモードに切り替え",
      themeToLight: "ライトモードに切り替え",
      notifications: "お知らせを表示",
      mainMenu: "メインメニュー",
      schoolSpace: "スクールスペース",
      demoPlatform: "学習ポータル（デモ）",
      portalSections: "ポータルのセクション",
      statsSummary: "クイックサマリー",
      navHome: "ホーム",
      navSchedule: "時間割",
      navAttendance: "出欠",
      navWork: "課題",
      navNews: "お知らせ",
      navActivities: "活動・クラブ",
      navLibrary: "デジタル図書館",
      navServices: "学校サービス",
      navCalendar: "学校カレンダー",
      community: "一緒に学ぼう",
      values: "尊重 · 責任 · 協力",
      portal: "スクールポータル",
      demoNotice: "デモ版です。表示される情報は説明用で、実際の学校記録ではありません。",
      toolKicker: "必要な情報をひとつの場所に",
      toolNote: "学ぶ · 参加する · 発見する",
      toolActivities: "イベントや興味のある活動を見つけよう",
      toolLibrary: "物語と学習教材",
      toolServices: "サービスと連絡先の案内",
      toolCalendar: "今後の日程とイベント",
      footerTitle: "エジプト日本学校コミュニティ · シャルム・エル・シェイク",
      footerSubtitle: "共に学び、共に成長",
      operatorLabel: "学校グループ運営",
      operatorLogoAlt: "エジプト日本学校を運営する会社のロゴ",
      location: "エジプト・南シナイ",
      roleBadge: "{role}向け",
      workStudent: "課題",
      workTeacher: "クラスの課題",
      workAdmin: "管理タスク",
      exploreToday: "今日の予定を見る",
      viewSection: "{section}を見る",
      sideDescription: "ショートカットと更新情報",
      empty: "表示する項目はありません。",
      planToday: "今日の予定を見る",
      roleChanged: "{role}のデモ画面を開きました。表示データは説明用です。",
      searchEmpty: "検索する言葉を入力してください。",
      searchNoResults: "見つかりませんでした。別の言葉でお試しください。",
      notificationOpened: "お知らせを開きました。",
      demoAction: "この操作はデモ用です。",
      section: "セクション",
      themeChanged: "ダークモードを有効にしました。",
      lightThemeChanged: "ライトモードを有効にしました。"
    },
    views: {
      home: localizedView("今日の時間割", "水曜日の授業と活動", "リマインダー", [
        ["8:00", "算数", "1時間目 · サラ先生", "今日", "neutral"],
        ["9:00", "アラビア語", "2時間目 · モナ先生", "次"],
        ["10:30", "特活（トッカツ）", "グループ活動 · 活動室", "活動", "neutral"],
        ["11:30", "理科", "4時間目 · アハメド先生", "後ほど", "neutral"]
      ], [
        ["✎", "算数の宿題", "提出期限は明日"],
        ["▣", "理科プロジェクト", "チームで取り組もう"],
        ["◉", "先生からのメッセージ", "今週の連絡"]
      ]),
      schedule: localizedView("時間割", "週間時間割 · 5年生 · 2組", "時間割のメモ", [
        ["日曜日", "アラビア語 · 算数 · 理科", "休み時間の後に読書活動", "6時間"],
        ["月曜日", "英語 · 社会 · 美術", "お絵かき道具を持参", "6時間"],
        ["火曜日", "算数 · 理科 · 特活", "クラスの協力活動", "6時間"],
        ["水曜日", "アラビア語 · 算数 · 理科", "今日の授業", "今日"],
        ["木曜日", "英語 · 体育 · 復習", "週末の復習", "5時間"]
      ], [
        ["◷", "一日の始まり", "朝礼 · 7:45"],
        ["⚑", "次の活動", "特活 · 活動室"]
      ]),
      attendance: localizedView("出欠状況", "デモ用の出欠記録", "今月のまとめ", [
        ["今日", "出席", "今朝、出席を記録しました", "出席"],
        ["火曜日", "出席", "終日出席", "出席"],
        ["月曜日", "出席", "終日出席", "出席"],
        ["日曜日", "事前連絡あり", "保護者から登録", "連絡済", "warning"]
      ], [
        ["✓", "出席率", "登校日の96%"],
        ["◷", "遅刻", "今月1回"]
      ]),
      work: localizedView("課題", "課題と提出期限を確認しましょう", "計画のヒント", [
        ["明日", "算数の練習問題", "32ページを解く · サラ先生", "作業中", "warning"],
        ["木曜日", "短い物語を読む", "好きなところを書きましょう", "未開始", "neutral"],
        ["来週", "理科プロジェクト", "クラスのチームで取り組む", "プロジェクト"]
      ], [
        ["1", "期限が近い課題から", "提出日が早い順に整理"],
        ["✓", "見直しましょう", "提出前に答えを確認"]
      ]),
      news: localizedView("学校のお知らせ", "生徒向けの最新ニュースと連絡", "お知らせ", [
        ["今日", "読書週間", "お気に入りの本を持ってきましょう", "活動"],
        ["昨日", "制服について", "学校指定の制服を着用してください", "確認", "warning"],
        ["日曜日", "ミニ科学展", "クラスの先生に申し込んでください", "イベント"]
      ], [
        ["▤", "クラスのお知らせ", "クラスの先生からの連絡"],
        ["◉", "学校ニュース", "学校全体のお知らせ"]
      ]),
      activities: localizedView("活動・クラブ", "創造し、協力し、興味を広げる場所", "活動に参加しよう", [
        ["日曜日", "科学・イノベーションクラブ", "実験とプロジェクト · 理科室", "受付中"],
        ["月曜日", "読書・ストーリークラブ", "みんなで読書 · 図書館", "毎週", "neutral"],
        ["水曜日", "世界のアート", "お絵かき教室 · 活動室", "定員あり", "warning"],
        ["木曜日", "スポーツとチームワーク", "グループゲーム · 校庭", "全学年"]
      ], [
        ["✳", "興味を見つけよう", "好きな活動を選びましょう"],
        ["✓", "チームで協力", "どの活動でも協力が大切です"],
        ["ⓘ", "申込日", "活動担当の先生に確認してください"]
      ]),
      library: localizedView("デジタル図書館", "読書・調べ学習・学習のための教材", "図書館の使い方", [
        ["読書", "エジプトのお話", "エジプトの場所や文化を紹介する短い物語", "物語"],
        ["理科", "好奇心ラボ", "安全な実験で科学を探究しましょう", "探究", "neutral"],
        ["ことば", "世界のことば", "アラビア語・英語・日本語の語彙活動", "学習"],
        ["調べ学習", "学校プロジェクトガイド", "調査とチームワークの進め方", "教材"]
      ], [
        ["⌕", "テーマを検索", "ページ上部の検索を使いましょう"],
        ["▣", "教材を選ぶ", "読書やプロジェクトの資料"],
        ["ⓘ", "教材へのアクセス", "学校が学習教材のリンクを追加します"]
      ]),
      services: localizedView("学校サービス", "学校のサービスと連絡先の案内", "便利な連絡先", [
        ["保護者", "学校管理者への連絡", "一般的な質問と来校案内", "案内"],
        ["生徒", "学習サポート", "復習時間を先生に確認しましょう", "学習"],
        ["登校", "通学・登校", "学校の案内と通学情報を確認", "情報"],
        ["健康", "健康と安全", "相談が必要な場合は学校へ連絡", "ガイド"]
      ], [
        ["✉", "学校からの連絡", "ポータルのお知らせを確認"],
        ["◷", "窓口時間", "保護者面談の時間を確認"],
        ["ⓘ", "ご注意", "正式な連絡先は学校が案内します"]
      ]),
      calendar: localizedView("学校カレンダー", "今後の日程と活動 · デモ用", "カレンダーの確認", [
        ["今週", "読書週間", "好きな本や物語をクラスで紹介", "イベント"],
        ["来週", "ミニ科学展", "生徒がプロジェクトや観察を発表", "学校行事", "warning"],
        ["近日", "保護者・教師面談", "正式な日程は学校からお知らせします", "面談"],
        ["毎週木曜日", "週の振り返り", "課題を整理して次週の準備", "リマインダー", "neutral"]
      ], [
        ["▦", "お知らせを確認", "正式な日程は学校が案内します"],
        ["✓", "早めに準備", "大切な日程をカレンダーに追加"],
        ["ⓘ", "デモ用の日程", "予定を立てる前に詳細を確認"]
      ])
    },
    roles: {
      student: localizedRole("生徒", "マリアム・アハメド", "マ", "5年生 · 2組", "おはよう、マリアムさん", "新しい一日です。一緒に学び、協力し、新しい発見をしましょう。", [
        { icon: "◷", label: "今月の出席", value: "96%", note: "すばらしいですね" },
        { icon: "✓", label: "これからの課題", value: "3", note: "課題2つとプロジェクト" },
        { icon: "✳", label: "達成したこと", value: "12", note: "この調子で続けましょう" }
      ]),
      parent: localizedRole("保護者", "サラ・アハメド", "サ", "保護者 · マリアム", "ようこそ、サラさん", "マリアムさんの学校生活を確認し、学校との連絡にご利用ください。", [
        { icon: "◷", label: "マリアムの出席", value: "96%", note: "今月" },
        { icon: "✉", label: "新着メッセージ", value: "2", note: "クラスの先生から" },
        { icon: "▤", label: "重要なお知らせ", value: "3", note: "本日更新" }
      ]),
      teacher: localizedRole("教師", "アハメド・マフムード", "ア", "理科教師 · 5年生", "おはようございます、アハメド先生", "授業とクラスの課題を一か所で確認できます。", [
        { icon: "▦", label: "今日の授業", value: "5", note: "1時間目は8:00" },
        { icon: "◉", label: "生徒数", value: "28", note: "5年生 · 2組" },
        { icon: "✓", label: "確認する課題", value: "4", note: "課題と提出物" }
      ]),
      admin: localizedRole("学校管理者", "学校管理者", "学", "学校管理ダッシュボード", "学校ダッシュボードへようこそ", "学校チームが一日の様子を確認するための概要です。", [
        { icon: "♙", label: "本日の生徒", value: "684", note: "説明用データ" },
        { icon: "◉", label: "出席率", value: "94%", note: "朝の更新" },
        { icon: "▦", label: "稼働中のクラス", value: "24", note: "全学年" }
      ])
    }
  }
};

locales.ar = {
  dir: "rtl",
  ui: {
    documentTitle: "بوابة المدرسة | المدرسة المصرية اليابانية بشرم الشيخ",
    metaDescription: "بوابة المدرسة المصرية اليابانية بشرم الشيخ: منصة المجتمع المدرسي للتعلم والأنشطة والتواصل والخدمات.",
    brandAria: "بوابة المدرسة المصرية اليابانية بشرم الشيخ",
    schoolName: "المدرسة المصرية اليابانية",
    brandSubtitle: "شرم الشيخ · بوابة المجتمع المدرسي",
    searchLabel: "ابحث في البوابة",
    searchPlaceholder: "ابحث في البوابة...",
    searchButton: "بحث",
    demoRole: "عرض تجريبي كـ",
    roleSelect: "اختيار واجهة المستخدم",
    student: "طالب",
    parent: "ولي أمر",
    teacher: "معلم",
    admin: "إدارة المدرسة",
    languageLabel: "لغة الموقع",
    themeToDark: "التبديل إلى الوضع الليلي",
    themeToLight: "التبديل إلى الوضع النهاري",
    notifications: "عرض التنبيهات",
    mainMenu: "القائمة الرئيسية",
    schoolSpace: "مساحة المدرسة",
    demoPlatform: "منصة تعليمية تجريبية",
    portalSections: "أقسام البوابة",
    statsSummary: "ملخص سريع",
    navHome: "الرئيسية",
    navSchedule: "الجدول الدراسي",
    navAttendance: "الحضور والغياب",
    navWork: "الواجبات والمهام",
    navNews: "الإعلانات",
    navActivities: "الأنشطة والنوادي",
    navLibrary: "المكتبة الرقمية",
    navServices: "خدمات المدرسة",
    navCalendar: "التقويم المدرسي",
    community: "مجتمع يتعلم معًا",
    values: "احترام · مسؤولية · تعاون",
    portal: "بوابة المدرسة",
    demoNotice: "نموذج تخرج تجريبي — البيانات المعروضة للتوضيح وليست سجلات فعلية.",
    toolKicker: "كل ما تحتاجه في مكان واحد",
    toolNote: "تعلّم · شارك · اكتشف",
    toolActivities: "اكتشف الفعاليات ومواهبك",
    toolLibrary: "قصص وموارد للتعلّم",
    toolServices: "دليل الخدمات والتواصل",
    toolCalendar: "المواعيد والفعاليات القادمة",
    footerTitle: "مجتمع المدرسة المصرية اليابانية · شرم الشيخ",
    footerSubtitle: "نتعلم معًا، وننمو معًا",
    operatorLabel: "تحت إدارة مجموعة المدارس",
    operatorLogoAlt: "شعار الشركة المشغلة للمدارس المصرية اليابانية",
    location: "جنوب سيناء، مصر",
    roleBadge: "واجهة {role}",
    workStudent: "الواجبات والمهام",
    workTeacher: "مهام الفصول",
    workAdmin: "المهام الإدارية",
    exploreToday: "استكشف يومك",
    viewSection: "عرض {section}",
    sideDescription: "اختصارات ومتابعة",
    empty: "لا توجد عناصر للعرض الآن.",
    planToday: "عرض خطة اليوم",
    roleChanged: "تم فتح نموذج واجهة {role}. البيانات تجريبية.",
    searchEmpty: "اكتب كلمة للبحث في البوابة.",
    searchNoResults: "لم نعثر على نتيجة. جرّب كلمة أخرى.",
    notificationOpened: "تم فتح إعلانات المدرسة.",
    demoAction: "هذا الإجراء توضيحي في نموذج المشروع.",
    section: "القسم",
    themeChanged: "تم تفعيل الوضع الليلي.",
    lightThemeChanged: "تم تفعيل الوضع النهاري."
  }
};

const viewLabels = {
  home: "الرئيسية",
  schedule: "الجدول الدراسي",
  attendance: "الحضور والغياب",
  work: "المهام والمتابعة",
  news: "الإعلانات",
  activities: "الأنشطة والنوادي",
  library: "المكتبة الرقمية",
  services: "خدمات المدرسة",
  calendar: "التقويم المدرسي"
};

const roleSelect = document.querySelector("#role-select");
const statsGrid = document.querySelector("#stats-grid");
const mainPanel = document.querySelector("#main-panel");
const sidePanel = document.querySelector("#side-panel");
const toast = document.querySelector("#toast");
const languageSelect = document.querySelector("#language-select");
const themeButton = document.querySelector("#theme-button");
let currentRole = "student";
let currentView = "home";
let currentLanguage = ["ar", "en", "ja"].includes(localStorage.getItem("school-portal-language"))
  ? localStorage.getItem("school-portal-language")
  : "ar";
let currentTheme = localStorage.getItem("school-portal-theme") === "dark" ? "dark" : "light";
let toastTimer;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderEntries(entries) {
  if (!entries || entries.length === 0) {
    return `<div class="empty-panel"><span aria-hidden="true">✓</span>${escapeHtml(locales[currentLanguage].ui.empty)}</div>`;
  }

  return `<div class="entry-list">${entries.map(entry => `
    <article class="entry">
      <span class="entry-time">${escapeHtml(entry.time)}</span>
      <span class="entry-main"><strong>${escapeHtml(entry.title)}</strong><small>${escapeHtml(entry.detail)}</small></span>
      <span class="entry-tag ${escapeHtml(entry.state || "")}">${escapeHtml(entry.tag)}</span>
    </article>
  `).join("")}</div>`;
}

function renderSideItems(items) {
  if (!items || items.length === 0) {
    return `<div class="empty-panel"><span aria-hidden="true">✓</span>${escapeHtml(locales[currentLanguage].ui.empty)}</div>`;
  }

  return `<div class="quick-list">${items.map(item => `
    <div class="quick-item" ${item.action ? `data-action-view="${escapeHtml(item.action)}" tabindex="0" role="button"` : ""}>
      <span aria-hidden="true">${escapeHtml(item.icon)}</span>
      <div><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.detail)}</small></div>
    </div>
  `).join("")}</div>`;
}

function renderStats(stats) {
  statsGrid.innerHTML = stats.map(stat => `
    <article class="stat-card">
      <span class="stat-icon" aria-hidden="true">${escapeHtml(stat.icon)}</span>
      <div class="stat-info"><span>${escapeHtml(stat.label)}</span><strong>${escapeHtml(stat.value)}</strong><small>${escapeHtml(stat.note)}</small></div>
    </article>
  `).join("");
}

function renderPanel(panel, title, description, content, actionLabel) {
  panel.innerHTML = `
    <div class="panel-heading">
      <div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p></div>
      ${actionLabel ? `<button class="panel-link" type="button" data-toast="${escapeHtml(actionLabel)}">${escapeHtml(actionLabel)}</button>` : ""}
    </div>
    ${content}
  `;
}

function renderStaticText() {
  const locale = locales[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = locale.dir;
  document.documentElement.dataset.theme = currentTheme;
  languageSelect.value = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (locale.ui[key] !== undefined) element.textContent = locale.ui[key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(element => {
    const key = element.dataset.i18nAria;
    if (locale.ui[key] !== undefined) element.setAttribute("aria-label", locale.ui[key]);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    if (locale.ui[key] !== undefined) element.setAttribute("placeholder", locale.ui[key]);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(element => {
    const key = element.dataset.i18nAlt;
    if (locale.ui[key] !== undefined) element.setAttribute("alt", locale.ui[key]);
  });
  document.querySelectorAll("[data-i18n-content]").forEach(element => {
    const key = element.dataset.i18nContent;
    if (locale.ui[key] !== undefined) element.setAttribute("content", locale.ui[key]);
  });

  const themeIsDark = currentTheme === "dark";
  themeButton.textContent = themeIsDark ? "☀" : "☾";
  themeButton.setAttribute("aria-label", themeIsDark ? locale.ui.themeToLight : locale.ui.themeToDark);
  themeButton.title = themeButton.getAttribute("aria-label");
  document.querySelector('meta[name="theme-color"]').content = themeIsDark ? "#17242b" : "#f8f5ef";
  document.querySelectorAll(".tool-arrow").forEach(arrow => {
    arrow.textContent = locale.dir === "rtl" ? "←" : "→";
  });
}

function renderPortal() {
  const locale = locales[currentLanguage];
  const portal = currentLanguage === "ar" ? portals[currentRole] : locale.roles[currentRole];
  const view = currentLanguage === "ar"
    ? (portal.views[currentView] || sharedViews[currentView])
    : locale.views[currentView];
  const isHome = currentView === "home";
  const sectionTitle = currentLanguage === "ar" ? viewLabels[currentView] : view.title;
  const ui = locale.ui;

  document.querySelector("#page-title").textContent = sectionTitle;
  document.querySelector("#current-section").textContent = sectionTitle;
  document.querySelector("#role-badge").textContent = ui.roleBadge.replace("{role}", portal.role);
  document.querySelector("#welcome-kicker").textContent = `${portal.context} · ${currentLanguage === "ja" ? "シャルム・エル・シェイク" : currentLanguage === "en" ? "Sharm El Sheikh" : "شرم الشيخ"}`;
  document.querySelector("#welcome-title").textContent = portal.greeting;
  document.querySelector("#welcome-message").textContent = portal.welcome;
  document.querySelector("#top-avatar").textContent = portal.avatar;
  document.querySelector("#welcome-action").textContent = `${isHome ? ui.exploreToday : ui.viewSection.replace("{section}", sectionTitle)} ${locale.dir === "rtl" ? "←" : "→"}`;
  const workLabel = currentRole === "teacher" ? ui.workTeacher : currentRole === "admin" ? ui.workAdmin : ui.workStudent;
  document.querySelector(".work-label").textContent = workLabel;

  statsGrid.hidden = !isHome;
  document.querySelector("#tool-hub").hidden = !isHome;
  if (isHome) renderStats(portal.stats);

  renderPanel(mainPanel, view.title, view.description, renderEntries(view.entries), currentRole === "teacher" && currentView === "home" ? ui.planToday : "");
  renderPanel(sidePanel, view.sideTitle, ui.sideDescription, renderSideItems(view.side), "");

  document.querySelectorAll(".nav-item").forEach(button => {
    const active = button.dataset.view === currentView;
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "page" : "false");
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { toast.hidden = true; }, 2600);
}

document.querySelector("#side-nav").addEventListener("click", event => {
  const button = event.target.closest("[data-view]");
  if (!button) return;
  currentView = button.dataset.view;
  renderPortal();
});

roleSelect.addEventListener("change", () => {
  currentRole = roleSelect.value;
  currentView = "home";
  renderPortal();
  const portal = currentLanguage === "ar" ? portals[currentRole] : locales[currentLanguage].roles[currentRole];
  showToast(locales[currentLanguage].ui.roleChanged.replace("{role}", portal.role));
});

languageSelect.addEventListener("change", () => {
  currentLanguage = languageSelect.value;
  localStorage.setItem("school-portal-language", currentLanguage);
  renderStaticText();
  renderPortal();
});

themeButton.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  localStorage.setItem("school-portal-theme", currentTheme);
  renderStaticText();
  showToast(currentTheme === "dark" ? locales[currentLanguage].ui.themeChanged : locales[currentLanguage].ui.lightThemeChanged);
});

document.querySelector("#welcome-action").addEventListener("click", () => {
  currentView = currentView === "home" ? "schedule" : "home";
  renderPortal();
});

function normalizeSearchText(value) {
  return value.toLocaleLowerCase(currentLanguage)
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[إأآ]/g, "ا")
    .replace(/ى/g, "ي");
}

document.querySelector("#site-search").addEventListener("submit", event => {
  event.preventDefault();
  const query = normalizeSearchText(document.querySelector("#site-search-input").value.trim());
  if (!query) {
    showToast(locales[currentLanguage].ui.searchEmpty);
    return;
  }

  const views = currentLanguage === "ar"
    ? { ...portals[currentRole].views, ...sharedViews }
    : locales[currentLanguage].views;
  const match = Object.entries(views).find(([, view]) => {
    const searchable = [
      view.title,
      view.description,
      ...(view.entries || []).flatMap(entry => [entry.title, entry.detail, entry.tag]),
      ...(view.side || []).flatMap(item => [item.title, item.detail])
    ].join(" ");
    return normalizeSearchText(searchable).includes(query);
  });

  if (!match) {
    showToast(locales[currentLanguage].ui.searchNoResults);
    return;
  }

  currentView = match[0];
  renderPortal();
  mainPanel.scrollIntoView({ behavior: "smooth", block: "center" });
});

document.querySelector("#notification-button").addEventListener("click", () => {
  currentView = "news";
  renderPortal();
  showToast(locales[currentLanguage].ui.notificationOpened);
});

document.addEventListener("click", event => {
  const hubView = event.target.closest("#tool-hub [data-view]");
  if (hubView) {
    currentView = hubView.dataset.view;
    renderPortal();
    return;
  }

  const viewAction = event.target.closest("[data-action-view]");
  if (viewAction) {
    currentView = viewAction.dataset.actionView;
    renderPortal();
    return;
  }

  const toastAction = event.target.closest("[data-toast]");
  if (toastAction) showToast(locales[currentLanguage].ui.demoAction);
});

document.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-action-view]")) {
    event.preventDefault();
    currentView = event.target.dataset.actionView;
    renderPortal();
  }
});

renderStaticText();
renderPortal();
