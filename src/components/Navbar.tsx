import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { SITE_COPY, WHATSAPP_NUMBER_DISPLAY } from '../data/translations';
import type { Language } from '../types';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';

interface NavbarProps {
  lang: Language;
  onToggleLanguage: () => void;
}

export function Navbar({ lang, onToggleLanguage }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = SITE_COPY[lang];
  const whatsappUrl = buildDirectWhatsAppUrl(lang);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { href: '#services', label: copy.nav.services },
    { href: '#universities', label: copy.nav.universities },
    { href: '#portfolio', label: copy.nav.portfolio },
    { href: '#ai-studio', label: copy.nav.aiStudio },
    { href: '#order', label: copy.nav.order },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0D1321]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-lg font-extrabold tracking-tight text-white transition-opacity duration-150 hover:opacity-90"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#1B36F4] to-[#0F24B8] text-sm font-black text-[#FFB800] ring-1 ring-white/15"
          >
            {lang === 'ar' ? 'ز' : 'Z'}
          </span>
          <span>{copy.brand}</span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden items-center gap-7 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative shrink-0 whitespace-nowrap py-1 text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:scale-x-0 after:bg-[#FFB800] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: AR/EN Toggle + Amber WhatsApp CTA */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={copy.nav.langToggleAria}
            className="inline-flex h-10 shrink-0 items-center rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-bold tracking-wide text-white transition-colors duration-150 hover:border-white/30 hover:bg-white/10 whitespace-nowrap"
          >
            <span className={lang === 'ar' ? 'text-[#FFB800]' : 'text-slate-400'}>AR</span>
            <span className="mx-1.5 text-white/25" aria-hidden="true">/</span>
            <span className={lang === 'en' ? 'text-[#FFB800]' : 'text-slate-400'}>EN</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#FFB800] px-4 text-xs font-bold text-[#0D1321] transition-colors duration-150 hover:bg-[#E5A600] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.nav.whatsappCta}</span>
            <span dir="ltr" className="hidden text-[11px] font-bold opacity-80 xl:inline tabular-nums">
              {WHATSAPP_NUMBER_DISPLAY}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? copy.nav.closeMenuAria : copy.nav.openMenuAria}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors duration-150 hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/10 bg-[#0D1321]/95 px-4 pb-5 pt-3 backdrop-blur-xl lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center rounded-lg px-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex h-11 items-center justify-center gap-2 rounded-lg bg-[#FFB800] px-4 text-sm font-bold text-[#0D1321] transition-colors hover:bg-[#E5A600]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{copy.nav.whatsappCta}</span>
              <span dir="ltr" className="text-xs tabular-nums">
                {WHATSAPP_NUMBER_DISPLAY}
              </span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
