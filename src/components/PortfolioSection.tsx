import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Maximize2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/portfolioData';
import { PORTFOLIO_PDF_PATH, SITE_COPY } from '../data/translations';
import type { Language, PortfolioCategory, ServiceId } from '../types';
import { filterPortfolioItems } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface PortfolioSectionProps {
  lang: Language;
  onRequestSimilar: (serviceId: ServiceId) => void;
}

const FILTER_ORDER: PortfolioCategory[] = [
  'all',
  'research',
  'engineering',
  'websites',
  'graphics',
];

export function PortfolioSection({
  lang,
  onRequestSimilar,
}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all');
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [lightboxView, setLightboxView] = useState<'image' | 'pdf'>('image');
  const copy = SITE_COPY[lang].portfolio;

  const filteredItems = filterPortfolioItems(PORTFOLIO_ITEMS, activeCategory);
  const activeIndex = lightboxId
    ? filteredItems.findIndex((item) => item.id === lightboxId)
    : -1;
  const activeItem = activeIndex >= 0 ? filteredItems[activeIndex] : null;

  const openLightbox = (id: string, initialView: 'image' | 'pdf' = 'image') => {
    setLightboxId(id);
    setLightboxView(initialView);
  };

  useEffect(() => {
    if (!activeItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxId(null);
      } else if (event.key === 'ArrowRight' && filteredItems.length > 1) {
        const nextIdx =
          lang === 'ar'
            ? (activeIndex - 1 + filteredItems.length) % filteredItems.length
            : (activeIndex + 1) % filteredItems.length;
        setLightboxId(filteredItems[nextIdx].id);
        setLightboxView('image');
      } else if (event.key === 'ArrowLeft' && filteredItems.length > 1) {
        const prevIdx =
          lang === 'ar'
            ? (activeIndex + 1) % filteredItems.length
            : (activeIndex - 1 + filteredItems.length) % filteredItems.length;
        setLightboxId(filteredItems[prevIdx].id);
        setLightboxView('image');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeItem, activeIndex, filteredItems, lang]);

  const handleStep = (direction: 'prev' | 'next') => {
    if (filteredItems.length <= 1 || activeIndex < 0) return;
    const offset = direction === 'next' ? 1 : -1;
    const nextIdx = (activeIndex + offset + filteredItems.length) % filteredItems.length;
    setLightboxId(filteredItems[nextIdx].id);
    setLightboxView('image');
  };

  return (
    <section id="portfolio" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Prominent PDF Download CTA */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#1B36F4]">{copy.eyebrow}</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0D1321] sm:text-4xl">
              {copy.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {copy.subheading}
            </p>
          </div>

          <a
            href={PORTFOLIO_PDF_PATH}
            download="Zad_Academy_Portfolio.pdf"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2.5 self-start whitespace-nowrap rounded-xl bg-[#0D1321] px-5 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#1B36F4] lg:self-auto"
          >
            <Download className="h-4 w-4 shrink-0 text-[#FFB800]" aria-hidden="true" />
            <span>{copy.downloadPdf}</span>
          </a>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label={copy.eyebrow}
          className="mt-10 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-[#F6F8FC] p-1.5"
        >
          {FILTER_ORDER.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxId(null);
                  setLightboxView('image');
                }}
                className={`h-10 shrink-0 whitespace-nowrap rounded-lg px-4 text-sm font-bold transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#0D1321] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white hover:text-[#0D1321]'
                }`}
              >
                {copy.filters[category]}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        {filteredItems.length === 0 ? (
          <p className="mt-12 rounded-2xl border border-slate-200 bg-[#F6F8FC] p-10 text-center text-sm text-slate-600">
            {copy.emptyState}
          </p>
        ) : (
          <div
            data-testid="portfolio-grid"
            className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((item) => (
              <article
                key={item.id}
                data-testid={`portfolio-card-${item.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-colors duration-200 hover:border-[#1B36F4]/40"
              >
                <button
                  type="button"
                  onClick={() => openLightbox(item.id, 'image')}
                  aria-label={`${copy.zoomHint}: ${item.title[lang]}`}
                  className={`relative aspect-[4/3] w-full overflow-hidden text-start ${
                    item.isDocumentCover
                      ? 'flex items-start justify-center bg-gradient-to-b from-[#0D1321] via-[#131C32] to-[#0D1321] px-6 pt-5'
                      : 'bg-[#0D1321]'
                  }`}
                >
                  {item.isDocumentCover ? (
                    <div className="relative h-full w-4/5 overflow-hidden rounded-t-lg border border-white/15 bg-white shadow-2xl transition-transform duration-300 ease-out group-hover:-translate-y-1">
                      <ResilientImage
                        src={item.image}
                        alt={item.alt[lang]}
                        fallbackTitle={item.title[lang]}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <ResilientImage
                      src={item.image}
                      alt={item.alt[lang]}
                      fallbackTitle={item.title[lang]}
                      className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1321]/75 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />
                  <span className="pointer-events-none absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0D1321]/90 px-3 py-1.5 text-xs font-semibold text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5 text-[#FFB800]" aria-hidden="true" />
                    <span>{copy.zoomHint}</span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <span className="truncate text-[#1B36F4]">{item.subtitle[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span dir="ltr" className="shrink-0 tabular-nums">
                        {item.year}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-extrabold leading-snug text-[#0D1321]">
                      <button
                        type="button"
                        onClick={() => openLightbox(item.id, 'image')}
                        className="text-start transition-colors hover:text-[#1B36F4]"
                      >
                        {item.title[lang]}
                      </button>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                      {item.description[lang]}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <p className="text-xs font-medium text-slate-500">{item.tools}</p>

                    {(item.liveUrl || item.pdfUrl) && (
                      <div className="mt-3 flex flex-wrap items-center gap-4">
                        {item.liveUrl && (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-extrabold text-[#1B36F4] transition-colors hover:text-[#0D1321]"
                          >
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{copy.visitLiveSite}</span>
                          </a>
                        )}
                        {item.pdfUrl && (
                          <>
                            <button
                              type="button"
                              onClick={() => openLightbox(item.id, 'pdf')}
                              className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-extrabold text-[#1B36F4] transition-colors hover:text-[#0D1321]"
                            >
                              <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{copy.browsePdf}</span>
                            </button>
                            <a
                              href={item.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-bold text-slate-600 transition-colors hover:text-[#0D1321]"
                            >
                              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{copy.openFullPdf}</span>
                            </a>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox Zoom & Interactive PDF Reader Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1321]/92 p-4 backdrop-blur-md sm:p-6"
          onClick={() => setLightboxId(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#121A2E] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 truncate text-xs font-semibold text-[#FFB800]">
                  <span className="truncate">{activeItem.subtitle[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span dir="ltr" className="shrink-0 tabular-nums">
                    {activeItem.year}
                  </span>
                </div>
                <h3
                  id="portfolio-lightbox-title"
                  className="truncate text-base font-extrabold text-white sm:text-lg"
                >
                  {activeItem.title[lang]}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {activeItem.pdfUrl && (
                  <div className="flex items-center rounded-lg border border-white/15 bg-white/5 p-1">
                    <button
                      type="button"
                      onClick={() => setLightboxView('image')}
                      className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-md px-3 text-xs font-bold transition-colors ${
                        lightboxView === 'image'
                          ? 'bg-white text-[#0D1321]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{copy.viewCover}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxView('pdf')}
                      className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-md px-3 text-xs font-bold transition-colors ${
                        lightboxView === 'pdf'
                          ? 'bg-[#FFB800] text-[#0D1321]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{copy.viewPdfReader}</span>
                    </button>
                  </div>
                )}

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleStep('prev')}
                      aria-label={copy.prevItem}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
                    >
                      {lang === 'ar' ? (
                        <ChevronRight className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep('next')}
                      aria-label={copy.nextItem}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
                    >
                      {lang === 'ar' ? (
                        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <ChevronRight className="h-5 w-5" aria-hidden="true" />
                      )}
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxId(null)}
                  aria-label={copy.closeLightbox}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Lightbox Stage (Cover Image or Interactive Multi-Page PDF Sample Reader) */}
            <div className="flex-1 overflow-auto bg-[#090D18] p-4 sm:p-6">
              <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-[#090D18]">
                {activeItem.pdfUrl && lightboxView === 'pdf' && activeItem.previewPages?.length ? (
                  <div
                    data-testid="lightbox-pdf-reader"
                    className="max-h-[60vh] space-y-4 overflow-y-auto bg-[#161E31] p-4 sm:p-6"
                  >
                    {activeItem.previewPages.map((pageSrc, pageIdx) => (
                      <figure
                        key={pageSrc}
                        className="mx-auto max-w-2xl overflow-hidden rounded-lg border border-white/10 bg-white shadow-xl"
                      >
                        <ResilientImage
                          src={pageSrc}
                          alt={`${activeItem.title[lang]} — ${lang === 'ar' ? `صفحة ${pageIdx + 1}` : `Page ${pageIdx + 1}`}`}
                          fallbackTitle={activeItem.title[lang]}
                          loading="eager"
                          className="h-auto w-full object-contain"
                        />
                        <figcaption className="border-t border-slate-200 bg-slate-50 px-4 py-2 text-center text-xs font-semibold text-slate-600 tabular-nums">
                          {lang === 'ar'
                            ? `معاينة الصفحة ${pageIdx + 1} من ${activeItem.previewPages?.length}`
                            : `Sample Page ${pageIdx + 1} of ${activeItem.previewPages?.length}`}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                ) : (
                  <ResilientImage
                    src={activeItem.image}
                    alt={activeItem.alt[lang]}
                    fallbackTitle={activeItem.title[lang]}
                    loading="eager"
                    className={`max-h-[58vh] w-full object-contain ${
                      activeItem.isDocumentCover ? 'bg-slate-100 p-2' : 'bg-[#090D18]'
                    }`}
                  />
                )}
              </div>

              <div className="mx-auto mt-5 flex max-w-4xl flex-col justify-between gap-5 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <p className="text-sm leading-relaxed text-slate-300">
                    {activeItem.description[lang]}
                  </p>
                  <p className="mt-2 text-xs font-medium text-slate-400">
                    <span className="text-slate-300">{copy.toolsLabel}:</span>{' '}
                    {activeItem.tools}
                  </p>
                  {activeItem.pdfUrl && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-[#FFB800]/90">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {lang === 'ar'
                          ? 'تم إخفاء وحجب البيانات الشخصية للطالب (الاسم، الرقم الجامعي، ووسائل التواصل) حفاظاً على السرية التامة.'
                          : 'Student personal details (name, university ID, and contact info) are permanently redacted for 100% confidentiality.'}
                      </span>
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  {activeItem.liveUrl && (
                    <a
                      href={activeItem.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-white/10 px-4 text-sm font-bold text-white transition-colors hover:bg-white/20"
                    >
                      <ExternalLink className="h-4 w-4 shrink-0 text-[#FFB800]" aria-hidden="true" />
                      <span>{copy.visitLiveSite}</span>
                    </a>
                  )}

                  {activeItem.pdfUrl && (
                    <a
                      href={activeItem.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-white/10 px-4 text-sm font-bold text-white transition-colors hover:bg-white/20"
                    >
                      <Download className="h-4 w-4 shrink-0 text-[#FFB800]" aria-hidden="true" />
                      <span>{copy.openFullPdf}</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      const targetService = activeItem.serviceId;
                      setLightboxId(null);
                      onRequestSimilar(targetService);
                    }}
                    className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#FFB800] px-5 text-sm font-extrabold text-[#0D1321] transition-colors hover:bg-[#E5A600]"
                  >
                    {copy.requestSimilar}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
