export type Language = 'ar' | 'en';

export type PortfolioCategory =
  | 'all'
  | 'research'
  | 'engineering'
  | 'websites'
  | 'graphics';

export type ServiceId =
  | 'research'
  | 'engineering'
  | 'websites'
  | 'coursework'
  | 'statistics'
  | 'graphics'
  | 'translation'
  | 'ai_video';

export type AcademicLevel =
  | 'undergraduate'
  | 'masters'
  | 'phd'
  | 'high_school';

export type UniversityRegion =
  | 'all'
  | 'abu_dhabi'
  | 'dubai'
  | 'sharjah_north'
  | 'gcc';

export type MajorTrack = 'all' | 'practical' | 'theoretical';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface UniversityItem {
  id: string;
  region: Exclude<UniversityRegion, 'all'>;
  name: LocalizedText;
  shortCode: string;
  location: LocalizedText;
}

export interface MajorCluster {
  id: string;
  track: Exclude<MajorTrack, 'all'>;
  defaultServiceId: ServiceId;
  title: LocalizedText;
  summary: LocalizedText;
  specialties: LocalizedText;
  toolsOrMethods: string;
}

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, 'all'>;
  serviceId: ServiceId;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  tools: string;
  year: string;
  image: string;
  alt: LocalizedText;
  liveUrl?: string;
  pdfUrl?: string;
  previewPages?: string[];
  isDocumentCover?: boolean;
}

export type VideoSourceType = 'mp4' | 'youtube' | 'gdrive';

export interface VideoItem {
  id: string;
  sourceType: VideoSourceType;
  /**
   * For `sourceType: 'mp4'`, place your video file inside `/public/videos/`
   * and set `src` to `'/videos/your-file.mp4'`.
   * For `sourceType: 'youtube'`, paste any YouTube watch/share/embed URL.
   * For `sourceType: 'gdrive'`, paste a Google Drive share/file URL.
   */
  src: string;
  poster: string;
  duration: string;
  resolution: string;
  category: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  alt: LocalizedText;
}

export interface ServiceItem {
  id: ServiceId;
  number: string;
  track: 'theoretical' | 'practical' | 'hybrid';
  title: LocalizedText;
  summary: LocalizedText;
  deliverables: LocalizedText[];
  featured?: boolean;
}

export interface OrderFormValues {
  studentName: string;
  university?: string;
  major?: string;
  serviceId: ServiceId | '';
  academicLevel: AcademicLevel | '';
  deadline: string;
  notes: string;
}

export interface OrderValidationErrors {
  studentName?: string;
  serviceId?: string;
  academicLevel?: string;
  deadline?: string;
}
