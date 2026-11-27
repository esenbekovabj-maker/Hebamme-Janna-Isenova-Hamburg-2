import React, { useState } from 'react';
import { MapPin, Search, CheckCircle2, HelpCircle, Navigation } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface AreaCheckerProps {
  language: Language;
  onSelectAreaForBooking: (plzAndDistrict: string) => void;
}

const COVERED_DATABASE = [
  { plz: '21029', name: 'Hamburg Bergedorf', match: true },
  { plz: '21031', name: 'Hamburg Lohbrügge', match: true },
  { plz: '21033', name: 'Hamburg Bergedorf / Lohbrügge', match: true },
  { plz: '21035', name: 'Hamburg Neuallermöhe', match: true },
  { plz: '21037', name: 'Hamburg Kirchwerder / Ochsenwerder', match: true },
  { plz: '21039', name: 'Börnsen / Escheburg', match: true },
  { plz: '21465', name: 'Wentorf bei Hamburg / Reinbek', match: true },
  { plz: '21502', name: 'Geesthacht', match: true },
  { plz: '21509', name: 'Glinde / Oststeinbek (auf Anfrage)', match: true },
  { plz: '22111', name: 'Hamburg Billstedt / Horn', match: true },
  { plz: '22117', name: 'Hamburg Billstedt', match: true },
  { plz: '22119', name: 'Hamburg Mümmelmannsberg', match: true },
  { plz: '22113', name: 'Hamburg Billbrook / Moorfleet', match: true },
  { plz: '20537', name: 'Hamburg Hamm', match: true },
  { plz: '20539', name: 'Hamburg Rothenburgsort / Veddel', match: true },
  { plz: '22041', name: 'Hamburg Wandsbek', match: true },
  { plz: '22043', name: 'Hamburg Marienthal / Jenfeld', match: true },
];

