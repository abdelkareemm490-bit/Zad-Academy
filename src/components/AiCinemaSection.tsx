import { useEffect, useState } from 'react';
import { Film, Play, X } from 'lucide-react';
import { SITE_COPY } from '../data/translations';
import { VIDEO_ITEMS } from '../data/videosData';
import type { Language, VideoItem } from '../types';
import { resolveVideoSource } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface AiCinemaSectionProps {
  lang: Language;
  onOrderVideo: () => void;
}

export function AiCinemaSection({ lang, onOrderVideo }: AiCinemaSectionProps) {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [localVideoError, setLocalVideoError] = useState(false);
  const copy = SITE_COPY[lang].cinema;

  useEffect(() => {
    setLocalVideoError(false);
  }, [activeVideo?.id]);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveVideo(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  const getSourceLabel = (video: VideoItem) => {
    if (video.sourceType === 'mp4') return copy.sourceLocal;
    if (video.sourceType === 'youtube') return copy.sourceYoutube;
    return copy.sourceGdrive;
  };

  const resolved = activeVideo ? resolveVideoSource(activeVideo) : null;

  return (
    <section
      id="ai-studio"
      className="relative overflow-hidden bg-[#0D1321] py-20 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="glow-cobalt pointer-events-none absolute -top-20 end-1/4 h-[380px] w-[380px] rounded-full"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#FFB800]">{copy.eyebrow}</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {copy.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {copy.subheading}
            </p>
          </div>

          <button
            type="button"
            onClick={onOrderVideo}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 self-start whitespace-nowrap rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-bold text-white transition-colors duration-150 hover:border-[#FFB800] hover:bg-[#FFB800] hover:text-[#0D1321] lg:self-auto"
          >
            <Film className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.orderVideoCta}</span>
          </button>
        </div>

        {/* 16:9 Cinema Cards Grid */}
        <div
          data-testid="cinema-grid"
          className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3"
        >
          {VIDEO_ITEMS.map((video) => (
            <article
              key={video.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141C2F] transition-colors duration-200 hover:border-[#FFB800]/50"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(video)}
                aria-label={`${copy.playLabel}: ${video.title[lang]}`}
                className="relative aspect-video w-full overflow-hidden bg-[#090D18] text-start"
              >
                <ResilientImage
                  src={video.poster}
                  alt={video.alt[lang]}
                  fallbackTitle={video.title[lang]}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1321]/90 via-[#0D1321]/30 to-transparent"
                />

                {/* Play Button Overlay */}
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FFB800] text-[#0D1321] shadow-xl shadow-black/40 transition-transform duration-200 group-hover:scale-110">
                    <Play
                      className="h-6 w-6 fill-current ms-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </span>

                {/* Bottom Unboxed Technical Metadata on Scrim */}
                <span className="absolute inset-x-4 bottom-3 flex items-center justify-between text-xs font-semibold text-slate-200">
                  <span>{getSourceLabel(video)}</span>
                  <span dir="ltr" className="tabular-nums text-[#FFB800]">
                    {video.resolution} · {video.duration}
                  </span>
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-xs font-semibold text-[#FFB800]">
                  {video.category[lang]}
                </p>
                <h3 className="mt-2 text-lg font-extrabold leading-snug text-white">
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="text-start transition-colors hover:text-[#FFB800]"
                  >
                    {video.title[lang]}
                  </button>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {video.description[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Cinema Video Modal Player */}
      {activeVideo && resolved && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cinema-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090D18]/92 p-4 backdrop-blur-md sm:p-6"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#121A2E] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#FFB800]">
                  {activeVideo.category[lang]} · {getSourceLabel(activeVideo)}
                </p>
                <h3
                  id="cinema-modal-title"
                  className="truncate text-base font-extrabold text-white sm:text-lg"
                >
                  {activeVideo.title[lang]}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label={copy.closePlayer}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-video w-full bg-black">
              {resolved.mode === 'video' && !localVideoError ? (
                <video
                  key={resolved.url}
                  src={resolved.url}
                  poster={activeVideo.poster}
                  controls
                  playsInline
                  onError={() => setLocalVideoError(true)}
                  className="h-full w-full bg-black object-contain"
                />
              ) : resolved.mode === 'iframe' ? (
                <iframe
                  key={resolved.url}
                  src={resolved.url}
                  title={activeVideo.title[lang]}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
                  <ResilientImage
                    src={activeVideo.poster}
                    alt={activeVideo.alt[lang]}
                    loading="eager"
                    className="h-full w-full object-cover opacity-35"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0D1321]/70 p-6 text-center">
                    <Film className="h-10 w-10 text-[#FFB800]" aria-hidden="true" />
                    <p className="mt-3 max-w-md text-sm font-semibold leading-relaxed text-white">
                      {copy.localMissingNotice}
                    </p>
                    <p dir="ltr" className="mt-2 font-mono text-xs text-slate-300">
                      {activeVideo.src}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-sm text-slate-300">
                {activeVideo.description[lang]}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveVideo(null);
                  onOrderVideo();
                }}
                className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#FFB800] px-4 text-sm font-extrabold text-[#0D1321] transition-colors hover:bg-[#E5A600]"
              >
                {copy.orderVideoCta}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
