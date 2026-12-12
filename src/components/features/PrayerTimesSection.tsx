import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  LocateFixed,
  RefreshCw,
  Search,
} from 'lucide-react';
import { CITY_PRESETS, CityPreset, LocationRegionGroup } from '../../data/islamicContent';

interface AladhanTimings {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
  Imsak: string;
}

interface AladhanDayData {
  timings: AladhanTimings;
  date: {
    readable: string;
    gregorian: {
      date: string; // DD-MM-YYYY
      day: string;
      weekday: { en: string };
      month: { number: number; en: string };
      year: string;
    };
    hijri: {
      day: string;
      month: { en: string; ar: string };
      year: string;
    };
  };
  meta: {
    timezone: string;
    method: { name: string };
  };
}

type ActiveLocation =
  | { kind: 'preset'; preset: CityPreset }
  | { kind: 'custom'; city: string; country: string; label: string; method: number }
  | { kind: 'gps'; lat: number; lon: number; label: string };

const LOCATION_STORAGE_KEY = 'noorspace_prayer_location_v1';

const REGION_GROUPS: LocationRegionGroup[] = [
  'Kerala (All 14 Districts)',
  'Indian States & Union Territories',
  'GCC & Global Cities',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function shiftIsoDate(isoDate: string, deltaDays: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d + deltaDays);
  const ny = dt.getFullYear();
  const nm = String(dt.getMonth() + 1).padStart(2, '0');
  const nd = String(dt.getDate()).padStart(2, '0');
  return `${ny}-${nm}-${nd}`;
}

function shiftIsoMonth(isoDate: string, deltaMonths: number): string {
  const [y, m] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1 + deltaMonths, 1);
  const ny = dt.getFullYear();
  const nm = String(dt.getMonth() + 1).padStart(2, '0');
  return `${ny}-${nm}-01`;
}

function isoToGregorianDdMmYyyy(isoDate: string): string {
  const [y, m, d] = isoDate.split('-');
  return `${d}-${m}-${y}`;
}

function gregorianToIso(ddMmYyyy: string): string {
  const [d, m, y] = ddMmYyyy.split('-');
  return `${y}-${m}-${d}`;
}

