import React from 'react';
import { ShieldCheck, MapPin, Globe, Award, Check } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface AboutSectionProps {
  language: Language;
  onOpenBooking: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ language, onOpenBooking }) => {
  const t = translations[language];

  return (
    <section id="ueber-mich" className="py-16 lg:py-24 bg-white border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Portrait Column */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-md bg-stone-100">
                <img
                  src="/assets/images/hebamme_janna_portrait_1792345626397.jpg"
                  alt="Janna Isenova - Staatlich examinierte Hebamme Hamburg"
                  className="w-full h-[450px] sm:h-[500px] object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Verified Trust Card overlay */}
              <div className="mt-4 p-4 bg-stone-50 border border-stone-200/90 rounded-xl space-y-2 text-xs text-stone-700">
                <div className="flex items-center gap-2 font-semibold text-stone-900">
                  <Award className="w-4 h-4 text-amber-800" />
                  <span>Staatlich anerkannte Hebamme</span>
                </div>
                <div className="flex items-center gap-2 text-stone-600">
                  <Globe className="w-4 h-4 text-stone-500" />
                  <span>Beratung fließend auf Deutsch & Russisch (RU)</span>
                </div>
                <div className="flex items-center gap-2 text-stone-600">
                  <MapPin className="w-4 h-4 text-stone-500" />
                  <span>Hamburg & Geesthacht (Hausbesuche)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Text and Bio Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div>
              <div className="text-xs font-semibold tracking-wider uppercase text-amber-900/80 mb-2">
                {t.about.title}
              </div>
              <h2 className="font-serif-display text-3xl sm:text-4xl text-stone-900 font-normal tracking-tight">
                {t.about.subtitle}
              </h2>
            </div>

            <div className="space-y-4 text-stone-600 text-sm sm:text-base leading-relaxed font-light">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p className="p-4 bg-amber-50/60 border border-amber-200/60 rounded-xl text-stone-800">
                {t.about.p3}
              </p>
            </div>

            {/* Philosophy checklist */}
            <div className="pt-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-800">
                {t.about.philosophyTitle}
              </h4>
              <ul className="space-y-2.5">
                {t.about.philosophyPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700">
                    <Check className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-6 py-3 bg-amber-200 hover:bg-amber-300 text-stone-900 text-sm font-medium rounded-xl transition-colors cursor-pointer"
              >
                {language === 'de' ? 'Kennenlerngespräch vereinbaren' : 'Договориться о знакомстве'}
              </button>
              <a
                href="tel:+4917634920020"
                className="px-5 py-3 border border-stone-300 hover:bg-stone-50 text-stone-800 text-sm font-medium rounded-xl transition-colors"
              >
                +49 176 34920020
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
