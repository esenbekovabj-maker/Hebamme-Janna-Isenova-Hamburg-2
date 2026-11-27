import React, { useState } from 'react';
import { Language } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { PregnancyCalculator } from './components/PregnancyCalculator';
import { AreaChecker } from './components/AreaChecker';
import { InsuranceInfo } from './components/InsuranceInfo';
import { ChecklistSection } from './components/ChecklistSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { ImpressumModal } from './components/ImpressumModal';
import { LegalSection } from './components/LegalSection';
import { CookieBanner } from './components/CookieBanner';
import { AiChatbot } from './components/AiChatbot';
import { Footer } from './components/Footer';
import { MessageCircle, Phone, Sparkles } from 'lucide-react';

export default function App() {
  const [language, setLanguage] = useState<Language>('de');
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<'impressum' | 'datenschutz'>('impressum');
  const [aiChatOpen, setAiChatOpen] = useState(false);

  // Prefill state for contact form
  const [prefilledDueDate, setPrefilledDueDate] = useState<string>('');
  const [prefilledArea, setPrefilledArea] = useState<string>('');
  const [prefilledService, setPrefilledService] = useState<string>('');

  const scrollToContact = () => {
    const contactElem = document.getElementById('kontakt');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenLegal = (tab: 'impressum' | 'datenschutz' = 'impressum') => {
    setLegalTab(tab);
    setLegalModalOpen(true);
  };

  const handleSetDueDateForBooking = (dateStr: string) => {
    setPrefilledDueDate(dateStr);
    scrollToContact();
  };

  const handleSelectAreaForBooking = (areaStr: string) => {
    setPrefilledArea(areaStr);
    scrollToContact();
  };

  const handleSelectServiceForBooking = (serviceTitle: string) => {
    setPrefilledService(serviceTitle);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col font-serif selection:bg-amber-100 selection:text-amber-900">
      {/* Accessibility Skip-To-Content Link (BFSG / BITV 2.0 Standard) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-stone-900 focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-hidden"
      >
        {language === 'de' ? 'Direkt zum Hauptinhalt springen' : 'Перейти к основному содержимому'}
      </a>

      {/* Top Bar Header */}
      <Header
        language={language}
        onLanguageChange={setLanguage}
        onOpenBooking={scrollToContact}
        onOpenLegal={handleOpenLegal}
        onOpenAiChat={() => setAiChatOpen(true)}
      />

      <main id="main-content" className="flex-1">
        {/* Hero Section */}
        <Hero language={language} onOpenBooking={scrollToContact} />

        {/* Services Section */}
        <ServicesSection
          language={language}
          onSelectServiceForBooking={handleSelectServiceForBooking}
        />

        {/* About Midwife Janna Section */}
        <AboutSection language={language} onOpenBooking={scrollToContact} />

        {/* Interactive Pregnancy Calculator */}
        <PregnancyCalculator
          language={language}
          onSetDueDateForBooking={handleSetDueDateForBooking}
        />

        {/* Service Area Checker */}
        <AreaChecker
          language={language}
          onSelectAreaForBooking={handleSelectAreaForBooking}
        />

        {/* Health Insurance & Cost Coverage */}
        <InsuranceInfo language={language} onOpenBooking={scrollToContact} />

        {/* Packing & Postpartum Checklist */}
        <ChecklistSection language={language} />

        {/* FAQ Section */}
        <FaqSection language={language} />

        {/* Contact & Booking Section */}
        <ContactSection
          language={language}
          prefilledDueDate={prefilledDueDate}
          prefilledArea={prefilledArea}
          prefilledService={prefilledService}
          onOpenPrivacy={() => handleOpenLegal('datenschutz')}
        />

        {/* Permanent Dedicated On-Page Impressum & Datenschutzerklärung Section */}
        <LegalSection language={language} defaultTab={legalTab} />
      </main>

      {/* Footer with German Statutory Disclosures */}
      <Footer language={language} onOpenImpressum={handleOpenLegal} />

      {/* Impressum (§ 5 DDG) & Datenschutzerklärung (DSGVO) Modal */}
      <ImpressumModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
        language={language}
        initialTab={legalTab}
      />

      {/* TDDDG & DSGVO Consent & Privacy Banner */}
      <CookieBanner
        language={language}
        onOpenPrivacy={() => handleOpenLegal('datenschutz')}
      />

      {/* Interactive AI Chatbot Window */}
      <AiChatbot
        language={language}
        isOpen={aiChatOpen}
        onOpen={() => setAiChatOpen(true)}
        onClose={() => setAiChatOpen(false)}
        onOpenBooking={() => {
          setAiChatOpen(false);
          scrollToContact();
        }}
      />

      {/* Floating Action Cluster: AI Assistant, WhatsApp, and Direct Call */}
      {!aiChatOpen && (
        <aside aria-label="Schnellkontakt" className="fixed bottom-5 right-5 z-30 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAiChatOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-full shadow-lg transition-transform hover:scale-105 text-xs font-medium cursor-pointer border border-stone-700"
            title={language === 'de' ? 'Hebammen-Assistentin fragen' : 'Спросить AI-консультанта'}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            <span className="font-medium">{language === 'de' ? 'KI-Fragen' : 'ИИ-чат'}</span>
          </button>
          <a
            href="https://wa.me/4917634920020"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-3.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg transition-transform hover:scale-105 text-xs font-medium"
            title="WhatsApp Direktkontakt (freiwillig gem. DSGVO)"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
          <a
            href="tel:+4917634920020"
            className="flex items-center gap-2 px-3.5 py-2.5 bg-amber-200 hover:bg-amber-300 text-stone-900 rounded-full shadow-lg transition-transform hover:scale-105 text-xs font-medium"
            title="Direkt anrufen: +49 176 34920020"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">+49 176 34920020</span>
          </a>
        </aside>
      )}
    </div>
  );
}
