import { useState, type MouseEvent } from 'react';
import { ArrowUpLeft, ArrowUpRight, Check } from 'lucide-react';
import { SERVICE_ITEMS, SITE_COPY } from '../data/translations';
import type { Language, ServiceId, ServiceItem } from '../types';

interface ServicesSectionProps {
  lang: Language;
  onSelectService: (serviceId: ServiceId) => void;
}

interface TiltServiceCardProps {
  service: ServiceItem;
  lang: Language;
  trackLabel: string;
  requestCta: string;
  onSelectService: (serviceId: ServiceId) => void;
}

function TiltServiceCard({
  service,
  lang,
  trackLabel,
  requestCta,
  onSelectService,
}: TiltServiceCardProps) {
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const ActionArrow = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    const rotateY = x * 6;
    const rotateX = -y * 6;
    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`
    );
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)');
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
      className={`group relative flex flex-col justify-between rounded-2xl border p-6 transition-transform duration-200 ease-out sm:p-7 ${
        service.featured
          ? 'border-[#1B36F4]/20 bg-white shadow-sm hover:border-[#1B36F4]/45 lg:col-span-3'
          : 'border-slate-200/90 bg-white shadow-sm hover:border-[#1B36F4]/35 lg:col-span-2'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span
            dir="ltr"
            className="text-sm font-extrabold tracking-wider text-[#1B36F4] tabular-nums"
          >
            {service.number}.
          </span>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-slate-200/80 transition-colors duration-200 group-hover:bg-[#1B36F4]/35"
          />
          <span className="shrink-0 text-[11px] font-bold text-slate-500">
            {trackLabel}
          </span>
        </div>

        <h3 className="mt-5 text-lg font-extrabold leading-snug text-[#0D1321] sm:text-xl">
          {service.title[lang]}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {service.summary[lang]}
        </p>

        <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
          {service.deliverables.map((item) => (
            <li
              key={item.en}
              className="flex items-start gap-2.5 text-sm text-slate-700"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#1B36F4]"
                aria-hidden="true"
              />
              <span>{item[lang]}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-2">
        <button
          type="button"
          onClick={() => onSelectService(service.id)}
          className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-[#F6F8FC] px-4 text-sm font-bold text-[#0D1321] transition-colors duration-150 hover:bg-[#1B36F4] hover:text-white"
        >
          <span>{requestCta}</span>
          <ActionArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export function ServicesSection({ lang, onSelectService }: ServicesSectionProps) {
  const copy = SITE_COPY[lang].services;

  return (
    <section id="services" className="bg-[#F6F8FC] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold text-[#1B36F4]">{copy.eyebrow}</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0D1321] sm:text-4xl">
            {copy.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {copy.subheading}
          </p>
        </div>

        {/* Balanced 2 + 3 + 3 Bento Grid of All 8 Theoretical & Practical Services */}
        <div
          data-testid="services-grid"
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-6"
        >
          {SERVICE_ITEMS.map((service) => (
            <TiltServiceCard
              key={service.id}
              service={service}
              lang={lang}
              trackLabel={copy.trackLabels[service.track]}
              requestCta={copy.requestCta}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
