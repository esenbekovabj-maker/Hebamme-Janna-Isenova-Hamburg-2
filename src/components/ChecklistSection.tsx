import React, { useState } from 'react';
import { CheckSquare, Square, RotateCcw, Heart, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface ChecklistSectionProps {
  language: Language;
}

export const ChecklistSection: React.FC<ChecklistSectionProps> = ({ language }) => {
  const t = translations[language];
  const [filter, setFilter] = useState<'all' | 'mama' | 'baby' | 'hospital'>('all');
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const resetAll = () => {
    setCheckedIds({});
  };

  const filteredItems = t.checklist.items.filter((item) => {
    if (filter === 'all') return true;
    return item.cat === filter;
  });

  const checkedCount = Object.values(checkedIds).filter(Boolean).length;
  const totalCount = t.checklist.items.length;
  const progressPercent = Math.round((checkedCount / totalCount) * 100);

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-semibold tracking-wider uppercase text-amber-900/80 mb-2">
              {language === 'de' ? 'Praktische Vorbereitung' : 'Спокойная подготовка'}
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-stone-900 font-normal tracking-tight">
              {t.checklist.title}
            </h2>
            <p className="mt-2 text-base text-stone-600 font-light">
              {t.checklist.subtitle}
            </p>
          </div>

          {/* Progress Tracker */}
          <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 shrink-0 min-w-[220px]">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-700 mb-1.5">
              <span>{language === 'de' ? 'Ihr Vorbereitungsstand:' : 'Готовность вещей:'}</span>
              <span className="tabular-nums font-mono text-amber-900">
                {checkedCount} / {totalCount} ({progressPercent}%)
              </span>
            </div>
            <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-amber-400 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Filter Tabs & Reset */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-stone-100">
          <div className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-xl">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                filter === 'all'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {t.checklist.filterAll}
            </button>
            <button
              type="button"
              onClick={() => setFilter('mama')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                filter === 'mama'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {t.checklist.filterMama}
            </button>
            <button
              type="button"
              onClick={() => setFilter('baby')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                filter === 'baby'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {t.checklist.filterBaby}
            </button>
            <button
              type="button"
              onClick={() => setFilter('hospital')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                filter === 'hospital'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {t.checklist.filterHospital}
            </button>
          </div>

          {checkedCount > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-800 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === 'de' ? 'Häkchen zurücksetzen' : 'Сбросить отметки'}</span>
            </button>
          )}
        </div>

        {/* Checklist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredItems.map((item) => {
            const isChecked = !!checkedIds[item.id];
            return (
              <div
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 select-none ${
                  isChecked
                    ? 'bg-amber-50/40 border-amber-300/80 text-stone-500'
                    : 'bg-stone-50/60 hover:bg-stone-100/70 border-stone-200 text-stone-800'
                }`}
              >
                <div className="mt-0.5 shrink-0 text-amber-800">
                  {isChecked ? (
                    <CheckCircle2 className="w-5 h-5 text-amber-700 fill-amber-100" />
                  ) : (
                    <Square className="w-5 h-5 text-stone-400" />
                  )}
                </div>
                <div className="flex-1">
                  <span
                    className={`text-sm leading-relaxed ${
                      isChecked ? 'line-through text-stone-400' : 'text-stone-800'
                    }`}
                  >
                    {item.text}
                  </span>
                  <div className="text-2xs text-stone-400 uppercase tracking-wider font-semibold mt-1">
                    {item.cat === 'mama'
                      ? 'Mama'
                      : item.cat === 'baby'
                      ? 'Baby'
                      : 'Kliniktasche'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-stone-500 text-center font-light">
          {t.checklist.downloadHint}
        </p>
      </div>
    </section>
  );
};
