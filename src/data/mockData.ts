import {
  PatientProfile,
  DoctorPatient,
  FirstAidTopic,
  MedicationReminder,
  HealthRecordItem,
  MedicalPrescription,
} from "../types";

export const DEFAULT_PATIENT_PROFILE: PatientProfile = {
  name: "محمد أحمد علي",
  age: 38,
  gender: "ذكر",
  weight: 78,
  height: 175,
  bloodType: "O+",
  chronicConditions: "ارتفاع ضغط الدم الخفيف",
  allergies: "البنسلين",
  medications: "كونكور 5 ملغ (صباحاً)",
  medicalHistory: "عملية استئصال الزائدة الدودية سنة 2018، متابعة دورية لضغط الدم.",
};

export const INITIAL_REMINDERS: MedicationReminder[] = [
  {
    id: "rem-1",
    drugName: "كونكور (Concor 5mg)",
    dose: "قرص واحد",
    time: "08:00 ص",
    frequency: "يومياً صباحاً",
    active: true,
    takenToday: true,
    type: "medication",
  },
  {
    id: "rem-2",
    drugName: "فيتامين د3 (Vitamin D3)",
    dose: "كبسولة واحدة",
    time: "02:00 م",
    frequency: "مرة أسبوعياً",
    active: true,
    takenToday: false,
    type: "medication",
  },
  {
    id: "rem-3",
    drugName: "مراجعة عيادة القلب والباطنة",
    dose: "متابعة دورية مع د. أشرف عارف",
    time: "10:30 ص - 2026/08/01",
    frequency: "موعد طبي",
    active: true,
    takenToday: false,
    type: "appointment",
  },
];

export const INITIAL_HEALTH_RECORDS: HealthRecordItem[] = [
  {
    id: "rec-1",
    type: "visit",
    title: "فحص بكتيريا المعدة والمتابعة الدورية",
    date: "2026-07-10",
    notes: "تم إجراء الفحص السريري، الضغط 120/80، تم تعديل جرعة العلاج المساعد.",
    doctorName: "د. أشرف عارف",
    tags: ["باطنة", "ضغط الدم"],
  },
  {
    id: "rec-2",
    type: "lab",
    title: "تحليل وظائف كبد وكلى وصورة دم كاملة CBC",
    date: "2026-06-20",
    notes: "النتائج ممتازة، نسبة الهيموجلوبين 14.5، جميع الوظائف ضمن المعدل الطبيعي.",
    doctorName: "مختبر البرج الطبي",
    tags: ["تحاليل", "CBC"],
  },
  {
    id: "rec-3",
    type: "prescription",
    title: "وصفة طبية - علاج أعراض القولون العصبي",
    date: "2026-05-15",
    notes: "دواء ليبراكس قبل الوجبات، وتعديل النظام الغذائي.",
    doctorName: "د. أشرف عارف",
    tags: ["رووشتة", "قولون"],
  },
];

