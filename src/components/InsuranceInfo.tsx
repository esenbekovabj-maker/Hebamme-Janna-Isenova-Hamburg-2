import React from 'react';
import { CreditCard, CheckCircle, ShieldCheck, HelpCircle } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface InsuranceInfoProps {
  language: Language;
  onOpenBooking: () => void;
}

export const InsuranceInfo: React.FC<InsuranceInfoProps> = ({ language, onOpenBooking }) => {
  const t = translations[language];

  return (
    <section id="krankenkasse" className="py-16 lg:py-24 bg-stone-50 border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-900/80 mb-2">
            {language === 'de' ? 'Gesetzlicher Leistungsanspruch' : 'Оплата медицинскими страховками'}
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-stone-900 font-normal tracking-tight">
            {t.insurance.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600 font-light">
            {t.insurance.subtitle}
          </p>
        </div>

        {/* 3 Steps Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {t.insurance.steps.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200/90 space-y-4 shadow-2xs relative"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-100/80 text-stone-900 flex items-center justify-center font-serif-display font-bold text-lg">
                {item.step}
              </div>
              <h3 className="text-lg font-semibold text-stone-900">{item.title}</h3>
              <p className="text-sm text-stone-600 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Insurance Explainer Bento Box */}
        <div className="bg-white rounded-2xl border border-stone-200 p-8 sm:p-10 shadow-xs space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h3 className="font-serif-display text-2xl font-normal text-stone-900">
                {language === 'de'
                  ? 'Alle gesetzlichen Krankenkassen (GKV)'
                  : 'Государственные больничные кассы (GKV)'}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                {t.insurance.expl1}
              </p>
              <p className="text-sm text-stone-600 leading-relaxed">
                {t.insurance.expl2}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['Techniker Krankenkasse (TK)', 'AOK', 'Barmer', 'DAK Gesundheit', 'IKK classic', 'SBK', 'HEK', 'hkk'].map(
                  (kasse) => (
                    <span
                      key={kasse}
                      className="px-2.5 py-1 text-xs text-stone-600 bg-stone-100 rounded-lg border border-stone-200/60"
                    >
                      {kasse}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="p-6 bg-stone-50 rounded-xl border border-stone-200 space-y-4">
              <div className="flex items-center gap-2 font-semibold text-stone-900 text-sm">
                <CreditCard className="w-4 h-4 text-amber-800" />
                <span>
                  {language === 'de'
                    ? 'Privatversicherte & Selbstzahler'
                    : 'Частная страховка и самооплата'}
                </span>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                {t.insurance.expl3}
              </p>
              <div className="p-3 bg-white rounded-lg border border-stone-200/80 text-xs text-stone-700">
                <p className="font-medium text-stone-900 mb-0.5">
                  {language === 'de' ? 'Transparente Honorare:' : 'Прозрачный расчет:'}
                </p>
                <p>
                  {language === 'de'
                    ? 'Abrechnung exakt nach der amtlichen Hebammen-Gebührenordnung (HebGO).'
                    : 'Все счета выставляются строго по официальному тарифу HebGO Германии.'}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-stone-500">
              {language === 'de'
                ? 'Haben Sie spezielle Fragen zu Ihrer Krankenkasse?'
                : 'Есть вопросы по вашей медицинской страховке?'}
            </span>
            <button
              type="button"
              onClick={onOpenBooking}
              className="text-xs font-semibold text-amber-900 hover:text-amber-950 underline cursor-pointer"
            >
              {language === 'de' ? 'Unverbindlich anfragen und beraten lassen →' : 'Задать вопрос акушерке →'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
