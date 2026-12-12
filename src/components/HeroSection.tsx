import { useEffect, useRef, useState } from 'react';
import { ArrowDownLeft, ArrowDownRight, MessageCircle } from 'lucide-react';
import { SITE_COPY } from '../data/translations';
import type { Language } from '../types';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
}

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
}

function AnimatedCounter({ target, prefix = '', suffix = '' }: AnimatedCounterProps) {
  const [value, setValue] = useState(target);
  const hasAnimatedRef = useRef(false);
  const elRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el || hasAnimatedRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      hasAnimatedRef.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        const duration = 850;
        const start = performance.now();
        const startVal = Math.max(1, Math.floor(target * 0.2));

        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(startVal + (target - startVal) * eased));
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            setValue(target);
          }
        };

        requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={elRef} dir="ltr" className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export function HeroSection({ lang }: HeroSectionProps) {
  const copy = SITE_COPY[lang].hero;
  const whatsappUrl = buildDirectWhatsAppUrl(lang);
  const SecondaryArrow = lang === 'ar' ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0D1321] text-white"
    >
      {/* Subtle architectural grid and ambient cobalt/amber glow */}
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="glow-cobalt pointer-events-none absolute -top-24 start-1/4 h-[460px] w-[460px] rounded-full"
      />
      <div
        aria-hidden="true"
        className="glow-amber pointer-events-none absolute bottom-10 end-1/6 h-[360px] w-[360px] rounded-full"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-20">
        {/* Two-column stretched split for balanced desktop presence */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Editorial Proposition */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-0.5 w-8 shrink-0 bg-[#FFB800]" aria-hidden="true" />
              <p className="text-sm font-semibold tracking-wide text-[#FFB800]">
                {copy.eyebrow}
              </p>
            </div>

            <h1 className="max-w-2xl text-[clamp(2.25rem,4.3vw,3.75rem)] font-extrabold leading-[1.15] tracking-tight text-white">
              {copy.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-8">
              {copy.subheadline}
            </p>

            {/* Primary Amber CTA + Secondary Glass CTA */}
            <div className="mt-9 flex flex-col items-stretch gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#FFB800] px-6 text-sm font-extrabold text-[#0D1321] shadow-lg shadow-[#FFB800]/15 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#E5A600] sm:text-base"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{copy.primaryCta}</span>
              </a>

              <a
                href="#portfolio"
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur-md transition-all duration-150 hover:border-white/30 hover:bg-white/10 sm:text-base"
              >
                <span>{copy.secondaryCta}</span>
                <SecondaryArrow className="h-4 w-4 shrink-0 text-[#FFB800]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Dominant Visual Anchor */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-white/12 bg-[#141C2F] shadow-2xl shadow-black/40">
              <ResilientImage
                src="/src/assets/images/portfolio_engineering_cfd_1797091271452.jpg"
                alt={copy.visualCaptionTitle}
                loading="eager"
                className="h-full w-full scale-[1.09] object-cover object-[50%_68%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1321]/92 via-[#0D1321]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-medium text-[#FFB800]">
                  {copy.visualCaptionMeta}
                </p>
                <p className="mt-1.5 text-base font-bold leading-snug text-white">
                  {copy.visualCaptionTitle}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Animated Stats Bar below Hero Split */}
        <div
          data-testid="hero-stats-bar"
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:mt-16 lg:grid-cols-4"
        >
          {copy.stats.map((stat, index) => (
            <div
              key={index}
              className="bg-[#121A2E]/90 px-5 py-6 backdrop-blur-md sm:px-7 sm:py-7"
            >
              <div className="text-2xl font-extrabold text-white sm:text-3xl">
                <AnimatedCounter
                  target={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              <div className="mt-1.5 text-sm font-bold text-[#FFB800]">
                {stat.label}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
