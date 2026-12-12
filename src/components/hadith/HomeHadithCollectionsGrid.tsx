import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HADITH_COLLECTIONS } from '../../data/hadithCollections';
import { HadithCollectionId } from '../../services/hadithApi';

interface HomeHadithCollectionsGridProps {
  onSelectCollection: (collectionId: HadithCollectionId) => void;
  onOpenHadithLibrary: () => void;
}

export const HomeHadithCollectionsGrid: React.FC<HomeHadithCollectionsGridProps> = ({
  onSelectCollection,
  onOpenHadithLibrary,
}) => {
  return (
    <section
      id="hadith-collections"
      aria-label="Islamic Hadith Library Collections"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-emerald-950/10 dark:border-emerald-200/10">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-emerald-950 dark:text-[#F4F7F5] tracking-tight">
            Islamic Hadith Library · ഹദീസ് ശേഖരം
          </h2>
          <p className="font-malayalam mt-1 text-sm text-emerald-900/70 dark:text-emerald-200/70">
            പ്രസിദ്ധമായ 12 ഹദീസ് ഗ്രന്ഥങ്ങളും മലയാളം ഹദീസ് വിജ്ഞാനകോശവും
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenHadithLibrary}
          className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-800 hover:bg-emerald-900 text-white dark:bg-[#D4AF37] dark:hover:bg-[#E5C158] dark:text-[#04120C] transition-colors whitespace-nowrap self-start sm:self-auto"
        >
          <span>Open Hadith Library</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {HADITH_COLLECTIONS.map((col) => (
          <button
            key={col.id}
            type="button"
            onClick={() => onSelectCollection(col.id)}
            className="group text-left rounded-xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] hover:border-[#B48327]/55 dark:hover:border-[#D4AF37]/55 hover:bg-[#F8FBF9] dark:hover:bg-[#102A20] p-5 flex items-start justify-between gap-4 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:focus-visible:ring-[#D4AF37]"
          >
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-emerald-950 dark:text-[#F4F7F5] group-hover:text-emerald-800 dark:group-hover:text-[#E5C158] transition-colors">
                {col.titleEn}
              </h3>
              <p className="font-malayalam text-xs font-medium text-[#9A6F1E] dark:text-[#E5C158] mt-0.5 truncate">
                {col.titleMl}
              </p>
              <p className="text-xs text-emerald-900/65 dark:text-emerald-200/65 mt-2">
                {col.approxCountLabel} <span aria-hidden="true">·</span> {col.languagesLabel}
              </p>
            </div>

            <p
              dir="rtl"
              lang="ar"
              className="font-arabic-title text-xl text-emerald-900 dark:text-[#E5C158] shrink-0 leading-snug"
            >
              {col.titleAr}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
};
