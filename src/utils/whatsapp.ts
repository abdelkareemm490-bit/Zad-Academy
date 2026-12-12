import { ACADEMIC_LEVELS, SERVICE_LABELS, SITE_COPY, WHATSAPP_NUMBER_E164 } from '../data/translations';
import type {
  Language,
  MajorCluster,
  MajorTrack,
  OrderFormValues,
  OrderValidationErrors,
  PortfolioCategory,
  PortfolioItem,
  UniversityItem,
  UniversityRegion,
  VideoItem,
} from '../types';

export function filterPortfolioItems(
  items: PortfolioItem[],
  category: PortfolioCategory
): PortfolioItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function filterUniversitiesByRegion(
  items: UniversityItem[],
  region: UniversityRegion
): UniversityItem[] {
  if (region === 'all') {
    return items;
  }
  return items.filter((item) => item.region === region);
}

export function filterMajorsByTrack(
  items: MajorCluster[],
  track: MajorTrack
): MajorCluster[] {
  if (track === 'all') {
    return items;
  }
  return items.filter((item) => item.track === track);
}

export function validateOrderForm(
  values: OrderFormValues,
  lang: Language
): OrderValidationErrors {
  const errors: OrderValidationErrors = {};
  const copy = SITE_COPY[lang].order.errors;

  if (!values.studentName.trim()) {
    errors.studentName = copy.studentNameRequired;
  }

  if (!values.serviceId) {
    errors.serviceId = copy.serviceRequired;
  }

  if (!values.academicLevel) {
    errors.academicLevel = copy.levelRequired;
  }

  if (!values.deadline.trim()) {
    errors.deadline = copy.deadlineRequired;
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.deadline.trim())) {
    errors.deadline = copy.deadlineInvalid;
  }

  return errors;
}

export function formatOrderWhatsAppMessage(
  values: OrderFormValues,
  lang: Language
): string {
  const serviceLabel = values.serviceId
    ? SERVICE_LABELS[values.serviceId][lang]
    : lang === 'ar'
      ? 'غير محدد'
      : 'Not specified';

  const levelMatch = ACADEMIC_LEVELS.find((lvl) => lvl.id === values.academicLevel);
  const levelLabel = levelMatch
    ? levelMatch.label[lang]
    : lang === 'ar'
      ? 'غير محدد'
      : 'Not specified';

  const trimmedName = values.studentName.trim() || '—';
  const trimmedUniversity = values.university?.trim() || '';
  const trimmedMajor = values.major?.trim() || '';
  const trimmedDeadline = values.deadline.trim() || '—';
  const trimmedNotes = values.notes.trim();

  if (lang === 'ar') {
    const lines = [
      'السلام عليكم فريق أكاديمية زاد للخدمات الطلابية،',
      'أرغب بطلب خدمة جديدة بالتفاصيل التالية:',
      '',
      `• الاسم: ${trimmedName}`,
    ];
    if (trimmedUniversity) {
      lines.push(`• الجامعة: ${trimmedUniversity}`);
    }
    if (trimmedMajor) {
      lines.push(`• التخصص / الكلية: ${trimmedMajor}`);
    }
    lines.push(
      `• نوع الخدمة: ${serviceLabel}`,
      `• المرحلة الدراسية: ${levelLabel}`,
      `• تاريخ التسليم المطلوب: ${trimmedDeadline}`
    );
    if (trimmedNotes) {
      lines.push(`• ملاحظات وتفاصيل إضافية: ${trimmedNotes}`);
    }
    lines.push('', 'بانتظار عرض السعر والجدول الزمني. شكراً لكم.');
    return lines.join('\n');
  }

  const lines = [
    'Hello Zad Academy for Student Services Team,',
    'I would like to request a new service with the following brief:',
    '',
    `• Student Name: ${trimmedName}`,
  ];
  if (trimmedUniversity) {
    lines.push(`• University: ${trimmedUniversity}`);
  }
  if (trimmedMajor) {
    lines.push(`• Major / Faculty: ${trimmedMajor}`);
  }
  lines.push(
    `• Service Category: ${serviceLabel}`,
    `• Academic Level: ${levelLabel}`,
    `• Target Deadline: ${trimmedDeadline}`
  );
  if (trimmedNotes) {
    lines.push(`• Project Notes: ${trimmedNotes}`);
  }
  lines.push('', 'Looking forward to receiving the quote and timeline. Thank you.');
  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(
  values: OrderFormValues,
  lang: Language
): string {
  const message = formatOrderWhatsAppMessage(values, lang);
  return `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodeURIComponent(message)}`;
}

export function buildDirectWhatsAppUrl(lang: Language): string {
  const greeting =
    lang === 'ar'
      ? 'السلام عليكم أكاديمية زاد، أرغب بالاستفسار عن الخدمات الطلابية والهندسية.'
      : 'Hello Zad Academy, I would like to inquire about your student and engineering services.';
  return `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodeURIComponent(greeting)}`;
}

export interface ResolvedVideoSource {
  mode: 'video' | 'iframe' | 'invalid';
  url: string;
}

export function resolveVideoSource(video: Pick<VideoItem, 'sourceType' | 'src'>): ResolvedVideoSource {
  const raw = video.src.trim();
  if (!raw) {
    return { mode: 'invalid', url: '' };
  }

  if (video.sourceType === 'mp4') {
    const isSafeLocal = raw.startsWith('/') && !raw.startsWith('//');
    const isSafeHttp = /^https?:\/\//i.test(raw);
    if (!isSafeLocal && !isSafeHttp) {
      return { mode: 'invalid', url: '' };
    }
    return { mode: 'video', url: raw };
  }

  if (video.sourceType === 'youtube') {
    const patterns = [
      /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{6,})/,
      /(?:youtu\.be\/)([a-zA-Z0-9_-]{6,})/,
      /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{6,})/,
      /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{6,})/,
    ];
    for (const pattern of patterns) {
      const match = raw.match(pattern);
      if (match && match[1]) {
        return {
          mode: 'iframe',
          url: `https://www.youtube.com/embed/${match[1]}?rel=0`,
        };
      }
    }
    return { mode: 'invalid', url: '' };
  }

  if (video.sourceType === 'gdrive') {
    const match = raw.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return {
        mode: 'iframe',
        url: `https://drive.google.com/file/d/${match[1]}/preview`,
      };
    }
    return { mode: 'invalid', url: '' };
  }

  return { mode: 'invalid', url: '' };
}
