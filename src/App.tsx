import { useEffect, useState } from 'react';
import { AiCinemaSection } from './components/AiCinemaSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrderBuilderSection } from './components/OrderBuilderSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { UniversitiesMajorsSection } from './components/UniversitiesMajorsSection';
import { SITE_COPY } from './data/translations';
import type { Language, ServiceId } from './types';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [preselectedService, setPreselectedService] = useState<ServiceId | ''>('');
  const [preselectedUniversity, setPreselectedUniversity] = useState('');
  const [preselectedMajor, setPreselectedMajor] = useState('');

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title =
      lang === 'ar'
        ? `${SITE_COPY.ar.brandFull} | Zad Academy`
        : `${SITE_COPY.en.brandFull} | أكاديمية زاد`;
  }, [lang]);

  const scrollToOrder = () => {
    const orderEl = document.getElementById('order');
    if (orderEl) {
      orderEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleSelectServiceAndScroll = (serviceId: ServiceId) => {
    setPreselectedService(serviceId);
    scrollToOrder();
  };

  const handleSelectUniversityAndScroll = (universityName: string) => {
    setPreselectedUniversity(universityName);
    scrollToOrder();
  };

  const handleSelectMajorAndScroll = (majorTitle: string, serviceId: ServiceId) => {
    setPreselectedMajor(majorTitle);
    setPreselectedService(serviceId);
    scrollToOrder();
  };

  return (
    <div className="min-h-screen bg-[#0D1321] text-[#0D1321]">
      <Navbar lang={lang} onToggleLanguage={handleToggleLanguage} />

      <main>
        <HeroSection lang={lang} />
        <ServicesSection
          lang={lang}
          onSelectService={handleSelectServiceAndScroll}
        />
        <UniversitiesMajorsSection
          lang={lang}
          onSelectUniversity={handleSelectUniversityAndScroll}
          onSelectMajor={handleSelectMajorAndScroll}
        />
        <PortfolioSection
          lang={lang}
          onRequestSimilar={handleSelectServiceAndScroll}
        />
        <AiCinemaSection
          lang={lang}
          onOrderVideo={() => handleSelectServiceAndScroll('ai_video')}
        />
        <ProcessSection lang={lang} />
        <OrderBuilderSection
          lang={lang}
          preselectedService={preselectedService}
          preselectedUniversity={preselectedUniversity}
          preselectedMajor={preselectedMajor}
        />
      </main>

      <FooterSection lang={lang} onToggleLanguage={handleToggleLanguage} />
    </div>
  );
}
