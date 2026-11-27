import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cookie, Check } from 'lucide-react';
import { Language } from '../types';

interface CookieBannerProps {
  language: Language;
  onOpenPrivacy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ language, onOpenPrivacy }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('hebamme_cookie_consent_tdddg');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('hebamme_cookie_consent_tdddg', 'accepted');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={language === 'de' ? 'Datenschutz & Cookie-Hinweis' : 'Уведомление о конфиденциальности'}
      className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6 bg-stone-900/95 backdrop-blur-md text-stone-200 border-t border-stone-800 shadow-2xl animate-in fade-in slide-in-from-bottom-5 duration-300"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1 text-xs sm:text-sm max-w-4xl text-stone-300 font-light">
          <div className="flex items-center gap-2 text-stone-100 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>
              {language === 'de'
                ? 'Datenschutz-Hinweis gemäß § 25 TDDDG & DSGVO'
                : 'Защита данных в соответствии с § 25 TDDDG и DSGVO Германии'}
            </span>
          </div>
          <p className="leading-relaxed">
            {language === 'de'
              ? 'Diese Hebammen-Website verwendet ausschließlich technisch notwendige Funktionen (wie die Speicherung Ihrer Sprachauswahl). Es werden keine Tracking-Cookies, keine Werbenetzwerke und keine Analysetools Dritter eingesetzt. Ihre Daten sind bei uns sicher.'
              : 'Этот сайт использует исключительно технически необходимые функции (сохранение языка). Мы не используем рекламные и отслеживающие cookies третьих лиц. Ваши персональные данные строго защищены по законам Германии.'}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-xs text-amber-200 hover:text-white underline py-2 px-1 whitespace-nowrap"
          >
            {language === 'de' ? 'Datenschutzerklärung' : 'Политика конфиденциальности'}
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="flex-1 sm:flex-none px-5 py-2.5 bg-amber-200 hover:bg-amber-300 text-stone-900 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer shadow-xs"
          >
            {language === 'de' ? 'Einverstanden' : 'Принять и продолжить'}
          </button>
        </div>
      </div>
    </div>
  );
};
