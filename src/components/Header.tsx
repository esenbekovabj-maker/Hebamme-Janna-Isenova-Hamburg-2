import React, { useState } from 'react';
import { Phone, Globe, Menu, X, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenBooking: () => void;
  onOpenLegal: (tab: 'impressum' | 'datenschutz') => void;
  onOpenAiChat: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  onOpenBooking,
  onOpenLegal,
  onOpenAiChat,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[language];

  return (
    <header className="sticky top-0 z-40 bg-stone-50/95 backdrop-blur-md border-b border-stone-200/80">
      {/* Top micro-bar for legal transparency according to German standards */}
      <div className="bg-stone-100/90 border-b border-stone-200/60 px-4 sm:px-6 lg:px-8 py-1 text-2xs text-stone-500 flex items-center justify-between">
        <div className="flex items-center gap-2 truncate">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-800 shrink-0" />
          <span className="truncate">
            {language === 'de'
              ? 'Freiberufliche Hebamme in Hamburg & Geesthacht · Staatlich examiniert'
              : 'Сертифицированная акушерка (Hebamme) в Гамбурге и Гестхахте'}
          </span>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAiChat}
            className="text-amber-900 font-semibold hover:underline flex items-center gap-1 cursor-pointer"
            title={language === 'de' ? 'Fragen an die KI-Assistentin' : 'Задать вопрос AI-ассистенту'}
          >
            <span>✨ {language === 'de' ? 'KI-Fragen (24/7)' : 'ИИ-чат (24/7)'}</span>
          </button>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <button
            type="button"
            onClick={() => onOpenLegal('impressum')}
            className="hover:text-stone-900 underline cursor-pointer"
          >
            Impressum (§ 5 DDG)
          </button>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <button
            type="button"
            onClick={() => onOpenLegal('datenschutz')}
            className="hover:text-stone-900 underline cursor-pointer"
          >
            Datenschutz (DSGVO)
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 h-18">
          {/* Zone 1: Brand Wordmark (Single text element) */}
          <a
            href="#"
            className="text-lg sm:text-xl font-serif-display font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 hover:text-amber-900 transition-colors"
          >
            Hebamme Janna Isenova
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-stone-600">
            <a
              href="#leistungen"
              className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.services}
            </a>
            <a
              href="#ueber-mich"
              className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.about}
            </a>
            <a
              href="#rechner"
              className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.calculator}
            </a>
            <a
              href="#einsatzgebiet"
              className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.area}
            </a>
            <a
              href="#krankenkasse"
              className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.insurance}
            </a>
            <a
              href="#kontakt"
              className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.contact}
            </a>
            <a
              href="#impressum"
              onClick={(e) => {
                e.preventDefault();
                const elem = document.getElementById('impressum-und-datenschutz');
                if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                window.location.hash = '#impressum';
              }}
              className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0 text-stone-500 font-normal"
            >
              {t.nav.impressum}
            </a>
            <a
              href="#datenschutz"
              onClick={(e) => {
                e.preventDefault();
                const elem = document.getElementById('impressum-und-datenschutz');
                if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                window.location.hash = '#datenschutz';
              }}
              className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0 text-stone-500 font-normal"
            >
              {t.nav.datenschutz}
            </a>
          </nav>

          {/* Zone 3: Language toggle & Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Language Switcher */}
            <div className="flex items-center bg-stone-200/70 p-1 rounded-lg text-xs font-medium text-stone-700">
              <button
                type="button"
                onClick={() => onLanguageChange('de')}
                className={`px-2.5 py-1 rounded-md transition-all whitespace-nowrap cursor-pointer ${
                  language === 'de'
                    ? 'bg-white text-stone-900 shadow-sm font-semibold'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
                title="Deutsch"
              >
                DE
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('ru')}
                className={`px-2.5 py-1 rounded-md transition-all whitespace-nowrap cursor-pointer ${
                  language === 'ru'
                    ? 'bg-white text-stone-900 shadow-sm font-semibold'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
                title="Русский язык"
              >
                RU
              </button>
            </div>

            {/* Direct Phone button */}
            <a
              href="tel:+4917634920020"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-stone-700 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors whitespace-nowrap"
              title="Telefon: +49 176 34920020"
            >
              <Phone className="w-3.5 h-3.5 text-stone-600" />
              <span>0176 34920020</span>
            </a>

            {/* Primary Action Button */}
            <button
              type="button"
              onClick={onOpenBooking}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-stone-900 bg-amber-200/90 hover:bg-amber-300 rounded-lg transition-colors shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.bookConsultation}
            </button>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-stone-600 hover:text-stone-900 focus:outline-hidden"
              aria-label="Menü öffnen"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-stone-50 border-b border-stone-200 px-4 pt-2 pb-6 space-y-3">
          <nav className="flex flex-col gap-1.5 pt-2">
            <a
              href="#leistungen"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 rounded-lg"
            >
              {t.nav.services}
            </a>
            <a
              href="#ueber-mich"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 rounded-lg"
            >
              {t.nav.about}
            </a>
            <a
              href="#rechner"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 rounded-lg"
            >
              {t.nav.calculator}
            </a>
            <a
              href="#einsatzgebiet"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 rounded-lg"
            >
              {t.nav.area}
            </a>
            <a
              href="#krankenkasse"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 rounded-lg"
            >
              {t.nav.insurance}
            </a>
            <a
              href="#kontakt"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 rounded-lg"
            >
              {t.nav.contact}
            </a>
            <div className="pt-2 mt-2 border-t border-stone-200 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAiChat();
                }}
                className="w-full px-3 py-2 text-xs font-semibold text-amber-950 bg-amber-100 hover:bg-amber-200 rounded-lg text-left flex items-center justify-between"
              >
                <span>✨ {language === 'de' ? 'KI-Assistentin fragen (24/7)' : 'Спросить AI-консультанта (24/7)'}</span>
                <span className="text-2xs bg-amber-200 px-1.5 py-0.5 rounded">Online</span>
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenLegal('impressum');
                  }}
                  className="px-3 py-2 text-xs font-semibold text-stone-800 bg-stone-100 hover:bg-stone-200 rounded-lg text-left"
                >
                  Impressum (§ 5 DDG)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenLegal('datenschutz');
                  }}
                  className="px-3 py-2 text-xs font-semibold text-stone-800 bg-stone-100 hover:bg-stone-200 rounded-lg text-left"
                >
                  Datenschutz (DSGVO)
                </button>
              </div>
            </div>
          </nav>
          <div className="pt-3 border-t border-stone-200 flex flex-col gap-2">
            <a
              href="tel:+4917634920020"
              className="flex items-center justify-center gap-2 py-2.5 px-4 bg-stone-100 text-stone-800 rounded-lg text-sm font-medium"
            >
              <Phone className="w-4 h-4" />
              <span>+49 176 34920020</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
