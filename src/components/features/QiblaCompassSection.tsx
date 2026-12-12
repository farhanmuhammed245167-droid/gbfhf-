import React, { useEffect, useState } from 'react';
import { Compass, LocateFixed } from 'lucide-react';
import { CITY_PRESETS, LocationRegionGroup } from '../../data/islamicContent';

const REGION_GROUPS: LocationRegionGroup[] = [
  'Kerala (All 14 Districts)',
  'Indian States & Union Territories',
  'GCC & Global Cities',
];

const KAABA_LAT = 21.422487;
const KAABA_LON = 39.826206;

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

function toDegrees(rad: number): number {
  return (rad * 180) / Math.PI;
}

function calculateQiblaBearing(lat: number, lon: number): number {
  const phi1 = toRadians(lat);
  const phi2 = toRadians(KAABA_LAT);
  const deltaLambda = toRadians(KAABA_LON - lon);
  const y = Math.sin(deltaLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(deltaLambda);
  const bearing = toDegrees(Math.atan2(y, x));
  return (bearing + 360) % 360;
}

function calculateDistanceKm(lat: number, lon: number): number {
  const R = 6371;
  const dLat = toRadians(KAABA_LAT - lat);
  const dLon = toRadians(KAABA_LON - lon);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat)) *
      Math.cos(toRadians(KAABA_LAT)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function getCardinalLabel(deg: number): string {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return dirs[Math.round(deg / 22.5) % 16];
}

export const QiblaCompassSection: React.FC = () => {
  const [location, setLocation] = useState<{ label: string; lat: number; lon: number }>({
    label: CITY_PRESETS[0].label,
    lat: CITY_PRESETS[0].lat,
    lon: CITY_PRESETS[0].lon,
  });
  const [heading, setHeading] = useState<number | null>(null);
  const [compassActive, setCompassActive] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const qiblaBearing = calculateQiblaBearing(location.lat, location.lon);
  const distanceKm = calculateDistanceKm(location.lat, location.lon);
  const needleRotation = heading !== null ? (qiblaBearing - heading + 360) % 360 : qiblaBearing;

  useEffect(() => {
    if (!compassActive) return;

    const handleOrientation = (event: DeviceOrientationEvent) => {
      const ev = event as DeviceOrientationEvent & { webkitCompassHeading?: number };
      if (typeof ev.webkitCompassHeading === 'number') {
        setHeading(ev.webkitCompassHeading);
      } else if (typeof event.alpha === 'number') {
        setHeading((360 - event.alpha) % 360);
      }
    };

    window.addEventListener('deviceorientationabsolute', handleOrientation as EventListener);
    window.addEventListener('deviceorientation', handleOrientation);

    return () => {
      window.removeEventListener('deviceorientationabsolute', handleOrientation as EventListener);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [compassActive]);

  const handleUseGps = () => {
    setStatusMsg(null);
    if (!navigator.geolocation) {
      setStatusMsg('Geolocation is unavailable on this browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          label: `Your Location (${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°)`,
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        });
      },
      () => {
        setStatusMsg('Location permission denied. Select a city below.');
      }
    );
  };

  const handleEnableLiveCompass = async () => {
    setStatusMsg(null);
    const DevOrient = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    if (DevOrient && typeof DevOrient.requestPermission === 'function') {
      try {
        const perm = await DevOrient.requestPermission();
        if (perm === 'granted') {
          setCompassActive(true);
        } else {
          setStatusMsg('Compass sensor permission was declined.');
        }
      } catch {
        setStatusMsg('Compass sensor is unavailable on this device.');
      }
    } else {
      setCompassActive(true);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      {/* Controls & Metrics */}
      <div className="lg:col-span-6 space-y-5">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-emerald-950 dark:text-[#F4F7F5]">
            Qibla Compass · ഖിബ്‌ല ദിശ
          </h2>
          <p className="font-malayalam mt-1 text-sm text-emerald-900/75 dark:text-emerald-200/75">
            നിങ്ങളുടെ സ്ഥലത്തുനിന്ന് പരിശുദ്ധ കഅ്ബയിലേക്കുള്ള കൃത്യമായ ദിശ
          </p>
        </div>

        <div className="rounded-xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-5 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <select
              aria-label="Select city for Qibla bearing"
              value={
                CITY_PRESETS.some((c) => c.label === location.label) ? location.label : 'custom'
              }
              onChange={(e) => {
                const found = CITY_PRESETS.find((c) => c.label === e.target.value);
                if (found) {
                  setLocation({ label: found.label, lat: found.lat, lon: found.lon });
                }
              }}
              className="flex-1 min-h-[42px] px-3 rounded-lg border border-emerald-950/15 dark:border-emerald-200/15 bg-[#F7FAF8] dark:bg-[#102A20] text-sm text-emerald-950 dark:text-emerald-50"
            >
              {!CITY_PRESETS.some((c) => c.label === location.label) && (
                <option value="custom">{location.label}</option>
              )}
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
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-emerald-800 hover:bg-emerald-900 text-white dark:bg-[#D4AF37] dark:hover:bg-[#E5C158] dark:text-[#04120C] transition-colors whitespace-nowrap"
            >
              <LocateFixed className="w-4 h-4" aria-hidden="true" />
              <span>Use GPS</span>
            </button>
          </div>

          <dl className="grid grid-cols-2 gap-4 pt-3 border-t border-emerald-950/10 dark:border-emerald-200/10">
            <div>
              <dt className="text-xs text-emerald-900/60 dark:text-emerald-200/60">
                Qibla Angle from North
              </dt>
              <dd className="mt-1 text-2xl font-bold tabular-nums text-emerald-900 dark:text-[#E5C158]">
                {qiblaBearing.toFixed(1)}° {getCardinalLabel(qiblaBearing)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-emerald-900/60 dark:text-emerald-200/60">
                Distance to Ka&apos;bah
              </dt>
              <dd className="mt-1 text-2xl font-bold tabular-nums text-emerald-950 dark:text-[#F4F7F5]">
                {distanceKm.toLocaleString()} km
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={handleEnableLiveCompass}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border border-emerald-950/15 dark:border-emerald-200/15 text-emerald-950 dark:text-emerald-100 hover:bg-emerald-950/5 dark:hover:bg-white/5 transition-colors"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>
              {compassActive
                ? heading !== null
                  ? `Live Sensor Active (${Math.round(heading)}°)`
                  : 'Listening for Device Compass Sensor...'
                : 'Enable Live Device Compass (Mobile)'}
            </span>
          </button>

          {statusMsg && (
            <p className="text-xs text-amber-800 dark:text-amber-300">{statusMsg}</p>
          )}
        </div>
      </div>

      {/* Architectural Qibla Compass Dial */}
      <div className="lg:col-span-6 flex flex-col items-center justify-center rounded-2xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-8">
        <svg
          viewBox="0 0 260 260"
          className="w-64 h-64 sm:w-72 sm:h-72"
          role="img"
          aria-label={`Qibla compass pointing ${qiblaBearing.toFixed(1)} degrees ${getCardinalLabel(
            qiblaBearing
          )}`}
        >
          <circle
            cx="130"
            cy="130"
            r="116"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-emerald-950/15 dark:text-emerald-200/15"
          />
          <circle
            cx="130"
            cy="130"
            r="94"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 4"
            className="text-[#B48327]/45 dark:text-[#D4AF37]/45"
          />

          {/* Cardinal labels */}
          <text
            x="130"
            y="30"
            textAnchor="middle"
            className="fill-emerald-950 dark:fill-emerald-100 text-xs font-bold"
          >
            N
          </text>
          <text
            x="232"
            y="134"
            textAnchor="middle"
            className="fill-emerald-900/60 dark:fill-emerald-200/60 text-xs font-medium"
          >
            E
          </text>
          <text
            x="130"
            y="240"
            textAnchor="middle"
            className="fill-emerald-900/60 dark:fill-emerald-200/60 text-xs font-medium"
          >
            S
          </text>
          <text
            x="28"
            y="134"
            textAnchor="middle"
            className="fill-emerald-900/60 dark:fill-emerald-200/60 text-xs font-medium"
          >
            W
          </text>

          {/* Qibla Needle */}
          <g transform={`rotate(${needleRotation} 130 130)`}>
            <polygon
              points="130,36 138,130 130,118 122,130"
              className="fill-emerald-800 dark:fill-[#D4AF37]"
            />
            <polygon
              points="130,214 136,130 130,142 124,130"
              className="fill-emerald-950/20 dark:fill-emerald-200/20"
            />
            {/* Ka'bah emblem at tip */}
            <rect
              x="123"
              y="26"
              width="14"
              height="14"
              rx="2"
              className="fill-[#11221B] dark:fill-[#F4F7F5] stroke-[#D4AF37]"
              strokeWidth="1.5"
            />
          </g>

          <circle
            cx="130"
            cy="130"
            r="6"
            className="fill-[#B48327] dark:fill-[#E5C158]"
          />
        </svg>

        <p className="mt-4 text-xs text-emerald-900/65 dark:text-emerald-200/65 text-center">
          Face {qiblaBearing.toFixed(1)}° ({getCardinalLabel(qiblaBearing)}) from True North toward Makkah al-Mukarramah.
        </p>
      </div>
    </div>
  );
};
