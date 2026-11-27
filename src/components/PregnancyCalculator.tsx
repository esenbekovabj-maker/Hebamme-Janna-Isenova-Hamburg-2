import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle, ArrowRight, Info } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface PregnancyCalculatorProps {
  language: Language;
  onSetDueDateForBooking: (dateStr: string) => void;
}

export const PregnancyCalculator: React.FC<PregnancyCalculatorProps> = ({
  language,
  onSetDueDateForBooking,
}) => {
  const t = translations[language];
  const [calculationMode, setCalculationMode] = useState<'dueDate' | 'period'>('dueDate');

  // Default to a realistic due date ~4 months from now
  const defaultFutureDate = () => {
    const d = new Date();
    d.setMonth(d.getMonth() + 4);
    return d.toISOString().split('T')[0];
  };

  const [inputDate, setInputDate] = useState<string>(defaultFutureDate());
  const [calcResult, setCalcResult] = useState<{
    currentWeek: number;
    currentDay: number;
    trimester: number;
    daysRemaining: number;
    calculatedDueDate: string;
  } | null>(null);

  const handleCalculate = () => {
    if (!inputDate) return;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let dueDateObj: Date;

    if (calculationMode === 'dueDate') {
      dueDateObj = new Date(inputDate);
    } else {
      // Last menstrual period + 280 days (Naegele's rule approximation)
      dueDateObj = new Date(inputDate);
      dueDateObj.setDate(dueDateObj.getDate() + 280);
    }

    const diffTime = dueDateObj.getTime() - today.getTime();
    const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Total pregnancy duration is 280 days
    const totalDaysPassed = 280 - daysRemaining;
    const clampedDaysPassed = Math.max(0, Math.min(294, totalDaysPassed));

    const currentWeek = Math.floor(clampedDaysPassed / 7) + 1;
    const currentDay = clampedDaysPassed % 7;

    let trimester = 1;
    if (currentWeek > 27) {
      trimester = 3;
    } else if (currentWeek > 13) {
      trimester = 2;
    }

    setCalcResult({
      currentWeek: Math.min(42, Math.max(1, currentWeek)),
      currentDay,
      trimester,
      daysRemaining: Math.max(0, daysRemaining),
      calculatedDueDate: dueDateObj.toISOString().split('T')[0],
    });
  };

  // Run calculation on initial render or when date changes
  React.useEffect(() => {
    handleCalculate();
  }, [inputDate, calculationMode]);

  return (
    <section id="rechner" className="py-16 lg:py-24 bg-stone-100/60 border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-900/80 mb-2">
            {language === 'de' ? 'Praktisches Hebammen-Tool' : 'Полезный инструмент для мам'}
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-stone-900 font-normal tracking-tight">
            {t.calculator.title}
          </h2>
          <p className="mt-3 text-base text-stone-600 font-light">
            {t.calculator.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Input Panel */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm space-y-6">
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                {t.calculator.labelMethod}
              </label>
              {/* Segmented control for calculation mode */}
              <div className="grid grid-cols-2 gap-1 bg-stone-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setCalculationMode('dueDate')}
                  className={`py-2 px-3 text-xs font-medium rounded-lg transition-all text-center whitespace-nowrap truncate ${
                    calculationMode === 'dueDate'
                      ? 'bg-white text-stone-900 shadow-xs font-semibold'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {t.calculator.methodDueDate}
                </button>
                <button
                  type="button"
                  onClick={() => setCalculationMode('period')}
                  className={`py-2 px-3 text-xs font-medium rounded-lg transition-all text-center whitespace-nowrap truncate ${
                    calculationMode === 'period'
                      ? 'bg-white text-stone-900 shadow-xs font-semibold'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {t.calculator.methodPeriod}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1.5">
                {t.calculator.selectDate}
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={inputDate}
                  onChange={(e) => setInputDate(e.target.value)}
                  className="w-full px-4 py-3 border border-stone-300 rounded-xl text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-amber-300 focus:border-amber-400 text-sm bg-stone-50/50"
                />
              </div>
            </div>

            <div className="p-4 bg-amber-50/60 border border-amber-200/60 rounded-xl flex items-start gap-3 text-xs text-stone-700">
              <Info className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
              <p>{t.calculator.earlyBookingTip}</p>
            </div>

            {calcResult && (
              <button
                type="button"
                onClick={() => onSetDueDateForBooking(calcResult.calculatedDueDate)}
                className="w-full py-3 px-4 bg-amber-200 hover:bg-amber-300 text-stone-900 text-xs sm:text-sm font-medium rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>
                  {language === 'de'
                    ? 'Betreuung für diesen Geburtstermin anfragen'
                    : 'Запросить ведение на эту дату родов'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Result & Timeline Panel */}
          <div className="lg:col-span-7 space-y-6">
            {calcResult && (
              <>
                {/* Result Scoreboard Cards */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white p-5 rounded-2xl border border-stone-200 text-center space-y-1">
                    <p className="text-xs text-stone-500 font-medium uppercase tracking-wider">
                      {t.calculator.currentWeek}
                    </p>
                    <p className="text-2xl sm:text-3xl font-serif-display font-semibold text-stone-900 tabular-nums">
                      {calcResult.currentWeek}. SSW
                    </p>
                    <p className="text-xs text-stone-400">
                      {calcResult.currentWeek - 1}W + {calcResult.currentDay}T
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-stone-200 text-center space-y-1">
                    <p className="text-xs text-stone-500 font-medium uppercase tracking-wider">
                      {t.calculator.trimester}
                    </p>
                    <p className="text-2xl sm:text-3xl font-serif-display font-semibold text-amber-900 tabular-nums">
                      {calcResult.trimester}.
                    </p>
                    <p className="text-xs text-stone-400">
                      {calcResult.trimester === 1
                        ? '1–13. SSW'
                        : calcResult.trimester === 2
                        ? '14–27. SSW'
                        : '28–40. SSW'}
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-stone-200 text-center space-y-1">
                    <p className="text-xs text-stone-500 font-medium uppercase tracking-wider truncate">
                      {t.calculator.daysLeft}
                    </p>
                    <p className="text-2xl sm:text-3xl font-serif-display font-semibold text-stone-900 tabular-nums">
                      {calcResult.daysRemaining}
                    </p>
                    <p className="text-xs text-stone-400">ET: {calcResult.calculatedDueDate}</p>
                  </div>
                </div>

                {/* Hebammen Milestones Timeline */}
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 space-y-6">
                  <h3 className="font-serif-display text-xl font-medium text-stone-900">
                    {t.calculator.timelineTitle}
                  </h3>

                  <div className="space-y-4">
                    {t.calculator.milestones.map((milestone, idx) => {
                      const isReached = calcResult.currentWeek >= milestone.week;
                      const isCurrent =
                        calcResult.currentWeek >= milestone.week - 2 &&
                        calcResult.currentWeek <= milestone.week + 2;

                      return (
                        <div
                          key={idx}
                          className={`flex items-start gap-4 p-3.5 rounded-xl transition-colors ${
                            isCurrent
                              ? 'bg-amber-50/80 border border-amber-200'
                              : 'hover:bg-stone-50 border border-transparent'
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono text-xs font-semibold shrink-0 ${
                              isReached
                                ? 'bg-amber-200 text-stone-900'
                                : 'bg-stone-100 text-stone-500'
                            }`}
                          >
                            {milestone.week}.W
                          </div>

                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-semibold text-stone-900">
                                {milestone.title}
                              </h4>
                              {isCurrent && (
                                <span className="text-2xs font-medium px-2 py-0.5 bg-amber-200/90 text-stone-900 rounded-md">
                                  {language === 'de' ? 'Aktuelle Phase' : 'Текущий этап'}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-stone-600 leading-relaxed">
                              {milestone.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