export const AreaChecker: React.FC<AreaCheckerProps> = ({ language, onSelectAreaForBooking }) => {
  const t = translations[language];
  const [query, setQuery] = useState('');
  const [checkedResult, setCheckedResult] = useState<{
    status: 'found' | 'inquire' | null;
    matchedName?: string;
  }>({ status: null });

  const handleSearch = (searchTerm: string) => {
    const clean = searchTerm.trim().toLowerCase();
    if (!clean) {
      setCheckedResult({ status: null });
      return;
    }

    const matched = COVERED_DATABASE.find(
      (item) => item.plz.includes(clean) || item.name.toLowerCase().includes(clean)
    );

    if (matched) {
      setCheckedResult({ status: 'found', matchedName: `${matched.plz} ${matched.name}` });
    } else {
      setCheckedResult({ status: 'inquire', matchedName: clean });
    }
  };

  const handleTagClick = (plzText: string, name: string) => {
    setQuery(plzText.split(',')[0].trim());
    handleSearch(plzText.split(',')[0].trim());
  };

  return (
    <section id="einsatzgebiet" className="py-16 lg:py-24 bg-white border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text & Interactive Checker */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="text-xs font-semibold tracking-wider uppercase text-amber-900/80 mb-2">
                {language === 'de' ? 'Hausbesuche vor Ort' : 'Выезд на дом'}
              </div>
              <h2 className="font-serif-display text-3xl sm:text-4xl text-stone-900 font-normal tracking-tight">
                {t.area.title}
              </h2>
              <p className="mt-3 text-base sm:text-lg text-stone-600 font-light">
                {t.area.subtitle}
              </p>
              <p className="mt-1 text-sm text-stone-500">
                {t.area.description}
              </p>
            </div>

            {/* Input & Search Box */}
            <div className="space-y-3">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-5 h-5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      handleSearch(e.target.value);
                    }}
                    placeholder={t.area.inputPlaceholder}
                    className="w-full pl-11 pr-4 py-3 bg-stone-50 border border-stone-300 rounded-xl text-sm text-stone-900 placeholder:text-stone-400 focus:outline-hidden focus:ring-2 focus:ring-amber-300 focus:bg-white"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleSearch(query)}
                  className="px-5 py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-sm font-medium transition-colors shrink-0"
                >
                  {t.area.checkBtn}
                </button>
              </div>

              {/* Status Message Alert */}
              {checkedResult.status === 'found' && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3 text-emerald-900 animate-in fade-in duration-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold">{t.area.matchFound}</p>
                    <p className="text-emerald-700 text-xs mt-0.5">
                      Gefunden:{' '}
                      <span className="font-medium">{checkedResult.matchedName}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectAreaForBooking(checkedResult.matchedName || query)}
                      className="mt-2 text-xs font-semibold text-emerald-900 underline hover:text-emerald-950 block"
                    >
                      {language === 'de'
                        ? 'Direkt mit dieser Adresse anfragen →'
                        : 'Записаться с этим адресом →'}
                    </button>
                  </div>
                </div>
              )}

              {checkedResult.status === 'inquire' && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3 text-amber-900 animate-in fade-in duration-200">
                  <HelpCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold">{t.area.noMatch}</p>
                    <button
                      type="button"
                      onClick={() => onSelectAreaForBooking(query)}
                      className="mt-2 text-xs font-semibold text-amber-950 underline block"
                    >
                      {language === 'de'
                        ? 'Trotzdem unverbindlich anfragen →'
                        : 'Отправить индивидуальный запрос →'}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Quick District selection list */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider block">
                {language === 'de' ? 'Häufig betreute Bezirke:' : 'Популярные районы обслуживания:'}
              </span>
              <div className="space-y-2">
                {t.area.popularAreas.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleTagClick(item.plz, item.name)}
                    className="p-3 bg-stone-50 hover:bg-amber-50/70 border border-stone-200/80 rounded-xl flex items-center justify-between cursor-pointer transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-amber-800 shrink-0" />
                      <span className="text-sm font-medium text-stone-800 group-hover:text-stone-900">
                        {item.name}
                      </span>
                    </div>
                    <span className="text-xs text-stone-400 font-mono group-hover:text-amber-900">
                      PLZ: {item.plz}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Visual Map Card */}
          <div className="lg:col-span-5 bg-stone-50 p-6 sm:p-8 rounded-2xl border border-stone-200/90 space-y-6">
            <div className="flex items-center gap-2 text-amber-900 font-serif-display font-medium text-lg">
              <Navigation className="w-5 h-5 text-amber-800" />
              <span>{language === 'de' ? 'Praxis & Einsatzgebiet' : 'Практика и районы выезда'}</span>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-2xs space-y-1">
                <span className="text-2xs font-semibold uppercase tracking-wider text-amber-800">
                  {language === 'de' ? 'Praxisstandort Geesthacht' : 'Адрес практики в Гестхахте'}
                </span>
                <p className="font-semibold text-stone-900 text-sm">
                  Gerhart-Hauptmann-Weg 31
                </p>
                <p className="text-xs text-stone-500">21502 Geesthacht</p>
                <p className="text-xs text-stone-400 pt-1">
                  {language === 'de'
                    ? 'Praxisräume & Betreuung im Herzogtum Lauenburg'
                    : 'Кабинет и патронаж в округе Лауэнбург'}
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-2xs space-y-1">
                <span className="text-2xs font-semibold uppercase tracking-wider text-emerald-700">
                  {language === 'de' ? 'Mobile Hausbesuche Hamburg' : 'Выездной патронаж Гамбург'}
                </span>
                <p className="font-semibold text-stone-900 text-sm">
                  {language === 'de' ? 'Hausbesuche direkt bei Ihnen zu Hause' : 'Визиты на дом к маме и малышу'}
                </p>
                <p className="text-xs text-stone-500">Hamburg Ost & Bergedorf</p>
                <p className="text-xs text-stone-400 pt-1">
                  {language === 'de'
                    ? 'Hausbesuche in Billstedt, Bergedorf, Horn, Wandsbek, Hamm u.v.m.'
                    : 'Выезды на дом в районы Billstedt, Bergedorf, Horn, Wandsbek и др.'}
                </p>
              </div>
            </div>

            <div className="p-4 bg-amber-50/60 rounded-xl border border-amber-200/60 text-xs text-stone-700 space-y-1">
              <p className="font-medium text-stone-900">
                {language === 'de' ? 'Hausbesuchs-Garantie:' : 'Гарантия выезда на дом:'}
              </p>
              <p>
                {language === 'de'
                  ? 'Sie müssen nach der Entbindung nicht zu mir fahren: Im Wochenbett komme ich in den ersten Tagen täglich zu Ihnen nach Hause.'
                  : 'После родов вам не нужно никуда ехать: в первые дни я сама ежедневно приезжаю к вам домой.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
