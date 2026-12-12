import { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, GraduationCap } from 'lucide-react';
import { SITE_COPY } from '../data/translations';
import { UAE_AND_GCC_UNIVERSITIES, UNIVERSITY_MAJORS } from '../data/universitiesData';
import type { Language, MajorTrack, ServiceId, UniversityRegion } from '../types';
import { filterMajorsByTrack, filterUniversitiesByRegion } from '../utils/whatsapp';

interface UniversitiesMajorsSectionProps {
  lang: Language;
  onSelectUniversity: (universityName: string) => void;
  onSelectMajor: (majorTitle: string, serviceId: ServiceId) => void;
}

const REGION_ORDER: UniversityRegion[] = [
  'all',
  'abu_dhabi',
  'dubai',
  'sharjah_north',
  'gcc',
];

const TRACK_ORDER: MajorTrack[] = ['all', 'practical', 'theoretical'];

export function UniversitiesMajorsSection({
  lang,
  onSelectUniversity,
  onSelectMajor,
}: UniversitiesMajorsSectionProps) {
  const [activeRegion, setActiveRegion] = useState<UniversityRegion>('all');
  const [activeTrack, setActiveTrack] = useState<MajorTrack>('all');
  const copy = SITE_COPY[lang].universities;
  const ActionArrow = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const filteredUniversities = filterUniversitiesByRegion(
    UAE_AND_GCC_UNIVERSITIES,
    activeRegion
  );
  const filteredMajors = filterMajorsByTrack(UNIVERSITY_MAJORS, activeTrack);

  return (
    <>
      {/* Band 1: Comprehensive UAE & GCC Universities Coverage (Dark Architectural Surface) */}
      <section
        id="universities"
        className="relative overflow-hidden bg-[#0D1321] py-20 text-white sm:py-24"
      >
        <div
          aria-hidden="true"
          className="glow-cobalt pointer-events-none absolute -top-28 end-1/4 h-[420px] w-[420px] rounded-full opacity-75"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 text-sm font-bold text-[#FFB800]">
                <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.eyebrow}</span>
              </div>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {copy.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {copy.subheading}
              </p>
            </div>
          </div>

          {/* Emirate / GCC Region Filter Tabs */}
          <div
            role="tablist"
            aria-label={copy.eyebrow}
            className="mt-10 flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-1.5 backdrop-blur-md"
          >
            {REGION_ORDER.map((region) => {
              const isActive = activeRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveRegion(region)}
                  className={`h-10 shrink-0 whitespace-nowrap rounded-lg px-4 text-sm font-bold transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#FFB800] text-[#0D1321] shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {copy.regionFilters[region]}
                </button>
              );
            })}
          </div>

          {/* Interactive Universities Grid */}
          <div
            data-testid="universities-grid"
            className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {filteredUniversities.map((uni) => (
              <button
                key={uni.id}
                type="button"
                onClick={() => onSelectUniversity(uni.name[lang])}
                className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#121A2E]/85 p-4 text-start transition-colors duration-150 hover:border-[#FFB800]/60 hover:bg-[#162038]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      dir="ltr"
                      className="text-xs font-extrabold tracking-wider text-[#FFB800]"
                    >
                      {uni.shortCode}
                    </span>
                    <ActionArrow
                      className="h-4 w-4 shrink-0 text-slate-500 transition-colors group-hover:text-[#FFB800]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-2 text-sm font-extrabold leading-snug text-white sm:text-[15px]">
                    {uni.name[lang]}
                  </h3>
                </div>
                <p className="mt-2.5 border-t border-white/10 pt-2 text-xs text-slate-400">
                  {uni.location[lang]}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2: All Theoretical & Practical University Majors Matrix */}
      <section id="majors" className="bg-[#F6F8FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold text-[#1B36F4]">{copy.majorsEyebrow}</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0D1321] sm:text-4xl">
              {copy.majorsHeading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {copy.majorsSubheading}
            </p>
          </div>

          {/* Practical vs Theoretical Filter Tabs */}
          <div
            role="tablist"
            aria-label={copy.majorsEyebrow}
            className="mt-10 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5"
          >
            {TRACK_ORDER.map((track) => {
              const isActive = activeTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTrack(track)}
                  className={`h-10 shrink-0 whitespace-nowrap rounded-lg px-4 text-sm font-bold transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#0D1321] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-[#F6F8FC] hover:text-[#0D1321]'
                  }`}
                >
                  {copy.majorFilters[track]}
                </button>
              );
            })}
          </div>

          {/* 10 Comprehensive Major Clusters Grid */}
          <div
            data-testid="majors-grid"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {filteredMajors.map((major) => (
              <article
                key={major.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-colors duration-150 hover:border-[#1B36F4]/40 sm:p-7"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-extrabold ${
                        major.track === 'practical'
                          ? 'text-[#1B36F4]'
                          : 'text-amber-700'
                      }`}
                    >
                      {copy.trackLabels[major.track]}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-slate-200/80"
                    />
                  </div>

                  <h3 className="mt-3.5 text-lg font-extrabold leading-snug text-[#0D1321] sm:text-xl">
                    {major.title[lang]}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {major.summary[lang]}
                  </p>

                  <p className="mt-4 border-t border-slate-100 pt-3.5 text-xs font-semibold leading-relaxed text-slate-700">
                    {major.specialties[lang]}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <p className="text-xs font-medium text-slate-500">
                    {major.toolsOrMethods}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectMajor(major.title[lang], major.defaultServiceId)
                    }
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#F6F8FC] px-3.5 text-xs font-extrabold text-[#0D1321] transition-colors hover:bg-[#1B36F4] hover:text-white"
                  >
                    <span>{copy.requestMajorCta}</span>
                    <ActionArrow className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
