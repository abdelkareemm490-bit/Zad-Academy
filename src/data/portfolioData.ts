import type { PortfolioItem } from '../types';

/**
 * ZAD ACADEMY PORTFOLIO DATA
 * ---------------------------------------------------------------------------
 * Real deliverables from UAE universities (Abu Dhabi University, Al Ain
 * University, Ajman University), live student websites, and engineering/media
 * showcases.
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'uae-rehabilitation-law-thesis',
    category: 'research',
    serviceId: 'research',
    title: {
      ar: 'رد الاعتبار في التشريع الإماراتي: دراسة تحليلية',
      en: 'Rehabilitation in UAE Legislation: An Analytical Study',
    },
    subtitle: {
      ar: 'جامعة أبوظبي · رسالة ماجستير في القانون العام',
      en: 'Abu Dhabi University · Master of Public Law Thesis',
    },
    description: {
      ar: 'رسالة ماجستير متكاملة من 95 صفحة تحلل أحكام رد الاعتبار القانوني والقضائي في التشريع الإماراتي وفق المرسوم بقانون اتحادي رقم 5 لسنة 2022، مدعومة بـ 71 مرجعاً فقهياً وتشريعياً وتنسيقاً أكاديمياً معتمداً.',
      en: 'A 95-page postgraduate Master’s thesis analyzing legal and judicial rehabilitation under UAE Federal Decree-Law No. 5 of 2022, backed by 71 scholarly and legislative references with university formatting.',
    },
    tools: 'UAE Federal Law · 95 Pages · 71 References · Master Thesis',
    year: '2026',
    image: '/portfolio/pdf-rehabilitation-law.png',
    pdfUrl: '/portfolio/pdfs/uae-rehabilitation-law-thesis.pdf',
    previewPages: [
      '/portfolio/pages/law-page-1.jpg',
      '/portfolio/pages/law-page-2.jpg',
      '/portfolio/pages/law-page-3.jpg',
      '/portfolio/pages/law-page-4.jpg',
    ],
    isDocumentCover: true,
    alt: {
      ar: 'غلاف رسالة ماجستير جامعة أبوظبي بعنوان رد الاعتبار في التشريع الإماراتي دراسة تحليلية',
      en: 'Abu Dhabi University Master of Public Law thesis cover titled Rehabilitation in UAE Legislation: An Analytical Study',
    },
  },
  {
    id: 'alain-uae-magazine-booklet',
    category: 'graphics',
    serviceId: 'graphics',
    title: {
      ar: 'كُتيّب ومجلة دراسات إماراتية: أصالة التاريخ وريادة المستقبل',
      en: 'UAE Studies Illustrated Magazine Booklet: Heritage & Future Leadership',
    },
    subtitle: {
      ar: 'جامعة العين · مساق دراسات إماراتية (0409103)',
      en: 'Al Ain University · UAE Studies Course (0409103)',
    },
    description: {
      ar: 'تصميم وإعداد كُتيّب رقمي وورقي مصوّر من 7 صفحات يوثّق الحضارات القديمة، مواقع التراث العالمي، القطاعات الاقتصادية (رؤية نحن الإمارات 2031)، والاستدامة والحياد المناخي 2050 بجداول مقارنة وتوثيق علمي كامل.',
      en: 'A full-color 7-page digital and print academic magazine booklet covering ancient UAE civilizations, UNESCO heritage sites, Vision 2031 economic pillars, COP28 & Net Zero 2050 with comparative tables and references.',
    },
    tools: 'Editorial Booklet Design · 7 Illustrated Pages · APA References',
    year: '2026',
    image: '/portfolio/pdf-uae-magazine-alain.png',
    pdfUrl: '/portfolio/pdfs/alain-uae-magazine-booklet.pdf',
    previewPages: [
      '/portfolio/pages/uae-mag-page-1.jpg',
      '/portfolio/pages/uae-mag-page-2.jpg',
      '/portfolio/pages/uae-mag-page-3.jpg',
      '/portfolio/pages/uae-mag-page-4.jpg',
    ],
    isDocumentCover: true,
    alt: {
      ar: 'غلاف كتيب ومجلة مساق دراسات إماراتية بجامعة العين بعنوان دولة الإمارات أصالة التاريخ وريادة المستقبل',
      en: 'Al Ain University illustrated UAE Studies magazine booklet cover showing Sheikh Zayed Grand Mosque and Abu Dhabi skyline',
    },
  },
  {
    id: 'ghanem-almenhali-portfolio-site',
    category: 'websites',
    serviceId: 'websites',
    title: {
      ar: 'الموقع الشخصي وملف الأعمال الإعلامي — غانم المنهالي',
      en: 'Digital Media & Content Portfolio Website — Ghanem Almenhali',
    },
    subtitle: {
      ar: 'تطوير الويب · ملف إنجاز إعلامي عربي',
      en: 'Web Design · Arabic Digital Media E-Portfolio',
    },
    description: {
      ar: 'تصميم وتنفيذ موقع شخصي عربي متجاوب لعرض الخدمات الإعلامية الرقمية ومشاريع صناعة المحتوى والحملات التوعوية الجامعية مع أقسام منظمة للتعريف والأعمال والتواصل المباشر.',
      en: 'Responsive Arabic digital media portfolio built to showcase content creation services, university awareness campaigns, visual identity work, and structured direct contact flows.',
    },
    tools: 'Wix Studio · Arabic RTL UX · Responsive Web Design',
    year: '2026',
    image: '/portfolio/site-ghanem-almenhali.png',
    liveUrl: 'https://ehipazater76.wixsite.com/ghanem-almenhali-p-2',
    alt: {
      ar: 'لقطة حقيقية لموقع غانم المنهالي للخدمات الإعلامية الرقمية وملف الأعمال',
      en: 'Live screenshot of the Ghanem Almenhali Arabic digital media portfolio website',
    },
  },
  {
    id: 'the-deep-files-ocean-site',
    category: 'websites',
    serviceId: 'websites',
    title: {
      ar: 'منصة The Deep Files التفاعلية لعلوم المحيطات',
      en: 'The Deep Files — Ocean Science & Deep-Sea Web Platform',
    },
    subtitle: {
      ar: 'تطوير الويب · منصة علمية تفاعلية بالإنجليزية',
      en: 'Web Design · Interactive Ocean Science Website',
    },
    description: {
      ar: 'تصميم وتطوير موقع علمي تفاعلي باللغة الإنجليزية يستعرض كائنات أعماق البحار واستكشاف المحيطات بهوية بصرية داكنة ومحرك بحث مدمج وصفحات معرفية منظمة للعرض الطلابي.',
      en: 'Interactive English-language science website exploring deep-sea creatures and ocean exploration, featuring an atmospheric dark aesthetic, built-in site search, and structured editorial sections.',
    },
    tools: 'Wix Studio · English LTR UX · Interactive Science Portal',
    year: '2026',
    image: '/portfolio/site-the-deep-files.png',
    liveUrl: 'https://shamsrashid74.wixsite.com/the-deep-files',
    alt: {
      ar: 'لقطة حقيقية لموقع The Deep Files التفاعلي لاستكشاف كائنات أعماق البحار وعلوم المحيطات',
      en: 'Live screenshot of The Deep Files ocean science and deep-sea creatures website',
    },
  },
  {
    id: 'ajman-psy422-field-portfolio',
    category: 'research',
    serviceId: 'coursework',
    title: {
      ar: 'ملف الإنجاز لمساق التدريب الميداني — علم النفس (PSY422)',
      en: 'Psychology Field Training Portfolio & Case Studies (PSY422)',
    },
    subtitle: {
      ar: 'جامعة عجمان · ملف إنجاز ودراسات حالة إكلينيكية',
      en: 'Ajman University · Clinical Field Training Portfolio',
    },
    description: {
      ar: 'ملف إنجاز أكاديمي شامل من 58 صفحة لتدريب علم النفس الميداني بمركز الدعم الاجتماعي، يتضمن ثلاث دراسات حالة إكلينيكية معمّقة وحالة مختصرة وتوثيقاً للمهارات والأنشطة المهنية.',
      en: 'A comprehensive 58-page Psychology field training portfolio completed at the Social Support Center, featuring three in-depth clinical case studies, a brief case report, and structured professional logs.',
    },
    tools: 'Clinical Case Studies · 58 Pages · PSY422 Portfolio',
    year: '2026',
    image: '/portfolio/pdf-psychology-psy422.png',
    pdfUrl: '/portfolio/pdfs/ajman-psy422-field-portfolio.pdf',
    previewPages: [
      '/portfolio/pages/psy422-page-1.jpg',
      '/portfolio/pages/psy422-page-2.jpg',
      '/portfolio/pages/psy422-page-3.jpg',
      '/portfolio/pages/psy422-page-4.jpg',
    ],
    isDocumentCover: true,
    alt: {
      ar: 'غلاف ملف الإنجاز لمساق التدريب الميداني في علم النفس PSY422 بجامعة عجمان',
      en: 'Ajman University PSY422 Psychology Field Training Portfolio cover page',
    },
  },
  {
    id: 'ajman-social-responsibility-field-report',
    category: 'research',
    serviceId: 'coursework',
    title: {
      ar: 'ملف تدريب ميداني وتقرير المبادرات المجتمعية والعمل التطوعي',
      en: 'Field Training & Community Volunteering Report — Social Responsibility',
    },
    subtitle: {
      ar: 'جامعة عجمان · مساق المسؤولية الاجتماعية والتدريب الميداني',
      en: 'Ajman University · Social Responsibility Field Portfolio',
    },
    description: {
      ar: 'ملف تدريب ميداني ومبادرات مجتمعية مصوّر من 8 صفحات لقسم علم الاجتماع والخدمة الاجتماعية بجامعة عجمان، يوثّق 30 ساعة تطوعية معتمدة بمركز دوم الطبي ومبادرتي يوم العلم واليوم الوطني الإماراتي بالأدلة المصوّرة وسجلات الحضور.',
      en: 'An 8-page illustrated field training and community volunteering report for Ajman University’s Sociology & Social Work department documenting 30 verified volunteer hours and UAE Flag Day & National Day initiatives.',
    },
    tools: 'Field Training Portfolio · 8 Illustrated Pages · 30 Volunteer Hours',
    year: '2026',
    image: '/portfolio/pdf-social-responsibility-ajman.png',
    pdfUrl: '/portfolio/pdfs/ajman-social-responsibility-report.pdf',
    previewPages: [
      '/portfolio/pages/social-resp-page-1.jpg',
      '/portfolio/pages/social-resp-page-2.jpg',
      '/portfolio/pages/social-resp-page-3.jpg',
      '/portfolio/pages/social-resp-page-4.jpg',
    ],
    isDocumentCover: true,
    alt: {
      ar: 'غلاف تقرير المبادرات المجتمعية والعمل التطوعي لمساق المسؤولية الاجتماعية بجامعة عجمان',
      en: 'Ajman University Social Responsibility Community Initiatives and Volunteering Report cover page',
    },
  },
  {
    id: 'alain-uae-studies-report',
    category: 'research',
    serviceId: 'coursework',
    title: {
      ar: 'دولة الإمارات العربية المتحدة: تاريخٌ وحضارة.. وتنمية مستدامة',
      en: 'United Arab Emirates: History, Civilization & Sustainable Development',
    },
    subtitle: {
      ar: 'جامعة العين · تقرير أكاديمي منسّق (0409103)',
      en: 'Al Ain University · Academic Report (0409103)',
    },
    description: {
      ar: 'تقرير وكتيّب أكاديمي منظم من 6 صفحات لمساق دراسات إماراتية يغطي حضارة حفيت وأم النار وموقع مليحة والدور وجبل البحيص، والتنويع الاقتصادي والحياد المناخي 2050 مع توثيق المصادر.',
      en: 'A cleanly formatted 6-page UAE Studies academic report covering Hafit and Umm Al Nar civilizations, Mleiha and Al-Dur heritage sites, economic diversification, and sustainability pillars with verified sources.',
    },
    tools: 'Al Ain University Template · 6 Pages · Verified References',
    year: '2026',
    image: '/portfolio/pdf-uae-studies-alain.png',
    pdfUrl: '/assets/aistudio/_____________________ec1edf0e.pdf',
    previewPages: [
      '/portfolio/pages/uae-studies-page-1.jpg',
      '/portfolio/pages/uae-studies-page-2.jpg',
      '/portfolio/pages/uae-studies-page-3.jpg',
      '/portfolio/pages/uae-studies-page-4.jpg',
    ],
    isDocumentCover: true,
    alt: {
      ar: 'غلاف تقرير مساق دراسات إماراتية بجامعة العين بعنوان دولة الإمارات تاريخ وحضارة وتنمية مستدامة',
      en: 'Al Ain University UAE Studies report cover titled United Arab Emirates: History, Civilization and Sustainable Development',
    },
  },
  {
    id: 'cfd-turbine-impeller',
    category: 'engineering',
    serviceId: 'engineering',
    title: {
      ar: 'تحليل محاكاة ديناميكا الموائع لمروحة توربينية',
      en: 'Aerospace Turbine Impeller CFD & Thermal Analysis',
    },
    subtitle: {
      ar: 'هندسة ميكانيكية · محاكاة ANSYS CFD',
      en: 'Mechanical Engineering · ANSYS CFD',
    },
    description: {
      ar: 'نمذجة ثلاثية الأبعاد على SolidWorks متبوعة بدراسة توزيع السرعة والضغط والحرارة عبر ANSYS CFX مع تقرير هندسي متكامل للرسوم البيانية والشبكة الحسابية.',
      en: 'Full 3D impeller modeling in SolidWorks paired with ANSYS CFX velocity streamlines, thermal mesh convergence, and an analytical defense report.',
    },
    tools: 'SolidWorks · ANSYS CFX · Mesh Optimization',
    year: '2026',
    image: '/src/assets/images/portfolio_engineering_cfd_1797091271452.jpg',
    alt: {
      ar: 'تصور محاكاة هندسية ثلاثية الأبعاد لمروحة توربينية باستخدام ANSYS CFD',
      en: '3D ANSYS CFD velocity and temperature simulation of an aerospace turbine impeller',
    },
  },
  {
    id: 'trifold-executive-brochure',
    category: 'graphics',
    serviceId: 'graphics',
    title: {
      ar: 'مطوية ثلاثية الطي وتقرير عرض تقديمي للمناقشة',
      en: 'Print-Ready Tri-Fold Brochure & Defense Report Deck',
    },
    subtitle: {
      ar: 'تصميم مطبوعات · هوية وعرض PowerPoint',
      en: 'Print & Deck Design · CMYK & PowerPoint',
    },
    description: {
      ar: 'تصميم متكامل لبروشور تعريفي ثلاثي الطي جاهز للمطبعة مع كتيّب وعرض تقديمي بصري يبرز مؤشرات الأداء ونتائج المشروع بوضوح تام.',
      en: 'Cohesive print-ready tri-fold brochure and executive presentation deck structured for clarity during university symposiums and project defenses.',
    },
    tools: 'Adobe InDesign · Illustrator · PowerPoint',
    year: '2026',
    image: '/src/assets/images/portfolio_brochure_deck_1797091272684.jpg',
    alt: {
      ar: 'بروشور ثلاثي الطي وكتيب عرض تقديمي مطبوع بألوان الكحلي والأزرق والعنبري',
      en: 'Print-ready tri-fold brochure and executive report booklet on a slate studio surface',
    },
  },
  {
    id: 'robotic-actuator-cad',
    category: 'engineering',
    serviceId: 'engineering',
    title: {
      ar: 'تجميع ذراع روبوتية دقيقة وتحليل إجهادات ميكانيكية',
      en: 'Precision Robotic Actuator CAD Assembly & FEA Validation',
    },
    subtitle: {
      ar: 'هندسة الميكاترونكس · SolidWorks & AutoCAD',
      en: 'Mechatronics · SolidWorks & AutoCAD',
    },
    description: {
      ar: 'تصميم ميكانيكي كامل لمحرك ومفصل روبوتي من ألياف الكربون والألمنيوم مع لوحات AutoCAD التنفيذية واختبارات التحمل الديناميكي.',
      en: 'End-to-end mechanical design of a carbon-fiber and aluminum robotic actuator with AutoCAD manufacturing drawings and dynamic load validation.',
    },
    tools: 'SolidWorks · AutoCAD 2D/3D · ANSYS Static',
    year: '2026',
    image: '/src/assets/images/cinema_ai_robotics_1797091274804.jpg',
    alt: {
      ar: 'ذراع روبوتية هندسية دقيقة داخل مختبر بحثي حديث',
      en: 'Precision carbon-fiber robotic actuator mounted in an engineering lab',
    },
  },
];