export const INITIAL_DOCTOR_PATIENTS: DoctorPatient[] = [
  {
    id: "pat-101",
    name: "أحمد محمود السيد",
    age: 45,
    gender: "ذكر",
    phone: "0501234567",
    bloodType: "A+",
    chronicConditions: "السكري من النوع الثاني، كوليسترول",
    allergies: "لا يوجد",
    lastVisitDate: "2026-07-18",
    notes: "مريض منتظم في المواعيد، يستجيب بشكل جيد لعلاج جلوكوفاج.",
    prescriptions: [
      {
        id: "pres-101",
        prescriptionNumber: "RX-2026-8801",
        patientName: "أحمد محمود السيد",
        patientAge: 45,
        patientGender: "ذكر",
        date: "2026-07-18",
        doctorName: "د. أشرف عارف",
        doctorSpecialty: "استشاري الأمراض الباطنية والذكاء الاصطناعي الطبي",
        doctorPhone: "01000000000",
        clinicAddress: "مركز المجمع الطبي العالمي - القاهرة / الرياض",
        diagnosis: "متابعة السكري والسيطرة على مستوى الجلوكوز التراكمي",
        medications: [
          {
            drugName: "جلوكوفاج 1000 (Glucophage XR)",
            dose: "قرص واحد",
            frequency: "بعد العشاء يومياً",
            duration: "شهران",
            notes: "يؤخذ مع كوب ماء كبير",
          },
          {
            drugName: "كريستور 10mg (Crestor)",
            dose: "قرص واحد",
            frequency: "مساءً قبل النوم",
            duration: "شهر",
            notes: "لضبط مستوى الدهون الثلاثية",
          },
        ],
        instructions: "تقليل النشويات والسكر الأبيض، ممارسة الرياضة 30 دقيقة يومياً، وإجراء تحليل سكر تراكمي HbA1c بعد شهرين.",
      },
    ],
    visitHistory: [
      {
        id: "vis-1",
        date: "2026-07-18",
        chiefComplaint: "ارتفاع قراءات السكر الصائم إلى 140 mg/dL",
        diagnosis: "عدم انتظام غذائي مؤقت مع استقرار الضغط",
        notes: "تم تعديل النظام الغذائي والـ Glucophage إلى XR.",
      },
    ],
  },
  {
    id: "pat-102",
    name: "سارة عبد الله خالد",
    age: 29,
    gender: "أنثى",
    phone: "0559876543",
    bloodType: "B+",
    chronicConditions: "حساسية الصدر (ربو خفيف)",
    allergies: "أدوية السولفا",
    lastVisitDate: "2026-07-02",
    notes: "تعاني من نزلات شعبية موسميًا مع تغير الفصول.",
    prescriptions: [],
    visitHistory: [
      {
        id: "vis-2",
        date: "2026-07-02",
        chiefComplaint: "سعال جاف وصعوبة بسيطة في التنفس عند التمرين",
        diagnosis: "تهيّج شعبي حساسي فصل الصيف",
        notes: "وصف بخاخ فنتولين عند اللزوم، ومضاد هيستامين فور نزلات البرد.",
      },
    ],
  },
  {
    id: "pat-103",
    name: "عمر فاروق الشريف",
    age: 52,
    gender: "ذكر",
    phone: "0541122334",
    bloodType: "O-",
    chronicConditions: "ارتفاع ضغط الدم الشرياني",
    allergies: "لا يوجد",
    lastVisitDate: "2026-06-25",
    notes: "يستخدم أملوديبين 5 ملغ، الضغط مستقر حالياً.",
    prescriptions: [],
    visitHistory: [],
  },
];

