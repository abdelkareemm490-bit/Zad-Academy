import { Mail, MessageCircle } from 'lucide-react';
import { CONTACT_EMAIL, SITE_COPY, WHATSAPP_NUMBER_DISPLAY } from '../data/translations';
import type { Language } from '../types';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';

interface FooterSectionProps {
  lang: Language;
  onToggleLanguage: () => void;
}

export function FooterSection({ lang, onToggleLanguage }: FooterSectionProps) {
  const copy = SITE_COPY[lang];
  const whatsappUrl = buildDirectWhatsAppUrl(lang);

  return (
    <>
      <footer className="border-t border-white/10 bg-[#0D1321] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <div className="inline-flex items-center gap-2.5 text-lg font-extrabold text-white">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B36F4] text-sm font-black text-[#FFB800]"
                >
                  {lang === 'ar' ? 'ز' : 'Z'}
                </span>
                <span>{copy.brandFull}</span>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
                {copy.footer.tagline}
              </p>
              <p className="mt-4 text-xs font-medium text-slate-400">
                {copy.footer.confidentialityNote}
              </p>
            </div>

            {/* Navigation Mirror */}
            <div className="md:col-span-3">
              <h3 className="text-sm font-bold text-white">
                {copy.footer.linksTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#services" className="transition-colors hover:text-[#FFB800]">
                    {copy.nav.services}
                  </a>
                </li>
                <li>
                  <a href="#universities" className="transition-colors hover:text-[#FFB800]">
                    {copy.nav.universities}
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="transition-colors hover:text-[#FFB800]">
                    {copy.nav.portfolio}
                  </a>
                </li>
                <li>
                  <a href="#ai-videos" className="transition-colors hover:text-[#FFB800]">
                    {copy.nav.aiStudio}
                  </a>
                </li>
                <li>
                  <a href="#order" className="transition-colors hover:text-[#FFB800]">
                    {copy.nav.order}
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Column */}
            <div className="md:col-span-4">
              <h3 className="text-sm font-bold text-white">
                {copy.footer.contactTitle}
              </h3>
              <div className="mt-4 flex flex-col items-start gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-bold text-white transition-colors hover:border-[#FFB800] hover:text-[#FFB800]"
                >
                  <MessageCircle className="h-5 w-5 shrink-0 text-[#FFB800]" aria-hidden="true" />
                  <span>{copy.footer.whatsappDirect}</span>
                  <span dir="ltr" className="tabular-nums text-[#FFB800]">
                    {WHATSAPP_NUMBER_DISPLAY}
                  </span>
                </a>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-bold text-white transition-colors hover:border-[#FFB800] hover:text-[#FFB800]"
                >
                  <Mail className="h-5 w-5 shrink-0 text-[#FFB800]" aria-hidden="true" />
                  <span className="text-slate-300">{copy.footer.emailLabel}:</span>
                  <span dir="ltr" className="text-white">
                    {CONTACT_EMAIL}
                  </span>
                </a>
              </div>

              <div className="mt-5">
                <button
                  type="button"
                  onClick={onToggleLanguage}
                  className="inline-flex h-9 items-center rounded-lg border border-white/15 px-3 text-xs font-bold text-slate-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  {lang === 'ar' ? 'Switch to English (LTR)' : 'التبديل إلى العربية (RTL)'}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6 text-xs text-slate-400">
            <p>{copy.footer.copyright}</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button with Subtle Pulse Animation */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={copy.footer.floatingWhatsappAria}
        className="fixed bottom-5 end-5 z-30 flex h-13 w-13 items-center justify-center rounded-full bg-[#FFB800] text-[#0D1321] shadow-xl shadow-black/30 transition-transform duration-150 hover:scale-105 hover:bg-[#E5A600]"
      >
        <span
          aria-hidden="true"
          className="animate-wa-pulse pointer-events-none absolute inset-0 rounded-full bg-[#FFB800]"
        />
        <MessageCircle className="relative h-6 w-6 shrink-0" aria-hidden="true" />
      </a>
    </>
  );
}
