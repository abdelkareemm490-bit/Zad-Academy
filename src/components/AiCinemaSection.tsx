import { useEffect, useRef, useState } from 'react';
import { Film, Maximize2, Pause, Play, X } from 'lucide-react';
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
  const [activeModalVideo, setActiveModalVideo] = useState<VideoItem | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const copy = SITE_COPY[lang].cinema;

  useEffect(() => {
    if (!activeModalVideo) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveModalVideo(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModalVideo]);

  const pauseAllInlineVideos = (exceptId?: string) => {
    Object.entries(videoRefs.current).forEach(([id, el]) => {
      if (el && id !== exceptId && !el.paused) {
        el.pause();
      }
    });
  };

  const handleInlinePlayClick = (video: VideoItem) => {
    const resolved = resolveVideoSource(video);
    if (resolved.mode !== 'video') {
      pauseAllInlineVideos();
      setActiveModalVideo(video);
      return;
    }

    const el = videoRefs.current[video.id];
    if (!el) return;
    if (!el.paused) {
      el.pause();
      return;
    }
    pauseAllInlineVideos(video.id);
    el.play().catch(() => {
      // Native controls remain visible if autoplay policy blocks programmatic play
    });
  };

  const handleOpenTheater = (video: VideoItem) => {
    pauseAllInlineVideos();
    setPlayingId(null);
    setActiveModalVideo(video);
  };

  const getSourceLabel = (video: VideoItem) => {
    if (video.sourceType === 'mp4') return copy.sourceLocal;
    if (video.sourceType === 'youtube') return copy.sourceYoutube;
    return copy.sourceGdrive;
  };

  const modalResolved = activeModalVideo ? resolveVideoSource(activeModalVideo) : null;

  return (
    <section
      id="ai-videos"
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

        {/* Direct Inline 16:9 Video Cards Grid */}
        <div
          data-testid="cinema-grid"
          className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3"
        >
          {VIDEO_ITEMS.map((video) => {
            const resolved = resolveVideoSource(video);
            const isDirectVideo = resolved.mode === 'video' && !failedIds[video.id];
            const isPlaying = playingId === video.id;

            return (
              <article
                key={video.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141C2F] transition-colors duration-200 hover:border-[#FFB800]/50"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  {isDirectVideo ? (
                    <>
                      <video
                        ref={(node) => {
                          videoRefs.current[video.id] = node;
                        }}
                        src={resolved.url}
                        poster={video.poster}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={video.title[lang]}
                        onPlay={() => {
                          pauseAllInlineVideos(video.id);
                          setPlayingId(video.id);
                        }}
                        onPause={() => {
                          setPlayingId((curr) => (curr === video.id ? null : curr));
                        }}
                        onEnded={() => {
                          setPlayingId((curr) => (curr === video.id ? null : curr));
                        }}
                        onError={() => {
                          setFailedIds((prev) => ({ ...prev, [video.id]: true }));
                        }}
                        className="h-full w-full bg-black object-cover"
                      />

                      {!isPlaying && (
                        <div className="pointer-events-none absolute inset-x-0 top-0 bottom-12 flex items-center justify-center">
                          <button
                            type="button"
                            onClick={() => handleInlinePlayClick(video)}
                            aria-label={`${copy.playLabel}: ${video.title[lang]}`}
                            className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFB800] text-[#0D1321] shadow-xl shadow-black/50 transition-transform duration-200 hover:scale-110"
                          >
                            <Play
                              className="h-6 w-6 fill-current ms-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      )}
                    </>
                  ) : resolved.mode === 'iframe' ? (
                    <iframe
                      src={resolved.url}
                      title={video.title[lang]}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center">
                      <ResilientImage
                        src={video.poster}
                        alt={video.alt[lang]}
                        fallbackTitle={video.title[lang]}
                        className="h-full w-full object-cover opacity-40"
                      />
                      <span className="absolute inset-x-4 text-center text-xs font-semibold text-slate-200">
                        {copy.localMissingNotice}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#FFB800]">
                      <span>{video.category[lang]}</span>
                      <span dir="ltr" className="tabular-nums text-slate-400">
                        {video.duration}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-extrabold leading-snug text-white">
                      {video.title[lang]}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {video.description[lang]}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
                    <button
                      type="button"
                      onClick={() => handleInlinePlayClick(video)}
                      className="inline-flex items-center gap-1.5 font-bold text-[#FFB800] transition-colors hover:text-white"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
                          <span>{lang === 'ar' ? 'إيقاف مؤقت' : 'Pause'}</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
                          <span>{copy.playLabel}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenTheater(video)}
                      className="inline-flex items-center gap-1.5 font-semibold text-slate-300 transition-colors hover:text-white"
                    >
                      <Maximize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'عرض مكبّر' : 'Theater View'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Optional Theater View Modal */}
      {activeModalVideo && modalResolved && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cinema-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090D18]/92 p-4 backdrop-blur-md sm:p-6"
          onClick={() => setActiveModalVideo(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#121A2E] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#FFB800]">
                  {activeModalVideo.category[lang]} · {getSourceLabel(activeModalVideo)}
                </p>
                <h3
                  id="cinema-modal-title"
                  className="truncate text-base font-extrabold text-white sm:text-lg"
                >
                  {activeModalVideo.title[lang]}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveModalVideo(null)}
                aria-label={copy.closePlayer}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-video w-full bg-black">
              {modalResolved.mode === 'video' ? (
                <video
                  key={modalResolved.url}
                  src={modalResolved.url}
                  poster={activeModalVideo.poster}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full bg-black object-contain"
                />
              ) : modalResolved.mode === 'iframe' ? (
                <iframe
                  key={modalResolved.url}
                  src={modalResolved.url}
                  title={activeModalVideo.title[lang]}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : null}
            </div>

            <div className="flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-sm text-slate-300">
                {activeModalVideo.description[lang]}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveModalVideo(null);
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
