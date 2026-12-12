import { SITE_COPY } from '../data/translations';
import type { Language } from '../types';

interface ProcessSectionProps {
  lang: Language;
}

export function ProcessSection({ lang }: ProcessSectionProps) {
  const copy = SITE_COPY[lang].process;

  return (
    <section id="process" className="border-y border-slate-200/80 bg-[#F6F8FC] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#1B36F4]">{copy.eyebrow}</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0D1321] sm:text-4xl">
            {copy.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {copy.subheading}
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {copy.steps.map((step) => (
            <li
              key={step.number}
              className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span
                  dir="ltr"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0D1321] text-sm font-extrabold text-[#FFB800] tabular-nums"
                >
                  {step.number}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-slate-200" />
              </div>

              <h3 className="mt-5 text-lg font-extrabold leading-snug text-[#0D1321]">
                {step.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