function format12Hour(time24: string): string {
  const clean = time24.split(' ')[0];
  const [hStr, mStr] = clean.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return time24;
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

function getNextPrayerInfo(
  timings: AladhanTimings,
  nowMs: number
): { key: keyof AladhanTimings; countdown: string } {
  const now = new Date(nowMs);
  const nowSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
  const order: Array<keyof AladhanTimings> = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

  for (const key of order) {
    const [h, m] = timings[key].split(' ')[0].split(':').map(Number);
    const targetSeconds = h * 3600 + m * 60;
    if (targetSeconds > nowSeconds) {
      const diff = targetSeconds - nowSeconds;
      const hrs = Math.floor(diff / 3600);
      const mins = Math.floor((diff % 3600) / 60);
      const secs = diff % 60;
      return {
        key,
        countdown: `${hrs}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`,
      };
    }
  }

  const [fh, fm] = timings.Fajr.split(' ')[0].split(':').map(Number);
  const diff = 24 * 3600 - nowSeconds + fh * 3600 + fm * 60;
  const hrs = Math.floor(diff / 3600);
  const mins = Math.floor((diff % 3600) / 60);
  const secs = diff % 60;
  return {
    key: 'Fajr',
    countdown: `${hrs}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`,
  };
}

function loadSavedLocation(): ActiveLocation {
  try {
    const raw = localStorage.getItem(LOCATION_STORAGE_KEY);
    if (!raw) return { kind: 'preset', preset: CITY_PRESETS[0] };
    const parsed = JSON.parse(raw) as ActiveLocation;
    if (parsed.kind === 'preset' && parsed.preset?.label) {
      const match = CITY_PRESETS.find((c) => c.label === parsed.preset.label);
      return { kind: 'preset', preset: match ?? CITY_PRESETS[0] };
    }
    if (parsed.kind === 'custom' && parsed.city && parsed.country) {
      return parsed;
    }
    if (parsed.kind === 'gps' && typeof parsed.lat === 'number' && typeof parsed.lon === 'number') {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return { kind: 'preset', preset: CITY_PRESETS[0] };
}

const monthlyCalendarCache = new Map<string, AladhanDayData[]>();

export const PrayerTimesSection: React.FC = () => {
  const [location, setLocation] = useState<ActiveLocation>(() => loadSavedLocation());
  const [customCityInput, setCustomCityInput] = useState('');
  const [customCountryInput, setCustomCountryInput] = useState('India');

  const [todayIso, setTodayIso] = useState<string>(() => getTodayIso());
  const [selectedDateIso, setSelectedDateIso] = useState<string>(() => getTodayIso());
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  const [monthDays, setMonthDays] = useState<AladhanDayData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  const isViewingToday = selectedDateIso === todayIso;
  const [yearStr, monthStr] = selectedDateIso.split('-');

  // Persist selected location
  useEffect(() => {
    try {
      localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(location));
    } catch {
      // ignore
    }
  }, [location]);

  // Automatic clock + midnight rollover detector so every day's prayer times update automatically
  useEffect(() => {
    const checkDateRollover = () => {
      const currentToday = getTodayIso();
      setTodayIso((prevToday) => {
        if (prevToday !== currentToday) {
          setSelectedDateIso((prevSelected) =>
            prevSelected === prevToday ? currentToday : prevSelected
          );
          return currentToday;
        }
        return prevToday;
      });
      setNowMs(Date.now());
    };

    const interval = window.setInterval(checkDateRollover, 1000);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        checkDateRollover();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const locationLabel =
    location.kind === 'preset'
      ? location.preset.label
      : location.kind === 'custom'
        ? location.label
        : location.label;

  const locationCacheKey = useMemo(() => {
    if (location.kind === 'preset') {
      return `preset:${location.preset.lat.toFixed(4)},${location.preset.lon.toFixed(4)}:${location.preset.method}:${yearStr}-${monthStr}`;
    }
    if (location.kind === 'gps') {
      return `gps:${location.lat.toFixed(3)},${location.lon.toFixed(3)}:${yearStr}-${monthStr}`;
    }
    return `city:${location.city.toLowerCase()}:${location.country.toLowerCase()}:${location.method}:${yearStr}-${monthStr}`;
  }, [location, yearStr, monthStr]);

  // Fetch full month calendar (all 28–31 days) for the active location + (year, month)
  useEffect(() => {
    const cached = monthlyCalendarCache.get(locationCacheKey);
    if (cached && reloadNonce === 0) {
      setMonthDays(cached);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    let url = '';
    if (location.kind === 'preset') {
      url = `https://api.aladhan.com/v1/calendar/${yearStr}/${Number(monthStr)}?latitude=${
        location.preset.lat
      }&longitude=${location.preset.lon}&method=${location.preset.method}`;
    } else if (location.kind === 'gps') {
      url = `https://api.aladhan.com/v1/calendar/${yearStr}/${Number(monthStr)}?latitude=${
        location.lat
      }&longitude=${location.lon}&method=1`;
    } else {
      url = `https://api.aladhan.com/v1/calendarByCity/${yearStr}/${Number(
        monthStr
      )}?city=${encodeURIComponent(location.city)}&country=${encodeURIComponent(
        location.country
      )}&method=${location.method}`;
    }

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (json.code !== 200 || !Array.isArray(json.data) || json.data.length === 0) {
          throw new Error('Could not find prayer times for that city/state.');
        }
        const days = json.data as AladhanDayData[];
        monthlyCalendarCache.set(locationCacheKey, days);
        setMonthDays(days);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(
          err instanceof Error
            ? err.message
            : 'Could not load live prayer times. Please check your connection and retry.'
        );
        setLoading(false);
      });

    return () => controller.abort();
  }, [locationCacheKey, location, yearStr, monthStr, reloadNonce]);

  const activeDayData: AladhanDayData | null = useMemo(() => {
    if (monthDays.length === 0) return null;
    const targetDdMmYyyy = isoToGregorianDdMmYyyy(selectedDateIso);
    return (
      monthDays.find((d) => d.date.gregorian.date === targetDdMmYyyy) ?? monthDays[0] ?? null
    );
  }, [monthDays, selectedDateIso]);

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          kind: 'gps',
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
          label: `GPS (${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°)`,
        });
      },
      () => {
        setError('Location access denied. Please choose any state/district below.');
        setLoading(false);
      }
    );
  };

  const handleCustomLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const city = customCityInput.trim();
    const country = customCountryInput.trim() || 'India';
    if (!city) return;
    setLocation({
      kind: 'custom',
      city,
      country,
      label: `${city}, ${country}`,
      method: country.toLowerCase() === 'india' ? 1 : 3,
    });
  };

  const prayerRows: Array<{
    key: keyof AladhanTimings;
    labelEn: string;
    labelMl: string;
  }> = [
    { key: 'Fajr', labelEn: 'Fajr', labelMl: 'സുബ്ഹ് (ഫജ്‌ർ)' },
    { key: 'Sunrise', labelEn: 'Sunrise', labelMl: 'സൂര്യോദയം' },
    { key: 'Dhuhr', labelEn: 'Dhuhr', labelMl: 'ളുഹ്ർ' },
    { key: 'Asr', labelEn: 'Asr', labelMl: 'അസ്ർ' },
    { key: 'Maghrib', labelEn: 'Maghrib', labelMl: 'മഗ്‌രിബ്' },
    { key: 'Isha', labelEn: 'Isha', labelMl: 'ഇശാഅ്' },
  ];

  const nextPrayerInfo =
    activeDayData && isViewingToday ? getNextPrayerInfo(activeDayData.timings, nowMs) : null;

  return (
    <div className="space-y-6">
      {/* Location, All States Selector & Daily Date Switcher */}
      <div className="rounded-2xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-emerald-950 dark:text-[#F4F7F5]">
              Prayer Times · നമസ്കാര സമയം
            </h2>
            {activeDayData ? (
              <p className="mt-1 text-xs sm:text-sm text-emerald-900/75 dark:text-emerald-200/75">
                <strong>{locationLabel}</strong> <span aria-hidden="true">·</span>{' '}
                {activeDayData.date.gregorian.weekday.en}, {activeDayData.date.readable}{' '}
                <span aria-hidden="true">·</span> {activeDayData.date.hijri.day}{' '}
                {activeDayData.date.hijri.month.en} {activeDayData.date.hijri.year} AH
              </p>
            ) : (
              <p className="mt-1 text-xs sm:text-sm text-emerald-900/70 dark:text-emerald-200/70">
                Loading live prayer schedule...
              </p>
            )}
            {nextPrayerInfo && (
              <p className="mt-1 text-xs font-semibold text-emerald-800 dark:text-[#E5C158] tabular-nums">
                Next: {nextPrayerInfo.key} in {nextPrayerInfo.countdown} · Auto-updates daily at midnight
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label htmlFor="prayer-city-select" className="sr-only">
              Select State, District or City
            </label>
            <select
              id="prayer-city-select"
              value={location.kind === 'preset' ? location.preset.label : 'custom'}
              onChange={(e) => {
                const found = CITY_PRESETS.find((c) => c.label === e.target.value);
                if (found) {
                  setLocation({ kind: 'preset', preset: found });
                }
              }}
              className="min-h-[40px] max-w-full px-3 rounded-lg border border-emerald-950/15 dark:border-emerald-200/15 bg-[#F7FAF8] dark:bg-[#102A20] text-sm text-emerald-950 dark:text-emerald-50"
            >
              {location.kind !== 'preset' && <option value="custom">{location.label}</option>}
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

            <button
              type="button"
              onClick={handleUseGps}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-emerald-800 hover:bg-emerald-900 text-white dark:bg-[#D4AF37] dark:hover:bg-[#E5C158] dark:text-[#04120C] transition-colors whitespace-nowrap"
            >
              <LocateFixed className="w-4 h-4" aria-hidden="true" />
              <span>Use GPS</span>
            </button>
          </div>
        </div>

        {/* Custom Any-City Lookup + Date Navigation Bar */}
        <div className="pt-4 border-t border-emerald-950/10 dark:border-emerald-200/10 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          {/* Search Any Town / State */}
          <form onSubmit={handleCustomLookup} className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search
                className="w-3.5 h-3.5 text-emerald-900/50 dark:text-emerald-200/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={customCityInput}
                onChange={(e) => setCustomCityInput(e.target.value)}
                placeholder="Any city or town (e.g. Tirur, Surat)"
                aria-label="Search any city or town"
                className="min-h-[38px] w-56 pl-8 pr-3 rounded-lg border border-emerald-950/15 dark:border-emerald-200/15 bg-[#F7FAF8] dark:bg-[#102A20] text-xs sm:text-sm text-emerald-950 dark:text-emerald-50"
              />
            </div>
            <input
              type="text"
              value={customCountryInput}
              onChange={(e) => setCustomCountryInput(e.target.value)}
              placeholder="Country (e.g. India)"
              aria-label="Country name"
              className="min-h-[38px] w-32 px-3 rounded-lg border border-emerald-950/15 dark:border-emerald-200/15 bg-[#F7FAF8] dark:bg-[#102A20] text-xs sm:text-sm text-emerald-950 dark:text-emerald-50"
            />
            <button
              type="submit"
              className="min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-emerald-950/15 dark:border-emerald-200/15 text-emerald-950 dark:text-emerald-100 hover:bg-emerald-950/5 dark:hover:bg-white/5 transition-colors"
            >
              Find City
            </button>
          </form>

          {/* Daily Date Stepper (Previous / Date Picker / Today / Next) */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedDateIso((d) => shiftIsoDate(d, -1))}
              className="inline-flex items-center gap-1 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border border-emerald-950/15 dark:border-emerald-200/15 text-emerald-950 dark:text-emerald-100 hover:bg-emerald-950/5 dark:hover:bg-white/5 transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Prev Day</span>
            </button>

            <div className="relative flex items-center">
              <Calendar
                className="w-3.5 h-3.5 text-emerald-900/55 dark:text-emerald-200/55 absolute left-2.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="date"
                aria-label="Select date for prayer times"
                value={selectedDateIso}
                onChange={(e) => {
                  if (e.target.value) setSelectedDateIso(e.target.value);
                }}
                className="min-h-[38px] pl-8 pr-2.5 rounded-lg border border-emerald-950/15 dark:border-emerald-200/15 bg-[#F7FAF8] dark:bg-[#102A20] text-xs sm:text-sm tabular-nums text-emerald-950 dark:text-emerald-50"
              />
            </div>

            {!isViewingToday && (
              <button
                type="button"
                onClick={() => setSelectedDateIso(todayIso)}
                className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-800 text-white dark:bg-[#D4AF37] dark:text-[#04120C]"
              >
                Today
              </button>
            )}

            <button
              type="button"
              onClick={() => setSelectedDateIso((d) => shiftIsoDate(d, 1))}
              className="inline-flex items-center gap-1 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border border-emerald-950/15 dark:border-emerald-200/15 text-emerald-950 dark:text-emerald-100 hover:bg-emerald-950/5 dark:hover:bg-white/5 transition-colors"
            >
              <span>Next Day</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-28 rounded-xl border border-emerald-950/10 dark:border-emerald-200/10 bg-white dark:bg-[#0B1F17] animate-pulse"
            />
          ))}
        </div>
      )}

      {!loading && error && (
        <div
          role="alert"
          className="rounded-xl border border-red-900/20 dark:border-red-400/25 bg-white dark:bg-[#0B1F17] p-6 text-center"
        >
          <p className="text-sm text-red-800 dark:text-red-300">{error}</p>
          <button
            type="button"
            onClick={() => setReloadNonce((n) => n + 1)}
            className="mt-4 inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg text-xs font-medium bg-emerald-800 text-white dark:bg-[#D4AF37] dark:text-[#04120C]"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {!loading && !error && activeDayData && (
        <>
          {/* Selected Day Prayer Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {prayerRows.map((row) => {
              const isNext = nextPrayerInfo?.key === row.key;
              return (
                <article
                  key={row.key}
                  className={`rounded-xl border p-5 flex flex-col justify-between gap-3 transition-colors ${
                    isNext
                      ? 'border-emerald-700/60 dark:border-[#D4AF37]/60 bg-[#03261A] text-white'
                      : 'border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17]'
                  }`}
                >
                  <div>
                    <p
                      className={`text-xs font-medium ${
                        isNext ? 'text-[#E5C158]' : 'text-emerald-900/60 dark:text-emerald-200/60'
                      }`}
                    >
                      {isNext ? 'Next Prayer' : row.labelEn}
                    </p>
                    <h3
                      className={`font-malayalam text-base font-semibold mt-1 ${
                        isNext ? 'text-white' : 'text-emerald-950 dark:text-[#F4F7F5]'
                      }`}
                    >
                      {row.labelMl}
                    </h3>
                  </div>

                  <p
                    className={`text-xl font-bold tabular-nums ${
                      isNext ? 'text-[#F2D57E]' : 'text-emerald-900 dark:text-[#E5C158]'
                    }`}
                  >
                    {format12Hour(activeDayData.timings[row.key])}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Full Monthly Daily Prayer Calendar */}
          <section
            aria-label="Full Monthly Daily Prayer Schedule"
            className="rounded-2xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] overflow-hidden"
          >
            <div className="p-5 sm:p-6 border-b border-emerald-950/10 dark:border-emerald-200/10 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-emerald-950 dark:text-[#F4F7F5]">
                  {activeDayData.date.gregorian.month.en} {activeDayData.date.gregorian.year} · Daily Schedule
                </h3>
                <p className="font-malayalam text-xs sm:text-sm text-emerald-900/70 dark:text-emerald-200/70 mt-0.5">
                  ഈ മാസത്തെ എല്ലാ ദിവസത്തെയും നമസ്കാര സമയങ്ങൾ (ഒരു ദിവസം തിരഞ്ഞെടുക്കാൻ ക്ലിക്ക് ചെയ്യുക)
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedDateIso((d) => shiftIsoMonth(d, -1))}
                  className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium border border-emerald-950/15 dark:border-emerald-200/15 text-emerald-950 dark:text-emerald-100 hover:bg-emerald-950/5 dark:hover:bg-white/5"
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Prev Month</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDateIso((d) => shiftIsoMonth(d, 1))}
                  className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium border border-emerald-950/15 dark:border-emerald-200/15 text-emerald-950 dark:text-emerald-100 hover:bg-emerald-950/5 dark:hover:bg-white/5"
                >
                  <span>Next Month</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#F6FAF7] dark:bg-[#0D241B] text-emerald-900/70 dark:text-emerald-200/70 border-b border-emerald-950/10 dark:border-emerald-200/10">
                    <th className="py-3 px-4 font-semibold">Date</th>
                    <th className="py-3 px-4 font-semibold">Hijri</th>
                    <th className="py-3 px-4 font-semibold">Fajr</th>
                    <th className="py-3 px-4 font-semibold">Sunrise</th>
                    <th className="py-3 px-4 font-semibold">Dhuhr</th>
                    <th className="py-3 px-4 font-semibold">Asr</th>
                    <th className="py-3 px-4 font-semibold">Maghrib</th>
                    <th className="py-3 px-4 font-semibold">Isha</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-950/8 dark:divide-emerald-200/8">
                  {monthDays.map((day) => {
                    const rowIso = gregorianToIso(day.date.gregorian.date);
                    const isSelected = rowIso === selectedDateIso;
                    const isRowToday = rowIso === todayIso;
                    return (
                      <tr
                        key={day.date.gregorian.date}
                        onClick={() => setSelectedDateIso(rowIso)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-emerald-900/10 dark:bg-[#D4AF37]/15 font-semibold text-emerald-950 dark:text-[#F4F7F5]'
                            : 'hover:bg-emerald-950/[0.03] dark:hover:bg-white/[0.03] text-emerald-950/85 dark:text-emerald-100/85'
                        }`}
                      >
                        <td className="py-2.5 px-4 whitespace-nowrap tabular-nums">
                          {day.date.readable}
                          {isRowToday && (
                            <span className="ml-2 text-[10px] font-semibold uppercase tracking-wider text-emerald-800 dark:text-[#E5C158]">
                              Today
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-4 whitespace-nowrap text-emerald-900/65 dark:text-emerald-200/65">
                          {day.date.hijri.day} {day.date.hijri.month.en}
                        </td>
                        <td className="py-2.5 px-4 whitespace-nowrap tabular-nums">
                          {format12Hour(day.timings.Fajr)}
                        </td>
                        <td className="py-2.5 px-4 whitespace-nowrap tabular-nums">
                          {format12Hour(day.timings.Sunrise)}
                        </td>
                        <td className="py-2.5 px-4 whitespace-nowrap tabular-nums">
                          {format12Hour(day.timings.Dhuhr)}
                        </td>
                        <td className="py-2.5 px-4 whitespace-nowrap tabular-nums">
                          {format12Hour(day.timings.Asr)}
                        </td>
                        <td className="py-2.5 px-4 whitespace-nowrap tabular-nums">
                          {format12Hour(day.timings.Maghrib)}
                        </td>
                        <td className="py-2.5 px-4 whitespace-nowrap tabular-nums">
                          {format12Hour(day.timings.Isha)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <p className="text-xs text-emerald-900/60 dark:text-emerald-200/60">
            Calculation Source: Aladhan Prayer Times API · {activeDayData.meta.method.name} (
            {activeDayData.meta.timezone})
          </p>
        </>
      )}
    </div>
  );
};
