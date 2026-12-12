import type { AcademicLevel, Language, ServiceId, ServiceItem } from '../types';

export const WHATSAPP_NUMBER_DISPLAY = '+971 50 691 2809';
export const WHATSAPP_NUMBER_E164 = '971506912809';
export const CONTACT_EMAIL = 'dinasalama961@gmail.com';
export const PORTFOLIO_PDF_PATH = '/Zad_Academy_Portfolio.pdf';

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: 'research',
    number: '01',
    track: 'theoretical',
    featured: true,
    title: {
      ar: 'الأبحاث الأكاديمية ورسائل الماجستير والدكتوراه',
      en: 'Academic Research, Master’s & PhD Theses',
    },
    summary: {
      ar: 'إعداد خطط البحث (Proposals)، رسائل الماجستير والدكتوراه، الأوراق العلمية المحكّمة، ومراجعة الأدبيات باللغتين العربية والإنجليزية لجميع كليات الإمارات والخليج.',
      en: 'End-to-end research proposals, Master’s and PhD theses, peer-reviewed papers, and systematic literature reviews in Arabic and English.',
    },
    deliverables: [
      { ar: 'توثيق أكاديمي دقيق وفق APA / IEEE / Harvard / OSCOLA', en: 'Strict referencing in APA 7th, IEEE, Harvard, or OSCOLA' },
      { ar: 'صياغة منهجية أصيلة وتنسيق مطابق لدليل كل جامعة', en: 'Original scholarly drafting formatted to each university’s guide' },
    ],
  },
  {
    id: 'engineering',
    number: '02',
    track: 'practical',
    featured: true,
    title: {
      ar: 'النمذجة الهندسية والمحاكاة الرقمية CAD / CFD / FEA',
      en: 'Engineering CAD, CFD/FEA Simulation & MATLAB',
    },
    summary: {
      ar: 'مشاريع التخرج الهندسية بجميع فروعها (ميكانيكا، مدني، كهرباء، ميكاترونكس، كيمياء، عمارة) باستخدام SolidWorks وANSYS وAutoCAD وRevit وMATLAB وETABS.',
      en: 'Complete engineering capstones across Mechanical, Civil, Electrical, Mechatronics, Chemical & Architecture using SolidWorks, ANSYS, AutoCAD, Revit & MATLAB.',
    },
    deliverables: [
      { ar: 'نماذج 3D وتجميعات تنفيذية وملفات محاكاة أصلية قابلة للتعديل', en: 'Native editable 3D assemblies, drawings, and simulation files' },
      { ar: 'تقارير تحليل هندسي متكاملة تشمل الرسوم والشبكات الحسابية', en: 'Full engineering defense reports with plots and mesh validation' },
    ],
  },
  {
    id: 'websites',
    number: '03',
    track: 'practical',
    title: {
      ar: 'البرمجة، الذكاء الاصطناعي، التطبيقات والمواقع الطلابية',
      en: 'Programming, AI/CS Projects, Apps & Student Websites',
    },
    summary: {
      ar: 'تطوير مشاريع علوم الحاسب والذكاء الاصطناعي وتعلم الآلة، تطبيقات الجوال والويب المتكاملة، وملفات الإنجاز الرقمية التفاعلية بأحدث التقنيات.',
      en: 'Full-stack Computer Science & AI capstones, mobile/web applications, database systems, and responsive digital e-portfolios.',
    },
    deliverables: [
      { ar: 'كود مصدري نظيف (Python / React / Java / C++ / Flutter / SQL)', en: 'Clean documented source code (Python, React, Java, Flutter, SQL)' },
      { ar: 'توثيق هندسة البرمجيات + رابط معاينة مباشر للعرض أمام اللجنة', en: 'Software documentation plus live hosted URL for panel demos' },
    ],
  },
  {
    id: 'coursework',
    number: '04',
    track: 'hybrid',
    title: {
      ar: 'الواجبات الجامعية، التقارير، دراسات الحالة وملفات الإنجاز',
      en: 'Coursework, Case Studies & Field Training Portfolios',
    },
    summary: {
      ar: 'إعداد الواجبات والتقارير الفصلية، دراسات الحالة الإكلينيكية والإدارية والقانونية، تقارير المختبرات العلمية، وملفات الإنجاز للتدريب الميداني.',
      en: 'Structured university assignments, clinical/business/legal case studies, science lab reports, and complete field training portfolios.',
    },
    deliverables: [
      { ar: 'التزام تام بمعايير التقييم (Rubric) ومخرجات المساق الجامعي', en: 'Strict alignment with instructor rubrics and course learning outcomes' },
      { ar: 'جاهزة للتسليم عبر Blackboard وMoodle وCanvas في الموعد', en: 'Submission-ready deliverables for Blackboard, Moodle & Canvas' },
    ],
  },
  {
    id: 'statistics',
    number: '05',
    track: 'hybrid',
    title: {
      ar: 'التحليل الإحصائي SPSS / R / Python ودراسات الجدوى',
      en: 'Statistical Analysis (SPSS / R / Python) & Feasibility Studies',
    },
    summary: {
      ar: 'تصميم وتحكيم الاستبيانات، التحليل الإحصائي الوصفي والاستدلالي (SPSS, AMOS, R, Python, Excel)، وتحليل القوائم المالية ودراسات الجدوى الاقتصادية.',
      en: 'Survey design, quantitative/qualitative analysis (SPSS, AMOS, R, Python, NVivo), financial modeling, and economic feasibility studies.',
    },
    deliverables: [
      { ar: 'جداول إحصائية احترافية مع قراءة علمية وربط بالفرضيات', en: 'Publication-ready statistical tables with hypothesis interpretation' },
      { ar: 'ملفات البيانات الخام ومخرجات التحليل والرسوم التوضيحية', en: 'Raw output files, clean spreadsheets, and visual charts' },
    ],
  },
  {
    id: 'graphics',
    number: '06',
    track: 'practical',
    title: {
      ar: 'تصميم الكتيّبات، المجلات، البروشورات وعروض PowerPoint',
      en: 'Booklets, Magazines, Brochures & PowerPoint Decks',
    },
    summary: {
      ar: 'تصميم الكتيّبات والمجلات الأكاديمية المصوّرة، المطويات ثلاثية الطي الجاهزة للطباعة، البوسترات العلمية، وعروض PowerPoint لمناقشات التخرج.',
      en: 'Illustrated academic booklets and magazines, CMYK print-ready tri-fold brochures, research posters, and defense PowerPoint decks.',
    },
    deliverables: [
      { ar: 'ملفات طباعة عالية الدقة CMYK ونسخ رقمية PDF تفاعلية', en: 'High-resolution CMYK print files plus interactive digital PDFs' },
      { ar: 'شرائح PowerPoint احترافية قابلة للتعديل برسوم بيانية مخصصة', en: 'Editable PowerPoint decks with tailored visual hierarchy' },
    ],
  },
  {
    id: 'translation',
    number: '07',
    track: 'theoretical',
    title: {
      ar: 'التدقيق اللغوي، الترجمة الأكاديمية وتقليل نسب الاستلال',
      en: 'Academic Editing, AR/EN Translation & Originality Review',
    },
    summary: {
      ar: 'إعادة الصياغة العلمية الاحترافية لتخفيض نسب التشابه (Turnitin)، التدقيق النحوي واللغوي (عربي وإنجليزي)، والترجمة المتخصصة للمصادر والأبحاث.',
      en: 'Scholarly paraphrasing to reduce similarity indices, Arabic/English proofreading, and subject-accurate academic translation.',
    },
    deliverables: [
      { ar: 'ترجمة أكاديمية دقيقة تحافظ على المصطلح التخصصي والسياق', en: 'Domain-accurate translation preserving technical terminology' },
      { ar: 'مراجعة التنسيق والفهارس الآلية وتوحيد قائمة المراجع', en: 'Automated tables of contents, clean layout, and unified bibliography' },
    ],
  },
  {
    id: 'ai_video',
    number: '08',
    track: 'practical',
    title: {
      ar: 'إنتاج الفيديوهات السينمائية والمحتوى البصري بالـ AI',
      en: 'AI Cinematic Video & Visual Production',
    },
    summary: {
      ar: 'إخراج فيديوهات تعريفية وعلمية ومعمارية بجودة سينمائية باستخدام أحدث تقنيات الذكاء الاصطناعي للمشاريع الجامعية والمعارض والمناقشات.',
      en: 'Cinema-grade academic explainers, architectural showcases, and project trailers produced with modern AI video pipelines.',
    },
    deliverables: [
      { ar: 'إخراج سينمائي 16:9 بدقة 4K مع تعليق صوتي عربي أو إنجليزي', en: 'Widescreen 16:9 4K pacing with crisp Arabic or English voiceover' },
      { ar: 'كتابة السكربت والستوري بورد والمونتاج النهائي الجاهز للعرض', en: 'Scriptwriting, storyboarding, and final color-graded delivery' },
    ],
  },
];