export const FIRST_AID_TOPICS: FirstAidTopic[] = [
  {
    id: "burns",
    title: "الحروق وإسعافها (Burns)",
    category: "الإصابات الجلدية",
    severity: "عالية",
    iconName: "Flame",
    summary: "كيفية التعامل الفوري مع الحروق السطحية والمتوسطة وتقليل التلف بالنسيج الجلدي.",
    steps: [
      "ضع مكان الحرق تحت ماء جارٍ معتدل البرودة (وليس ثلجاً) لمدة 10 إلى 20 دقيقة فوراً.",
      "انزع الأكسسوارات أو الملابس الضيقة القريبة من مكان الحرق ببطء قبل حدوث التورم.",
      "غطّ مكان الحرق بشاش معقم غير لاصق أو ضمادة نظيفة جافة.",
      "تناول مسكن ألم بسيط مثل الباراسيتامول إذا لزم الأمر.",
      "تجنب فتح أو فقء البثور المائية الناتجة عن الحرق لمنع التلوث البكتيري.",
    ],
    warnings: [
      "لا تضع الثلج المباشر أو الماء المثلج على الحرق نهائياً.",
      "لا تضع المعجون، الزبدة، أو الزيوت المنزلية على الحرق لأنها تحبس الحرارة وتزيد الالتهاب.",
      "في حالة حروق الوجه، العينين، أو الحروق الكيميائية والكهربائية توجه للطوارئ فوراً.",
    ],
    emergencyCall: "123 - الطوارئ الطبية",
  },
  {
    id: "wounds-bleeding",
    title: "الجروح والنزيف (Wounds & Bleeding)",
    category: "إصابات الأوعية والجروح",
    severity: "حرجة",
    iconName: "Droplet",
    summary: "خطوات إيقاف النزيف الخارجي وتطهير الجروح لمنع التلوث والصدمة.",
    steps: [
      "ارتدِ قفازات نظيفة أو استخدم حاجزاً معقماً إن أمكن لحماية نفسك والمصاب.",
      "اضغط مباشرة وبقوة على مكان النزيف باستخدام قطعة قماش نظيفة أو ضمادة معقمة لمدة 5-10 دقائق متواصلة.",
      "ارفع العضو المصاب (اليد أو القدم) أعلى من مستوى القلب إذا لم يكن هناك كسر مجاور.",
      "إذا تشبعت الضمادة بالدم، لا تنزعها بل أضف ضمادة جديدة فوقها وواصل الضغط.",
      "نظّف الجروح السطحية بالماء والصابون اللطيف بعد توقف النزيف ثم غطّها بضمادة معقمة.",
    ],
    warnings: [
      "لا تنزع أي جسم غريب غائر في الجرح (مثل الزجاج أو السكين) بل ثبت الجسم الغريب حوله واتصل بالطوارئ.",
      "تجنب استخدام العاصبة (Tourniquet) إلا بواسطة متخصصين وفي حالات النزيف الشديد المهدد للحياة.",
    ],
    emergencyCall: "123 - طوارئ الإسعاف",
  },
  {
    id: "choking",
    title: "الاختناق وغصة الجراد (Choking)",
    category: "انسداد مجرى الهواء",
    severity: "حرجة",
    iconName: "Wind",
    summary: "مناورة هايمليش لإخراج الأجسام الغريبة المسدودة في القصبة الهوائية.",
    steps: [
      "شجّع الشخص على السعال بقوة إذا كان يستطيع التنفس والتحدث.",
      "إذا كان الشخص غير قادر على الكلام أو التنفس، قف خلفه وامل جسمه للأمام قليلاً.",
      "اعطِ 5 ضربات قوية بكف يدك بين كتفيه في المنتصف.",
      "إذا لم يخرج الجسم الغريب، أجرِ مناورة هايمليش: ضع قبضة يدك أعلى السرة تماماً، ثم اضغط بقوة للداخل وللأعلى 5 مرات متتالية.",
      "كرر الضغطات بين الضربات الخلفية وضغطات البطن حتى يخرج الجسم أو يفقد المصاب الوعي.",
    ],
    warnings: [
      "إذا فقد المصاب الوعي، ابدأ فوراً بالإنعاش القلبي الرئوي (CPR) واتصل بالطوارئ.",
      "بالنسبة للرضع أقل من سنة، استخدم ضربات الظهر وضغطات الصدر بأصبعين فقط وليس ضغطات البطن.",
    ],
    emergencyCall: "123 / 997",
  },
  {
    id: "fainting",
    title: "الإغماء وهبوط الضغط (Fainting)",
    category: "فقدان الوعي المؤقت",
    severity: "متوسطة",
    iconName: "Activity",
    summary: "التصرف الصحيح عند انخفاض تدفق الدم إلى الدماغ وحدوث الإغماء.",
    steps: [
      "ضع المصاب مستلقياً على ظهره على أرضية مستوية.",
      "ارفع قدمي المصاب حوالي 30 سم أعلى من مستوى جسمه لتدفق الدم إلى الدماغ.",
      "فك الملابس الضيقة حول الرقبة والخصر لتسهيل التنفس.",
      "تأكد من وجود تهوية جيدة ولا تتجمع حول المصاب.",
      "عندما يستعيد وعيه، دع المستلقي يجلس ببطء لمدة 5 دقائق قبل الوقوف لمنع الدوار.",
    ],
    warnings: [
      "لا تعطِ المصاب أي طعام أو شراب أثناء غيابه عن الوعي نهائياً تجنباً للاختناق.",
      "إذا استمر الإغماء لأكثر من دقيقتين أو صاحبه تشنجات أو آلام بالصدر اتصل بالإسعاف فوراً.",
    ],
    emergencyCall: "123",
  },
  {
    id: "fever",
    title: "ارتفاع الحرارة الشديد (High Fever)",
    category: "أعراض عامة",
    severity: "متوسطة",
    iconName: "Thermometer",
    summary: "طرق خفض الحرارة الآمنة للأطفال والكبار وتجنب المضاعفات.",
    steps: [
      "استخدم كمادات ماء فاتر (ليست باردة جداً ولا مثلجة) على الرقبة، تحت الإبطين، وعلى الفخذين.",
      "شجع المصاب على شرب السوائل الفاترة والماء لتجنب الجفاف.",
      "إلبس المصاب ملابس خفيفة قطنية وجعل الغرفة ذات تهوية معتدلة.",
      "يمكن إعطاء خافض حرارة آمن مثل الباراسيتامول حسب الجرعة المناسبة للوزن والعمر.",
    ],
    warnings: [
      "لا تستخدم الكحول الطبي أو السبرتو على الجلد مطلقاً لخفض الحرارة.",
      "تجنب إعطاء الأسبرين للأطفال أقل من 18 سنة لتجنب متلازمة راي الخطيرة.",
    ],
    emergencyCall: "123",
  },
  {
    id: "fractures",
    title: "الكسور والالتواءات (Fractures & Sprains)",
    category: "العظام والمفاصل",
    severity: "عالية",
    iconName: "ShieldAlert",
    summary: "تثبيت الطرف المصاب والحد من التورم والألم لحين العرض على أخصائي العظام.",
    steps: [
      "ثبّت الطرف المصاب في الوضعية التي وجدته عليها، وتجنب محاولة تعديل أو تحريك العظم المكسور.",
      "ضع كمادات ثلج ملفوفة بقطعة قماش ناعمة على منطقة الالتواء/الكسر لمدة 15-20 دقيقة لتقليل التورم.",
      "استخدم جبيرة مبسطة أو وسادة لتثبيت المفصل المصاب.",
      "ارفع العضو المصاب إذا أمكن وتناول مسكن ألم بسيط.",
    ],
    warnings: [
      "في حالة الكسر المفتوح (بروز العظم من الجلد)، غطّه بشاش معقم ولا تضغط على العظم إطلاقاً.",
    ],
    emergencyCall: "123 - الطوارئ",
  },
];

