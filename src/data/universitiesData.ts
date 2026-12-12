import type { MajorCluster, UniversityItem } from '../types';

export const UAE_AND_GCC_UNIVERSITIES: UniversityItem[] = [
  // Abu Dhabi & Al Ain
  {
    id: 'uaeu',
    region: 'abu_dhabi',
    name: {
      ar: 'جامعة الإمارات العربية المتحدة',
      en: 'United Arab Emirates University',
    },
    shortCode: 'UAEU',
    location: { ar: 'العين · أبوظبي', en: 'Al Ain · Abu Dhabi' },
  },
  {
    id: 'adu',
    region: 'abu_dhabi',
    name: { ar: 'جامعة أبوظبي', en: 'Abu Dhabi University' },
    shortCode: 'ADU',
    location: { ar: 'أبوظبي · العين · دبي', en: 'Abu Dhabi · Al Ain · Dubai' },
  },
  {
    id: 'aau',
    region: 'abu_dhabi',
    name: { ar: 'جامعة العين', en: 'Al Ain University' },
    shortCode: 'AAU',
    location: { ar: 'العين · أبوظبي', en: 'Al Ain · Abu Dhabi' },
  },
  {
    id: 'ku',
    region: 'abu_dhabi',
    name: { ar: 'جامعة خليفة للعلوم والتكنولوجيا', en: 'Khalifa University' },
    shortCode: 'KU',
    location: { ar: 'أبوظبي', en: 'Abu Dhabi' },
  },
  {
    id: 'zu',
    region: 'abu_dhabi',
    name: { ar: 'جامعة زايد', en: 'Zayed University' },
    shortCode: 'ZU',
    location: { ar: 'أبوظبي · دبي', en: 'Abu Dhabi · Dubai' },
  },
  {
    id: 'hct',
    region: 'abu_dhabi',
    name: { ar: 'كليات التقنية العليا', en: 'Higher Colleges of Technology' },
    shortCode: 'HCT',
    location: { ar: 'جميع إمارات الدولة', en: 'All UAE Emirates' },
  },
  {
    id: 'sorbonne-ad',
    region: 'abu_dhabi',
    name: { ar: 'جامعة السوربون أبوظبي', en: 'Sorbonne University Abu Dhabi' },
    shortCode: 'SUAD',
    location: { ar: 'أبوظبي', en: 'Abu Dhabi' },
  },
  {
    id: 'nyuad',
    region: 'abu_dhabi',
    name: { ar: 'جامعة نيويورك أبوظبي', en: 'New York University Abu Dhabi' },
    shortCode: 'NYUAD',
    location: { ar: 'جزيرة السعديات · أبوظبي', en: 'Saadiyat · Abu Dhabi' },
  },
  {
    id: 'mbzuai',
    region: 'abu_dhabi',
    name: {
      ar: 'جامعة محمد بن زايد للذكاء الاصطناعي',
      en: 'Mohamed bin Zayed University of AI',
    },
    shortCode: 'MBZUAI',
    location: { ar: 'مدينة مصدر · أبوظبي', en: 'Masdar City · Abu Dhabi' },
  },
  {
    id: 'mbzuh',
    region: 'abu_dhabi',
    name: {
      ar: 'جامعة محمد بن زايد للعلوم الإنسانية',
      en: 'Mohamed bin Zayed Univ. for Humanities',
    },
    shortCode: 'MBZUH',
    location: { ar: 'أبوظبي · عجمان', en: 'Abu Dhabi · Ajman' },
  },
  {
    id: 'adpoly',
    region: 'abu_dhabi',
    name: { ar: 'بوليتكنك أبوظبي وكلية ليوا', en: 'Abu Dhabi Polytechnic & Liwa College' },
    shortCode: 'ADPoly',
    location: { ar: 'أبوظبي · العين', en: 'Abu Dhabi · Al Ain' },
  },
  {
    id: 'ecae',
    region: 'abu_dhabi',
    name: {
      ar: 'كلية الإمارات للتطوير التربوي',
      en: 'Emirates College for Advanced Education',
    },
    shortCode: 'ECAE',
    location: { ar: 'أبوظبي', en: 'Abu Dhabi' },
  },

  // Dubai
  {
    id: 'ud',
    region: 'dubai',
    name: { ar: 'جامعة دبي', en: 'University of Dubai' },
    shortCode: 'UD',
    location: { ar: 'دبي', en: 'Dubai' },
  },
  {
    id: 'aud',
    region: 'dubai',
    name: { ar: 'الجامعة الأمريكية في دبي', en: 'American University in Dubai' },
    shortCode: 'AUD',
    location: { ar: 'دبي', en: 'Dubai' },
  },
  {
    id: 'hbmsu',
    region: 'dubai',
    name: {
      ar: 'جامعة حمدان بن محمد الذكية',
      en: 'Hamdan Bin Mohammed Smart University',
    },
    shortCode: 'HBMSU',
    location: { ar: 'دبي · تعليم ذكي', en: 'Dubai · Smart Learning' },
  },
  {
    id: 'cud',
    region: 'dubai',
    name: { ar: 'الجامعة الكندية دبي', en: 'Canadian University Dubai' },
    shortCode: 'CUD',
    location: { ar: 'سيتي ووك · دبي', en: 'City Walk · Dubai' },
  },
  {
    id: 'aue',
    region: 'dubai',
    name: {
      ar: 'الجامعة الأمريكية في الإمارات',
      en: 'American University in the Emirates',
    },
    shortCode: 'AUE',
    location: { ar: 'المدينة الأكاديمية · دبي', en: 'Academic City · Dubai' },
  },
  {
    id: 'uowd',
    region: 'dubai',
    name: {
      ar: 'جامعة ولونغونغ في دبي',
      en: 'University of Wollongong in Dubai',
    },
    shortCode: 'UOWD',
    location: { ar: 'قرية المعرفة · دبي', en: 'Knowledge Park · Dubai' },
  },
  {
    id: 'buid',
    region: 'dubai',
    name: {
      ar: 'الجامعة البريطانية في دبي',
      en: 'The British University in Dubai',
    },
    shortCode: 'BUiD',
    location: { ar: 'دبي', en: 'Dubai' },
  },
  {
    id: 'rit-dubai',
    region: 'dubai',
    name: {
      ar: 'جامعة روتشستر للتكنولوجيا – دبي',
      en: 'Rochester Institute of Technology Dubai',
    },
    shortCode: 'RIT',
    location: { ar: 'واحة دبي للسيليكون', en: 'Dubai Silicon Oasis' },
  },
  {
    id: 'heriot-watt',
    region: 'dubai',
    name: { ar: 'جامعة هيريوت وات دبي', en: 'Heriot-Watt University Dubai' },
    shortCode: 'HWU',
    location: { ar: 'قرية المعرفة · دبي', en: 'Knowledge Park · Dubai' },
  },
  {
    id: 'middlesex-dubai',
    region: 'dubai',
    name: {
      ar: 'جامعة ميدلسكس دبي وبرمنغهام دبي',
      en: 'Middlesex & Univ. of Birmingham Dubai',
    },
    shortCode: 'MDX / UoB',
    location: { ar: 'دبي', en: 'Dubai' },
  },
  {
    id: 'dpa',
    region: 'dubai',
    name: { ar: 'أكاديمية شرطة دبي وجامعة الوصل', en: 'Dubai Police Academy & Al Wasl Univ.' },
    shortCode: 'DPA',
    location: { ar: 'دبي', en: 'Dubai' },
  },
  {
    id: 'mbru',
    region: 'dubai',
    name: {
      ar: 'جامعة محمد بن راشد للطب والعلوم الصحية',
      en: 'Mohammed Bin Rashid Univ. of Medicine',
    },
    shortCode: 'MBRU',
    location: { ar: 'مدينة دبي الطبية', en: 'Dubai Healthcare City' },
  },

  // Sharjah & Northern Emirates
  {
    id: 'uos',
    region: 'sharjah_north',
    name: { ar: 'جامعة الشارقة', en: 'University of Sharjah' },
    shortCode: 'UoS',
    location: { ar: 'الشارقة', en: 'Sharjah' },
  },
  {
    id: 'aus',
    region: 'sharjah_north',
    name: {
      ar: 'الجامعة الأمريكية في الشارقة',
      en: 'American University of Sharjah',
    },
    shortCode: 'AUS',
    location: { ar: 'المدينة الجامعية · الشارقة', en: 'University City · Sharjah' },
  },
  {
    id: 'ajman-u',
    region: 'sharjah_north',
    name: { ar: 'جامعة عجمان', en: 'Ajman University' },
    shortCode: 'AU',
    location: { ar: 'عجمان', en: 'Ajman' },
  },
  {
    id: 'al-qasimia',
    region: 'sharjah_north',
    name: { ar: 'الجامعة القاسمية', en: 'Al Qasimia University' },
    shortCode: 'AQU',
    location: { ar: 'الشارقة', en: 'Sharjah' },
  },
  {
    id: 'khorfakkan-kalba',
    region: 'sharjah_north',
    name: { ar: 'جامعة خورفكان وجامعة كلباء', en: 'Univ. of Khorfakkan & Univ. of Kalba' },
    shortCode: 'UKF / UKB',
    location: { ar: 'المنطقة الشرقية · الشارقة', en: 'Eastern Region · Sharjah' },
  },
  {
    id: 'aurak',
    region: 'sharjah_north',
    name: {
      ar: 'الجامعة الأمريكية في رأس الخيمة',
      en: 'American Univ. of Ras Al Khaimah',
    },
    shortCode: 'AURAK',
    location: { ar: 'رأس الخيمة', en: 'Ras Al Khaimah' },
  },
  {
    id: 'rakmhsu',
    region: 'sharjah_north',
    name: {
      ar: 'جامعة رأس الخيمة للطب والعلوم الصحية',
      en: 'RAK Medical & Health Sciences Univ.',
    },
    shortCode: 'RAKMHSU',
    location: { ar: 'رأس الخيمة', en: 'Ras Al Khaimah' },
  },
  {
    id: 'uof',
    region: 'sharjah_north',
    name: { ar: 'جامعة الفجيرة وجامعة العلوم والتقنية بالفجيرة', en: 'Univ. of Fujairah & USTF' },
    shortCode: 'UoF / USTF',
    location: { ar: 'الفجيرة', en: 'Fujairah' },
  },
  {
    id: 'uaqu',
    region: 'sharjah_north',
    name: { ar: 'جامعة أم القيوين', en: 'Umm Al Quwain University' },
    shortCode: 'UAQU',
    location: { ar: 'أم القيوين', en: 'Umm Al Quwain' },
  },
  {
    id: 'city-skyline',
    region: 'sharjah_north',
    name: {
      ar: 'جامعة المدينة عجمان وكلية الأفق والجامعة الخليجية الطبية',
      en: 'City Univ. Ajman, Skyline & GMU',
    },
    shortCode: 'CU / SUC / GMU',
    location: { ar: 'الشارقة · عجمان', en: 'Sharjah · Ajman' },
  },

  // GCC Universities
  {
    id: 'ksa-universities',
    region: 'gcc',
    name: {
      ar: 'جامعات المملكة العربية السعودية',
      en: 'Saudi Arabia Universities',
    },
    shortCode: 'KSA',
    location: {
      ar: 'الملك سعود · الملك عبدالعزيز · KFUPM · الإلكترونية · الإمام',
      en: 'KSU · KAU · KFUPM · SEU · Princess Nourah',
    },
  },
  {
    id: 'qatar-universities',
    region: 'gcc',
    name: { ar: 'جامعات دولة قطر', en: 'Qatar Universities' },
    shortCode: 'QAT',
    location: {
      ar: 'جامعة قطر · حمد بن خليفة · الدوحة للعلوم والتكنولوجيا',
      en: 'Qatar Univ. · HBKU · UDST · Lusail',
    },
  },
  {
    id: 'kuwait-universities',
    region: 'gcc',
    name: { ar: 'جامعات دولة الكويت', en: 'Kuwait Universities' },
    shortCode: 'KWT',
    location: {
      ar: 'جامعة الكويت · العربية المفتوحة · الخليج · AUM',
      en: 'Kuwait Univ. · AOU · GUST · AUM',
    },
  },
  {
    id: 'oman-universities',
    region: 'gcc',
    name: { ar: 'جامعات سلطنة عُمان', en: 'Oman Universities' },
    shortCode: 'OMN',
    location: {
      ar: 'جامعة السلطان قابوس · التقنية والعلوم التطبيقية · صحار · نزوى',
      en: 'SQU · UTAS · Sohar Univ. · Nizwa Univ.',
    },
  },
  {
    id: 'bahrain-universities',
    region: 'gcc',
    name: { ar: 'جامعات مملكة البحرين', en: 'Bahrain Universities' },
    shortCode: 'BHR',
    location: {
      ar: 'جامعة البحرين · بوليتكنك البحرين · الجامعة الأهلية · الخليجية',
      en: 'UoB · Bahrain Polytechnic · Ahlia · ASU',
    },
  },
];