export const ACADEMIC_LEVELS: { id: AcademicLevel; label: { ar: string; en: string } }[] = [
  { id: 'undergraduate', label: { ar: 'بكالوريوس (جامعي)', en: 'Undergraduate' } },
  { id: 'masters', label: { ar: 'ماجستير (دراسات عليا)', en: "Master's / MBA" } },
  { id: 'phd', label: { ar: 'دكتوراه', en: 'PhD / DBA' } },
  { id: 'high_school', label: { ar: 'ثانوي / دبلوم', en: 'High School / Diploma' } },
];

export const SERVICE_LABELS: Record<ServiceId, { ar: string; en: string }> = {
  research: {
    ar: 'الأبحاث الأكاديمية ورسائل الماجستير والدكتوراه',
    en: 'Academic Research, Master’s & PhD Theses',
  },
  engineering: {
    ar: 'النمذجة الهندسية والمحاكاة (SolidWorks / ANSYS / AutoCAD / MATLAB)',
    en: 'Engineering CAD, CFD/FEA Simulation & MATLAB',
  },
  websites: {
    ar: 'البرمجة، الذكاء الاصطناعي، التطبيقات والمواقع الطلابية',
    en: 'Student Websites & Digital E-Portfolios / CS & AI Programming',
  },
  coursework: {
    ar: 'الواجبات الجامعية، التقارير، دراسات الحالة وملفات الإنجاز',
    en: 'Coursework, Case Studies & Field Training Portfolios',
  },
  statistics: {
    ar: 'التحليل الإحصائي SPSS / R / Python ودراسات الجدوى',
    en: 'Statistical Analysis (SPSS / R / Python) & Feasibility Studies',
  },
  graphics: {
    ar: 'تصميم الكتيّبات والمجلات والبروشورات وعروض PowerPoint',
    en: 'Booklets, Magazines, Brochures & PowerPoint Decks',
  },
  translation: {
    ar: 'التدقيق اللغوي والترجمة الأكاديمية وتقليل نسب الاستلال',
    en: 'Academic Editing, AR/EN Translation & Originality Review',
  },
  ai_video: {
    ar: 'إنتاج الفيديو السينمائي والمحتوى البصري بالـ AI',
    en: 'AI Cinematic Video & Visual Production',
  },
};

