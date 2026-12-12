import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import {
  CITY_PRESETS,
  CityPreset,
  DAILY_DUAS,
  LocationRegionGroup,
} from '../../data/islamicContent';

const REGION_GROUPS: LocationRegionGroup[] = [
  'Kerala (All 14 Districts)',
  'Indian States & Union Territories',
  'GCC & Global Cities',
];

const KHATAM_STORAGE_KEY = 'noorspace_ramadan_juz_tracker';

export const RamadanCornerSection: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<CityPreset>(CITY_PRESETS[0]);
  const [timings, setTimings] = useState<{ Imsak: string; Fajr: string; Maghrib: string } | null>(
    null
  );
  const [hijriLabel, setHijriLabel] = useState<string>('');
  const [completedJuz, setCompletedJuz] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(KHATAM_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as number[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KHATAM_STORAGE_KEY, JSON.stringify(completedJuz));
    } catch {}
  }, [completedJuz]);

  useEffect(() => {
    const controller = new AbortController();
    fetch(
      `https://api.aladhan.com/v1/timings?latitude=${selectedCity.lat}&longitude=${selectedCity.lon}&method=${selectedCity.method}`,
      { signal: controller.signal }
    )
      .then((r) => r.json())
      .then((json) => {
        if (json.code === 200 && json.data) {
          setTimings({
            Imsak: json.data.timings.Imsak,
            Fajr: json.data.timings.Fajr,
            Maghrib: json.data.timings.Maghrib,
          });
          setHijriLabel(
            `${json.data.date.hijri.day} ${json.data.date.hijri.month.en} ${json.data.date.hijri.year} AH`
          );
        }
      })
      .catch(() => {});

    return () => controller.abort();
  }, [selectedCity]);

  const toggleJuz = (juz: number) => {
    setCompletedJuz((prev) =>
      prev.includes(juz) ? prev.filter((j) => j !== juz) : [...prev, juz].sort((a, b) => a - b)
    );
  };

  const ramadanDuas = DAILY_DUAS.filter((d) => d.category === 'Ramadan');

  return (
    <div className="space-y-8">
      {/* Header & Live Suhoor/Iftar Timings */}
      <div className="rounded-2xl bg-gradient-to-br from-[#03261A] via-[#063A29] to-[#041D15] text-white p-6 sm:p-8 border border-[#D4AF37]/30 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
              Ramadan Corner · റമദാൻ പ്രത്യേക വിഭാഗം
            </p>
            <h2 className="font-malayalam mt-1.5 text-2xl sm:text-3xl font-bold text-white">
              അത്താഴം, ഇഫ്താർ &amp; ഖുർആൻ ഖത്തം പ്ലാനർ
            </h2>
            {hijriLabel && (
              <p className="mt-1 text-xs sm:text-sm text-emerald-100/80">{hijriLabel}</p>
            )}
          </div>

          <select
            aria-label="Select city for Suhoor and Iftar timings"
            value={selectedCity.label}
            onChange={(e) => {
              const found = CITY_PRESETS.find((c) => c.label === e.target.value);
              if (found) setSelectedCity(found);
            }}
            className="min-h-[40px] px-3 rounded-lg bg-[#0A2F22] border border-[#D4AF37]/35 text-sm text-white"
          >
            {REGION_GROUPS.map((group) => (
              <optgroup key={group} label={group}>
                {CITY_PRESETS.filter((c) => c.region === group).map((city) => (
                  <option key={city.label} value={city.label}>
                    {city.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl bg-white/8 border border-white/10 p-4">
            <p className="text-xs text-emerald-100/75">Imsak (അത്താഴ അവസാനം)</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-[#F2D57E]">
              {timings ? timings.Imsak : '--:--'}
            </p>
          </div>
          <div className="rounded-xl bg-white/8 border border-white/10 p-4">
            <p className="text-xs text-emerald-100/75">Fajr (സുബ്ഹ്)</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-white">
              {timings ? timings.Fajr : '--:--'}
            </p>
          </div>
          <div className="rounded-xl bg-white/8 border border-white/10 p-4">
            <p className="text-xs text-emerald-100/75">Iftar / Maghrib (നോമ്പ് തുറ)</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-[#F2D57E]">
              {timings ? timings.Maghrib : '--:--'}
            </p>
          </div>
        </div>
      </div>

      {/* Ramadan Duas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ramadanDuas.map((dua) => (
          <article
            key={dua.id}
            className="rounded-xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-5 sm:p-6 space-y-3"
          >
            <div>
              <h3 className="font-malayalam text-base font-semibold text-emerald-950 dark:text-[#F4F7F5]">
                {dua.titleMl}
              </h3>
              <p className="text-xs text-emerald-900/60 dark:text-emerald-200/60">
                {dua.titleEn} · {dua.reference}
              </p>
            </div>

            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-right text-xl sm:text-2xl leading-[2.2] text-emerald-900 dark:text-[#E5C158]"
            >
              {dua.arabic}
            </p>

            <p className="font-malayalam text-sm leading-relaxed text-emerald-950/85 dark:text-emerald-100/85">
              {dua.malayalam}
            </p>
          </article>
        ))}
      </div>

      {/* 30 Juz Quran Khatam Tracker */}
      <section className="rounded-2xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-semibold text-emerald-950 dark:text-[#F4F7F5]">
              30-Juz Quran Khatam Tracker
            </h3>
            <p className="font-malayalam text-sm text-emerald-900/70 dark:text-emerald-200/70">
              റമദാനിൽ 30 ജുസ്ഉകളും പൂർത്തിയാക്കാൻ ഓരോ ജുസ്ഉം അടയാളപ്പെടുത്തുക
            </p>
          </div>
          <p className="text-sm font-semibold tabular-nums text-emerald-800 dark:text-[#E5C158]">
            {completedJuz.length} / 30 Juz Completed
          </p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-10 gap-2.5">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((juz) => {
            const done = completedJuz.includes(juz);
            return (
              <button
                key={juz}
                type="button"
                onClick={() => toggleJuz(juz)}
                aria-pressed={done}
                className={`min-h-[44px] rounded-xl border text-xs font-semibold tabular-nums inline-flex items-center justify-center gap-1 transition-colors ${
                  done
                    ? 'bg-emerald-800 text-white border-emerald-800 dark:bg-[#D4AF37] dark:text-[#04120C] dark:border-[#D4AF37]'
                    : 'bg-[#F7FAF8] dark:bg-[#102A20] border-emerald-950/10 dark:border-emerald-200/15 text-emerald-950 dark:text-emerald-100 hover:border-[#B48327]/50'
                }`}
              >
                {done && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>Juz {juz}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