export const UNIVERSITY_MAJORS: MajorCluster[] = [
  // Practical & Applied Disciplines
  {
    id: 'engineering-architecture',
    track: 'practical',
    defaultServiceId: 'engineering',
    title: {
      ar: 'الهندسة بجميع فروعها والعمارة',
      en: 'Engineering (All Branches) & Architecture',
    },
    summary: {
      ar: 'مشاريع التخرج العملية، التصميم الميكانيكي والإنشائي، المحاكاة الحرارية والمائعة، واللوحات التنفيذية والمعمارية.',
      en: 'Capstone builds, mechanical & structural design, thermal/fluid simulation, and full architectural drafting.',
    },
    specialties: {
      ar: 'الميكانيكية · المدنية · الكهربائية · الميكاترونكس · الكيميائية · البترول · الطيران · الصناعية · العمارة والتصميم الداخلي',
      en: 'Mechanical · Civil · Electrical · Mechatronics · Chemical · Petroleum · Aerospace · Industrial · Architecture',
    },
    toolsOrMethods: 'SolidWorks · ANSYS CFD/FEA · AutoCAD · Revit · MATLAB · ETABS · Aspen',
  },
  {
    id: 'cs-ai-it',
    track: 'practical',
    defaultServiceId: 'websites',
    title: {
      ar: 'علوم الحاسب والذكاء الاصطناعي وتقنية المعلومات',
      en: 'Computer Science, AI, Data Science & IT',
    },
    summary: {
      ar: 'برمجة مشاريع التخرج الكاملة، نماذج تعلم الآلة، الأمن السيبراني، تطبيقات الجوال والويب، وقواعد البيانات والتقارير التقنية.',
      en: 'Full-stack capstones, machine learning models, cybersecurity labs, web & mobile apps, and system documentation.',
    },
    specialties: {
      ar: 'هندسة البرمجيات · الذكاء الاصطناعي · علم البيانات · الأمن السيبراني · شبكات الحاسب · نظم المعلومات الإدارية',
      en: 'Software Eng. · AI & ML · Data Science · Cybersecurity · Networks · MIS & Cloud Systems',
    },
    toolsOrMethods: 'Python · React · Java · C++ · SQL · TensorFlow · Flutter · Figma',
  },
  {
    id: 'medicine-health-pharmacy',
    track: 'practical',
    defaultServiceId: 'research',
    title: {
      ar: 'الطب والصيدلة والتمريض والعلوم الصحية',
      en: 'Medicine, Pharmacy, Nursing & Health Sciences',
    },
    summary: {
      ar: 'المراجعات المنهجية الطبية، خطط الرعاية التمريضية، دراسات الحالات السريرية، والتحليل الإحصائي الحيوي وفق بروتوكولات PubMed.',
      en: 'Systematic reviews, nursing care plans, clinical case reports, pharmacology briefs, and biostatistics.',
    },
    specialties: {
      ar: 'الطب البشري · طب الأسنان · الصيدلة · التمريض · الصحة العامة · المختبرات الطبية · التغذية العلاجية · العلاج الطبيعي',
      en: 'Medicine · Dentistry · Pharmacy · Nursing · Public Health · Lab Sciences · Clinical Nutrition · Physiotherapy',
    },
    toolsOrMethods: 'PubMed / PRISMA · Clinical EBP · SPSS Biostatistics · Vancouver / AMA',
  },
  {
    id: 'sciences-math-statistics',
    track: 'practical',
    defaultServiceId: 'statistics',
    title: {
      ar: 'العلوم الطبيعية والرياضيات والإحصاء التطبيقي',
      en: 'Natural Sciences, Mathematics & Applied Statistics',
    },
    summary: {
      ar: 'تقارير المختبرات العلمية، حل المسائل الرياضية والتحليل العددي، التحليل الإحصائي للاستبيانات، وأبحاث البيئة والاستدامة.',
      en: 'Lab reports, calculus & numerical modeling, survey statistical analysis, and environmental sustainability research.',
    },
    specialties: {
      ar: 'الفيزياء · الكيمياء · الأحياء والتقنية الحيوية · علوم البيئة والاستدامة · الرياضيات · الإحصاء التطبيقي والبيانات',
      en: 'Physics · Chemistry · Biology & Biotech · Environmental Science · Mathematics · Applied Statistics',
    },
    toolsOrMethods: 'SPSS · R Studio · Python Pandas · MATLAB · Excel Modeling · Lab Reports',
  },
  {
    id: 'media-design-production',
    track: 'practical',
    defaultServiceId: 'graphics',
    title: {
      ar: 'الإعلام الرقمي والاتصال الجماهيري والتصميم',
      en: 'Digital Media, Mass Communication & Design',
    },
    summary: {
      ar: 'تصميم المجلات والكتيّبات الجامعية، الحملات الإعلامية والعلاقات العامة، مواقع ملفات الأعمال، وإنتاج الفيديو السينمائي بالـ AI.',
      en: 'Editorial booklets & magazines, PR & media campaigns, interactive student portfolios, and AI video production.',
    },
    specialties: {
      ar: 'الإعلام الرقمي · العلاقات العامة والإعلان · الصحافة · التصميم الجرافيكي · الاتصال المرئي · الإنتاج السينمائي',
      en: 'Digital Media · PR & Advertising · Journalism · Graphic Design · Visual Communication · Video Production',
    },
    toolsOrMethods: 'InDesign · Illustrator · Photoshop · Wix / Web · PowerPoint · AI Cinema',
  },

  // Theoretical & Humanities Disciplines
  {
    id: 'law-politics-security',
    track: 'theoretical',
    defaultServiceId: 'research',
    title: {
      ar: 'القانون والعلوم السياسية والدراسات الأمنية',
      en: 'Law, Political Science & Security Studies',
    },
    summary: {
      ar: 'رسائل ماجستير ودكتوراه في القانون العام والخاص، التحليل التشريعي الإماراتي والخليجي المقارن، والمذكرات القانونية الموثقة.',
      en: 'Master’s & PhD theses in Public/Private Law, UAE & GCC comparative legislative analysis, and legal briefs.',
    },
    specialties: {
      ar: 'القانون العام والجنائي · القانون الخاص والتجاري · القانون الدولي · العلوم السياسية والعلاقات الدولية · العلوم الشرطية والأمنية',
      en: 'Public & Criminal Law · Commercial & Civil Law · International Law · Political Science · Police & Security',
    },
    toolsOrMethods: 'UAE Federal Legislation · Comparative Jurisprudence · Legal Footnoting',
  },
  {
    id: 'business-finance-economics',
    track: 'theoretical',
    defaultServiceId: 'statistics',
    title: {
      ar: 'إدارة الأعمال والمحاسبة والمالية والاقتصاد',
      en: 'Business Administration, Finance, Accounting & Economics',
    },
    summary: {
      ar: 'مشاريع MBA و DBA، دراسات الجدوى المالية، تحليل القوائم والميزانيات، خطط التسويق الاستراتيجي، وإدارة سلاسل الإمداد.',
      en: 'MBA/DBA capstones, financial feasibility studies, accounting ratio analysis, strategic marketing, and supply chain plans.',
    },
    specialties: {
      ar: 'إدارة الأعمال · المحاسبة والتدقيق · التمويل والمصارف الإسلامية · الاقتصاد · التسويق · الموارد البشرية · سلاسل الإمداد واللوجستيات',
      en: 'Management · Accounting · Islamic & Corporate Finance · Economics · Marketing · HRM · Supply Chain',
    },
    toolsOrMethods: 'Financial Modeling · SWOT / PESTLE · Excel · SPSS · Harvard / APA 7th',
  },
  {
    id: 'psychology-education-social',
    track: 'theoretical',
    defaultServiceId: 'coursework',
    title: {
      ar: 'علم النفس والتربية والخدمة الاجتماعية',
      en: 'Psychology, Education & Social Work',
    },
    summary: {
      ar: 'ملفات الإنجاز والتدريب الميداني (مثل PSY422)، دراسات الحالة الإكلينيكية، بناء المقاييس النفسية، وتطوير المناهج والخطط التربوية.',
      en: 'Field training e-portfolios (e.g., PSY422), clinical case studies, psychometric scales, and curriculum design.',
    },
    specialties: {
      ar: 'علم النفس الإكلينيكي والتربوي · الإرشاد النفسي · الخدمة الاجتماعية · التربية الخاصة · الطفولة المبكرة · القيادة التربوية',
      en: 'Clinical & Educational Psychology · Counseling · Social Work · Special Education · Early Childhood · Ed Leadership',
    },
    toolsOrMethods: 'Field Portfolios · Clinical Case Reports · DSM-5 Framing · APA 7th',
  },
  {
    id: 'arabic-islamic-humanities',
    track: 'theoretical',
    defaultServiceId: 'translation',
    title: {
      ar: 'الدراسات الإسلامية والإماراتية والآداب والترجمة',
      en: 'Islamic & UAE Studies, Literature & Translation',
    },
    summary: {
      ar: 'أبحاث الشريعة والفقه المقارن، مساقات الدراسات الإماراتية والتاريخ، النقد الأدبي العربي والإنجليزي، والترجمة الأكاديمية الاحترافية.',
      en: 'Sharia & comparative Fiqh research, UAE Studies & History booklets, Arabic/English literary analysis, and translation.',
    },
    specialties: {
      ar: 'الشريعة والفقه وأصوله · الدراسات الإماراتية والتاريخ · اللغة العربية وآدابها · اللغة الإنجليزية واللغويات · الترجمة التحريرية',
      en: 'Sharia & Islamic Studies · UAE Studies & History · Arabic Literature · English Linguistics · Academic Translation',
    },
    toolsOrMethods: 'Classical & Modern Citations · Literary Analysis · AR ↔ EN Academic Translation',
  },
  {
    id: 'postgraduate-research-track',
    track: 'theoretical',
    defaultServiceId: 'research',
    title: {
      ar: 'برامج الدراسات العليا (الماجستير والدكتوراه)',
      en: 'Postgraduate Programs (Master’s, MBA, DBA & PhD)',
    },
    summary: {
      ar: 'مرافقة أكاديمية شاملة من اقتراح العناوين وبناء الخطة البحثية ومراجعة الأدبيات حتى التحليل الإحصائي والتنسيق وتجهيز عرض المناقشة.',
      en: 'End-to-end postgraduate partnership from topic selection and proposals through literature review, data analysis, and defense decks.',
    },
    specialties: {
      ar: 'خطط البحث (Proposals) · رسائل الماجستير · أطروحات الدكتوراه · الأوراق المحكّمة للنشر · تقليل الاستلال Turnitin · عروض المناقشة',
      en: 'Research Proposals · Master’s Theses · PhD Dissertations · Journal Papers · Originality Review · Defense Coaching',
    },
    toolsOrMethods: 'APA / IEEE / Chicago / OSCOLA · NVivo & SPSS · Full Thesis Formatting',
  },
];