export interface SiteCopy {
  brand: string;
  brandFull: string;
  nav: {
    services: string;
    universities: string;
    portfolio: string;
    aiStudio: string;
    order: string;
    whatsappCta: string;
    langToggleAria: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    visualCaptionTitle: string;
    visualCaptionMeta: string;
    stats: {
      value: number;
      prefix?: string;
      suffix?: string;
      staticDisplay?: string;
      label: string;
      detail: string;
    }[];
  };
  services: {
    eyebrow: string;
    heading: string;
    subheading: string;
    requestCta: string;
    trackLabels: {
      theoretical: string;
      practical: string;
      hybrid: string;
    };
  };
  universities: {
    eyebrow: string;
    heading: string;
    subheading: string;
    selectUniversityCta: string;
    regionFilters: {
      all: string;
      abu_dhabi: string;
      dubai: string;
      sharjah_north: string;
      gcc: string;
    };
    majorsEyebrow: string;
    majorsHeading: string;
    majorsSubheading: string;
    majorFilters: {
      all: string;
      practical: string;
      theoretical: string;
    };
    trackLabels: {
      practical: string;
      theoretical: string;
    };
    requestMajorCta: string;
  };
  portfolio: {
    eyebrow: string;
    heading: string;
    subheading: string;
    downloadPdf: string;
    filters: {
      all: string;
      research: string;
      engineering: string;
      websites: string;
      graphics: string;
    };
    zoomHint: string;
    closeLightbox: string;
    prevItem: string;
    nextItem: string;
    requestSimilar: string;
    visitLiveSite: string;
    browsePdf: string;
    openFullPdf: string;
    viewCover: string;
    viewPdfReader: string;
    toolsLabel: string;
    emptyState: string;
  };
  cinema: {
    eyebrow: string;
    heading: string;
    subheading: string;
    playLabel: string;
    closePlayer: string;
    sourceLocal: string;
    sourceYoutube: string;
    sourceGdrive: string;
    localMissingNotice: string;
    orderVideoCta: string;
  };
  process: {
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  order: {
    eyebrow: string;
    heading: string;
    subheading: string;
    directTitle: string;
    directDesc: string;
    previewTitle: string;
    previewPlaceholder: string;
    fields: {
      studentName: string;
      studentNamePlaceholder: string;
      university: string;
      universityPlaceholder: string;
      major: string;
      majorPlaceholder: string;
      serviceCategory: string;
      servicePlaceholder: string;
      academicLevel: string;
      academicLevelPlaceholder: string;
      deadline: string;
      notes: string;
      notesPlaceholder: string;
    };
    errors: {
      studentNameRequired: string;
      serviceRequired: string;
      levelRequired: string;
      deadlineRequired: string;
      deadlineInvalid: string;
    };
    submitCta: string;
    readyHeading: string;
    readySubheading: string;
    openWhatsappNow: string;
    copyMessage: string;
    copiedMessage: string;
    editDetails: string;
  };
  footer: {
    tagline: string;
    linksTitle: string;
    contactTitle: string;
    whatsappDirect: string;
    emailLabel: string;
    confidentialityNote: string;
    copyright: string;
    floatingWhatsappAria: string;
  };
}

export const SITE_COPY: Record<Language, SiteCopy> = {
  ar: {
    brand: 'أكاديمية زاد',
    brandFull: 'أكاديمية زاد للخدمات الطلابية',
    nav: {
      services: 'الخدمات',
      universities: 'الجامعات والتخصصات',
      portfolio: 'سابقة الأعمال',
      aiStudio: 'استوديو AI',
      order: 'اطلب خدمتك',
      whatsappCta: 'واتساب الآن',
      langToggleAria: 'Switch language to English',
      openMenuAria: 'فتح القائمة',
      closeMenuAria: 'إغلاق القائمة',
    },
    hero: {
      eyebrow: 'نخدم جميع جامعات الإمارات ودول الخليج · نظري وعملي',
      headline: 'جودة وخبرة تفرّق في درجاتك ومشروعك الجامعي',
      subheadline:
        'منصة أكاديمية وهندسية شاملة تغطي جميع جامعات الإمارات والخليج وكافة التخصصات النظرية والعملية: رسائل الماجستير والدكتوراه، مشاريع الهندسة والمحاكاة، البرمجة والذكاء الاصطناعي، الطب والقانون والإدارة، الكتيّبات والمجلات، وإنتاج الفيديو بالـ AI.',
      primaryCta: 'اطلب خدمتك واتساب الآن',
      secondaryCta: 'تصفح سابقة الأعمال',
      visualCaptionTitle: 'محاكاة ANSYS CFD ورسائل الدراسات العليا ومشاريع جامعات الإمارات والخليج',
      visualCaptionMeta: 'هندسة · أبحاث عليا · برمجة وAI · كتيّبات ومواقع',
      stats: [
        {
          value: 40,
          prefix: '+',
          label: 'جامعة إماراتية وخليجية',
          detail: 'أبوظبي، دبي، الشارقة، الإمارات الشمالية ودول الخليج',
        },
        {
          value: 100,
          prefix: '+',
          label: 'مشروع ورسالة منجزة',
          detail: 'تغطية شاملة لكافة التخصصات النظرية والعملية',
        },
        {
          value: 8,
          label: 'مسارات خدمة متكاملة',
          detail: 'من الأبحاث والواجبات حتى CAD والبرمجة والـ AI',
        },
        {
          value: 100,
          suffix: '%',
          label: 'سرية والتزام بالموعد',
          detail: 'خصوصية كاملة وتسليم منضبط قبل موعد المناقشة',
        },
      ],
    },
    services: {
      eyebrow: 'جميع خدماتنا الأكاديمية والعملية',
      heading: 'ثمانية مسارات شاملة تغطي كل ما يحتاجه الطالب والباحث',
      subheading:
        'سواء كان مشروعك نظرياً أو عملياً، ننفذه عبر مختصين أكاديميين ومهندسين ومبرمجين مع مراجعة جودة دقيقة قبل التسليم.',
      requestCta: 'اطلب هذه الخدمة',
      trackLabels: {
        theoretical: 'مسار نظري وبحثي',
        practical: 'مسار عملي وتطبيقي',
        hybrid: 'نظري وعملي متكامل',
      },
    },
    universities: {
      eyebrow: 'تغطية أكاديمية شاملة في الإمارات والخليج',
      heading: 'نخدم طلاب جميع جامعات دولة الإمارات العربية المتحدة ودول الخليج',
      subheading:
        'فريقنا ملمّ بلوائح وأدلة التنسيق والتقييم في الجامعات الحكومية والخاصة والدولية بالإمارات والخليج. اضغط على جامعتك لبدء طلبك مباشرة.',
      selectUniversityCta: 'اطلب لجامعتك',
      regionFilters: {
        all: 'الكل (الإمارات والخليج)',
        abu_dhabi: 'أبوظبي والعين',
        dubai: 'دبي',
        sharjah_north: 'الشارقة والإمارات الشمالية',
        gcc: 'دول الخليج العربي',
      },
      majorsEyebrow: 'كافة الكليات والتخصصات الجامعية',
      majorsHeading: 'تغطية كاملة لجميع التخصصات النظرية والعملية بلا استثناء',
      majorsSubheading:
        'استعرض التخصصات العملية والتقنية أو النظرية والإنسانية واختر مجالك للانتقال المباشر إلى نموذج الطلب الذكي.',
      majorFilters: {
        all: 'كل التخصصات (نظري وعملي)',
        practical: 'التخصصات العملية والتطبيقية',
        theoretical: 'التخصصات النظرية والإنسانية',
      },
      trackLabels: {
        practical: 'عملي وتطبيقي',
        theoretical: 'نظري وبحثي',
      },
      requestMajorCta: 'اطلب في هذا التخصص',
    },
    portfolio: {
      eyebrow: 'سابقة الأعمال الموثّقة',
      heading: 'نماذج حقيقية من مشاريع ورسائل وكتيّبات ومواقع منجزة',
      subheading:
        'تصفح أعمالنا الحقيقية من جامعات الإمارات (أبوظبي، العين، عجمان وغيرها) واضغط على أي نموذج لمعاينته أو تصفح صفحاته كاملة.',
      downloadPdf: 'تحميل ملف سابقة الأعمال الكامل PDF',
      filters: {
        all: 'الكل',
        research: 'الأبحاث وملفات الإنجاز',
        engineering: 'الهندسة والمحاكاة',
        websites: 'المواقع والبرمجة',
        graphics: 'الكتيّبات والعروض',
      },
      zoomHint: 'معاينة مكبّرة',
      closeLightbox: 'إغلاق المعاينة',
      prevItem: 'المشروع السابق',
      nextItem: 'المشروع التالي',
      requestSimilar: 'اطلب مشروعاً مشابهاً',
      visitLiveSite: 'زيارة الموقع المباشر',
      browsePdf: 'تصفح ملف PDF',
      openFullPdf: 'فتح الملف الكامل PDF',
      viewCover: 'عرض الغلاف',
      viewPdfReader: 'قراءة صفحات PDF',
      toolsLabel: 'الأدوات والمعايير',
      emptyState: 'لا توجد مشاريع في هذا التصنيف حالياً.',
    },
    cinema: {
      eyebrow: 'استوديو AI السينمائي',
      heading: 'إنتاج بصري وفيديوهات بالذكاء الاصطناعي بمعايير سينمائية',
      subheading:
        'نحوّل أفكار المشاريع الجامعية والأبحاث الهندسية إلى عروض فيديو مشوّقة بدقة عالية تدعم ملفات التخرج والعروض الرسمية.',
      playLabel: 'تشغيل الفيديو',
      closePlayer: 'إغلاق مشغل الفيديو',
      sourceLocal: 'ملف MP4 عالي الدقة',
      sourceYoutube: 'عرض YouTube',
      sourceGdrive: 'عرض Google Drive',
      localMissingNotice:
        'هذا العرض جاهز للربط المباشر بملفك داخل المجلد /public/videos/ عبر ملف src/data/videosData.ts.',
      orderVideoCta: 'اطلب فيديو لمشروعك',
    },
    process: {
      eyebrow: 'كيف نعمل؟',
      heading: 'ثلاث خطوات واضحة من الفكرة حتى التسليم النهائي',
      subheading: 'آلية منظمة تضمن لك الشفافية الكاملة وسرعة الاستجابة عبر واتساب.',
      steps: [
        {
          number: '01',
          title: 'أرسل تفاصيل مشروعك على واتساب',
          description:
            'شاركنا اسم الجامعة والتخصص وموضوع البحث أو متطلبات المشروع والموعد النهائي عبر النموذج الذكي أو رسالة مباشرة.',
        },
        {
          number: '02',
          title: 'استلم عرض السعر والجدول الزمني',
          description:
            'نراجع المتطلبات مع المختص في كليتك ونرسل لك خطة العمل والتكلفة الواضحة ومراحل المتابعة.',
        },
        {
          number: '03',
          title: 'تسليم احترافي بسرية تامة',
          description:
            'تستلم ملفاتك النهائية مراجعة ومنسقة بدقة وفق معايير جامعتك في الموعد المحدد مع دعم للتعديلات المطلوبة.',
        },
      ],
    },
    order: {
      eyebrow: 'اطلب خدمتك الآن',
      heading: 'صمّم طلبك الذكي وأرسله مباشرة عبر واتساب',
      subheading:
        'املأ بيانات جامعتك وتخصصك ونوع الخدمة ليتم تنسيق ملخص طلبك تلقائياً وفتحه مباشرة في محادثة واتساب مع فريق أكاديمية زاد.',
      directTitle: 'تواصل مباشر وسريع',
      directDesc: 'متاحون يومياً لاستقبال طلبات طلاب الإمارات ودول الخليج وتقديم عرض سعر فوري.',
      previewTitle: 'معاينة رسالة واتساب المنسّقة',
      previewPlaceholder: 'ستظهر معاينة رسالتك المنسقة هنا بمجرد تعبئة الحقول.',
      fields: {
        studentName: 'اسم الطالب / الباحث',
        studentNamePlaceholder: 'مثال: محمد العتيبي',
        university: 'الجامعة (الإمارات أو دول الخليج)',
        universityPlaceholder: 'مثال: جامعة أبوظبي / جامعة العين / جامعة الإمارات',
        major: 'التخصص أو الكلية',
        majorPlaceholder: 'مثال: هندسة ميكانيكية / القانون العام / علم النفس',
        serviceCategory: 'نوع الخدمة المطلوبة',
        servicePlaceholder: 'اختر الخدمة المطلوبة',
        academicLevel: 'المرحلة الدراسية',
        academicLevelPlaceholder: 'اختر المرحلة الدراسية',
        deadline: 'تاريخ التسليم المطلوب',
        notes: 'تفاصيل وملاحظات المشروع (اختياري)',
        notesPlaceholder:
          'اذكر اسم المساق، عدد الصفحات أو البرامج المطلوبة، وأي إرشادات من دكتور المادة...',
      },
      errors: {
        studentNameRequired: 'يرجى كتابة اسم الطالب أو الباحث.',
        serviceRequired: 'يرجى اختيار نوع الخدمة المطلوبة.',
        levelRequired: 'يرجى تحديد المرحلة الدراسية.',
        deadlineRequired: 'يرجى تحديد تاريخ التسليم المطلوب.',
        deadlineInvalid: 'يرجى إدخال تاريخ تسليم صحيح.',
      },
      submitCta: 'إرسال الطلب عبر واتساب الآن',
      readyHeading: 'طلبك جاهز للإرسال عبر واتساب',
      readySubheading:
        'تم تنسيق ملخص طلبك بدقة. اضغط الزر أدناه لفتح المحادثة مباشرة أو انسخ الرسالة.',
      openWhatsappNow: 'فتح محادثة واتساب الآن',
      copyMessage: 'نسخ نص الطلب',
      copiedMessage: 'تم النسخ بنجاح',
      editDetails: 'تعديل البيانات',
    },
    footer: {
      tagline:
        'شريكك الأكاديمي والهندسي الموثوق لجميع جامعات الإمارات ودول الخليج في كافة التخصصات النظرية والعملية.',
      linksTitle: 'روابط سريعة',
      contactTitle: 'التواصل المباشر',
      whatsappDirect: 'واتساب أكاديمية زاد',
      emailLabel: 'البريد الإلكتروني',
      confidentialityNote: 'جميع طلبات وملفات الطلاب تخضع لسرية وخصوصية تامة.',
      copyright: '© 2026 أكاديمية زاد للخدمات الطلابية. جميع الحقوق محفوظة.',
      floatingWhatsappAria: 'تواصل معنا عبر واتساب على الرقم +971 50 691 2809',
    },
  },
  en: {
    brand: 'Zad Academy',
    brandFull: 'Zad Academy for Student Services',
    nav: {
      services: 'Services',
      universities: 'Universities & Majors',
      portfolio: 'Portfolio',
      aiStudio: 'AI Studio',
      order: 'Order Now',
      whatsappCta: 'WhatsApp',
      langToggleAria: 'التبديل إلى اللغة العربية',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'All UAE & GCC Universities · Theoretical & Practical Majors',
      headline: 'Quality & Expertise That Set Your Grades and Projects Apart',
      subheadline:
        'Complete academic and technical support across every university in the UAE and GCC—covering all theoretical and practical disciplines: Postgraduate Theses, Engineering CAD/CFD, CS & AI Programming, Medicine, Law, Business, Illustrated Booklets, and AI Video Production.',
      primaryCta: 'Order on WhatsApp Now',
      secondaryCta: 'Explore Portfolio',
      visualCaptionTitle: 'ANSYS CFD, Postgraduate Theses & Full UAE/GCC Academic Support',
      visualCaptionMeta: 'Engineering · Research · CS & AI · Booklets & Web',
      stats: [
        {
          value: 40,
          prefix: '+',
          label: 'UAE & GCC Universities',
          detail: 'Abu Dhabi, Dubai, Sharjah, Northern Emirates & GCC',
        },
        {
          value: 100,
          prefix: '+',
          label: 'Completed Projects',
          detail: 'Covering all theoretical and practical majors',
        },
        {
          value: 8,
          label: 'Full-Spectrum Services',
          detail: 'From research & coursework to CAD, code & AI video',
        },
        {
          value: 100,
          suffix: '%',
          label: 'Confidential & On-Time',
          detail: 'Strict student privacy and disciplined deadlines',
        },
      ],
    },
    services: {
      eyebrow: 'Complete Academic & Technical Services',
      heading: 'Eight Full-Spectrum Tracks Built for Every Student & Researcher',
      subheading:
        'Whether your project is theoretical research or hands-on technical execution, subject specialists review every file before delivery.',
      requestCta: 'Request This Service',
      trackLabels: {
        theoretical: 'Theoretical & Scholarly',
        practical: 'Practical & Technical',
        hybrid: 'Theoretical & Practical',
      },
    },
    universities: {
      eyebrow: 'UAE & GCC University Coverage',
      heading: 'Serving Students Across Every University in the UAE & Gulf',
      subheading:
        'Our specialists follow the exact rubrics, citation rules, and formatting guides of federal, private, and international campuses across the UAE and GCC. Click your campus to start an order.',
      selectUniversityCta: 'Order for this campus',
      regionFilters: {
        all: 'All (UAE & GCC)',
        abu_dhabi: 'Abu Dhabi & Al Ain',
        dubai: 'Dubai',
        sharjah_north: 'Sharjah & Northern Emirates',
        gcc: 'GCC Universities',
      },
      majorsEyebrow: 'All University Faculties & Majors',
      majorsHeading: 'Complete Coverage Across Theoretical & Practical Disciplines',
      majorsSubheading:
        'Filter between applied technical faculties and theoretical humanities majors, then jump directly to the smart order builder.',
      majorFilters: {
        all: 'All Majors (Theoretical & Practical)',
        practical: 'Practical & Applied Majors',
        theoretical: 'Theoretical & Humanities Majors',
      },
      trackLabels: {
        practical: 'Practical & Applied',
        theoretical: 'Theoretical & Research',
      },
      requestMajorCta: 'Order in this major',
    },
    portfolio: {
      eyebrow: 'Verified Selected Work',
      heading: 'Real Academic Theses, Booklets, Websites & Technical Projects',
      subheading:
        'Browse real deliverables from UAE universities (Abu Dhabi University, Al Ain University, Ajman University & more) and flip through actual PDF pages or visit live websites.',
      downloadPdf: 'Download Full Portfolio PDF',
      filters: {
        all: 'All',
        research: 'Research & Portfolios',
        engineering: 'Engineering & CAD',
        websites: 'Websites & Code',
        graphics: 'Booklets & Decks',
      },
      zoomHint: 'Inspect full view',
      closeLightbox: 'Close preview',
      prevItem: 'Previous project',
      nextItem: 'Next project',
      requestSimilar: 'Request Similar Project',
      visitLiveSite: 'Visit Live Site',
      browsePdf: 'Browse PDF Sample',
      openFullPdf: 'Open Full PDF',
      viewCover: 'Cover View',
      viewPdfReader: 'Read PDF Pages',
      toolsLabel: 'Tools & Standards',
      emptyState: 'No portfolio projects match this category yet.',
    },
    cinema: {
      eyebrow: 'AI Video Cinema Studio',
      heading: 'Cinema-Grade AI Video & Visual Storytelling',
      subheading:
        'We transform complex engineering concepts and capstone ideas into widescreen 16:9 visual productions built for defense panels and institutional showcases.',
      playLabel: 'Play video',
      closePlayer: 'Close video player',
      sourceLocal: 'Local HD MP4',
      sourceYoutube: 'YouTube Showcase',
      sourceGdrive: 'Google Drive Stream',
      localMissingNotice:
        'Drop your local MP4 file into /public/videos/ and update its path in src/data/videosData.ts to play it directly here.',
      orderVideoCta: 'Commission an AI Video',
    },
    process: {
      eyebrow: 'How We Work',
      heading: 'Three Direct Steps from Brief to Confidential Delivery',
      subheading: 'A transparent workflow engineered for fast WhatsApp coordination and reliable milestones.',
      steps: [
        {
          number: '01',
          title: 'Send your brief on WhatsApp',
          description:
            'Share your university, major, rubric, software requirements, and deadline via the smart builder or direct message.',
        },
        {
          number: '02',
          title: 'Receive quote & timeline',
          description:
            'Our specialist in your faculty reviews the technical scope and replies with a clear quote and milestone schedule.',
        },
        {
          number: '03',
          title: 'High-quality confidential delivery',
          description:
            'Receive polished, university-compliant deliverables on time with strict privacy and revision support.',
        },
      ],
    },
    order: {
      eyebrow: 'Smart Order Builder',
      heading: 'Build Your Project Brief & Send Directly on WhatsApp',
      subheading:
        'Select your UAE or GCC university, major, and service type to format a structured brief ready to send straight to Zad Academy on WhatsApp.',
      directTitle: 'Fast Direct Response',
      directDesc: 'Available daily for UAE and GCC students and researchers with transparent quotes.',
      previewTitle: 'Live WhatsApp Message Preview',
      previewPlaceholder: 'Your formatted inquiry summary will appear here as you complete the form.',
      fields: {
        studentName: 'Student / Researcher Name',
        studentNamePlaceholder: 'e.g. Omar Al-Mansoori',
        university: 'University (UAE or GCC)',
        universityPlaceholder: 'e.g. Abu Dhabi University / Al Ain University / UAEU',
        major: 'Major / Faculty',
        majorPlaceholder: 'e.g. Mechanical Engineering / Public Law / Psychology',
        serviceCategory: 'Service Category',
        servicePlaceholder: 'Select a service category',
        academicLevel: 'Academic Level',
        academicLevelPlaceholder: 'Select your academic level',
        deadline: 'Target Deadline Date',
        notes: 'Project Notes & Specifications (Optional)',
        notesPlaceholder:
          'Share your course code, word count or CAD/coding requirements, and instructor guidelines...',
      },
      errors: {
        studentNameRequired: 'Please enter the student or researcher name.',
        serviceRequired: 'Please choose a service category.',
        levelRequired: 'Please select your academic level.',
        deadlineRequired: 'Please choose a target deadline date.',
        deadlineInvalid: 'Please provide a valid deadline date.',
      },
      submitCta: 'Send Order via WhatsApp',
      readyHeading: 'Your WhatsApp Brief Is Ready',
      readySubheading:
        'Your structured summary is formatted below. Open WhatsApp directly or copy the message.',
      openWhatsappNow: 'Open WhatsApp Chat Now',
      copyMessage: 'Copy Message',
      copiedMessage: 'Copied to Clipboard',
      editDetails: 'Edit Order Details',
    },
    footer: {
      tagline:
        'Trusted academic and engineering partner serving all UAE and GCC universities across every theoretical and practical discipline.',
      linksTitle: 'Navigation',
      contactTitle: 'Direct Contact',
      whatsappDirect: 'Zad Academy WhatsApp',
      emailLabel: 'Platform Email',
      confidentialityNote: 'All student briefs and deliverables are handled with 100% confidentiality.',
      copyright: '© 2026 Zad Academy for Student Services. All rights reserved.',
      floatingWhatsappAria: 'Chat with Zad Academy on WhatsApp at +971 50 691 2809',
    },
  },
};
