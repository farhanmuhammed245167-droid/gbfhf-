import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { IslamicDivider } from './OrnamentalMotifs';

interface AboutAttributionSectionProps {
  onBackHome: () => void;
}

export const AboutAttributionSection: React.FC<AboutAttributionSectionProps> = ({
  onBackHome,
}) => {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg text-sm font-medium text-emerald-900 dark:text-emerald-100 hover:bg-emerald-950/5 dark:hover:bg-emerald-200/10 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to Home</span>
      </button>

      <article className="rounded-2xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-6 sm:p-10 space-y-6">
        <div className="text-center">
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-2xl sm:text-3xl text-emerald-900 dark:text-[#E5C158]"
          >
            إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ
          </p>
          <h1 className="font-display mt-4 text-3xl sm:text-4xl font-semibold text-emerald-950 dark:text-[#F4F7F5]">
            About NOORSPACE
          </h1>
          <p className="font-malayalam mt-2 text-base text-emerald-900/75 dark:text-emerald-200/75">
            വിശുദ്ധ ഖുർആൻ പാരായണത്തിനും മലയാളം അർത്ഥപഠനത്തിനുമുള്ള ആധികാരിക വേദി
          </p>
        </div>

        <IslamicDivider />

        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-emerald-950/85 dark:text-emerald-100/85 max-w-prose mx-auto">
          <p>
            NOORSPACE is dedicated to providing a serene, distraction-free environment to read
            all 114 Surahs of the Holy Quran in the original Arabic Uthmani script alongside trusted
            Malayalam translations and verse-by-verse audio recitation.
          </p>
          <p>
            Every verse and translation displayed on this platform is retrieved directly from
            verified Quran text editions via the Al-Quran Cloud API. No Quranic verses or
            translations are generated, paraphrased, or altered.
          </p>
        </div>

        <div className="pt-4 border-t border-emerald-950/10 dark:border-emerald-200/10 max-w-prose mx-auto space-y-3 text-sm">
          <h2 className="font-semibold text-emerald-950 dark:text-[#F4F7F5]">
            Verified Sources &amp; Attributions
          </h2>
          <dl className="space-y-2.5 text-emerald-900/80 dark:text-emerald-200/80">
            <div>
              <dt className="font-medium text-emerald-950 dark:text-emerald-50">
                Arabic Quran Text
              </dt>
              <dd>Tanzil Uthmani Script (quran-uthmani) provided via Al-Quran Cloud API.</dd>
            </div>
            <div>
              <dt className="font-medium text-emerald-950 dark:text-emerald-50">
                Malayalam Translations
              </dt>
              <dd className="font-malayalam">
                1. ചെറിയമുണ്ടം അബ്ദുൽ ഹമീദ് &amp; കുഞ്ഞിമുഹമ്മദ് പറപ്പൂർ (ml.abdulhameed)
                <br />
                2. മുഹമ്മദ് കാരകുന്ന് &amp; വനിദാസ് എളയാവൂർ (ml.karakunnu)
              </dd>
            </div>
            <div>
              <dt className="font-medium text-emerald-950 dark:text-emerald-50">
                Audio Recitations
              </dt>
              <dd>
                Mahmoud Khalil Al-Husary, Yasser Al-Dosari, Abdurrahmaan As-Sudais, Mishary Rashid
                Alafasy, and Abdul Basit &apos;Abd us-Samad via Islamic Network CDN and EveryAyah.
              </dd>
            </div>
            <div>
              <dt className="font-medium text-emerald-950 dark:text-emerald-50">
                Prayer Times &amp; Hijri Calendar
              </dt>
              <dd>Live daily Salah schedules and Hijri dates via Aladhan Prayer Times API.</dd>
            </div>
            <div>
              <dt className="font-medium text-emerald-950 dark:text-emerald-50">
                Hadith Collections &amp; Malayalam Hadith Encyclopedia
              </dt>
              <dd>
                Malayalam translations, Arabic texts, English translations, and scholarly gradings
                from HadeethEnc.com. Canonical books (Sahih al-Bukhari, Sahih Muslim, Sunan Abu
                Dawud, Jami at-Tirmidhi, Sunan an-Nasa&apos;i, Sunan Ibn Majah, Muwatta Malik,
                Musnad Ahmad, Riyad as-Salihin, Al-Adab Al-Mufrad, 40 Hadith Nawawi, and Mishkat
                al-Masabih) via Fawaz Ahmed Hadith API and AhmedBaset Hadith JSON (Sunnah.com
                digitized archives).
              </dd>
            </div>
          </dl>
        </div>
      </article>
    </main>
  );
};