export const COMMON_MEDICATIONS_DB = [
  {
    name: "باراسيتامول / بنادول (Paracetamol / Panadol)",
    uses: "مسكن للآلام المعتدلة والخفيفة وخافض للحرارة.",
    warnings: "تجنب تجاوز الجرعة اليومية القصوى 4000 ملغ لتجنب سمية الكبد.",
    interactions: "قد يتفاعل مع مضادات التجلط مثل الوارفارين عند الاستخدام المفرط.",
    contraindications: "مرضى الفشل الكبدي الحاد.",
  },
  {
    name: "أوجمنتين (Augmentin / Amoxicillin + Clavulanic acid)",
    uses: "مضاد حيوي واسع المجال لالتهابات الحلق، الأذن الوسطى، والشعب الهوائية.",
    warnings: "يجب إكمال الكورس العلاجي بالكامل حتى لو تحسنت الأعراض.",
    interactions: "قد يقلل من فاعلية حبوب منع الحمل ويؤثر على أدوية النقرص.",
    contraindications: "حساسية البنسلين المشخصة.",
  },
  {
    name: "كونكور (Concor / Bisoprolol)",
    uses: "حاصرات بيتا لعلاج ارتفاع ضغط الدم، تنظيم ضربات القلب والوقاية من الذبحة.",
    warnings: "لا توقف الدواء فجأة لتجنب الارتفاع المفاجئ في ضغط الدم.",
    interactions: "يتفاعل مع حاصرات قنوات الكالسيوم وأدوية تنظيم ضربات القلب.",
    contraindications: "مرضى الربو الشديد، هبوط القلب الحاد، وبطء النبض.",
  },
  {
    name: "جلوكوفاج (Glucophage / Metformin)",
    uses: "علاج مرض السكري من النوع الثاني وتنظيم حساسية الأنسولين.",
    warnings: "يؤخذ مع الأكل أو بعده مباشرة لتقليل الاضطرابات الهضمية.",
    interactions: "المواد الصبغية المستخدمة في الأشعة المقطعية require إيقاف الدواء مؤقتاً.",
    contraindications: "قصور الكلى الشديد والحماض اللاكتيكي.",
  },
  {
    name: "أوميبرازول / نكسيوم (Omeprazole / Nexium)",
    uses: "مثبط مضخة البروتون لعلاج حموضة المعدة، ارتجاع المريء، وقرحة المعدة.",
    warnings: "يفضل تناوله على معدة فارغة قبل الفطور بـ 30 دقيقة.",
    interactions: "يقلل امتصاص بعض الأدوية التي تحتاج بيئة حامضية مثل الكيتوكونازول والحديد.",
    contraindications: "الحساسية المفرطة لمكونات الدواء.",
  },
  {
    name: "فنتولين (Ventolin / Salbutamol)",
    uses: "موسع شعب هوائية سريع المفعول لعلاج أزمات الربو وضيق التنفس.",
    warnings: "قد يسبب تسارع دقات القلب أو ارتعاش خفيف باليدين مؤقتاً.",
    interactions: "يتعارض مع حاصرات بيتا غير الانتقائية.",
    contraindications: "فرط الحساسية للمادة الفعالة.",
  },
];

