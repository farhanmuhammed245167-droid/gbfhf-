import React, { useEffect, useState } from 'react';
import { RotateCcw, Undo2 } from 'lucide-react';
import { TASBEEH_PRESETS, TasbeehPreset } from '../../data/islamicContent';

const STORAGE_KEY = 'noorspace_tasbeeh_state';

interface TasbeehSavedState {
  presetId: string;
  count: number;
  cycles: number;
  totalLifetime: number;
  target: number;
}

export const DigitalTasbeehSection: React.FC = () => {
  const [state, setState] = useState<TasbeehSavedState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as TasbeehSavedState;
    } catch {}
    return {
      presetId: TASBEEH_PRESETS[0].id,
      count: 0,
      cycles: 0,
      totalLifetime: 0,
      target: 33,
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  const activePreset: TasbeehPreset =
    TASBEEH_PRESETS.find((p) => p.id === state.presetId) ?? TASBEEH_PRESETS[0];

  const handleTap = () => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(15);
    }
    setState((prev) => {
      const nextCount = prev.count + 1;
      if (prev.target > 0 && nextCount >= prev.target) {
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
          navigator.vibrate([30, 40, 30]);
        }
        return {
          ...prev,
          count: 0,
          cycles: prev.cycles + 1,
          totalLifetime: prev.totalLifetime + 1,
        };
      }
      return {
        ...prev,
        count: nextCount,
        totalLifetime: prev.totalLifetime + 1,
      };
    });
  };

  const handleUndo = () => {
    setState((prev) => {
      if (prev.count <= 0) return prev;
      return {
        ...prev,
        count: prev.count - 1,
        totalLifetime: Math.max(0, prev.totalLifetime - 1),
      };
    });
  };

  const handleResetCurrent = () => {
    setState((prev) => ({
      ...prev,
      count: 0,
      cycles: 0,
    }));
  };

  const handleSelectPreset = (preset: TasbeehPreset) => {
    setState((prev) => ({
      ...prev,
      presetId: preset.id,
      count: 0,
      target: preset.defaultTarget,
    }));
  };

  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const ratio = state.target > 0 ? Math.min(1, state.count / state.target) : 0;
  const dashOffset = circumference * (1 - ratio);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Dhikr Selector Column */}
      <div className="lg:col-span-5 space-y-3">
        <h2 className="font-display text-2xl font-semibold text-emerald-950 dark:text-[#F4F7F5]">
          Select Dhikr · ദിക്ർ തിരഞ്ഞെടുക്കുക
        </h2>
        <div className="space-y-2.5">
          {TASBEEH_PRESETS.map((preset) => {
            const active = preset.id === activePreset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`w-full text-left rounded-xl border p-4 flex items-center justify-between gap-4 transition-colors ${
                  active
                    ? 'border-emerald-700/60 dark:border-[#D4AF37]/60 bg-[#F4FAF6] dark:bg-[#0E261D]'
                    : 'border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] hover:border-[#B48327]/45'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-emerald-950 dark:text-[#F4F7F5]">
                    {preset.transliteration}
                  </p>
                  <p className="font-malayalam text-xs text-emerald-900/70 dark:text-emerald-200/70 mt-0.5 truncate">
                    {preset.malayalam}
                  </p>
                </div>
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic-title text-xl text-emerald-900 dark:text-[#E5C158] shrink-0"
                >
                  {preset.arabic}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Counter Card */}
      <div className="lg:col-span-7 rounded-2xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-6 sm:p-10 text-center">
        <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-3xl sm:text-4xl text-emerald-900 dark:text-[#E5C158] leading-relaxed"
        >
          {activePreset.arabic}
        </p>
        <p className="mt-2 text-base font-semibold text-emerald-950 dark:text-[#F4F7F5]">
          {activePreset.transliteration}
        </p>
        <p className="font-malayalam text-sm text-emerald-900/70 dark:text-emerald-200/70">
          {activePreset.malayalam}
        </p>

        {/* Target Selector */}
        <div className="mt-6 inline-flex items-center gap-1 p-1 rounded-xl bg-emerald-950/[0.05] dark:bg-[#0D251C] border border-emerald-950/10 dark:border-emerald-200/10">
          {[33, 99, 100, 0].map((targetVal) => (
            <button
              key={targetVal}
              type="button"
              onClick={() => setState((prev) => ({ ...prev, target: targetVal, count: 0 }))}
              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium tabular-nums transition-colors ${
                state.target === targetVal
                  ? 'bg-white dark:bg-[#173D2E] text-emerald-950 dark:text-white shadow-sm'
                  : 'text-emerald-900/70 dark:text-emerald-200/70 hover:text-emerald-950 dark:hover:text-white'
              }`}
            >
              {targetVal === 0 ? 'Unlimited' : `Target ${targetVal}`}
            </button>
          ))}
        </div>

        {/* Circular Tap Counter */}
        <div className="my-8 flex justify-center">
          <button
            type="button"
            onClick={handleTap}
            aria-label={`Count Tasbeeh, current count ${state.count}`}
            className="relative w-48 h-48 sm:w-52 sm:h-52 rounded-full flex flex-col items-center justify-center bg-[#F7FAF8] dark:bg-[#0F281E] hover:bg-[#EFF6F2] dark:hover:bg-[#143427] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:focus-visible:ring-[#D4AF37]"
          >
            <svg
              viewBox="0 0 200 200"
              className="absolute inset-0 w-full h-full -rotate-90"
              aria-hidden="true"
            >
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="7"
                className="text-emerald-950/10 dark:text-emerald-200/10"
              />
              {state.target > 0 && (
                <circle
                  cx="100"
                  cy="100"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="text-emerald-700 dark:text-[#D4AF37] transition-all duration-150"
                />
              )}
            </svg>

            <span className="relative z-10 text-5xl font-bold tabular-nums text-emerald-950 dark:text-white">
              {state.count}
            </span>
            <span className="relative z-10 mt-1 text-xs font-medium text-emerald-900/65 dark:text-emerald-200/70">
              {state.target > 0 ? `of ${state.target} · Tap to Count` : 'Tap to Count'}
            </span>
          </button>
        </div>

        {/* Stats & Controls */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-emerald-900/75 dark:text-emerald-200/75 tabular-nums pb-6 border-b border-emerald-950/10 dark:border-emerald-200/10">
          <span>
            Completed Cycles:{' '}
            <strong className="text-emerald-950 dark:text-[#E5C158]">{state.cycles}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Total Dhikr:{' '}
            <strong className="text-emerald-950 dark:text-[#E5C158]">{state.totalLifetime}</strong>
          </span>
        </div>

        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleUndo}
            disabled={state.count <= 0}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border border-emerald-950/15 dark:border-emerald-200/15 text-emerald-900 dark:text-emerald-100 hover:bg-emerald-950/5 dark:hover:bg-white/5 disabled:opacity-40 transition-colors"
          >
            <Undo2 className="w-4 h-4" aria-hidden="true" />
            <span>Undo</span>
          </button>
          <button
            type="button"
            onClick={handleResetCurrent}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border border-emerald-950/15 dark:border-emerald-200/15 text-emerald-900 dark:text-emerald-100 hover:bg-emerald-950/5 dark:hover:bg-white/5 transition-colors"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset Counter</span>
          </button>
        </div>
      </div>
    </div>
  );
};
