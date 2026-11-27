import React from 'react';
import { Phone, MessageCircle, Heart, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface HeroProps {
  language: Language;
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ language, onOpenBooking }) => {
  const t = translations[language];

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-stone-200/70 bg-gradient-to-b from-stone-50 via-amber-50/20 to-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Grid: 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Quiet unboxed kicker */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-amber-900/80">
              <ShieldCheck className="w-4 h-4 text-amber-800" />
              <span>{t.hero.badge}</span>
              <span aria-hidden="true" className="text-stone-300">·</span>
              <span className="text-stone-500 font-normal normal-case">Hamburg & Geesthacht</span>
            </div>

            {/* Main Headline */}
            <h1
              className="font-serif-display text-4xl sm:text-5xl lg:text-6xl text-stone-900 font-normal leading-[1.15] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.hero.titleStart}{' '}
              <span className="italic font-medium text-amber-950 underline decoration-amber-200/80 decoration-wavy decoration-1 underline-offset-8">
                {t.hero.titleAccent}
              </span>
            </h1>

            {/* Subtitle / Paragraph */}
            <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl font-light">
              {t.hero.subtitle}
            </p>

            {/* Insurance reassurance banner */}
            <div className="flex items-start gap-3 p-4 bg-amber-50/80 border border-amber-200/70 rounded-xl text-stone-800">
              <CheckCircle2 className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm">
                <strong className="font-semibold text-stone-900">{t.hero.kasseNote}</strong>
                <p className="text-stone-600 mt-0.5">
                  {language === 'de'
                    ? 'Abrechnung unkompliziert direkt über Ihre elektronische Gesundheitskarte (TK, AOK, Barmer, etc.).'
                    : 'Прямой расчет с вашей больничной кассой без лишних затрат и бюрократии.'}
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-6 py-3.5 text-sm sm:text-base font-medium text-stone-900 bg-amber-200 hover:bg-amber-300 rounded-xl transition-all shadow-xs hover:shadow-md cursor-pointer whitespace-nowrap"
              >
                {t.hero.ctaPrimary}
              </button>

              <a
                href="https://wa.me/4917634920020"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-medium text-stone-700 bg-white hover:bg-stone-100 border border-stone-300/80 rounded-xl transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>{t.hero.ctaWhatsapp}</span>
              </a>

              <a
                href="tel:+4917634920020"
                className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-xl transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-stone-500" />
                <span>{t.hero.ctaPhone}</span>
              </a>
            </div>

            {/* Language and trust hint */}
            <div className="flex items-center gap-2 text-xs text-stone-500 pt-1">
              <span>{t.hero.coverageSummary}</span>
              <span aria-hidden="true">·</span>
              <span>Hausbesuche im Wochenbett</span>
              <span aria-hidden="true">·</span>
              <span>Geburtsvorbereitende Akupunktur</span>
            </div>
          </div>

          {/* Right Column: High Fidelity Editorial Photo */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-stone-200/90 shadow-lg bg-stone-100 group">
              <img
                src="/assets/images/hebamme_hero_care_1792345624885.jpg"
                alt="Hebamme Janna Isenova begleitet liebevoll Mutter und Neugeborenes in Hamburg"
                className="w-full h-[420px] sm:h-[480px] lg:h-[520px] object-cover object-center transform group-hover:scale-102 transition-transform duration-700 ease-out"
                loading="eager"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white text-xs sm:text-sm bg-stone-900/60 backdrop-blur-sm p-3.5 rounded-xl border border-white/10 flex items-center justify-between">
                <div>
                  <p className="font-medium text-stone-100">Geborgenheit & medizinische Sicherheit</p>
                  <p className="text-stone-300 text-xs mt-0.5">Hausbesuche & Fürsorge in vertrauter Umgebung</p>
                </div>
                <span className="text-amber-300 text-xs font-semibold whitespace-nowrap ml-2">
                  Hamburg Ost & Geesthacht
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Metric / Trust Strip below Hero */}
        <div className="mt-14 pt-10 border-t border-stone-200/80 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {t.stats.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <p className="text-2xl sm:text-3xl font-serif-display font-semibold text-stone-900 tabular-nums">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-medium text-stone-800">{stat.label}</p>
              <p className="text-xs text-stone-500">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
