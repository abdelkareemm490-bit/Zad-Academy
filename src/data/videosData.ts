import type { VideoItem } from '../types';

/**
 * ZAD ACADEMY AI VIDEO CINEMA DATA
 * ---------------------------------------------------------------------------
 * Supports BOTH local `.mp4` files AND embedded YouTube / Google Drive URLs:
 *
 * 1. Local MP4 file:
 *    - Put your file in `/public/videos/my-video.mp4`
 *    - Set `sourceType: 'mp4'` and `src: '/videos/my-video.mp4'`
 *
 * 2. YouTube video:
 *    - Set `sourceType: 'youtube'` and paste any YouTube URL
 *      (e.g. 'https://www.youtube.com/watch?v=VIDEO_ID' or 'https://youtu.be/VIDEO_ID')
 *
 * 3. Google Drive video:
 *    - Set `sourceType: 'gdrive'` and paste the Drive share link
 *      (e.g. 'https://drive.google.com/file/d/FILE_ID/view?usp=sharing')
 */
export const VIDEO_ITEMS: VideoItem[] = [
  {
    id: 'ai-campus-vision',
    sourceType: 'mp4',
    src: '/videos/zad-innovation-hub.mp4',
    poster: '/videos/poster-innovation-hub.jpg',
    duration: '00:10',
    resolution: 'HD · 16:9',
    category: {
      ar: 'فيلم معماري بالذكاء الاصطناعي',
      en: 'AI Architectural Film',
    },
    title: {
      ar: 'جولة سينمائية: مركز الابتكار الجامعي المستقبلي',
      en: 'Cinematic Walkthrough: Future University Innovation Hub',
    },
    description: {
      ar: 'إنتاج بصري متكامل لمشروع تخرج معماري يجمع بين المشاهد المولّدة بالذكاء الاصطناعي والإضاءة السينمائية لتقديم الفكرة أمام لجنة المناقشة.',
      en: 'Full AI-assisted architectural thesis showcase combining cinematic twilight atmosphere, spatial storytelling, and executive pacing.',
    },
    alt: {
      ar: 'لقطة سينمائية لمركز ابتكار جامعي مضاء ليلاً',
      en: 'Widescreen cinema still of a modern university innovation center at twilight',
    },
  },
  {
    id: 'ai-robotics-reel',
    sourceType: 'mp4',
    src: '/videos/zad-robotics-lab.mp4',
    poster: '/videos/poster-robotics-lab.jpg',
    duration: '00:10',
    resolution: 'HD · 16:9',
    category: {
      ar: 'عرض هندسي وتقني بالـ AI',
      en: 'AI Engineering Showcase',
    },
    title: {
      ar: 'وثائقي قصير: أنظمة الأتمتة والروبوتات الدقيقة',
      en: 'Mini-Documentary: Autonomous Precision Robotics Lab',
    },
    description: {
      ar: 'فيديو تعريفي مباشر لمشروع هندسة ميكاترونكس يبرز آلية عمل الذراع الروبوتية بدقة سينمائية وسرد بصري احترافي جاهز للعرض.',
      en: 'Direct technical capstone reel illustrating precision mechatronics actuators with documentary-grade lighting and smooth motion.',
    },
    alt: {
      ar: 'لقطة فيديو من مختبر روبوتات وهندسة ميكانيكية دقيقة',
      en: 'Widescreen cinema still of a robotic arm inside a dark engineering research lab',
    },
  },
  {
    id: 'ai-cfd-explainer',
    sourceType: 'mp4',
    src: '/videos/zad-cfd-turbine.mp4',
    poster: '/videos/poster-cfd-turbine.jpg',
    duration: '00:10',
    resolution: 'HD · 16:9',
    category: {
      ar: 'موشن ومحاكاة علمية',
      en: 'Scientific Motion & CFD',
    },
    title: {
      ar: 'عرض بصري: محاكاة التدفق الهوائي والحراري للتوربينات',
      en: 'Visual Explainer: Aerodynamic & Thermal Turbine Flow',
    },
    description: {
      ar: 'تحويل نتائج محاكاة ANSYS CFD إلى مقطع فيديو مباشر واضح يدعم شرائح مناقشة الماجستير ويبسط المفاهيم الهندسية المعقدة.',
      en: 'Translating dense ANSYS CFD simulation outputs into a direct visual motion reel built for Master’s defense presentations.',
    },
    alt: {
      ar: 'مشهد محاكاة تدفق هوائي وحراري لمروحة توربينية',
      en: 'Aerospace turbine impeller CFD simulation frame for scientific video explainer',
    },
  },
];
