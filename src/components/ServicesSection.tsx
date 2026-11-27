import React, { useState } from 'react';
import { 
  HeartHandshake, 
  Baby, 
  Sparkles, 
  Activity, 
  ChevronRight,
  Clock,
  Check,
  X
} from 'lucide-react';
import { Language, ServiceItem } from '../types';
import { translations } from '../translations';

interface ServicesSectionProps {
  language: Language;
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ 
  language, 
  onSelectServiceForBooking 
}) => {
  const t = translations[language];
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'vorsorge':
        return <Activity className="w-5 h-5 text-amber-800" />;
      case 'wochenbett':
        return <Baby className="w-5 h-5 text-amber-800" />;
      case 'stillberatung':
        return <HeartHandshake className="w-5 h-5 text-amber-800" />;
      case 'akupunktur':
        return <Sparkles className="w-5 h-5 text-amber-800" />;
      default:
        return <Baby className="w-5 h-5 text-amber-800" />;
    }
  };

  const getServiceImage = (id: string) => {
    if (id === 'wochenbett') {
      return '/assets/images/hebamme_postnatal_visit_1792345626507.jpg';
    }
    if (id === 'akupunktur') {
      return '/assets/images/hebamme_acupuncture_care_1792345626420.jpg';
    }
    return null;
  };

  return (
    <section id="leistungen" className="py-16 lg:py-24 bg-stone-50 border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-900/80 mb-2">
            {language === 'de' ? 'Umfassende Hebammenbegleitung' : 'Комплексная помощь акушерки'}
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-stone-900 font-normal tracking-tight">
            {t.services.heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600 font-light">
            {t.services.subheading}
          </p>
          <p className="mt-2 text-xs sm:text-sm text-stone-500 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span>{t.services.coveredNotice}</span>
          </p>
        </div>

        {/* Asymmetric Bento Grid of Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {t.services.items.map((service, index) => {
            const hasImage = getServiceImage(service.id);
            const indexNumber = String(index + 1).padStart(2, '0');

            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl border border-stone-200/90 hover:border-amber-300/80 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
              >
                {/* Optional visual asset for featured services */}
                {hasImage && (
                  <div className="h-44 overflow-hidden relative border-b border-stone-100">
                    <img
                      src={hasImage}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 text-white text-xs font-medium">
                      {service.subtitle}
                    </div>
                  </div>
                )}

                <div className="p-6 space-y-4 flex-1">
                  {/* Clean unboxed editorial header */}
                  <div className="flex items-center justify-between text-xs text-stone-400 font-mono">
                    <span className="text-amber-900/70 font-semibold">{indexNumber}.</span>
                    <span>{service.duration}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200/60 shrink-0 mt-0.5">
                      {getServiceIcon(service.id)}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-stone-900 group-hover:text-amber-950 transition-colors">
                        {service.title}
                      </h3>
                      {!hasImage && (
                        <p className="text-xs text-stone-500 mt-0.5">{service.subtitle}</p>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-stone-600 line-clamp-3 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Highlights checklist preview */}
                  <div className="space-y-1.5 pt-2 border-t border-stone-100">
                    {service.details.slice(0, 2).map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-stone-600">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer with Unboxed Metadata & Action */}
                <div className="p-4 sm:p-6 pt-0 mt-auto border-t border-stone-100/80 bg-stone-50/50 flex items-center justify-between gap-3">
                  <div className="text-xs text-stone-500 truncate">
                    <span>{service.costCoverage}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveModalService(service as ServiceItem)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-900 hover:text-amber-950 shrink-0 hover:underline py-1.5"
                  >
                    <span>{language === 'de' ? 'Details' : 'Подробнее'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner on Health Insurance */}
        <div className="mt-12 p-6 sm:p-8 bg-amber-50/70 border border-amber-200/70 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1 max-w-2xl">
            <h4 className="font-serif-display text-xl text-stone-900 font-medium">
              {language === 'de'
                ? 'Sie haben Fragen zu weiteren individuellen Leistungen?'
                : 'Есть вопросы по другим индивидуальным услугам?'}
            </h4>
            <p className="text-sm text-stone-600">
              {language === 'de'
                ? 'Jede Schwangerschaft verläuft anders. Sprechen Sie mich gerne persönlich an, um Ihr individuelles Betreuungskonzept abzustimmen.'
                : 'Каждая беременность уникальна. Свяжитесь со мной, и мы обсудим индивидуальный план поддержки.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectServiceForBooking('Allgemeine Beratung')}
            className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            {language === 'de' ? 'Persönlich beraten lassen' : 'Получить консультацию'}
          </button>
        </div>
      </div>

      {/* Detail Modal */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-xl border border-stone-200 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                  {activeModalService.subtitle}
                </span>
                <h3 className="font-serif-display text-2xl font-medium text-stone-900 mt-1">
                  {activeModalService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalService(null)}
                className="p-1.5 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-100 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed">
              {activeModalService.description}
            </p>

            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">
                {language === 'de' ? 'Leistungsumfang im Detail:' : 'Что входит в услугу:'}
              </h4>
              <ul className="space-y-2">
                {activeModalService.details.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200/80 text-xs text-stone-600 space-y-1">
              <div className="flex items-center gap-1.5 font-medium text-stone-800">
                <Clock className="w-3.5 h-3.5 text-amber-800" />
                <span>{activeModalService.duration}</span>
              </div>
              <p className="text-stone-500">{activeModalService.costCoverage}</p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onSelectServiceForBooking(activeModalService.title);
                  setActiveModalService(null);
                }}
                className="flex-1 py-3 bg-amber-200 hover:bg-amber-300 text-stone-900 text-sm font-medium rounded-xl transition-colors text-center"
              >
                {language === 'de' ? 'Für diese Leistung anfragen' : 'Записаться на эту услугу'}
              </button>
              <button
                type="button"
                onClick={() => setActiveModalService(null)}
                className="py-3 px-4 border border-stone-300 text-stone-700 text-sm font-medium rounded-xl hover:bg-stone-100 transition-colors"
              >
                {language === 'de' ? 'Schließen' : 'Закрыть'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
