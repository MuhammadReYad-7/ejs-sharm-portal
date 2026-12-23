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

const viewLabels = {
  home: "الرئيسية",
  schedule: "الجدول الدراسي",
  attendance: "الحضور والغياب",
  work: "المهام والمتابعة",
  news: "الإعلانات"
};

const roleSelect = document.querySelector("#role-select");
const statsGrid = document.querySelector("#stats-grid");
const mainPanel = document.querySelector("#main-panel");
const sidePanel = document.querySelector("#side-panel");
const toast = document.querySelector("#toast");
let currentRole = "student";
let currentView = "home";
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
    return '<div class="empty-panel"><span aria-hidden="true">✓</span>لا توجد عناصر للعرض الآن.</div>';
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
    return '<div class="empty-panel"><span aria-hidden="true">✓</span>لا توجد عناصر للعرض الآن.</div>';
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

function renderPortal() {
  const portal = portals[currentRole];
  const view = portal.views[currentView];
  const isHome = currentView === "home";

  document.querySelector("#page-title").textContent = viewLabels[currentView];
  document.querySelector("#current-section").textContent = viewLabels[currentView];
  document.querySelector("#role-badge").textContent = `واجهة ${portal.role}`;
  document.querySelector("#welcome-kicker").textContent = `${portal.context} · شرم الشيخ`;
  document.querySelector("#welcome-title").textContent = portal.greeting;
  document.querySelector("#welcome-message").textContent = portal.welcome;
  document.querySelector("#top-avatar").textContent = portal.avatar;
  document.querySelector("#welcome-action").textContent = isHome ? "استكشف يومك ←" : `عرض ${viewLabels[currentView]} ←`;
  document.querySelector(".work-label").textContent = currentRole === "student" || currentRole === "parent" ? "الواجبات والمهام" : currentRole === "teacher" ? "مهام الفصول" : "المهام الإدارية";

  statsGrid.hidden = !isHome;
  if (isHome) renderStats(portal.stats);

  renderPanel(mainPanel, view.title, view.description, renderEntries(view.entries), currentRole === "teacher" && currentView === "home" ? "عرض خطة اليوم" : "");
  renderPanel(sidePanel, view.sideTitle, "اختصارات ومتابعة", renderSideItems(view.side), "");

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
  showToast(`تم فتح نموذج واجهة ${portals[currentRole].role}. البيانات تجريبية.`);
});

document.querySelector("#welcome-action").addEventListener("click", () => {
  currentView = currentView === "home" ? "schedule" : "home";
  renderPortal();
});

document.querySelector("#notification-button").addEventListener("click", () => {
  currentView = "news";
  renderPortal();
  showToast("تم فتح إعلانات المدرسة.");
});

document.addEventListener("click", event => {
  const viewAction = event.target.closest("[data-action-view]");
  if (viewAction) {
    currentView = viewAction.dataset.actionView;
    renderPortal();
    return;
  }

  const toastAction = event.target.closest("[data-toast]");
  if (toastAction) showToast("هذا الإجراء توضيحي في نموذج المشروع.");
});

document.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-action-view]")) {
    event.preventDefault();
    currentView = event.target.dataset.actionView;
    renderPortal();
  }
});

renderPortal();