// Helper functions for LocalStorage persistence
export function getSavedProfile(): PatientProfile {
  try {
    const data = localStorage.getItem("smart_doc_patient_profile");
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error(e);
  }
  return DEFAULT_PATIENT_PROFILE;
}

export function saveProfile(profile: PatientProfile): void {
  try {
    localStorage.setItem("smart_doc_patient_profile", JSON.stringify(profile));
  } catch (e) {
    console.error(e);
  }
}

export function getSavedReminders(): MedicationReminder[] {
  try {
    const data = localStorage.getItem("smart_doc_reminders");
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error(e);
  }
  return INITIAL_REMINDERS;
}

export function saveReminders(reminders: MedicationReminder[]): void {
  try {
    localStorage.setItem("smart_doc_reminders", JSON.stringify(reminders));
  } catch (e) {
    console.error(e);
  }
}

export function getSavedDoctorPatients(): DoctorPatient[] {
  try {
    const data = localStorage.getItem("smart_doc_patients");
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error(e);
  }
  return INITIAL_DOCTOR_PATIENTS;
}

export function saveDoctorPatients(patients: DoctorPatient[]): void {
  try {
    localStorage.setItem("smart_doc_patients", JSON.stringify(patients));
  } catch (e) {
    console.error(e);
  }
}

export function getSavedHealthRecords(): HealthRecordItem[] {
  try {
    const data = localStorage.getItem("smart_doc_health_records");
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error(e);
  }
  return INITIAL_HEALTH_RECORDS;
}

export function saveHealthRecords(records: HealthRecordItem[]): void {
  try {
    localStorage.setItem("smart_doc_health_records", JSON.stringify(records));
  } catch (e) {
    console.error(e);
  }
}
